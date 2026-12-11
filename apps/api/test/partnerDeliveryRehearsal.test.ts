// Sixth rehearsal layer for the BesoinAvocat voice flow: delivery of call events to a slow, failing or hostile portal.
// Same rules as partnerRehearsal.test.ts: in process, nothing real is called, no secret.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { deliverPartnerWebhooks, WEBHOOK_MAX_ATTEMPTS } from "../src/services/partners.js";
import { BASE_URL, fakeTwilio, makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

const silentLog = { warn: () => undefined, error: () => undefined };
const DID = "+18553286228";
const CALLER = "+14385550199";

let ctx: Ctx;
let now: Date;
beforeEach(async () => {
  now = new Date("2026-12-10T15:00:00Z");
  ctx = await setup({ twilio: fakeTwilio(), config: { PARTNERS: "on", PARTNER_CREDIT_PER_MINUTE: "2" }, now: () => now });
});
afterEach(() => ctx.app.close());

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
const api = (method: Method, url: string, headers: Record<string, string> = {}, payload?: unknown) =>
  ctx.app.inject({ method, url, headers, ...(payload !== undefined ? { payload: payload as object } : {}) });
const bearer = (key: string) => ({ authorization: `Bearer ${key}` });
const advance = (s: number) => (now = new Date(now.getTime() + s * 1000));

/** besoinavocat: a business-pro partner with an https webhook, two lawyers on a simultaneous hunt group routed on the DID. */
async function besoinavocat(opts: { did?: string; credits?: number } = {}) {
  const biz = await makeBusiness(ctx, { plan: "business_pro", did: opts.did ?? DID });
  const admin = await makeUser(ctx);
  ctx.deps.config.CATALOG_ADMIN_USER_IDS.push(admin.user.id);
  const created = await api("POST", "/v1/admin/partners", admin.auth, { businessId: biz.business.id, slug: "besoinavocat" });
  expect(created.statusCode).toBe(201);
  const partnerId = created.json().id as string;
  const key = (await api("POST", `/v1/admin/partners/${partnerId}/keys`, admin.auth, { label: "rehearsal" })).json().key as string;
  const hook = await api("PUT", `/v1/admin/partners/${partnerId}/webhook`, admin.auth, { url: "https://portail.besoinavocat.test/api/mimt/webhook" });
  const secret = hook.json().secret as string;
  const h = bearer(key);
  expect((await api("PUT", "/v1/partner/members/avocat-42", h, { name: "Me Tremblay", phone: "+15145550142", language: "fr" })).statusCode).toBe(201);
  expect((await api("PUT", "/v1/partner/members/avocat-7", h, { name: "Me Roy", phone: "+15145550107" })).statusCode).toBe(201);
  const hunt = await api("PUT", "/v1/partner/hunt-groups/trouver-un-avocat", h, {
    name: "Trouver un avocat",
    members: ["avocat-42", "avocat-7"],
    strategy: "simultaneous",
    ringTimeoutS: 25,
    did: biz.didNumber.e164,
  });
  expect(hunt.statusCode).toBe(201);
  const credits = opts.credits ?? 100;
  if (credits > 0) expect((await api("POST", `/v1/admin/partners/${partnerId}/credits`, admin.auth, { credits, idempotencyKey: "rehearsal-topup-0001" })).statusCode).toBeLessThan(300);
  return { ...biz, admin, partnerId, h, secret };
}
type Partner = Awaited<ReturnType<typeof besoinavocat>>;

const INBOUND = "/webhooks/twilio/voice/inbound";
const STATUS = "/webhooks/twilio/voice/status";
const inbound = (sid: string, to = DID) => twilioPost(ctx, INBOUND, { CallSid: sid, From: CALLER, To: to });
const status = (sid: string, callStatus: string, duration?: number, extra: Record<string, string> = {}) =>
  twilioPost(ctx, STATUS, { CallSid: sid, CallStatus: callStatus, ...(duration === undefined ? {} : { CallDuration: String(duration) }), ...extra });
const extOf = async (p: Partner, externalId: string) => (await ctx.repo.partners.getMember(p.partnerId, externalId))!.extensionId;
const legPath = async (p: Partner, kind: "leg" | "whisper-input", externalId: string) =>
  `/webhooks/twilio/pbx/${kind}?b=${p.business.id}&x=${await extOf(p, externalId)}`;
const pressOne = async (p: Partner, parent: string, externalId: string, leg: string, digits = "1") =>
  twilioPost(ctx, await legPath(p, "whisper-input", externalId), { CallSid: leg, ParentCallSid: parent, Digits: digits });
const legDone = async (p: Partner, parent: string, externalId: string, leg: string, duration: number) =>
  twilioPost(ctx, await legPath(p, "leg", externalId), { CallSid: leg, ParentCallSid: parent, CallStatus: "completed", CallDuration: String(duration) });

const events = (type?: string) => ctx.repo.partners.events.filter((e) => !type || e.eventType === type);
const snapshot = () => ({
  calls: ctx.repo.partners.calls.length,
  events: ctx.repo.partners.events.length,
  ledger: ctx.repo.partners.ledger.length,
  balances: ctx.repo.partners.partners.map((x) => x.creditBalance),
  audit: ctx.repo.auditLog.length,
});

type Sent = { url: string; init: RequestInit };
function receiver(script: Array<number | Error>) {
  const sent: Sent[] = [];
  const queue = [...script];
  const impl = (async (url: string, init: RequestInit) => {
    sent.push({ url, init });
    const next = queue.shift() ?? 204;
    if (next instanceof Error) throw next;
    return new Response(null, { status: next });
  }) as unknown as typeof fetch;
  return { sent, impl };
}
const drain = (impl: typeof fetch) => deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl: impl });
const ev = () => ctx.repo.partners.events;

describe("delivery rehearsal: a slow, failing or hostile portal", () => {
  it("backoff is 30 s, 60 s, 120 s … capped at 4 h; nothing is sent early; the 10th failure is final", async () => {
    await besoinavocat();
    await inbound("CAd1");
    const first = receiver([]);
    // Not due yet is impossible for a fresh event; fail it once and check the schedule from there.
    expect(await drain(receiver([500]).impl)).toEqual({ delivered: 0, failed: 1 });
    let expectedWaitS = 30;
    for (let attempt = 1; attempt < WEBHOOK_MAX_ATTEMPTS; attempt++) {
      const e = ev()[0]!;
      expect(e.attempts).toBe(attempt);
      expect(e.nextAttemptAt!.getTime() - now.getTime()).toBe(Math.min(expectedWaitS, 4 * 3600) * 1000);
      advance(Math.min(expectedWaitS, 4 * 3600) - 1);
      expect(await drain(first.impl)).toEqual({ delivered: 0, failed: 0 }); // 1 s too early: not sent
      advance(1);
      expect(await drain(receiver([500]).impl)).toEqual({ delivered: 0, failed: 1 });
      expectedWaitS *= 2;
    }
    expect(first.sent).toHaveLength(0);
    expect(ev()[0]).toMatchObject({ attempts: WEBHOOK_MAX_ATTEMPTS, nextAttemptAt: null, deliveredAt: null });
    advance(24 * 3600);
    const after = receiver([]);
    expect(await drain(after.impl)).toEqual({ delivered: 0, failed: 0 });
    expect(after.sent).toHaveLength(0); // dead stays dead
  });

  it("every request is a bounded, signed POST with no redirect following and nothing secret in the URL or body", async () => {
    const p = await besoinavocat();
    await inbound("CAd2");
    const rx = receiver([]);
    await drain(rx.impl);
    expect(rx.sent).toHaveLength(1);
    const { url, init } = rx.sent[0]!;
    expect(url).toBe("https://portail.besoinavocat.test/api/mimt/webhook");
    expect(init.method).toBe("POST");
    expect(init.redirect).toBe("manual");
    expect(init.signal).toBeInstanceOf(AbortSignal);
    const h = init.headers as Record<string, string>;
    expect(h["content-type"]).toBe("application/json");
    expect(h["user-agent"]).toBe("MIMT-Connect/1");
    const body = JSON.parse(init.body as string) as { id: string; type: string };
    expect(h["x-mimt-event"]).toBe(body.type);
    expect(h["x-mimt-delivery"]).toBe(body.id);
    expect(h["x-mimt-signature"]).toMatch(/^t=\d+,v1=[0-9a-f]{64}$/);
    expect(JSON.stringify(h)).not.toContain(p.secret);
    expect(init.body as string).not.toContain(p.secret);
    expect(url).not.toMatch(/whsec_|mimt_pk_|[?&](key|token|secret)=/i);
  });

  it("a timeout, a reset and a 5xx are each a recorded failure that never carries the secret or the signature", async () => {
    const p = await besoinavocat();
    for (const [i, outcome] of ([new DOMException("The operation was aborted due to timeout", "TimeoutError"), new Error("ECONNRESET"), 503] as const).entries()) {
      await inbound(`CAd3-${i}`);
      await drain(receiver([outcome]).impl);
    }
    expect(ev().length).toBe(3);
    for (const e of ev()) {
      expect(e.attempts).toBe(1);
      expect(e.deliveredAt).toBeNull();
      expect(e.nextAttemptAt).not.toBeNull();
      expect(e.lastError ?? "").not.toMatch(new RegExp(`${p.secret}|v1=[0-9a-f]{64}|whsec_`));
    }
  });

  it("one failing event does not stop the others in the same tick; the retry arrives later; creation order is kept", async () => {
    const p = await besoinavocat();
    await inbound("CAd4"); // call.ringing
    advance(1);
    await pressOne(p, "CAd4", "avocat-7", "CAd4-leg"); // call.answered
    advance(60);
    await status("CAd4", "completed", 62); // call.completed
    const created = [...ev()].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
    expect(created.map((e) => e.eventType)).toEqual(["call.ringing", "call.answered", "call.completed"]);

    const rx = receiver([500]); // the first send fails, the next two succeed
    expect(await drain(rx.impl)).toEqual({ delivered: 2, failed: 1 });
    const ids = (r: { sent: Sent[] }) => r.sent.map((x) => (JSON.parse(x.init.body as string) as { id: string }).id);
    expect(ids(rx)).toEqual(created.map((e) => e.id)); // tried in creation order
    expect(ev().filter((e) => e.deliveredAt === null).map((e) => e.eventType)).toEqual(["call.ringing"]);

    advance(31);
    const rx2 = receiver([]);
    expect(await drain(rx2.impl)).toEqual({ delivered: 1, failed: 0 });
    expect(ids(rx2)).toEqual([created[0]!.id]); // same id as the first attempt: the portal can dedup
    expect(ev().every((e) => e.deliveredAt !== null)).toBe(true);
  });
});
