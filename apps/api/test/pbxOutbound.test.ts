// MIMT Affaires outbound calls from the app (POST /webhooks/twilio/voice/outbound, pbx/engine.ts):
// caller-ID ownership, refusal reasons and the guarantee that 9-1-1 is never blocked by them.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

let ctx: Ctx;

beforeEach(async () => {
  ctx = await setup({ now: () => new Date("2026-10-14T14:00:00Z") });
});
afterEach(() => ctx.app.close());

const outbound = (userId: string, to: string, extra: Record<string, string> = {}, sid = `CA-${Math.random().toString(36).slice(2, 10)}`) =>
  twilioPost(ctx, "/webhooks/twilio/voice/outbound", { CallSid: sid, From: `client:${userId}`, To: to, ...extra });

const OTHER_NUMBER = "+14185550999";
const NOT_DIALED = '<Dial';

describe("business outbound: the caller ID must be a number the business holds", () => {
  it("uses the business main number by default and when the app asks for it", async () => {
    const { staff, didNumber } = await makeBusiness(ctx);
    const byDefault = await outbound(staff.user.id, "+14185550123");
    expect(byDefault.body).toContain(`callerId="${didNumber.e164}"`);
    expect(byDefault.body).toContain("<Number>+14185550123</Number>");
    const requested = await outbound(staff.user.id, "+14185550124", { CallerId: didNumber.e164 });
    expect(requested.body).toContain(`callerId="${didNumber.e164}"`);
  });

  it("never shows a number the business does not hold, even when the app asks for it", async () => {
    const { staff, didNumber } = await makeBusiness(ctx);
    const res = await outbound(staff.user.id, "+14185550123", { CallerId: OTHER_NUMBER });
    expect(res.statusCode).toBe(200);
    expect(res.body).not.toContain(OTHER_NUMBER + '"');
    expect(res.body).not.toContain(`callerId="${OTHER_NUMBER}"`);
    // No business line was used as a fallback either: the consumer rules refuse a user without a personal number.
    expect(res.body).not.toContain(`callerId="${didNumber.e164}"`);
    expect(res.body).not.toContain(NOT_DIALED);
  });

  it("refuses another account's active number as caller ID", async () => {
    const { staff, didNumber } = await makeBusiness(ctx);
    const stranger = await makeUser(ctx, { e911: true, ack: true, number: OTHER_NUMBER });
    const res = await outbound(staff.user.id, "+14185550123", { CallerId: stranger.number!.e164 });
    expect(res.body).not.toContain(`callerId="${OTHER_NUMBER}"`);
    expect(res.body).not.toContain(`callerId="${didNumber.e164}"`);
    expect(res.body).not.toContain(NOT_DIALED);
  });

  it("a business number that is no longer held (released) is not accepted as caller ID", async () => {
    const { staff, didNumber } = await makeBusiness(ctx);
    const row = await ctx.repo.getNumberByE164(didNumber.e164);
    await ctx.repo.updateNumber(row!.id, { state: "released" });
    const res = await outbound(staff.user.id, "+14185550123", { CallerId: didNumber.e164 });
    expect(res.body).not.toContain(`callerId="${didNumber.e164}"`);
    expect(res.body).not.toContain(NOT_DIALED);
  });
});

describe("business outbound: refusals say why (French first) and dial nothing", () => {
  const expectRefused = (body: string, fr: string) => {
    expect(body).toContain(fr);
    expect(body).not.toContain(NOT_DIALED);
    expect(body).toContain("<Hangup");
  };

  it("OUTBOUND_SUSPENDED: business outbound refused", async () => {
    const { staff, owner } = await makeBusiness(ctx);
    await ctx.repo.updateAccount(owner.account.id, { status: "OUTBOUND_SUSPENDED" });
    expectRefused((await outbound(staff.user.id, "+14185550123")).body, "Les appels sortants sont suspendus sur ce compte d'entreprise");
  });

  it("the 9-1-1 address and notice are required before the first business call", async () => {
    const { business, owner } = await makeBusiness(ctx);
    // A member who has not accepted the 9-1-1 notice.
    const noAck = await makeUser(ctx, { ack: false });
    await ctx.repo.pbx.addMember({ businessId: business.id, userId: noAck.user.id, email: "noack@test.ca", role: "member", status: "active", invitedBy: owner.user.id });
    await ctx.repo.pbx.createExtension({
      businessId: business.id,
      number: "102",
      userId: noAck.user.id,
      displayName: "Sans avis",
      voicemail: { enabled: true, greeting: null },
      forwardToMobile: null,
      did: null,
      ringTimeoutS: 20,
    });
    expectRefused((await outbound(noAck.user.id, "+14185550123")).body, "l'entreprise doit enregistrer son adresse 9-1-1");
  });

  it("international destination without the plan feature is blocked and logged as a fraud event", async () => {
    const { staff, owner } = await makeBusiness(ctx);
    const res = await outbound(staff.user.id, "+442071234567");
    expectRefused(res.body, "Cette destination n'est pas permise avec votre forfait");
    const events = await ctx.repo.listFraudEvents(owner.account.id);
    expect(events.some((e) => e.rule.startsWith("destination_") && e.action === "block")).toBe(true);
  });

  it("an invalid number is refused", async () => {
    const { staff } = await makeBusiness(ctx);
    expectRefused((await outbound(staff.user.id, "+1555")).body, "Le numéro composé n'est pas valide");
  });

  it("the seventh attempt within a minute is rate limited and logged", async () => {
    const { staff, owner } = await makeBusiness(ctx);
    for (let i = 0; i < 6; i++) {
      const ok = await outbound(staff.user.id, `+1418555${String(1000 + i)}`, {}, ""); // no CallSid: no call stays active
      expect(ok.body).toContain("<Number>");
    }
    const res = await outbound(staff.user.id, "+14185551999", {}, "");
    expectRefused(res.body, "Trop d'appels en peu de temps");
    expect((await ctx.repo.listFraudEvents(owner.account.id)).some((e) => e.rule === "call_attempt_rate")).toBe(true);
  });

  it("monthly business minutes exhausted: refused", async () => {
    const { staff, owner } = await makeBusiness(ctx);
    const period = "2026-10";
    await ctx.repo.addUsage(owner.account.id, [period], { minutesOut: 1_000_000 });
    expectRefused((await outbound(staff.user.id, "+14185550123")).body, "Les minutes de l'entreprise sont épuisées");
  });
});

describe("9-1-1 is never blocked by a business restriction", () => {
  it("dials 911 for a member of a suspended or canceled business, with no refusal message", async () => {
    const { staff, owner } = await makeBusiness(ctx);
    await ctx.repo.updateAccount(owner.account.id, { status: "OUTBOUND_SUSPENDED" });
    const res = await outbound(staff.user.id, "911");
    expect(res.body).toContain("<Number>911</Number>");
    expect(res.body).not.toContain("<Say");
    const res2 = await outbound(staff.user.id, "9-1-1");
    expect(res2.body).toContain("<Number>911</Number>");
  });

  it("dials 911 even when the call-attempt rate limit is used up", async () => {
    const { staff } = await makeBusiness(ctx);
    for (let i = 0; i < 8; i++) await outbound(staff.user.id, `+1418555${String(2000 + i)}`, {}, "");
    const res = await outbound(staff.user.id, "911");
    expect(res.body).toContain("<Number>911</Number>");
    expect(res.body).not.toContain("<Say");
  });
});
