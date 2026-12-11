// Eighth rehearsal layer: what must happen once, even when Twilio delivers things at the same instant, on the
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
  describe.skipIf(!enabled)(`concurrency edges: ${name}`, () => {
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

    it("an empty balance raises its alert once, even when 4 calls end at the same instant; every caller still gets call.completed", async () => {
      const p = await besoinavocat({ credits: 1 });
      const sids = ["CApgd1", "CApgd2", "CApgd3", "CApgd4"];
      for (const sid of sids) {
        await inbound(sid);
        await pressOne(p, sid, "avocat-42", `${sid}-leg`);
      }
      advance(70);
      const rs = await Promise.all(sids.map((sid) => status(sid, "completed", 65)));
      expect(rs.every((x) => x.statusCode < 300)).toBe(true);
      expect(await events("call.completed")).toHaveLength(4);
      expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(0);
      const alerts = (await ctx.repo.listAuditEntries({ limit: 200 })).filter((a) => a.action === "partner.credits_exhausted");
      expect(alerts).toHaveLength(1);
    });

    it("a « 1 » pressed after the call is already finished changes nothing: no call.answered, no second debit", async () => {
      const p = await besoinavocat();
      const SID = "CApgd0000000000000000000000000010";
      await inbound(SID);
      advance(30);
      await status(SID, "completed", 28);
      const before = (await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance;
      const r = await pressOne(p, SID, "avocat-42", "CApgd-late");
      expect(r.statusCode).toBeLessThan(500);
      expect(await events("call.answered")).toHaveLength(0);
      expect(await events("call.completed")).toHaveLength(1);
      expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(before);
      expect((await ctx.repo.partners.listLedger(p.partnerId, 50)).filter((l) => l.reason === "call" && l.delta !== 0)).toHaveLength(0);
    });

    it("the unanswered-call callbacks (no-answer + completed) arriving together create one voicemail prompt and one free call.completed", async () => {
      await besoinavocat();
      const SID = "CApgd0000000000000000000000000011";
      await inbound(SID);
      const rs = await Promise.all([status(SID, "no-answer", 0), status(SID, "completed", 25), status(SID, "no-answer", 0)]);
      expect(rs.every((x) => x.statusCode < 300)).toBe(true);
      const done = await events("call.completed");
      expect(done).toHaveLength(1);
      expect(done[0]!.payload).toMatchObject({ credits: 0, billing: "free" });
    });
  });
}
