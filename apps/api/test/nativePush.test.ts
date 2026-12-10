import { describe, expect, it, vi } from "vitest";
import { MemoryRepository } from "../src/repo/memory.js";
import {
  ADM_TOKEN_URL, AdmPushSender, admSendUrl, CompositeNotifier, createNativePushSenders, HMS_TOKEN_URL, HmsPushSender, hmsSendUrl,
  nativeMessage, NativePushNotifier, type FetchLike, type NativePushSender,
} from "../src/services/nativePush.js";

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
const SECRET = "s3cr3t-value-DO-NOT-LEAK";

describe("nativeMessage (what a Huawei/Amazon lock screen may show)", () => {
  it("incoming call is urgent, French first, handle/number only, never a user id or text", () => {
    const m = msgOf("incoming_call", { from: "@camille", text: "secret", userId: "u-123" });
    expect(m).toMatchObject({ title: "Appel entrant", urgent: true, ttlSeconds: 60, url: "/appels" });
    expect(m.body).toBe("@camille · Touchez pour ouvrir MIMT.");
    expect(JSON.stringify(m)).not.toMatch(/secret|u-123/);
    expect(nativeMessage("incoming_call", { from: "client:abc" }, "en-CA")!.body).toBe("Tap to open MIMT.");
  });
  it("a text notification is not urgent and carries the sender only", () => {
    const m = msgOf("message_received", { from: "+15145550123", text: "mot de passe 1234" });
    expect(m.urgent).toBe(false);
    expect(m.body).toBe("De +15145550123");
    expect(JSON.stringify(m)).not.toContain("1234");
  });
});

describe("HmsPushSender", () => {
  const cfg = { appId: "1234567", appSecret: SECRET };
  const ok = (c: Call, n: number) => (c.url === HMS_TOKEN_URL ? res(200, { access_token: `tok${n}`, expires_in: 3600 }) : res(200, { code: "80000000", msg: "Success" }));

  it("gets an OAuth token, then sends a high-priority notification that opens the app (ids only)", async () => {
    const f = fakeFetch(ok);
    const out = await new HmsPushSender(cfg, f.fn).send("hms-device-token", msgOf("incoming_call", { from: "@camille" }));
    expect(out).toBe("sent");
    expect(f.calls[0]!.url).toBe("https://oauth-login.cloud.huawei.com/oauth2/v3/token");
    expect(String(f.calls[0]!.init.body)).toContain("grant_type=client_credentials");
    expect(f.calls[1]!.url).toBe("https://push-api.cloud.huawei.com/v1/1234567/messages:send");
    expect((f.calls[1]!.init.headers as Record<string, string>).authorization).toBe("Bearer tok1");
    const sent = JSON.parse(String(f.calls[1]!.init.body));
    expect(sent.message.token).toEqual(["hms-device-token"]);
    expect(sent.message.android).toMatchObject({ urgency: "HIGH", ttl: "60s", notification: { importance: "HIGH", click_action: { type: 3 } } });
    expect(sent.message.notification.title).toBe("Appel entrant");
    expect(JSON.parse(sent.message.data)).toEqual({ template: "incoming_call", url: "/appels", tag: "call" });
    expect(JSON.stringify(sent)).not.toContain(SECRET);
  });

  it("normal priority for non-call notifications; caches the OAuth token", async () => {
    const f = fakeFetch(ok);
    const s = new HmsPushSender(cfg, f.fn, () => 0);
    await s.send("a-token-1", msgOf("message_received", { from: "@a" }));
    await s.send("a-token-2", msgOf("message_received", { from: "@a" }));
    expect(f.calls.filter((c) => c.url === HMS_TOKEN_URL)).toHaveLength(1);
    expect(JSON.parse(String(f.calls[1]!.init.body)).message.android.urgency).toBe("NORMAL");
  });

  it("reports an unregistered token as stale and refreshes an expired OAuth token once", async () => {
    expect(await new HmsPushSender(cfg, fakeFetch((c, n) => (c.url === HMS_TOKEN_URL ? res(200, { access_token: "t", expires_in: 3600 }) : res(400, { code: "80300007" }))).fn).send("x-token-xx", msgOf("incoming_call", { from: "@a" }))).toBe("stale");
    let sends = 0;
    const f = fakeFetch((c, n) => {
      if (c.url === HMS_TOKEN_URL) return res(200, { access_token: `t${n}`, expires_in: 3600 });
      return ++sends === 1 ? res(401, { code: "80200003" }) : res(200, { code: "80000000" });
    });
    expect(await new HmsPushSender(cfg, f.fn).send("x-token-xx", msgOf("incoming_call", { from: "@a" }))).toBe("sent");
    expect(f.calls.filter((c) => c.url === HMS_TOKEN_URL)).toHaveLength(2);
  });

  it("fails (does not throw an auth loop) when OAuth is refused or sends keep failing", async () => {
    expect(await new HmsPushSender(cfg, fakeFetch(() => res(401, { error: "invalid_client" })).fn).send("x-token-xx", msgOf("incoming_call", { from: "@a" }))).toBe("failed");
    const always401 = fakeFetch((c) => (c.url === HMS_TOKEN_URL ? res(200, { access_token: "t", expires_in: 3600 }) : res(401, { code: "80200003" })));
    expect(await new HmsPushSender(cfg, always401.fn).send("x-token-xx", msgOf("incoming_call", { from: "@a" }))).toBe("failed");
    expect(always401.calls.filter((c) => c.url !== HMS_TOKEN_URL)).toHaveLength(2);
  });

  it("every request carries a timeout signal", async () => {
    const f = fakeFetch(ok);
    await new HmsPushSender(cfg, f.fn).send("x-token-xx", msgOf("incoming_call", { from: "@a" }));
    expect(f.calls.every((c) => c.init.signal instanceof AbortSignal)).toBe(true);
    const hang: FetchLike = (_u, init) => new Promise((_r, rej) => init.signal!.addEventListener("abort", () => rej(new Error("aborted"))));
    await expect(new HmsPushSender(cfg, hang, Date.now, 20).send("x-token-xx", msgOf("incoming_call", { from: "@a" }))).resolves.toBe("failed");
  });
});

describe("AdmPushSender", () => {
  const cfg = { clientId: "amzn1.application-oa2-client.x", clientSecret: SECRET };
  const ok = (c: Call) => (c.url === ADM_TOKEN_URL ? res(200, { access_token: "atok", expires_in: 3600 }) : res(200, { registrationID: "r" }));

  it("gets a messaging:push token, then sends a data message with the ADM headers", async () => {
    const f = fakeFetch(ok);
    const out = await new AdmPushSender(cfg, f.fn).send("amzn1.adm-registration.v3.AB/c", msgOf("incoming_call", { from: "@camille" }));
    expect(out).toBe("sent");
    expect(f.calls[0]!.url).toBe("https://api.amazon.com/auth/O2/token");
    expect(String(f.calls[0]!.init.body)).toContain("scope=messaging%3Apush");
    expect(f.calls[1]!.url).toBe("https://api.amazon.com/messaging/registrations/amzn1.adm-registration.v3.AB%2Fc/messages");
    const h = f.calls[1]!.init.headers as Record<string, string>;
    expect(h).toMatchObject({ authorization: "Bearer atok", "x-amzn-type-version": "com.amazon.device.messaging.ADMMessage@1.0", "x-amzn-accept-type": "com.amazon.device.messaging.ADMSendResult@1.0" });
    const sent = JSON.parse(String(f.calls[1]!.init.body));
    expect(sent).toMatchObject({ expiresAfter: 60, consolidationKey: "call", data: { template: "incoming_call", title: "Appel entrant", urgent: "1", url: "/appels" } });
    expect(Object.values(sent.data).every((v) => typeof v === "string")).toBe(true);
    expect(JSON.stringify(sent)).not.toContain(SECRET);
  });

  it("only removes unregistered ADM devices and retries a 401 once", async () => {
    const m = msgOf("message_received", { from: "@a" });
    const status = (s: number, b: unknown) => fakeFetch((c) => (c.url === ADM_TOKEN_URL ? res(200, { access_token: "t", expires_in: 3600 }) : res(s, b)));
    expect(await new AdmPushSender(cfg, status(400, { reason: "Unregistered" }).fn).send("reg-1", m)).toBe("stale");
    expect(await new AdmPushSender(cfg, status(400, { reason: "InvalidRegistrationId" }).fn).send("reg-1", m)).toBe("failed");
    expect(await new AdmPushSender(cfg, status(404, {}).fn).send("reg-1", m)).toBe("failed");
    expect(await new AdmPushSender(cfg, status(429, { reason: "MaxRateExceeded" }).fn).send("reg-1", m)).toBe("failed");
    expect(await new AdmPushSender(cfg, status(500, {}).fn).send("reg-1", m)).toBe("failed");
    const f = status(401, {});
    expect(await new AdmPushSender(cfg, f.fn).send("reg-1", m)).toBe("failed");
    expect(f.calls.filter((c) => c.url === ADM_TOKEN_URL)).toHaveLength(2);
  });
});

describe("createNativePushSenders (optional env)", () => {
  it("is empty without credentials and needs BOTH values per provider", () => {
    expect(createNativePushSenders({})).toEqual([]);
    expect(createNativePushSenders({ HMS_PUSH_APP_ID: "1" })).toEqual([]);
    expect(createNativePushSenders({ ADM_CLIENT_SECRET: "x" })).toEqual([]);
    expect(createNativePushSenders({ HMS_PUSH_APP_ID: "1", HMS_PUSH_APP_SECRET: "s", ADM_CLIENT_ID: "c", ADM_CLIENT_SECRET: "s" }).map((s) => s.provider)).toEqual(["hms", "adm"]);
  });
  it("urls are the documented endpoints", () => {
    expect(hmsSendUrl("9")).toBe("https://push-api.cloud.huawei.com/v1/9/messages:send");
    expect(admSendUrl("r")).toBe("https://api.amazon.com/messaging/registrations/r/messages");
  });
});

describe("NativePushNotifier", () => {
  async function seed() {
    const repo = new MemoryRepository();
    const user = await repo.createUser({ globalUserId: "gu_1", locale: "fr-CA", displayName: "A" });
    for (const [token, provider] of [["hms-tok-1", "hms"], ["adm-reg-1", "adm"], ["fcm-tok-1", "fcm"]] as const) {
      await repo.upsertPushToken({ userId: user.id, platform: "android", kind: "messages", token, provider });
    }
    await repo.upsertPushToken({ userId: user.id, platform: "ios", kind: "messages", token: "a".repeat(64) });
    return { repo, user };
  }
  const log = () => ({ info: vi.fn(), warn: vi.fn() });
  const sender = (provider: "hms" | "adm", outcome: "sent" | "stale" | "failed" | "throw") => {
    const send = vi.fn(async () => {
      if (outcome === "throw") throw new Error(`boom ${SECRET}`);
      return outcome;
    });
    return { provider, send } as NativePushSender & { send: ReturnType<typeof vi.fn> };
  };

  it("sends only to hms/adm tokens of that user, with the incoming-call message", async () => {
    const { repo, user } = await seed();
    const hms = sender("hms", "sent");
    const adm = sender("adm", "sent");
    await new NativePushNotifier({ repo, senders: [hms, adm], log: log() }).notify(user.id, "incoming_call", { from: "@camille" });
    expect(hms.send).toHaveBeenCalledTimes(1);
    expect(hms.send.mock.calls[0]![0]).toBe("hms-tok-1");
    expect(hms.send.mock.calls[0]![1]).toMatchObject({ urgent: true, title: "Appel entrant" });
    expect(adm.send.mock.calls[0]![0]).toBe("adm-reg-1");
  });

  it("with no provider configured nothing is sent and nothing is looked up", async () => {
    const { repo, user } = await seed();
    const spy = vi.spyOn(repo, "listPushTokens");
    await new NativePushNotifier({ repo, senders: [], log: log() }).notify(user.id, "incoming_call", { from: "@camille" });
    expect(spy).not.toHaveBeenCalled();
  });

  it("only the configured provider is used", async () => {
    const { repo, user } = await seed();
    const hms = sender("hms", "sent");
    await new NativePushNotifier({ repo, senders: [hms], log: log() }).notify(user.id, "message_received", { from: "@a" });
    expect(hms.send).toHaveBeenCalledTimes(1);
  });

  it("deletes a stale token (and only that one); a failure or a throw keeps the token and never rejects", async () => {
    const { repo, user } = await seed();
    const l = log();
    await new NativePushNotifier({ repo, senders: [sender("hms", "stale"), sender("adm", "throw")], log: l }).notify(user.id, "incoming_call", { from: "@camille" });
    expect((await repo.listPushTokens(user.id)).map((t) => t.token).sort()).toEqual(["a".repeat(64), "adm-reg-1", "fcm-tok-1"]);
    expect(l.info).toHaveBeenCalledWith({ template: "incoming_call", sent: 0, stale: 1, failed: 1 }, "native push attempted");
  });

  it("keeps the ADM registration if a proxy returns an HTML 404", async () => {
    const { repo, user } = await seed();
    const f = fakeFetch((c) => c.url === ADM_TOKEN_URL
      ? res(200, { access_token: "t", expires_in: 3600 })
      : new Response("<html>Not found</html>", { status: 404 }));
    const adm = new AdmPushSender({ clientId: "app", clientSecret: SECRET }, f.fn);
    const l = log();
    await new NativePushNotifier({ repo, senders: [adm], log: l }).notify(user.id, "message_received", {});
    expect(l.info).toHaveBeenCalledWith({ template: "message_received", sent: 0, stale: 0, failed: 1 }, "native push attempted");
    expect((await repo.listPushTokens(user.id)).some((t) => t.token === "adm-reg-1")).toBe(true);
  });

  it("keeps a fresh registration when the previous delivery reports stale after a transfer", async () => {
    const { repo, user } = await seed();
    const other = await repo.createUser({ globalUserId: "gu_2", locale: "en-CA", displayName: "B" });
    const hms = sender("hms", "stale");
    hms.send.mockImplementationOnce(async (token: string) => {
      await repo.upsertPushToken({ userId: other.id, platform: "android", kind: "messages", token, provider: "fcm" });
      return "stale" as const;
    });
    const l = log();
    await new NativePushNotifier({ repo, senders: [hms], log: l }).notify(user.id, "message_received", {});
    expect(l.info).toHaveBeenCalledWith({ template: "message_received", sent: 0, stale: 1, failed: 0 }, "native push attempted");
    expect(await repo.listPushTokens(other.id)).toEqual([expect.objectContaining({ token: "hms-tok-1", provider: "fcm" })]);
  });

  it("never logs tokens, secrets, caller ids or error text", async () => {
    const { repo, user } = await seed();
    const l = log();
    await new NativePushNotifier({ repo, senders: [sender("hms", "throw"), sender("adm", "sent")], log: l }).notify(user.id, "incoming_call", { from: "@camille" });
    const logged = JSON.stringify([...l.info.mock.calls, ...l.warn.mock.calls]);
    for (const needle of [SECRET, "hms-tok-1", "adm-reg-1", "camille", user.id]) expect(logged).not.toContain(needle);
  });

  it("a repository failure is swallowed (a call must still ring)", async () => {
    const { repo, user } = await seed();
    vi.spyOn(repo, "listPushTokens").mockRejectedValue(new Error("db down"));
    await expect(new NativePushNotifier({ repo, senders: [sender("hms", "sent")], log: log() }).notify(user.id, "incoming_call", { from: "@a" })).resolves.toBeUndefined();
  });
});

describe("CompositeNotifier", () => {
  it("runs every notifier even if one rejects, then rethrows the first rejection", async () => {
    const ran: string[] = [];
    const bad = { notify: async () => { ran.push("bad"); throw new Error("web push down"); } };
    const good = { notify: async () => void ran.push("good") };
    await expect(new CompositeNotifier([bad, good]).notify("u", "incoming_call", {})).rejects.toThrow("web push down");
    expect(ran).toEqual(["bad", "good"]);
    await expect(new CompositeNotifier([good, good]).notify("u", "incoming_call", {})).resolves.toBeUndefined();
  });
});
