// The (855) 328-6228 line, ported into MIMT's Twilio account on 2026-12-02 and pointed at api.mimt.ca: imported for a
// MIMT Connect partner business (besoinavocat), routed by its « Trouver un avocat » hunt group, never recycled, and
// never used as a 9-1-1 caller ID.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { runNumberLifecycle } from "../src/jobs/numberLifecycle.js";
import type { TwilioIncomingNumber } from "../src/gateways/twilio.js";
import { BASE_URL, fakeTwilio, makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

const TOLL_FREE = "+18553286228";
const PORTED_AT = new Date("2026-12-02T17:00:00Z");

const ported: TwilioIncomingNumber = {
  sid: "PNported855",
  e164: TOLL_FREE,
  dateCreated: PORTED_AT,
  voiceUrl: `${BASE_URL}/webhooks/twilio/voice/inbound`,
  smsUrl: `${BASE_URL}/webhooks/twilio/sms/inbound`,
  statusCallback: `${BASE_URL}/webhooks/twilio/voice/status`,
  voiceApplicationSid: null,
};

let ctx: Ctx;
let now: Date;
beforeEach(async () => {
  now = new Date("2026-12-02T17:30:00Z");
  const twilio = { ...fakeTwilio(), findIncomingNumber: vi.fn(async (e164: string) => (e164 === ported.e164 ? ported : null)) };
  ctx = await setup({ twilio, config: { PARTNERS: "on", PARTNER_CREDIT_PER_MINUTE: "2" }, now: () => now });
});
afterEach(() => ctx.app.close());

type Method = "GET" | "POST" | "PUT";
const call = (method: Method, url: string, headers: Record<string, string> = {}, payload?: unknown) =>
  ctx.app.inject({ method, url, headers, ...(payload !== undefined ? { payload: payload as object } : {}) });
const bearer = (key: string) => ({ authorization: `Bearer ${key}` });

/** besoinavocat: a MIMT Affaires Pro business made a partner, with one API key and two lawyers. */
async function partner() {
  const biz = await makeBusiness(ctx, { plan: "business_pro" });
  const admin = await makeUser(ctx);
  ctx.deps.config.CATALOG_ADMIN_USER_IDS.push(admin.user.id);
  const created = await call("POST", "/v1/admin/partners", admin.auth, { businessId: biz.business.id, slug: "besoinavocat" });
  expect(created.statusCode).toBe(201);
  const k = await call("POST", `/v1/admin/partners/${created.json().id}/keys`, admin.auth, { label: "besoinavocat prod" });
  const h = bearer(k.json().key as string);
  const hook = await call("PUT", `/v1/admin/partners/${created.json().id}/webhook`, admin.auth, { url: "https://portail.besoinavocat.test/api/mimt/webhook" });
  expect(hook.statusCode).toBe(200);
  expect((await call("PUT", "/v1/partner/members/avocat-42", h, { name: "Me Tremblay", phone: "+15145550142", language: "fr" })).statusCode).toBe(201);
  expect((await call("PUT", "/v1/partner/members/avocat-7", h, { name: "Me Roy", phone: "+15145550107" })).statusCode).toBe(201);
  return { ...biz, admin, h };
}

const importFor = (auth: Record<string, string>, body: object) => call("POST", "/v1/admin/numbers/import", auth, body);

describe("(855) 328-6228: ported toll-free line for besoinavocat", () => {
  it("imports into the partner business's account as toll_free, then the hunt group routes it and a call rings the lawyers", async () => {
    const p = await partner();
    const imported = await importFor(p.admin.auth, { e164: TOLL_FREE, businessId: p.business.id });
    expect(imported.statusCode).toBe(201);
    expect(imported.json()).toMatchObject({
      e164: TOLL_FREE,
      kind: "toll_free",
      state: "active",
      telecomAccountId: p.business.telecomAccountId,
      businessId: p.business.id,
      warnings: ["not_routed_yet"],
    });
    const n = await ctx.repo.getNumberByE164(TOLL_FREE);
    expect(n).toMatchObject({ kind: "toll_free", twilioSid: "PNported855" });
    expect(n?.createdAt.toISOString()).toBe(PORTED_AT.toISOString());
    expect(ctx.twilio!.purchaseNumber).not.toHaveBeenCalled();

    // besoinavocat points its « Trouver un avocat » group at the 855 line.
    const hunt = await call("PUT", "/v1/partner/hunt-groups/trouver-un-avocat", p.h, {
      name: "Trouver un avocat",
      members: ["avocat-42", "avocat-7"],
      strategy: "simultaneous",
      ringTimeoutS: 25,
      did: TOLL_FREE,
    });
    expect(hunt.statusCode).toBe(201);
    expect(hunt.json().did).toBe(TOLL_FREE);

    // Twilio's webhook for a caller dialing the 855 number.
    const res = await twilioPost(ctx, "/webhooks/twilio/voice/inbound", { CallSid: "CA855first", From: "+14385550199", To: TOLL_FREE });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain("+15145550142");
    expect(res.body).toContain("+15145550107");
    expect(res.body).not.toContain("not in service");
    const ringing = ctx.repo.partners.events.filter((e) => e.eventType === "call.ringing");
    expect(ringing).toHaveLength(1);
    expect(JSON.stringify(ringing[0])).toContain(TOLL_FREE);
    expect(await ctx.repo.partners.getCallBySid("CA855first")).toMatchObject({ direction: "inbound", toNumber: TOLL_FREE, huntGroupKey: "trouver-un-avocat" });
    expect(await ctx.repo.getCallBySid("CA855first")).toMatchObject({ direction: "inbound", toNumber: TOLL_FREE, telecomAccountId: p.business.telecomAccountId });
  });

  it("a business import says nothing about routing once the line already has a route", async () => {
    const p = await partner();
    expect((await importFor(p.admin.auth, { e164: TOLL_FREE, businessId: p.business.id })).statusCode).toBe(201);
    await call("PUT", "/v1/partner/hunt-groups/trouver-un-avocat", p.h, { members: ["avocat-42"], strategy: "simultaneous", did: TOLL_FREE });
    const audit = ctx.repo.auditLog.filter((a) => a.action === "number.imported");
    expect(audit).toHaveLength(1);
    expect(audit[0]!.meta).toMatchObject({ e164: TOLL_FREE, kind: "toll_free", businessId: p.business.id });
  });

  it("refuses an unknown business and ownerUserId together with businessId", async () => {
    const p = await partner();
    expect((await importFor(p.admin.auth, { e164: TOLL_FREE, businessId: "00000000-0000-4000-8000-000000000000" })).json().error).toBe("business_not_found");
    const both = await importFor(p.admin.auth, { e164: TOLL_FREE, businessId: p.business.id, ownerUserId: p.owner.user.id });
    expect(both.statusCode).toBe(400);
    expect(await ctx.repo.getNumberByE164(TOLL_FREE)).toBeNull();
  });

  it("is never recycled or released for inactivity, even if the account falls back to the free plan", async () => {
    const someone = await makeUser(ctx);
    ctx.deps.config.CATALOG_ADMIN_USER_IDS.push(someone.user.id);
    // Imported to a free-plan account on purpose: the plan reclaims idle local lines after 30 days.
    const res = await importFor(someone.auth, { e164: TOLL_FREE });
    expect(res.json()).toMatchObject({ kind: "toll_free" });
    expect(res.json().warnings).not.toContain("recycled_if_idle_on_this_plan");
    const twilio = { ...fakeTwilio(), fetchNumberConfig: vi.fn(async () => ({ e164: TOLL_FREE, dateCreated: PORTED_AT, voiceFallbackUrl: null, smsFallbackUrl: null })) };
    const notifier = { notify: vi.fn(async () => {}) };
    for (const at of ["2027-01-15", "2027-03-01", "2027-09-01"]) {
      await runNumberLifecycle({ repo: ctx.repo, twilio, notifier, now: new Date(`${at}T12:00:00Z`), since: new Date("2026-10-23T00:00:00Z") });
    }
    expect((await ctx.repo.getNumberByE164(TOLL_FREE))?.state).toBe("active");
    expect(twilio.releaseNumber).not.toHaveBeenCalled();
    expect(notifier.notify).not.toHaveBeenCalled();
  });

  it("a local line on the free plan is flagged as recyclable at import", async () => {
    const local: TwilioIncomingNumber = { ...ported, sid: "PNlocal", e164: "+15795550123" };
    await ctx.app.close();
    const twilio = { ...fakeTwilio(), findIncomingNumber: vi.fn(async () => local) };
    ctx = await setup({ twilio, now: () => now });
    const someone = await makeUser(ctx);
    ctx.deps.config.CATALOG_ADMIN_USER_IDS.push(someone.user.id);
    const res = await importFor(someone.auth, { e164: local.e164 });
    expect(res.json()).toMatchObject({ kind: "local" });
    expect(res.json().warnings).toContain("recycled_if_idle_on_this_plan");
  });

  it("9-1-1 from the business owner's app never shows the toll-free line as caller ID", async () => {
    const p = await partner();
    expect((await importFor(p.admin.auth, { e164: TOLL_FREE, businessId: p.business.id })).statusCode).toBe(201);
    const res = await twilioPost(ctx, "/webhooks/twilio/voice/outbound", { CallSid: "CA911", From: `client:${p.owner.user.id}`, To: "911", CallerId: TOLL_FREE });
    expect(res.body).toContain("<Number>911</Number>");
    expect(res.body).toContain(`callerId="${p.didNumber.e164}"`);
    expect(res.body).not.toContain(TOLL_FREE);
  });

  describe("admin diagnostics: is the 855 ready for a partner call?", () => {
    const asTwilioLists = (over: Partial<Record<"voiceUrl" | "statusCallback" | "statusCallbackMethod" | "voiceMethod", string | null>> = {}) => ({
      e164: TOLL_FREE,
      voiceUrl: ported.voiceUrl,
      smsUrl: ported.smsUrl,
      voiceMethod: "POST",
      statusCallback: ported.statusCallback,
      statusCallbackMethod: "POST",
      voiceApplicationSid: null,
      ...over,
    });
    const diagnose = async (auth: Record<string, string>, numbers: object[]) => {
      ctx.deps.twilio!.diagnostics = vi.fn(async () => ({
        accountSidEnd: "6228",
        accountName: "MIMT",
        accountStatus: "active",
        accountType: "Full",
        balance: null,
        twimlApp: { configured: false, voiceUrl: null },
        voiceCountries: ["CA"],
        usageTriggers: [],
        numbers: numbers as never,
      }));
      const res = await call("GET", "/v1/admin/twilio/diagnostics", auth);
      expect(res.statusCode).toBe(200);
      return res.json().numbers as Array<{ e164: string; issues: string[]; mimt: Record<string, unknown> | null }>;
    };

    it("not imported yet: says so", async () => {
      const p = await partner();
      const n = (await diagnose(p.admin.auth, [asTwilioLists()]))[0];
      expect(n).toMatchObject({ e164: TOLL_FREE, mimt: null, issues: ["not_in_mimt"] });
    });

    it("imported but not routed, then routed by the hunt group: no issue, partner and route shown", async () => {
      const p = await partner();
      expect((await importFor(p.admin.auth, { e164: TOLL_FREE, businessId: p.business.id })).statusCode).toBe(201);
      expect((await diagnose(p.admin.auth, [asTwilioLists()]))[0]!.issues).toEqual(["not_routed_yet"]);

      const hunt = await call("PUT", "/v1/partner/hunt-groups/trouver-un-avocat", p.h, { name: "Trouver un avocat", members: ["avocat-42"], strategy: "simultaneous", ringTimeoutS: 25, did: TOLL_FREE });
      expect(hunt.statusCode).toBeLessThan(300);
      const n = (await diagnose(p.admin.auth, [asTwilioLists()]))[0]!;
      expect(n.issues).toEqual([]);
      expect(n.mimt).toMatchObject({
        kind: "toll_free",
        state: "active",
        businessId: p.business.id,
        partner: { slug: "besoinavocat", status: "active", webhookConfigured: true },
        route: "ring_group",
      });
    });

    it("flags a missing or GET status callback (partner calls would never end, debit or send call.completed) and a GET voice URL", async () => {
      const p = await partner();
      expect((await importFor(p.admin.auth, { e164: TOLL_FREE, businessId: p.business.id })).statusCode).toBe(201);
      expect((await call("PUT", "/v1/partner/hunt-groups/trouver-un-avocat", p.h, { name: "Trouver un avocat", members: ["avocat-42"], strategy: "simultaneous", ringTimeoutS: 25, did: TOLL_FREE })).statusCode).toBeLessThan(300);
      expect((await diagnose(p.admin.auth, [asTwilioLists({ statusCallback: null })]))[0]!.issues).toEqual(["status_callback_differs"]);
      expect((await diagnose(p.admin.auth, [asTwilioLists({ statusCallbackMethod: "GET" })]))[0]!.issues).toEqual(["status_callback_method_not_post"]);
      expect((await diagnose(p.admin.auth, [asTwilioLists({ voiceMethod: "GET" })]))[0]!.issues).toEqual(["voice_method_not_post"]);
      expect((await diagnose(p.admin.auth, [asTwilioLists({ voiceUrl: "https://demo.twilio.com/welcome/voice/" })]))[0]!.issues).toEqual(["voice_url_differs"]);
    });
  });
});
