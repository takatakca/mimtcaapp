// Thirteenth rehearsal layer: billing and answer must happen once, even when Twilio delivers the same thing twice or two lawyers press 1 together, on the
// in-memory repository AND on a real, throwaway PostgreSQL (TEST_DATABASE_URL). Nothing real is called; no secret.
import { afterAll, afterEach, beforeEach, describe, expect, it } from "vitest";
import { MemoryRepository } from "../src/repo/memory.js";
import { PostgresRepository } from "../src/repo/postgres.js";
import type { Repository } from "../src/repo/types.js";
import { BASE_URL, fakeTwilio, makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

const DID = "+18553286228";
const CALLER = "+14385550199";

const pgUrl = process.env.TEST_DATABASE_URL;
const impls: Array<[string, () => Repository, boolean]> = [
  ["memory", () => new MemoryRepository(), true],
  ["postgres", () => new PostgresRepository(pgUrl ?? "postgres://unused", { max: 8 }), Boolean(pgUrl)],
];

let ctx: Ctx;
let now: Date;
const FAR = new Date("2099-01-01T00:00:00Z");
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

const events = async (type?: string) => (await ctx.repo.partners.listDueEvents(FAR, 500)).filter((e) => !type || e.eventType === type);

for (const [name, make, enabled] of impls) {
  describe.skipIf(!enabled)(`billing and answer once: ${name}`, () => {
    let repo: Repository;
    beforeEach(async () => {
      now = new Date("2026-12-10T15:00:00Z");
      repo = make();
      if (repo instanceof PostgresRepository) await repo.sql.unsafe("truncate users, telecom_accounts, partners cascade");
      ctx = await setup({ repo, twilio: fakeTwilio(), config: { PARTNERS: "on", PARTNER_CREDIT_PER_MINUTE: "2" }, now: () => now });
    });
    afterEach(async () => {
      await ctx.app.close();
      await repo.close();
    });

    it("an answered call is billed once when the final status callback arrives 5 times at once (2 credits/min, 65 s = 4 credits)", async () => {
      const p = await besoinavocat({ credits: 100 });
      const SID = "CApgd0000000000000000000000000020";
      await inbound(SID);
      await pressOne(p, SID, "avocat-42", "CApgd-l20");
      advance(70);
      const rs = await Promise.all([1, 2, 3, 4, 5].map(() => status(SID, "completed", 65)));
      expect(rs.every((x) => x.statusCode < 300)).toBe(true);
      expect(await events("call.completed")).toHaveLength(1);
      expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(96);
      expect((await ctx.repo.partners.listLedger(p.partnerId, 50)).filter((l) => l.reason === "call" && l.delta !== 0)).toHaveLength(1);
    });

    it("the lawyer's leg ending and the parent call's status arriving together bill the call once", async () => {
      const p = await besoinavocat({ credits: 100 });
      const SID = "CApgd0000000000000000000000000021";
      await inbound(SID);
      await pressOne(p, SID, "avocat-42", "CApgd-l21");
      advance(70);
      const rs = await Promise.all([legDone(p, SID, "avocat-42", "CApgd-l21", 65), status(SID, "completed", 65), status(SID, "completed", 65)]);
      expect(rs.every((x) => x.statusCode < 300)).toBe(true);
      expect(await events("call.completed")).toHaveLength(1);
      expect((await ctx.repo.partners.listLedger(p.partnerId, 50)).filter((l) => l.reason === "call" && l.delta !== 0)).toHaveLength(1);
      expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(96);
    });

    it("both lawyers pressing 1 at the same instant: one call.answered, one lawyer wins", async () => {
      const p = await besoinavocat();
      const SID = "CApgd0000000000000000000000000022";
      await inbound(SID);
      const rs = await Promise.all([pressOne(p, SID, "avocat-42", "CApgd-a22"), pressOne(p, SID, "avocat-7", "CApgd-b22")]);
      expect(rs.every((x) => x.statusCode < 500)).toBe(true);
      const answered = await events("call.answered");
      expect(answered).toHaveLength(1);
      const call = (await ctx.repo.partners.getCallBySid(SID))!;
      expect(call.externalId === "avocat-42" || call.externalId === "avocat-7").toBe(true);
      expect((answered[0]!.payload as { member_external_id?: string }).member_external_id).toBe(call.externalId);
    });
  });
}
