// Second rehearsal layer for the BesoinAvocat voice flow: concurrency, malformed webhook input, tenant isolation.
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

type Method = "GET" | "POST" | "PUT" | "PATCH";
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

describe("rehearsal edges: simultaneous duplicates settle exactly once", () => {
  it("the same terminal status callback fired 8 times at once: one call.completed, one debit", async () => {
    const p = await besoinavocat();
    await inbound("CAcc1");
    await pressOne(p, "CAcc1", "avocat-42", "CAcc1-leg");
    advance(90);
    const rs = await Promise.all(Array.from({ length: 8 }, () => status("CAcc1", "completed", 94)));
    expect(rs.every((r) => r.statusCode < 300)).toBe(true);
    expect(events("call.completed")).toHaveLength(1);
    expect(ctx.repo.partners.ledger.filter((l) => l.reason === "call")).toHaveLength(1);
    expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(100 - (events("call.completed")[0]!.payload.credits as number));
  });

  it("both lawyers pressing 1 at the same instant: a single call.answered", async () => {
    const p = await besoinavocat();
    await inbound("CAcc2");
    await Promise.all([
      pressOne(p, "CAcc2", "avocat-42", "CAcc2-a"),
      pressOne(p, "CAcc2", "avocat-7", "CAcc2-b"),
      pressOne(p, "CAcc2", "avocat-42", "CAcc2-a"),
    ]);
    expect(events("call.answered")).toHaveLength(1);
  });

  it("the same inbound delivered 5 times at once creates one call and one call.ringing", async () => {
    await besoinavocat();
    const rs = await Promise.all(Array.from({ length: 5 }, () => inbound("CAcc3")));
    expect(rs.every((r) => r.statusCode === 200 && /<Dial\b/.test(r.body))).toBe(true);
    expect(events("call.ringing")).toHaveLength(1);
    expect(ctx.repo.partners.calls).toHaveLength(1);
  });
});

describe("rehearsal edges: malformed webhook input never creates, bills or crashes", () => {
  it("empty, oversized or odd fields on signed requests answer without a 5xx and record nothing", async () => {
    await besoinavocat();
    const before = snapshot();
    const weird: Array<[string, Record<string, string>]> = [
      [INBOUND, {}],
      [INBOUND, { CallSid: "", From: CALLER, To: DID }],
      [INBOUND, { CallSid: "CAx", From: "", To: "" }],
      [STATUS, {}],
      [STATUS, { CallSid: "CAnone", CallStatus: "bogus-status", CallDuration: "-5" }],
      [STATUS, { CallSid: "CAnone", CallStatus: "completed", CallDuration: "NaN" }],
    ];
    for (const [url, fields] of weird) {
      const r = await twilioPost(ctx, url, fields);
      expect(r.statusCode, `${url} ${JSON.stringify(fields).slice(0, 60)}`).toBeLessThan(500);
    }
    expect(snapshot()).toEqual(before);
    // A very long but validly signed CallSid is a legitimate (if odd) call: it is served, never a 5xx.
    expect((await inbound("CAx".padEnd(5000, "x"))).statusCode).toBeLessThan(500);
  });

  it("a negative or absurd CallDuration can never produce a negative or runaway charge", async () => {
    const p = await besoinavocat();
    await inbound("CAdur");
    await pressOne(p, "CAdur", "avocat-42", "CAdur-leg");
    await status("CAdur", "completed", -300);
    const row = await ctx.repo.partners.getCallBySid("CAdur");
    expect(row!.creditsCharged).toBeGreaterThanOrEqual(0);
    expect(row!.creditsCharged).toBeLessThanOrEqual(100);
    expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBeLessThanOrEqual(100);
    expect(ctx.repo.partners.ledger.every((l) => l.balanceAfter >= 0)).toBe(true);
  });
});

describe("rehearsal edges: nothing leaks and tenants stay apart", () => {
  it("TwiML and error bodies never contain a key, secret or Twilio token", async () => {
    const p = await besoinavocat();
    const outs = [
      (await inbound("CAleak")).body,
      (await twilioPost(ctx, INBOUND, { CallSid: "CAleak2", From: CALLER, To: DID }, "forged")).body,
      (await status("CAleak", "completed", 30)).body,
      (await pressOne(p, "CAleak", "avocat-7", "CAleak-leg")).body,
    ].join("\n");
    expect(outs).not.toMatch(new RegExp(`${p.secret}|mimt_pk_|whsec_|test-twilio-auth-token`));
  });

  it("a call to another business number never reaches or bills the partner", async () => {
    const p = await besoinavocat();
    const other = await makeBusiness(ctx, { plan: "business_pro", did: "+14385550888" });
    const before = snapshot();
    const r = await inbound("CAother", other.didNumber.e164);
    expect(r.statusCode).toBe(200);
    await status("CAother", "completed", 120);
    expect(snapshot()).toEqual(before);
    expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(100);
  });
});
