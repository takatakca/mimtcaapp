// Fifth rehearsal layer for the BesoinAvocat voice flow: what the CALLER experiences when the lawyers do not answer.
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

const dialResultPath = (twiml: string) => /action="([^"]+dial-result[^"]+)"/.exec(twiml)![1]!.replace(/&amp;/g, "&").slice(BASE_URL.length);
const dialResult = (path: string, st: string, sid: string) => twilioPost(ctx, path, { CallSid: sid, DialCallStatus: st });

describe("caller rehearsal: nobody answers", () => {
  it.each(["no-answer", "busy", "failed", "canceled", "something-new"])("DialCallStatus=%s → French-first bilingual voicemail with a bounded recording, never a 5xx or silence", async (st) => {
    const p = await besoinavocat();
    const path = dialResultPath((await inbound("CAn1")).body);
    const r = await dialResult(path, st, "CAn1");
    expect(r.statusCode).toBe(200);
    expect(r.headers["content-type"]).toMatch(/xml/);
    const fr = r.body.indexOf('language="fr-CA"');
    const en = r.body.indexOf('language="en-CA"');
    expect(fr).toBeGreaterThan(-1);
    expect(en).toBeGreaterThan(fr); // French first
    expect(r.body).toMatch(/<Record\b[^>]*maxLength="(\d+)"/);
    expect(Number(/maxLength="(\d+)"/.exec(r.body)![1])).toBeLessThanOrEqual(300);
    expect(r.body).toContain('playBeep="true"');
    expect(r.body).toContain(p.business.id);
    expect(r.body).not.toMatch(/whsec_|mimt_pk_|AuthToken/);
  });

  it.each(["completed", "answered"])("DialCallStatus=%s → hang up, no voicemail", async (st) => {
    await besoinavocat();
    const path = dialResultPath((await inbound("CAn2")).body);
    const r = await dialResult(path, st, "CAn2");
    expect(r.body).toMatch(/<Response><Hangup\/><\/Response>/);
    expect(r.body).not.toContain("<Record");
  });

  it("Twilio retrying the same result gets the same TwiML (idempotent), and an unsigned result is refused", async () => {
    await besoinavocat();
    const path = dialResultPath((await inbound("CAn3")).body);
    const a = await dialResult(path, "no-answer", "CAn3");
    const b = await dialResult(path, "no-answer", "CAn3");
    expect(b.body).toBe(a.body);
    expect((await twilioPost(ctx, path, { CallSid: "CAn3", DialCallStatus: "no-answer" }, "forged")).statusCode).toBe(403);
  });

  it("a result for a business that does not exist or a missing query hangs up safely", async () => {
    await besoinavocat();
    for (const path of ["/webhooks/twilio/pbx/dial-result", "/webhooks/twilio/pbx/dial-result?b=00000000-0000-0000-0000-000000000000&k=rg&id=x&i=0"]) {
      const r = await twilioPost(ctx, path, { CallSid: "CAn4", DialCallStatus: "no-answer" });
      expect(r.statusCode, path).toBeLessThan(500);
      expect(r.body).not.toContain("<Record");
    }
  });

  it("an unanswered call is free and the portal never receives voicemail audio or a recording id", async () => {
    const p = await besoinavocat();
    await inbound("CAn5");
    await status("CAn5", "completed", 30);
    expect(events("call.completed")[0]!.payload).toMatchObject({ credits: 0, billing: "free" });
    expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(100);
    expect(ctx.repo.partners.ledger.filter((l) => l.reason === "call")).toHaveLength(0);
    for (const e of ctx.repo.partners.events) expect(JSON.stringify(e.payload)).not.toMatch(/RE[0-9a-f]{20}|\.mp3|\.wav|audio_url|recording_url|transcript/i);
  });
});
