// Fourth rehearsal layer for the BesoinAvocat voice flow: who is actually dialed (strategy, availability, deactivation, 9-1-1).
// Same rules as partnerRehearsal.test.ts: in process, nothing real is called, no secret.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BASE_URL, fakeTwilio, makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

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

const numbers = (twiml: string) => [...twiml.matchAll(/<Number\b[^>]*>([^<]+)<\/Number>/g)].map((m) => m[1]!);
const hunt = (p: Partner, body: Record<string, unknown>) =>
  api("PUT", "/v1/partner/hunt-groups/trouver-un-avocat", p.h, { name: "Trouver un avocat", members: ["avocat-42", "avocat-7"], strategy: "simultaneous", ringTimeoutS: 25, did: p.didNumber.e164, ...body });

describe("routing rehearsal: who is dialed", () => {
  it("simultaneous rings both lawyers in one <Dial>; sequential rings them one after the other in the declared order", async () => {
    const p = await besoinavocat();
    const simul = await inbound("CAr1");
    expect(simul.body.match(/<Dial\b/g)).toHaveLength(1);
    expect(numbers(simul.body).sort()).toEqual(["+15145550107", "+15145550142"]);

    expect((await hunt(p, { strategy: "sequential", members: ["avocat-7", "avocat-42"] })).statusCode).toBeLessThan(300);
    const first = await inbound("CAr2");
    expect(first.statusCode).toBe(200);
    // Only the first declared lawyer rings; the next hop is the <Dial action> callback, not a second simultaneous ring.
    expect(numbers(first.body)).toEqual(["+15145550107"]);
    const action = /action="([^"]+)"/.exec(first.body)![1]!.replace(/&amp;/g, "&");
    expect(action.startsWith(`${BASE_URL}/webhooks/twilio/pbx/dial-result?`)).toBe(true);
    // Nobody answered: Twilio posts the result, the next lawyer rings, then the chain ends cleanly.
    const second = await twilioPost(ctx, action.slice(BASE_URL.length), { CallSid: "CAr2", DialCallStatus: "no-answer" });
    expect(second.statusCode).toBe(200);
    expect(numbers(second.body)).toEqual(["+15145550142"]);
    const nextAction = /action="([^"]+)"/.exec(second.body)?.[1]?.replace(/&amp;/g, "&");
    if (nextAction) {
      const last = await twilioPost(ctx, nextAction.slice(BASE_URL.length), { CallSid: "CAr2", DialCallStatus: "no-answer" });
      expect(last.statusCode).toBe(200);
      expect(last.body).toMatch(/^<\?xml[^>]*\?><Response>/);
      expect(numbers(last.body)).not.toContain("+15145550107");
    }
  });

  it("a lawyer set offline or deactivated is not dialed; the other still is", async () => {
    const p = await besoinavocat();
    expect((await api("PUT", "/v1/partner/members/avocat-42/availability", p.h, { status: "offline" })).statusCode).toBe(200);
    expect(numbers((await inbound("CAr3")).body)).toEqual(["+15145550107"]);
    expect((await api("DELETE", "/v1/partner/members/avocat-7", p.h)).statusCode).toBeLessThan(300);
    const none = await inbound("CAr4");
    expect(none.statusCode).toBe(200);
    expect(numbers(none.body)).toEqual([]);
    expect(none.body).toMatch(/^<\?xml[^>]*\?><Response>/);
  });

  it("nobody reachable: the caller gets valid TwiML (never a 5xx or silence), the call is recorded, nothing is billed", async () => {
    const p = await besoinavocat();
    await api("PUT", "/v1/partner/members/avocat-42/availability", p.h, { status: "offline" });
    await api("PUT", "/v1/partner/members/avocat-7/availability", p.h, { status: "offline" });
    const r = await inbound("CAr5");
    expect(r.statusCode).toBe(200);
    expect(r.headers["content-type"]).toMatch(/xml/);
    expect(numbers(r.body)).toEqual([]);
    await status("CAr5", "completed", 12);
    expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(100);
    expect(ctx.repo.partners.ledger.filter((l) => l.reason === "call")).toHaveLength(0);
    // The lawyers come back: the very next call rings them again (no sticky state).
    await api("PUT", "/v1/partner/members/avocat-42/availability", p.h, { status: "available" });
    expect(numbers((await inbound("CAr6")).body)).toEqual(["+15145550142"]);
  });

  it("the ring timeout is clamped by the API (5–120 s) and shows up in the TwiML", async () => {
    const p = await besoinavocat();
    expect((await hunt(p, { ringTimeoutS: 4 })).statusCode).toBe(400);
    expect((await hunt(p, { ringTimeoutS: 121 })).statusCode).toBe(400);
    expect((await hunt(p, { ringTimeoutS: 5 })).statusCode).toBeLessThan(300);
    expect((await inbound("CAr7")).body).toContain('timeout="5"');
    expect((await hunt(p, { ringTimeoutS: 120 })).statusCode).toBeLessThan(300);
    expect((await inbound("CAr8")).body).toContain('timeout="120"');
  });
});

describe("routing rehearsal: 9-1-1 and unsafe numbers can never become a ring target", () => {
  it.each(["+1911", "911", "+19115550100", "+15145550911"])("a member phone %s is either refused or never dialed as an emergency number", async (phone) => {
    const p = await besoinavocat();
    const put = await api("PUT", "/v1/partner/members/avocat-911", p.h, { name: "Test", phone });
    if (put.statusCode >= 400) {
      expect(put.statusCode).toBeLessThan(500);
      return;
    }
    await hunt(p, { members: ["avocat-911"] });
    const r = await inbound("CAe911");
    expect(r.statusCode).toBe(200);
    for (const n of numbers(r.body)) expect(/^\+?1?911$/.test(n.replace(/\D/g, "").replace(/^1(?=911$)/, ""))).toBe(false);
  });

  it("a malformed lawyer phone is refused with a 4xx and creates nothing", async () => {
    const p = await besoinavocat();
    const before = (await ctx.repo.partners.listMembers(p.partnerId)).length;
    for (const phone of ["", "abc", "+1", "5145550142; rm -rf", "<Number>+1911</Number>"]) {
      const r = await api("PUT", "/v1/partner/members/avocat-bad", p.h, { name: "X", phone });
      expect(r.statusCode, phone).toBeGreaterThanOrEqual(400);
      expect(r.statusCode, phone).toBeLessThan(500);
    }
    expect((await ctx.repo.partners.listMembers(p.partnerId)).length).toBe(before);
  });

  it("a lawyer name with markup cannot inject TwiML", async () => {
    const p = await besoinavocat();
    await api("PUT", "/v1/partner/members/avocat-42", p.h, { name: "Me </Say><Dial>+19005550100</Dial>", phone: "+15145550142" });
    const r = await inbound("CAr9");
    expect(r.body).not.toContain("+19005550100");
    expect(r.body.match(/<Dial\b/g)).toHaveLength(1);
  });
});
