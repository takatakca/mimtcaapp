import { createPublicKey, generateKeyPairSync, verify } from "node:crypto";
import * as http2 from "node:http2";
import type { AddressInfo } from "node:net";
import { describe, expect, it, vi } from "vitest";
import { MemoryRepository } from "../src/repo/memory.js";
import {
  ApnsPushSender, APNS_HOST, createFcmApnsSenders, FCM_SCOPE, FCM_TOKEN_URL, fcmSendUrl, FcmPushSender, http2Transport, parseServiceAccount,
  type ApnsTransport,
} from "../src/services/fcmApnsPush.js";
import { nativeMessage, NativePushNotifier, type FetchLike } from "../src/services/nativePush.js";

// Throwaway keys, generated at test time. Nothing here is a real credential.
const rsa = generateKeyPairSync("rsa", { modulusLength: 2048 });
const ec = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
const rsaPem = rsa.privateKey.export({ type: "pkcs8", format: "pem" }).toString();
const ecPem = ec.privateKey.export({ type: "pkcs8", format: "pem" }).toString();
const b64 = (s: string) => Buffer.from(s).toString("base64");
const serviceAccountB64 = b64(JSON.stringify({ client_email: "push@mimt-test.iam.gserviceaccount.com", private_key: rsaPem }));

const res = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
type Call = { url: string; init: RequestInit };
function fakeFetch(handler: (c: Call, n: number) => Response | Promise<Response>) {
  const calls: Call[] = [];
  const fn: FetchLike = async (url, init) => {
    calls.push({ url, init });
    return handler({ url, init }, calls.length);
  };
  return { fn, calls };
}
const msgOf = (template: "incoming_call" | "message_received", data: Record<string, unknown>) => nativeMessage(template, data, "fr-CA")!;

function decodeJwt(jwt: string) {
  const [h, p, s] = jwt.split(".") as [string, string, string];
  return {
    header: JSON.parse(Buffer.from(h, "base64url").toString()),
    payload: JSON.parse(Buffer.from(p, "base64url").toString()),
    input: Buffer.from(`${h}.${p}`),
    sig: Buffer.from(s, "base64url"),
  };
}

describe("FcmPushSender", () => {
  const cfg = { projectId: "mimt-test", clientEmail: "push@mimt-test.iam.gserviceaccount.com", privateKey: rsa.privateKey };
  const ok = (c: Call, n: number) => (c.url === FCM_TOKEN_URL ? res(200, { access_token: `ya29.tok${n}`, expires_in: 3600 }) : res(200, { name: "projects/mimt-test/messages/0:abc" }));

  it("signs an RS256 service-account JWT that verifies with the public key, and exchanges it", async () => {
    const f = fakeFetch(ok);
    await new FcmPushSender(cfg, f.fn, () => 1_800_000_000_000).send("fcm-device-token", msgOf("message_received", { from: "@a" }));
    expect(f.calls[0]!.url).toBe("https://oauth2.googleapis.com/token");
    const form = new URLSearchParams(String(f.calls[0]!.init.body));
    expect(form.get("grant_type")).toBe("urn:ietf:params:oauth:grant-type:jwt-bearer");
    const jwt = decodeJwt(form.get("assertion")!);
    expect(jwt.header).toEqual({ alg: "RS256", typ: "JWT" });
    expect(jwt.payload).toEqual({ iss: cfg.clientEmail, scope: FCM_SCOPE, aud: FCM_TOKEN_URL, iat: 1_800_000_000, exp: 1_800_003_600 });
    expect(verify("sha256", jwt.input, rsa.publicKey, jwt.sig)).toBe(true);
    expect(verify("sha256", Buffer.from(jwt.input.toString() + "x"), rsa.publicKey, jwt.sig)).toBe(false);
  });

  it("sends an HTTP v1 message: normal priority for a text, ids and lock-screen text only", async () => {
    const f = fakeFetch(ok);
    expect(await new FcmPushSender(cfg, f.fn).send("fcm-device-token", msgOf("message_received", { from: "+15145550123", text: "mot de passe 1234" }))).toBe("sent");
    expect(f.calls[1]!.url).toBe("https://fcm.googleapis.com/v1/projects/mimt-test/messages:send");
    expect(fcmSendUrl("mimt-test")).toBe(f.calls[1]!.url);
    expect((f.calls[1]!.init.headers as Record<string, string>).authorization).toBe("Bearer ya29.tok1");
    const sent = JSON.parse(String(f.calls[1]!.init.body));
    expect(sent.message.token).toBe("fcm-device-token");
    expect(sent.message.notification).toEqual({ title: "Nouveau texto", body: "De +15145550123" });
    expect(sent.message.data).toEqual({ template: "message_received", url: "/messages/%2B15145550123", tag: "msg:+15145550123" });
    expect(sent.message.android.priority).toBe("NORMAL");
    expect(JSON.stringify(sent)).not.toMatch(/1234|BEGIN|private/i);
  });

  it("the sender itself marks an urgent message HIGH priority (kept correct even though the notifier skips calls)", async () => {
    const f = fakeFetch(ok);
    await new FcmPushSender(cfg, f.fn).send("fcm-device-token", msgOf("incoming_call", { from: "@camille" }));
    const sent = JSON.parse(String(f.calls[1]!.init.body));
    expect(sent.message.android).toMatchObject({ priority: "HIGH", ttl: "60s", notification: { notification_priority: "PRIORITY_HIGH" } });
  });

  it("caches the access token until shortly before it expires", async () => {
    const f = fakeFetch(ok);
    let t = 0;
    const s = new FcmPushSender(cfg, f.fn, () => t);
    await s.send("a-token-1", msgOf("message_received", { from: "@a" }));
    await s.send("a-token-2", msgOf("message_received", { from: "@a" }));
    expect(f.calls.filter((c) => c.url === FCM_TOKEN_URL)).toHaveLength(1);
    t = 3600_000;
    await s.send("a-token-3", msgOf("message_received", { from: "@a" }));
    expect(f.calls.filter((c) => c.url === FCM_TOKEN_URL)).toHaveLength(2);
  });

  it("only explicit UNREGISTERED details on a client error invalidate a registration", async () => {
    const out = async (status: number, body: unknown) =>
      new FcmPushSender(cfg, fakeFetch((c) => (c.url === FCM_TOKEN_URL ? res(200, { access_token: "t", expires_in: 3600 }) : res(status, body))).fn).send("x-token", msgOf("message_received", {}));
    expect(await out(404, { error: { code: 404, status: "NOT_FOUND", details: [{ errorCode: "UNREGISTERED" }] } })).toBe("stale");
    expect(await out(400, { error: { status: "INVALID_ARGUMENT", details: [{ errorCode: "UNREGISTERED" }] } })).toBe("stale");
    expect(await out(400, { error: { status: "INVALID_ARGUMENT" } })).toBe("failed");
    expect(await out(404, {})).toBe("failed");
    expect(await out(404, { error: { status: "NOT_FOUND" } })).toBe("failed");
    expect(await out(404, { error: { details: [{ errorCode: ["UNREGISTERED"] }] } })).toBe("failed");
    expect(await out(503, { error: { status: "UNAVAILABLE" } })).toBe("failed");
    expect(await out(503, { error: { details: [{ errorCode: "UNREGISTERED" }] } })).toBe("failed");
  });

  it("a 401 refreshes the OAuth token once, then gives up", async () => {
    const f = fakeFetch((c, n) => (c.url === FCM_TOKEN_URL ? res(200, { access_token: `tok${n}`, expires_in: 3600 }) : res(401, { error: { status: "UNAUTHENTICATED" } })));
    expect(await new FcmPushSender(cfg, f.fn).send("x-token", msgOf("message_received", {}))).toBe("failed");
    expect(f.calls.map((c) => c.url === FCM_TOKEN_URL)).toEqual([true, false, true, false]);
  });

  it("a failing token endpoint is a failure, never a throw", async () => {
    const f = fakeFetch(() => res(500, {}));
    expect(await new FcmPushSender(cfg, f.fn).send("x-token", msgOf("message_received", {}))).toBe("failed");
  });

  it("every request carries a timeout signal", async () => {
    const f = fakeFetch(ok);
    await new FcmPushSender(cfg, f.fn).send("x-token", msgOf("message_received", {}));
    expect(f.calls.every((c) => c.init.signal instanceof AbortSignal)).toBe(true);
  });
});

describe("ApnsPushSender", () => {
  const cfg = { keyId: "ABC123DEFG", teamId: "TEAM123456", bundleId: "ca.mimt.app", privateKey: ec.privateKey };
  const recorder = (status = 200, body = "") => {
    const calls: Parameters<ApnsTransport>[0][] = [];
    const transport: ApnsTransport = async (r) => {
      calls.push(r);
      return { status, body };
    };
    return { calls, transport };
  };

  it("sends an alert push with the Apple headers and an ES256 provider token that verifies", async () => {
    const r = recorder();
    const out = await new ApnsPushSender(cfg, r.transport, () => 1_800_000_000_000).send("ab".repeat(32), msgOf("message_received", { from: "@camille" }));
    expect(out).toBe("sent");
    const c = r.calls[0]!;
    expect(c.path).toBe(`/3/device/${"ab".repeat(32)}`);
    expect(c.headers).toMatchObject({
      "apns-topic": "ca.mimt.app",
      "apns-push-type": "alert",
      "apns-priority": "5",
      "apns-expiration": String(1_800_000_000 + 3600),
      "content-type": "application/json",
    });
    const jwt = decodeJwt(c.headers.authorization!.replace(/^bearer /, ""));
    expect(c.headers.authorization).toMatch(/^bearer /);
    expect(jwt.header).toEqual({ alg: "ES256", kid: "ABC123DEFG" });
    expect(jwt.payload).toEqual({ iss: "TEAM123456", iat: 1_800_000_000 });
    expect(jwt.sig).toHaveLength(64); // raw r||s (ieee-p1363), not DER
    expect(verify("sha256", jwt.input, { key: ec.publicKey, dsaEncoding: "ieee-p1363" }, jwt.sig)).toBe(true);
    const body = JSON.parse(c.body);
    expect(body.aps.alert).toEqual({ title: "Nouveau texto", body: "De @camille" });
    expect(body).toMatchObject({ template: "message_received", url: "/messages/%40camille", tag: "msg:@camille" });
  });

  it("an urgent message is priority 10 (sender level)", async () => {
    const r = recorder();
    await new ApnsPushSender(cfg, r.transport).send("ab".repeat(32), msgOf("incoming_call", { from: "@camille" }));
    expect(r.calls[0]!.headers["apns-priority"]).toBe("10");
  });

  it("caches the provider token ~50 minutes, then signs a new one", async () => {
    const r = recorder();
    let t = 1_000_000;
    const s = new ApnsPushSender(cfg, r.transport, () => t);
    const m = msgOf("message_received", {});
    await s.send("tok1", m);
    t += 49 * 60_000;
    await s.send("tok2", m);
    expect(r.calls[1]!.headers.authorization).toBe(r.calls[0]!.headers.authorization);
    t += 2 * 60_000;
    await s.send("tok3", m);
    expect(r.calls[2]!.headers.authorization).not.toBe(r.calls[0]!.headers.authorization);
  });

  it.each([
    [410, '{"reason":"Unregistered"}'],
    [400, '{"reason":"BadDeviceToken"}'],
    [410, ""],
  ])("status %i %s => stale", async (status, body) => {
    expect(await new ApnsPushSender(cfg, recorder(status, body).transport).send("tok", msgOf("message_received", {}))).toBe("stale");
  });

  it("other refusals keep the token (failed)", async () => {
    for (const [status, body] of [[400, '{"reason":"PayloadEmpty"}'], [429, '{"reason":"TooManyRequests"}'], [500, "not json"], [403, '{"reason":"DeviceTokenNotForTopic"}']] as const) {
      expect(await new ApnsPushSender(cfg, recorder(status, body).transport).send("tok", msgOf("message_received", {}))).toBe("failed");
    }
  });

  it("an expired provider token is re-signed once, then gives up", async () => {
    let n = 0;
    const transport: ApnsTransport = async () => {
      n++;
      return { status: 403, body: '{"reason":"ExpiredProviderToken"}' };
    };
    expect(await new ApnsPushSender(cfg, transport).send("tok", msgOf("message_received", {}))).toBe("failed");
    expect(n).toBe(2);
  });
});

describe("http2Transport (real HTTP/2, local cleartext server standing in for Apple)", () => {
  it("POSTs over HTTP/2, returns status and body, and times out", async () => {
    const seen: { path?: string | undefined; auth?: string | undefined; body: string }[] = [];
    const server = http2.createServer();
    const sessions = new Set<http2.ServerHttp2Session>();
    server.on("session", (s) => sessions.add(s));
    server.on("stream", (stream, headers) => {
      let body = "";
      stream.setEncoding("utf8");
      stream.on("data", (c: string) => (body += c));
      stream.on("end", () => {
        seen.push({ path: headers[":path"], auth: headers.authorization as string | undefined, body });
        if (headers[":path"] === "/3/device/slow") return; // never answers
        const gone = headers[":path"] === "/3/device/gone";
        stream.respond({ ":status": gone ? 410 : 200 });
        stream.end(gone ? '{"reason":"Unregistered"}' : "");
      });
    });
    await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
    const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    try {
      const transport = http2Transport(origin);
      const req = (path: string, timeoutMs = 2000) => transport({ path, headers: { authorization: "bearer x" }, body: '{"a":1}', timeoutMs });
      expect(await req("/3/device/ok")).toEqual({ status: 200, body: "" });
      expect(await req("/3/device/gone")).toEqual({ status: 410, body: '{"reason":"Unregistered"}' });
      expect(seen[0]).toEqual({ path: "/3/device/ok", auth: "bearer x", body: '{"a":1}' });
      await expect(req("/3/device/slow", 100)).rejects.toThrow("apns timeout");
      expect(await req("/3/device/ok")).toMatchObject({ status: 200 }); // session survives a timed-out stream
    } finally {
      for (const s of sessions) s.destroy();
      server.close();
    }
  });

  it("an unreachable host rejects (the notifier turns that into failed)", async () => {
    const transport = http2Transport("http://127.0.0.1:1");
    await expect(transport({ path: "/3/device/x", headers: {}, body: "{}", timeoutMs: 500 })).rejects.toThrow();
  });
});

describe("createFcmApnsSenders (env wiring)", () => {
  const apns = { APNS_KEY_ID: "K", APNS_TEAM_ID: "T", APNS_BUNDLE_ID: "ca.mimt.app", APNS_PRIVATE_KEY_BASE64: b64(ecPem) };
  const fcm = { FCM_PROJECT_ID: "mimt-test", FCM_SERVICE_ACCOUNT_JSON_BASE64: serviceAccountB64 };
  const noNet: ApnsTransport = async () => ({ status: 200, body: "" });

  it("nothing configured = no sender, silently", () => {
    expect(createFcmApnsSenders({})).toEqual([]);
  });
  it("each provider needs all of its credentials", () => {
    expect(createFcmApnsSenders({ FCM_PROJECT_ID: "p" })).toEqual([]);
    expect(createFcmApnsSenders({ FCM_SERVICE_ACCOUNT_JSON_BASE64: serviceAccountB64 })).toEqual([]);
    for (const k of Object.keys(apns)) expect(createFcmApnsSenders({ ...apns, [k]: undefined }, { apnsTransport: noNet })).toEqual([]);
  });
  it("builds fcm and apns when configured", () => {
    const s = createFcmApnsSenders({ ...fcm, ...apns }, { apnsTransport: noNet });
    expect(s.map((x) => x.provider)).toEqual(["fcm", "apns"]);
    expect(s.every((x) => x.incomingCall === "skip")).toBe(true);
  });
  it("malformed secrets are skipped silently, never thrown", () => {
    expect(createFcmApnsSenders({ ...fcm, FCM_SERVICE_ACCOUNT_JSON_BASE64: "!!not base64 json" })).toEqual([]);
    expect(createFcmApnsSenders({ ...fcm, FCM_SERVICE_ACCOUNT_JSON_BASE64: b64('{"client_email":"a@b","private_key":"nope"}') })).toEqual([]);
    expect(createFcmApnsSenders({ ...apns, APNS_PRIVATE_KEY_BASE64: b64("-----BEGIN PRIVATE KEY-----\nbad\n-----END PRIVATE KEY-----") }, { apnsTransport: noNet })).toEqual([]);
    // an RSA key is not valid for ES256
    expect(createFcmApnsSenders({ ...apns, APNS_PRIVATE_KEY_BASE64: b64(rsaPem) }, { apnsTransport: noNet })).toEqual([]);
    // an EC key is not valid for the Google service account
    expect(parseServiceAccount(b64(JSON.stringify({ client_email: "a@b", private_key: ecPem })))).toBeNull();
  });
  it("APNS_ENVIRONMENT picks the host", () => {
    expect(APNS_HOST.production).toBe("https://api.push.apple.com");
    expect(APNS_HOST.development).toBe("https://api.sandbox.push.apple.com");
  });
  it("parseServiceAccount round-trips a real RSA key", () => {
    const p = parseServiceAccount(serviceAccountB64)!;
    expect(createPublicKey(p.key).asymmetricKeyType).toBe("rsa");
  });
});

describe("NativePushNotifier with FCM + APNs", () => {
  const SECRET_MARK = "SENSITIVE-MARKER-xyz";
  async function seed() {
    const repo = new MemoryRepository();
    const user = await repo.createUser({ globalUserId: "gu_1", locale: "fr-CA", displayName: "A" });
    await repo.upsertPushToken({ userId: user.id, platform: "android", kind: "messages", token: "fcm-tok-1", provider: "fcm" });
    await repo.upsertPushToken({ userId: user.id, platform: "ios", kind: "messages", token: "ab".repeat(32), provider: "apns" });
    await repo.upsertPushToken({ userId: user.id, platform: "android", kind: "messages", token: "hms-tok-1", provider: "hms" });
    return { repo, user };
  }
  const log = () => ({ info: vi.fn(), warn: vi.fn() });
  function senders(opts: { fcmStatus?: number; fcmBody?: unknown; apnsStatus?: number; apnsBody?: string } = {}) {
    const f = fakeFetch((c) =>
      c.url === FCM_TOKEN_URL ? res(200, { access_token: "t", expires_in: 3600 }) : res(opts.fcmStatus ?? 200, opts.fcmBody ?? { name: "ok" }),
    );
    const apnsCalls: Parameters<ApnsTransport>[0][] = [];
    const apnsTransport: ApnsTransport = async (r) => {
      apnsCalls.push(r);
      return { status: opts.apnsStatus ?? 200, body: opts.apnsBody ?? "" };
    };
    const list = createFcmApnsSenders(
      { FCM_PROJECT_ID: "mimt-test", FCM_SERVICE_ACCOUNT_JSON_BASE64: serviceAccountB64, APNS_KEY_ID: "K", APNS_TEAM_ID: "T", APNS_BUNDLE_ID: "ca.mimt.app", APNS_PRIVATE_KEY_BASE64: b64(ecPem) },
      { fetchFn: f.fn, apnsTransport },
    );
    return { list, f, apnsCalls };
  }

  it("chooses the sender by token.provider: a text reaches fcm and apns, not hms", async () => {
    const { repo, user } = await seed();
    const s = senders();
    await new NativePushNotifier({ repo, senders: s.list, log: log() }).notify(user.id, "message_received", { from: "@camille" });
    expect(s.f.calls.filter((c) => c.url !== FCM_TOKEN_URL)).toHaveLength(1);
    expect(JSON.parse(String(s.f.calls[1]!.init.body)).message.token).toBe("fcm-tok-1");
    expect(s.apnsCalls).toHaveLength(1);
    expect(s.apnsCalls[0]!.path).toBe(`/3/device/${"ab".repeat(32)}`);
  });

  it("INCOMING CALL POLICY: fcm and apns are never sent an incoming call (Twilio already rings those devices)", async () => {
    const { repo, user } = await seed();
    const s = senders();
    await new NativePushNotifier({ repo, senders: s.list, log: log() }).notify(user.id, "incoming_call", { from: "@camille" });
    expect(s.f.calls).toHaveLength(0);
    expect(s.apnsCalls).toHaveLength(0);
  });

  it("the call policy does not affect hms/adm: they still get their alert next to fcm/apns", async () => {
    const { repo, user } = await seed();
    const s = senders();
    const hms = { provider: "hms" as const, incomingCall: "alert" as const, send: vi.fn(async () => "sent" as const) };
    await new NativePushNotifier({ repo, senders: [...s.list, hms], log: log() }).notify(user.id, "incoming_call", { from: "@camille" });
    expect(hms.send).toHaveBeenCalledTimes(1);
    expect(s.f.calls).toHaveLength(0);
  });

  it("voicemail and AI-receptionist notifications go through (only calls are skipped)", async () => {
    const { repo, user } = await seed();
    const s = senders();
    await new NativePushNotifier({ repo, senders: s.list, log: log() }).notify(user.id, "voicemail_received", { from: "@camille" });
    expect(s.apnsCalls).toHaveLength(1);
    expect(s.apnsCalls[0]!.body).not.toMatch(/transcript|audio/i);
  });

  it("does not erase the device when the FCM project cannot be found", async () => {
    const { repo, user } = await seed();
    const s = senders({ fcmStatus: 404, fcmBody: { error: { status: "NOT_FOUND" } } });
    const l = log();
    await new NativePushNotifier({ repo, senders: s.list, log: l }).notify(user.id, "message_received", {});
    expect(l.info).toHaveBeenCalledWith({ template: "message_received", sent: 1, stale: 0, failed: 1 }, "native push attempted");
    expect((await repo.listPushTokens(user.id)).some((t) => t.token === "fcm-tok-1")).toBe(true);
  });

  it("stale fcm/apns tokens are deleted, other tokens kept", async () => {
    const { repo, user } = await seed();
    const s = senders({ fcmStatus: 404, fcmBody: { error: { status: "NOT_FOUND", details: [{ errorCode: "UNREGISTERED" }] } }, apnsStatus: 410, apnsBody: '{"reason":"Unregistered"}' });
    const l = log();
    await new NativePushNotifier({ repo, senders: s.list, log: l }).notify(user.id, "message_received", { from: "@camille" });
    expect((await repo.listPushTokens(user.id)).map((t) => t.token)).toEqual(["hms-tok-1"]);
    expect(l.info).toHaveBeenCalledWith({ template: "message_received", sent: 0, stale: 2, failed: 0 }, "native push attempted");
  });

  it("a transport that throws never rejects and never leaks secrets, tokens or ids into the logs", async () => {
    const { repo, user } = await seed();
    const boom = new ApnsPushSender(
      { keyId: "K", teamId: "T", bundleId: "ca.mimt.app", privateKey: ec.privateKey },
      async () => {
        throw new Error(`connect failed ${SECRET_MARK} ${"ab".repeat(32)}`);
      },
    );
    const l = log();
    const fcmFail = fakeFetch(() => {
      throw new Error(`network ${SECRET_MARK}`);
    });
    const fcm = new FcmPushSender({ projectId: "mimt-test", clientEmail: "a@b", privateKey: rsa.privateKey }, fcmFail.fn);
    await expect(new NativePushNotifier({ repo, senders: [boom, fcm], log: l }).notify(user.id, "message_received", { from: "@camille" })).resolves.toBeUndefined();
    const logged = JSON.stringify([...l.info.mock.calls, ...l.warn.mock.calls]);
    for (const needle of [SECRET_MARK, "fcm-tok-1", "ab".repeat(32), "camille", user.id, "BEGIN", "mimt-test"]) expect(logged).not.toContain(needle);
    expect(l.info).toHaveBeenCalledWith({ template: "message_received", sent: 0, stale: 0, failed: 2 }, "native push attempted");
    expect((await repo.listPushTokens(user.id)).length).toBe(3);
  });

  it("unconfigured = nothing looked up", async () => {
    const { repo, user } = await seed();
    const spy = vi.spyOn(repo, "listPushTokens");
    await new NativePushNotifier({ repo, senders: createFcmApnsSenders({}), log: log() }).notify(user.id, "message_received", {});
    expect(spy).not.toHaveBeenCalled();
  });
});
