import type { Locale, PushProvider } from "@mimt/shared";
import type { Repository } from "../repo/types.js";
import type { NotificationTemplate, Notifier } from "./notifier.js";
import { pushPayload } from "./webPush.js";

/**
 * Native push. This file: the transport-neutral parts plus the stores WITHOUT Google services: Huawei Push Kit (hms, AppGallery) and Amazon Device Messaging
 * (adm, Fire tablets). Both are plain REST: an OAuth client-credentials token, then one POST per device token.
 *
 * FCM and APNs live in fcmApnsPush.ts and plug into the same NativePushNotifier.
 *
 * What this is NOT: Twilio Voice only delivers its incoming-call invite through FCM and APNs, so these providers can
 * never carry Twilio's invite. For an incoming call they get a high-priority « Appel entrant » ALERT that opens the app
 * (docs/store/AMAZON-HUAWEI.md). Whether tapping it connects the call on a closed app needs a real-device test.
 *
 * Rules (same as Web Push): payloads carry the template's lock-screen text and ids only, never a message or voicemail
 * body; no token, secret, or provider response is ever logged; an unconfigured provider is skipped silently (never an
 * error for the call path); every request has a bounded timeout; a token the provider says is gone is deleted.
 */

export type FetchLike = (url: string, init: RequestInit) => Promise<Response>;
export type SendOutcome = "sent" | "stale" | "failed";

export interface NativePushMessage {
  template: NotificationTemplate;
  title: string;
  body: string;
  /** Path to open in the app on tap. */
  url: string;
  tag: string;
  /** True for an incoming call: highest delivery priority offered by the provider. */
  urgent: boolean;
  ttlSeconds: number;
}

export interface NativePushSender {
  readonly provider: PushProvider;
  /**
   * What this provider does for an incoming call. "alert": a high-priority « Appel entrant » alert (hms/adm, which Twilio
   * cannot reach). "skip": nothing, because Twilio Voice already delivers the invite on this channel (fcm/apns) and a
   * second alert would ring twice (docs/DECISIONS.md, 2026-12-10 FCM/APNs).
   */
  readonly incomingCall: "alert" | "skip";
  send(token: string, msg: NativePushMessage): Promise<SendOutcome>;
}

export const NATIVE_PUSH_TIMEOUT_MS = 5000;
const DEFAULT_TTL_S = 3600;
export const TOKEN_SAFETY_MARGIN_S = 60;

/** The text a non-FCM device shows. Reuses the Web Push wording (no message text), French first. */
export function nativeMessage(template: NotificationTemplate, data: Record<string, unknown>, locale: Locale): NativePushMessage | null {
  const p = pushPayload(template, data, locale);
  if (!p) return null;
  const fr = locale === "fr-CA";
  const urgent = template === "incoming_call";
  let body = p.body;
  if (urgent) {
    const hint = fr ? "Touchez pour ouvrir MIMT." : "Tap to open MIMT.";
    body = body ? `${body} · ${hint}` : hint;
  }
  return { template, title: p.title, body, url: p.url, tag: p.tag, urgent, ttlSeconds: p.ttl ?? DEFAULT_TTL_S };
}

interface Cached {
  value: string;
  expiresAt: number;
}

/** OAuth client-credentials token, cached until shortly before it expires, shared by concurrent senders. */
export class TokenCache {
  private cached: Cached | null = null;
  private inflight: Promise<string | null> | null = null;
  constructor(
    private readonly fetchToken: () => Promise<{ token: string; ttlSeconds: number } | null>,
    private readonly now: () => number,
  ) {}
  async get(): Promise<string | null> {
    if (this.cached && this.cached.expiresAt > this.now()) return this.cached.value;
    this.inflight ??= this.fetchToken()
      .then((t) => {
        this.cached = t ? { value: t.token, expiresAt: this.now() + Math.max(0, t.ttlSeconds - TOKEN_SAFETY_MARGIN_S) * 1000 } : null;
        return t?.token ?? null;
      })
      .catch(() => null)
      .finally(() => {
        this.inflight = null;
      });
    return this.inflight;
  }
  invalidate() {
    this.cached = null;
  }
}

export async function json(res: Response): Promise<Record<string, unknown>> {
  try {
    const v: unknown = await res.json();
    return v && typeof v === "object" ? (v as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export const form = (o: Record<string, string>) => new URLSearchParams(o).toString();

export const HMS_TOKEN_URL = "https://oauth-login.cloud.huawei.com/oauth2/v3/token";
export const hmsSendUrl = (appId: string) => `https://push-api.cloud.huawei.com/v1/${encodeURIComponent(appId)}/messages:send`;

/** Huawei Push Kit, Android "notification message" (https://developer.huawei.com/consumer/en/doc/HMSCore-References/https-send-api-0000001050986197). */
export class HmsPushSender implements NativePushSender {
  readonly provider = "hms" as const;
  readonly incomingCall = "alert" as const;
  private readonly tokens: TokenCache;
  constructor(
    private readonly cfg: { appId: string; appSecret: string },
    private readonly fetchFn: FetchLike = fetch,
    now: () => number = Date.now,
    private readonly timeoutMs = NATIVE_PUSH_TIMEOUT_MS,
  ) {
    this.tokens = new TokenCache(() => this.requestToken(), now);
  }

  private async requestToken() {
    const res = await this.fetchFn(HMS_TOKEN_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: form({ grant_type: "client_credentials", client_id: this.cfg.appId, client_secret: this.cfg.appSecret }),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (!res.ok) return null;
    const b = await json(res);
    return typeof b.access_token === "string" ? { token: b.access_token, ttlSeconds: typeof b.expires_in === "number" ? b.expires_in : 3600 } : null;
  }

  async send(token: string, msg: NativePushMessage, retried = false): Promise<SendOutcome> {
    const access = await this.tokens.get();
    if (!access) return "failed";
    const body = {
      validate_only: false,
      message: {
        // Ids/metadata only. HMS wants `data` as a string.
        data: JSON.stringify({ template: msg.template, url: msg.url, tag: msg.tag }),
        notification: { title: msg.title, body: msg.body },
        android: {
          urgency: msg.urgent ? "HIGH" : "NORMAL",
          ttl: `${msg.ttlSeconds}s`,
          notification: { tag: msg.tag, importance: msg.urgent ? "HIGH" : "NORMAL", click_action: { type: 3 } },
        },
        token: [token],
      },
    };
    const res = await this.fetchFn(hmsSendUrl(this.cfg.appId), {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${access}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    const code = String((await json(res)).code ?? "");
    if (code === "80000000") return "sent";
    // 80300007: the token is invalid or the app was uninstalled.
    if (code === "80300007") return "stale";
    // 80200001 / 80200003: our OAuth token is wrong or expired. Get a fresh one, once.
    if ((code === "80200001" || code === "80200003" || res.status === 401) && !retried) {
      this.tokens.invalidate();
      return this.send(token, msg, true);
    }
    return "failed";
  }
}

export const ADM_TOKEN_URL = "https://api.amazon.com/auth/O2/token";
export const admSendUrl = (registrationId: string) => `https://api.amazon.com/messaging/registrations/${encodeURIComponent(registrationId)}/messages`;

/**
 * Amazon Device Messaging. ADM delivers DATA only (no notification block, no priority field): the app's own ADM
 * receiver must build the notification from `data` (native step in docs/store/AMAZON-HUAWEI.md).
 */
export class AdmPushSender implements NativePushSender {
  readonly provider = "adm" as const;
  readonly incomingCall = "alert" as const;
  private readonly tokens: TokenCache;
  constructor(
    private readonly cfg: { clientId: string; clientSecret: string },
    private readonly fetchFn: FetchLike = fetch,
    now: () => number = Date.now,
    private readonly timeoutMs = NATIVE_PUSH_TIMEOUT_MS,
  ) {
    this.tokens = new TokenCache(() => this.requestToken(), now);
  }

  private async requestToken() {
    const res = await this.fetchFn(ADM_TOKEN_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: form({ grant_type: "client_credentials", scope: "messaging:push", client_id: this.cfg.clientId, client_secret: this.cfg.clientSecret }),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (!res.ok) return null;
    const b = await json(res);
    return typeof b.access_token === "string" ? { token: b.access_token, ttlSeconds: typeof b.expires_in === "number" ? b.expires_in : 3600 } : null;
  }

  async send(registrationId: string, msg: NativePushMessage, retried = false): Promise<SendOutcome> {
    const access = await this.tokens.get();
    if (!access) return "failed";
    const res = await this.fetchFn(admSendUrl(registrationId), {
      method: "POST",
      headers: {
        authorization: `Bearer ${access}`,
        "content-type": "application/json",
        accept: "application/json",
        "x-amzn-type-version": "com.amazon.device.messaging.ADMMessage@1.0",
        "x-amzn-accept-type": "com.amazon.device.messaging.ADMSendResult@1.0",
      },
      body: JSON.stringify({
        // ADM data values must be strings.
        data: { template: msg.template, title: msg.title, body: msg.body, url: msg.url, tag: msg.tag, urgent: msg.urgent ? "1" : "0" },
        consolidationKey: msg.tag,
        expiresAfter: msg.ttlSeconds,
      }),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (res.ok) return "sent";
    // ADM: InvalidRegistrationId may mean a sender mismatch. A generic 404 proves nothing about the device.
    const reason = (await json(res)).reason;
    if (res.status === 400 && reason === "Unregistered") return "stale";
    if (res.status === 401 && !retried) {
      this.tokens.invalidate();
      return this.send(registrationId, msg, true);
    }
    return "failed";
  }
}

export interface NativePushConfig {
  HMS_PUSH_APP_ID?: string | undefined;
  HMS_PUSH_APP_SECRET?: string | undefined;
  ADM_CLIENT_ID?: string | undefined;
  ADM_CLIENT_SECRET?: string | undefined;
}

/** Only the providers whose BOTH credentials are present. None configured = empty list = nothing is sent. */
export function createNativePushSenders(cfg: NativePushConfig, fetchFn: FetchLike = fetch): NativePushSender[] {
  const out: NativePushSender[] = [];
  if (cfg.HMS_PUSH_APP_ID && cfg.HMS_PUSH_APP_SECRET) out.push(new HmsPushSender({ appId: cfg.HMS_PUSH_APP_ID, appSecret: cfg.HMS_PUSH_APP_SECRET }, fetchFn));
  if (cfg.ADM_CLIENT_ID && cfg.ADM_CLIENT_SECRET) out.push(new AdmPushSender({ clientId: cfg.ADM_CLIENT_ID, clientSecret: cfg.ADM_CLIENT_SECRET }, fetchFn));
  return out;
}

type Log = { info: (o: object, m: string) => void; warn: (o: object, m: string) => void };

/** Sends to the user's hms / adm device tokens. Never throws: a push problem must not break a call or a text. */
export class NativePushNotifier implements Notifier {
  constructor(
    private readonly deps: { repo: Repository; senders: NativePushSender[]; log: Log },
  ) {}

  async notify(userId: string, template: NotificationTemplate, data: Record<string, unknown>) {
    const { repo, senders, log } = this.deps;
    if (!senders.length) return;
    try {
      const byProvider = new Map(senders.map((s) => [s.provider, s]));
      const tokens = (await repo.listPushTokens(userId)).filter((t) => {
        const s = byProvider.get(t.provider);
        return s && !(template === "incoming_call" && s.incomingCall === "skip");
      });
      if (!tokens.length) return;
      const user = await repo.getUser(userId);
      const msg = nativeMessage(template, data, user?.locale ?? "fr-CA");
      if (!msg) return;
      const outcomes = await Promise.all(
        tokens.map(async (t) => {
          try {
            const outcome = await byProvider.get(t.provider)!.send(t.token, msg);
            if (outcome === "stale") await repo.deletePushTokenIfCurrent(t);
            return outcome;
          } catch {
            return "failed" as const; // timeout, network, bad JSON: never log the error object (it can carry the URL/token)
          }
        }),
      );
      const count = (o: SendOutcome) => outcomes.filter((x) => x === o).length;
      log.info({ template, sent: count("sent"), stale: count("stale"), failed: count("failed") }, "native push attempted");
    } catch {
      log.warn({ template }, "native push skipped: lookup failed");
    }
  }
}

/** Runs every notifier. All of them run even if one rejects; the first rejection is then rethrown (as before). */
export class CompositeNotifier implements Notifier {
  constructor(private readonly notifiers: Notifier[]) {}
  async notify(userId: string, template: NotificationTemplate, data: Record<string, unknown>) {
    const results = await Promise.allSettled(this.notifiers.map((n) => n.notify(userId, template, data)));
    const failed = results.find((r): r is PromiseRejectedResult => r.status === "rejected");
    if (failed) throw failed.reason;
  }
}
