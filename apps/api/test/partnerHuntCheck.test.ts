// Admin « hunt group ready? » check and the bounded test call (services/partnerHuntCheck.ts, routes/partners.ts).
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TEST_CALL_HOLD_S } from "../src/services/partnerHuntCheck.js";
import { BASE_URL, fakeTwilio, makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

const FROM = "+14385550100";
let ctx: Ctx;
let createCall: ReturnType<typeof vi.fn>;

async function boot(config: Record<string, string> = {}) {
  createCall = vi.fn(async () => ({ sid: "CAtest1" }));
  ctx = await setup({
    twilio: { ...fakeTwilio(), createCall } as never,
    config: { PARTNERS: "on", PARTNER_CREDIT_PER_MINUTE: "2", PARTNER_TEST_CALL_FROM: FROM, ...config },
  });
}
beforeEach(() => boot());
afterEach(() => ctx.app.close());

type Method = "GET" | "POST" | "PUT";
const call = (method: Method, url: string, headers: Record<string, string> = {}, payload?: unknown) =>
  ctx.app.inject({ method, url, headers, ...(payload !== undefined ? { payload: payload as object } : {}) });

async function partner() {
  const biz = await makeBusiness(ctx);
  const admin = await makeUser(ctx);
  ctx.deps.config.CATALOG_ADMIN_USER_IDS.push(admin.user.id);
  const created = await call("POST", "/v1/admin/partners", admin.auth, { businessId: biz.business.id });
  const partnerId = created.json().id as string;
  const k = await call("POST", `/v1/admin/partners/${partnerId}/keys`, admin.auth, { label: "k" });
  return { ...biz, admin, partnerId, h: { authorization: `Bearer ${k.json().key as string}` } };
}
type P = Awaited<ReturnType<typeof partner>>;

async function group(p: P, opts: { members?: boolean; did?: boolean } = {}) {
  const members = opts.members === false ? [] : ["avocat-42"];
  if (members.length) await call("PUT", "/v1/partner/members/avocat-42", p.h, { name: "Me Tremblay", phone: "+15145550142", language: "fr" });
  const res = await call("PUT", "/v1/partner/hunt-groups/trouver-un-avocat", p.h, {
    members,
    strategy: "simultaneous",
    ...(opts.did === false ? {} : { did: p.didNumber.e164 }),
  });
  expect([200, 201]).toContain(res.statusCode);
}
const readiness = (p: P, auth: Record<string, string> = p.admin.auth) => call("GET", `/v1/admin/partners/${p.partnerId}/hunt-groups/trouver-un-avocat/readiness`, auth);
const testCall = (p: P, body: unknown = { confirm: true }, auth: Record<string, string> = p.admin.auth) =>
  call("POST", `/v1/admin/partners/${p.partnerId}/hunt-groups/trouver-un-avocat/test-call`, auth, body);

describe("hunt group readiness", () => {
  it("is for MIMT staff only", async () => {
    const p = await partner();
    const someone = await makeUser(ctx);
    expect((await readiness(p, someone.auth)).statusCode).toBe(403);
    expect((await readiness(p, {})).statusCode).toBe(401);
  });

  it("names every missing piece before the group exists", async () => {
    const p = await partner();
    const r = (await readiness(p)).json();
    expect(r.ready).toBe(false);
    expect(r.issues).toContain("hunt_group_missing");
    expect(r.huntGroup).toBeNull();
  });

  it("flags a group without DID or without members", async () => {
    const p = await partner();
    await group(p, { did: false });
    expect((await readiness(p)).json().issues).toContain("did_missing");
    await group(p, { members: false });
    expect((await readiness(p)).json().issues).toContain("no_active_members");
  });

  it("is ready with a routed DID and a reachable member, and exposes no phone number", async () => {
    const p = await partner();
    await group(p);
    const res = await readiness(p);
    const r = res.json();
    expect(r.issues).toEqual([]);
    expect(r.ready).toBe(true);
    expect(r.huntGroup.did).toBe(p.didNumber.e164);
    expect(r.members).toMatchObject({ inGroup: 1, active: 1, reachable: 1, ringableNow: 1, away: 0 });
    expect(r.testCall).toMatchObject({ configured: true, holdS: TEST_CALL_HOLD_S, maxCredits: 2 });
    expect(res.body).not.toContain("5145550142");
  });

  it("flags a group whose members are all away", async () => {
    const p = await partner();
    await group(p);
    const set = await call("PUT", "/v1/partner/members/avocat-42/availability", p.h, { status: "offline" });
    expect(set.statusCode).toBe(200);
    const r = (await readiness(p)).json();
    expect(r.issues).toEqual(["all_members_away"]);
    expect(r.members).toMatchObject({ reachable: 1, away: 1, ringableNow: 0 });
  });
});

describe("hunt group test call", () => {
  it("places one call from the test line to the DID, audited, with a bounded hold", async () => {
    const p = await partner();
    await group(p);
    const res = await testCall(p);
    expect(res.statusCode).toBe(202);
    expect(res.json()).toMatchObject({ callSid: "CAtest1", to: p.didNumber.e164, huntGroup: "trouver-un-avocat", holdS: TEST_CALL_HOLD_S, maxCredits: 2 });
    expect(createCall).toHaveBeenCalledTimes(1);
    expect(createCall.mock.calls[0]![0]).toMatchObject({ to: p.didNumber.e164, from: FROM });
    expect(createCall.mock.calls[0]![0].url).toMatch(/\/webhooks\/twilio\/voice\/partner-test-leg$/);
    expect(ctx.repo.auditLog.some((e) => e.action === "partner.test_call" && e.targetId === p.partnerId)).toBe(true);
  });

  it("needs an explicit confirmation", async () => {
    const p = await partner();
    await group(p);
    expect((await testCall(p, {})).statusCode).toBe(400);
    expect((await testCall(p, { confirm: false })).statusCode).toBe(400);
    expect(createCall).not.toHaveBeenCalled();
  });

  it("is refused while the group is not ready, and for non-staff", async () => {
    const p = await partner();
    await group(p, { did: false });
    const res = await testCall(p);
    expect(res.statusCode).toBe(409);
    expect(res.json().error).toBe("hunt_group_not_ready");
    const someone = await makeUser(ctx);
    expect((await testCall(p, { confirm: true }, someone.auth)).statusCode).toBe(403);
    expect(createCall).not.toHaveBeenCalled();
  });

  it("answers 503 without a test line, and refuses the DID as caller", async () => {
    await ctx.app.close();
    await boot({ PARTNER_TEST_CALL_FROM: "" });
    let p = await partner();
    await group(p);
    expect((await testCall(p)).statusCode).toBe(503);
    await ctx.app.close();
    await boot();
    p = await partner();
    await group(p);
    ctx.deps.config.PARTNER_TEST_CALL_FROM = p.didNumber.e164;
    expect((await testCall(p)).statusCode).toBe(409);
  });

  it("is limited to three calls an hour per partner", async () => {
    const p = await partner();
    await group(p);
    for (let i = 0; i < 3; i++) expect((await testCall(p)).statusCode).toBe(202);
    expect((await testCall(p)).statusCode).toBe(429);
    expect(createCall).toHaveBeenCalledTimes(3);
  });
});

describe("test call caller leg webhook", () => {
  it("speaks, holds a few seconds and hangs up; refuses an unsigned request", async () => {
    const res = await twilioPost(ctx, "/webhooks/twilio/voice/partner-test-leg", { CallSid: "CAtest1" });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain("<Pause");
    expect(res.body).toContain(`length="${TEST_CALL_HOLD_S}"`);
    expect(res.body).toContain("<Hangup");
    const unsigned = await ctx.app.inject({ method: "POST", url: "/webhooks/twilio/voice/partner-test-leg", payload: { CallSid: "x" } });
    expect(unsigned.statusCode).toBe(403);
  });
});

describe("readiness: the DID as Twilio has it", () => {
  type Num = { e164: string; voiceUrl: string | null; smsUrl: string | null; voiceMethod: string | null; statusCallback: string | null; statusCallbackMethod: string | null; voiceApplicationSid: string | null };
  const good = (e164: string): Num => ({
    e164,
    voiceUrl: `${BASE_URL}/webhooks/twilio/voice/inbound`,
    smsUrl: "https://demo.twilio.com/welcome/sms/reply",
    voiceMethod: "POST",
    statusCallback: `${BASE_URL}/webhooks/twilio/voice/status`,
    statusCallbackMethod: "POST",
    voiceApplicationSid: null,
  });
  async function withTwilio(diagnostics: () => Promise<unknown>) {
    await ctx.app.close();
    createCall = vi.fn(async () => ({ sid: "CAtest1" }));
    ctx = await setup({
      twilio: { ...fakeTwilio(), createCall, diagnostics } as never,
      config: { PARTNERS: "on", PARTNER_CREDIT_PER_MINUTE: "2", PARTNER_TEST_CALL_FROM: FROM },
    });
    const p = await partner();
    await group(p);
    return p;
  }
  const report = (numbers: Num[]) => async () => ({ accountSidEnd: "1234", accountName: "MIMT", accountStatus: "active", accountType: "Full", balance: null, twimlApp: null, voiceCountries: [], usageTriggers: [], numbers });

  it("is ready when Twilio points the DID at our voice and status webhooks (SMS settings do not matter)", async () => {
    let did = "";
    const p = await withTwilio(async () => report([good(did)])());
    did = p.didNumber.e164;
    const r = (await readiness(p)).json();
    expect(r.twilio).toEqual({ checked: true, found: true, issues: [] });
    expect(r.issues).toEqual([]);
    expect((await testCall(p)).statusCode).toBe(202);
  });

  it("names a wrong status callback and refuses the test call", async () => {
    let did = "";
    const p = await withTwilio(async () => report([{ ...good(did), statusCallback: "https://elsewhere.test/status" }])());
    did = p.didNumber.e164;
    const r = (await readiness(p)).json();
    expect(r.twilio.issues).toEqual(["status_callback_differs"]);
    expect(r.issues).toContain("twilio:status_callback_differs");
    expect(r.ready).toBe(false);
    expect((await testCall(p)).statusCode).toBe(409);
    expect(createCall).not.toHaveBeenCalled();
  });

  it("flags a DID that is not in the API's Twilio account", async () => {
    const p = await withTwilio(report([]));
    const r = (await readiness(p)).json();
    expect(r.twilio).toEqual({ checked: true, found: false, issues: ["not_found"] });
    expect(r.issues).toContain("twilio:not_found");
  });

  it("does not block when Twilio cannot be read", async () => {
    const p = await withTwilio(async () => {
      throw new Error("twilio down");
    });
    const r = (await readiness(p)).json();
    expect(r.twilio.checked).toBe(false);
    expect(r.issues).toEqual([]);
  });
});
