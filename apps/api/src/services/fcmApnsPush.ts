import { createPrivateKey, sign, type KeyObject } from "node:crypto";
import * as http2 from "node:http2";
import { form, json, NATIVE_PUSH_TIMEOUT_MS, TokenCache, type FetchLike, type NativePushMessage, type NativePushSender, type SendOutcome } from "./nativePush.js";

/**
 * Server-side FCM (Android, Google Play builds) and APNs (iOS) senders. Same rules as nativePush.ts: lock-screen text
 * and ids only (never a message or voicemail body), no token/secret/response is ever logged, an unconfigured provider is
 * skipped silently, every request has a 5 s timeout, a token the provider says is gone is deleted by the notifier.
 *
 * INCOMING CALLS: both senders declare `incomingCall: "skip"`. Twilio Voice already delivers the call invite to these
 * devices (FCM for Android, PushKit VoIP for iOS) with its own push credentials. A second « Appel entrant » alert from
 * here would ring twice, so the notifier never calls these senders for `incoming_call`. The `urgent` handling below
 * (FCM HIGH priority, APNs priority 10) is kept so the senders stay correct if that policy is ever revisited.
 */

const b64url = (b: Buffer | string) => Buffer.from(b).toString("base64url");

/** `header.payload.signature`, signed with the given key. `dsa: "ieee-p1363"` is required for ES256 (raw r||s, not DER). */
export function signJwt(header: object, payload: object, key: KeyObject, alg: "RS256" | "ES256"): string {
  const input = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(payload))}`;
  const sig = alg === "ES256" ? sign("sha256", Buffer.from(input), { key, dsaEncoding: "ieee-p1363" }) : sign("sha256", Buffer.from(input), key);
  return `${input}.${b64url(sig)}`;
}

/** Decode a base64 env value to text; null when empty or not valid UTF-8 text. */
function decodeB64(v: string | undefined): string | null {
  if (!v) return null;
  try {
    const t = Buffer.from(v, "base64").toString("utf8");
    return t.trim() ? t : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- FCM

export const FCM_SCOPE = "https://www.googleapis.com/auth/firebase.messaging";
export const FCM_TOKEN_URL = "https://oauth2.googleapis.com/token";
export const fcmSendUrl = (projectId: string) => `https://fcm.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/messages:send`;

export interface FcmServiceAccount {
  client_email: string;
  private_key: string;
}

/** Parses the Firebase service-account JSON (base64 in env). null when it lacks an email or a usable RSA key. */
export function parseServiceAccount(b64: string | undefined): { account: FcmServiceAccount; key: KeyObject } | null {
  const text = decodeB64(b64);
  if (!text) return null;
  try {
    const v = JSON.parse(text) as Partial<FcmServiceAccount>;
    if (typeof v.client_email !== "string" || typeof v.private_key !== "string") return null;
    const key = createPrivateKey(v.private_key);
    if (key.asymmetricKeyType !== "rsa") return null;
    return { account: { client_email: v.client_email, private_key: v.private_key }, key };
  } catch {
    return null;
  }
}

/** FCM HTTP v1 (https://firebase.google.com/docs/reference/fcm/rest/v1/projects.messages). */
export class FcmPushSender implements NativePushSender {
  readonly provider = "fcm" as const;
  readonly incomingCall = "skip" as const;
  private readonly tokens: TokenCache;
  constructor(
    private readonly cfg: { projectId: string; clientEmail: string; privateKey: KeyObject },
    private readonly fetchFn: FetchLike = fetch,
    private readonly now: () => number = Date.now,
    private readonly timeoutMs = NATIVE_PUSH_TIMEOUT_MS,
  ) {
    this.tokens = new TokenCache(() => this.requestToken(), now);
  }

  private async requestToken() {
    const iat = Math.floor(this.now() / 1000);
    const assertion = signJwt(
      { alg: "RS256", typ: "JWT" },
      { iss: this.cfg.clientEmail, scope: FCM_SCOPE, aud: FCM_TOKEN_URL, iat, exp: iat + 3600 },
      this.cfg.privateKey,
      "RS256",
    );
    const res = await this.fetchFn(FCM_TOKEN_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: form({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (!res.ok) return null;
    const b = await json(res);
    return typeof b.access_token === "string" ? { token: b.access_token, ttlSeconds: typeof b.expires_in === "number" ? b.expires_in : 3600 } : null;
  }

  async send(token: string, msg: NativePushMessage, retried = false): Promise<SendOutcome> {
    const access = await this.tokens.get();
    if (!access) return "failed";
    const res = await this.fetchFn(fcmSendUrl(this.cfg.projectId), {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${access}` },
      body: JSON.stringify({
        message: {
          token,
          notification: { title: msg.title, body: msg.body },
          // Ids/metadata only. FCM data values must be strings.
          data: { template: msg.template, url: msg.url, tag: msg.tag },
          android: {
            priority: msg.urgent ? "HIGH" : "NORMAL",
            ttl: `${msg.ttlSeconds}s`,
            notification: { tag: msg.tag, ...(msg.urgent ? { notification_priority: "PRIORITY_HIGH", default_vibrate_timings: true } : {}) },
          },
        },
      }),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (res.ok) return "sent";
    const err = ((await json(res)).error ?? {}) as { status?: unknown; details?: unknown };
    const codes = Array.isArray(err.details) ? err.details.map((d) => (d && typeof d === "object" ? (d as Record<string, unknown>).errorCode : "")) : [];
    // A project lookup or a proxy can return NOT_FOUND for every device. Only the FCM detail identifies a stale token.
    if ((res.status === 404 || res.status === 400) && codes.includes("UNREGISTERED")) return "stale";
    // Our OAuth token expired or was revoked: get a fresh one, once.
    if ((res.status === 401 || err.status === "UNAUTHENTICATED") && !retried) {
      this.tokens.invalidate();
      return this.send(token, msg, true);
    }
    return "failed";
  }
}

// ---------------------------------------------------------------- APNs

export const APNS_HOST = { production: "https://api.push.apple.com", development: "https://api.sandbox.push.apple.com" } as const;
/** Apple: a provider token must be refreshed at most every 20 minutes and is rejected after 60. */
export const APNS_JWT_TTL_S = 50 * 60;

export interface ApnsResponse {
  status: number;
  body: string;
}
/** One HTTP/2 POST. Injectable so tests need neither Apple nor a socket. */
export type ApnsTransport = (req: { path: string; headers: Record<string, string>; body: string; timeoutMs: number }) => Promise<ApnsResponse>;

/** Default transport: one long-lived HTTP/2 session to `origin`, re-opened after it closes or errors. */
export function http2Transport(origin: string): ApnsTransport {
  let session: http2.ClientHttp2Session | null = null;
  const open = () => {
    if (session && !session.closed && !session.destroyed) return session;
    const s = http2.connect(origin);
    const drop = () => {
      if (session === s) session = null;
    };
    s.on("error", drop);
    s.on("close", drop);
    s.on("goaway", drop);
    s.unref();
    session = s;
    return s;
  };
  return ({ path, headers, body, timeoutMs }) =>
    new Promise<ApnsResponse>((resolve, reject) => {
      let settled = false;
      const done = (fn: () => void) => {
        if (!settled) {
          settled = true;
          fn();
        }
      };
      try {
        const req = open().request({ ":method": "POST", ":path": path, ...headers });
        req.setTimeout(timeoutMs, () => {
          done(() => reject(new Error("apns timeout")));
          req.close(http2.constants.NGHTTP2_CANCEL);
        });
        let status = 0;
        let data = "";
        req.setEncoding("utf8");
        req.on("response", (h) => {
          status = Number(h[":status"] ?? 0);
        });
        req.on("data", (c: string) => {
          if (data.length < 4096) data += c;
        });
        req.on("end", () => done(() => resolve({ status, body: data })));
        req.on("error", () => done(() => reject(new Error("apns request failed"))));
        req.end(body);
      } catch {
        done(() => reject(new Error("apns connect failed")));
      }
    });
}

/** Token-based APNs (https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns). */
export class ApnsPushSender implements NativePushSender {
  readonly provider = "apns" as const;
  readonly incomingCall = "skip" as const;
  private jwt: { value: string; expiresAt: number } | null = null;
  constructor(
    private readonly cfg: { keyId: string; teamId: string; bundleId: string; privateKey: KeyObject },
    private readonly transport: ApnsTransport,
    private readonly now: () => number = Date.now,
    private readonly timeoutMs = NATIVE_PUSH_TIMEOUT_MS,
  ) {}

  private providerToken(): string {
    if (this.jwt && this.jwt.expiresAt > this.now()) return this.jwt.value;
    const iat = Math.floor(this.now() / 1000);
    const value = signJwt({ alg: "ES256", kid: this.cfg.keyId }, { iss: this.cfg.teamId, iat }, this.cfg.privateKey, "ES256");
    this.jwt = { value, expiresAt: this.now() + APNS_JWT_TTL_S * 1000 };
    return value;
  }

  async send(token: string, msg: NativePushMessage, retried = false): Promise<SendOutcome> {
    const res = await this.transport({
      path: `/3/device/${encodeURIComponent(token)}`,
      headers: {
        authorization: `bearer ${this.providerToken()}`,
        "apns-topic": this.cfg.bundleId,
        "apns-push-type": "alert",
        "apns-priority": msg.urgent ? "10" : "5",
        "apns-expiration": String(Math.floor(this.now() / 1000) + msg.ttlSeconds),
        "apns-collapse-id": msg.tag.slice(0, 64),
        "content-type": "application/json",
      },
      body: JSON.stringify({
        aps: { alert: { title: msg.title, body: msg.body }, sound: "default" },
        // Ids/metadata only.
        template: msg.template,
        url: msg.url,
        tag: msg.tag,
      }),
      timeoutMs: this.timeoutMs,
    });
    if (res.status === 200) return "sent";
    let reason = "";
    try {
      reason = String((JSON.parse(res.body) as { reason?: unknown }).reason ?? "");
    } catch {
      /* empty or non-JSON body */
    }
    // 410: no longer active for the topic. BadDeviceToken / Unregistered: the token is not valid for this app.
    if (res.status === 410 || reason === "Unregistered" || reason === "BadDeviceToken") return "stale";
    // Our provider token was rejected: sign a fresh one, once.
    if ((reason === "ExpiredProviderToken" || reason === "InvalidProviderToken") && !retried) {
      this.jwt = null;
      return this.send(token, msg, true);
    }
    return "failed";
  }
}

// ---------------------------------------------------------------- wiring

export interface FcmApnsConfig {
  FCM_PROJECT_ID?: string | undefined;
  FCM_SERVICE_ACCOUNT_JSON_BASE64?: string | undefined;
  APNS_KEY_ID?: string | undefined;
  APNS_TEAM_ID?: string | undefined;
  APNS_PRIVATE_KEY_BASE64?: string | undefined;
  APNS_BUNDLE_ID?: string | undefined;
  APNS_ENVIRONMENT?: "production" | "development" | undefined;
}

/**
 * Only the providers whose credentials are ALL present and parse. Anything missing or malformed = that provider is
 * skipped silently (never an error, never a log line carrying key material).
 */
export function createFcmApnsSenders(
  cfg: FcmApnsConfig,
  deps: { fetchFn?: FetchLike; apnsTransport?: ApnsTransport } = {},
): NativePushSender[] {
  const out: NativePushSender[] = [];
  if (cfg.FCM_PROJECT_ID && cfg.FCM_SERVICE_ACCOUNT_JSON_BASE64) {
    const sa = parseServiceAccount(cfg.FCM_SERVICE_ACCOUNT_JSON_BASE64);
    if (sa) out.push(new FcmPushSender({ projectId: cfg.FCM_PROJECT_ID, clientEmail: sa.account.client_email, privateKey: sa.key }, deps.fetchFn ?? fetch));
  }
  if (cfg.APNS_KEY_ID && cfg.APNS_TEAM_ID && cfg.APNS_BUNDLE_ID && cfg.APNS_PRIVATE_KEY_BASE64) {
    const pem = decodeB64(cfg.APNS_PRIVATE_KEY_BASE64);
    try {
      const key = pem ? createPrivateKey(pem) : null;
      if (key && key.asymmetricKeyType === "ec") {
        const transport = deps.apnsTransport ?? http2Transport(APNS_HOST[cfg.APNS_ENVIRONMENT ?? "production"]);
        out.push(new ApnsPushSender({ keyId: cfg.APNS_KEY_ID, teamId: cfg.APNS_TEAM_ID, bundleId: cfg.APNS_BUNDLE_ID, privateKey: key }, transport));
      }
    } catch {
      /* malformed key: skip APNs */
    }
  }
  return out;
}
