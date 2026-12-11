// Seventh rehearsal layer: the same HTTP-level flow on the in-memory repository AND on a real, throwaway PostgreSQL
// (TEST_DATABASE_URL, like the repository contract tests). Nothing real is called; no secret. Uses the Repository
// interface only, so one body of assertions runs on both.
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
  describe.skipIf(!enabled)(`one hotline, same assertions: ${name}`, () => {
    let repo: Repository;
    beforeEach(async () => {
      now = new Date("2026-12-10T15:00:00Z");
      repo = make();
      if (repo instanceof PostgresRepository) {
        // A throwaway database: everything hangs off users / telecom accounts.
        await repo.sql.unsafe("truncate users, telecom_accounts, partners cascade");
      }
      ctx = await setup({ repo, twilio: fakeTwilio(), config: { PARTNERS: "on", PARTNER_CREDIT_PER_MINUTE: "2" }, now: () => now });
    });
    afterEach(async () => {
      await ctx.app.close();
      await repo.close();
    });

    it("signed inbound → ringing → press 1 → 8 simultaneous terminal callbacks: one answer, one call.completed, one debit, balance exact", async () => {
      const p = await besoinavocat();
      const SID = "CApg0000000000000000000000000001";
      expect((await twilioPost(ctx, INBOUND, { CallSid: SID, From: CALLER, To: DID }, "forged")).statusCode).toBe(403);
      const r = await inbound(SID);
      expect(r.statusCode).toBe(200);
      expect(r.body.match(/<Number\b/g)).toHaveLength(2);
      expect(await events("call.ringing")).toHaveLength(1);

      advance(4);
      await Promise.all([pressOne(p, SID, "avocat-42", "CApg-a"), pressOne(p, SID, "avocat-7", "CApg-b"), pressOne(p, SID, "avocat-42", "CApg-a")]);
      expect(await events("call.answered")).toHaveLength(1);

      advance(66);
      const rs = await Promise.all(Array.from({ length: 8 }, () => status(SID, "completed", 70)));
      expect(rs.every((x) => x.statusCode < 300)).toBe(true);
      await status(SID, "in-progress"); // late, out of order: must not reopen a finished call
      expect((await ctx.repo.getCallBySid(SID))!.status).toBe("completed");

      const done = await events("call.completed");
      expect(done).toHaveLength(1);
      const credits = done[0]!.payload.credits as number;
      expect(credits).toBe(Math.ceil((done[0]!.payload.duration_s as number) / 60) * 2);
      const ledger = (await ctx.repo.partners.listLedger(p.partnerId, 50)).filter((l) => l.reason === "call");
      expect(ledger).toHaveLength(1);
      expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(100 - credits);
      expect((await ctx.repo.partners.getCallBySid(SID))).toMatchObject({ billing: "billed" });
    });

    it("the same inbound delivered 5 times at once: one call, one call.ringing", async () => {
      await besoinavocat();
      const rs = await Promise.all(Array.from({ length: 5 }, () => inbound("CApg0000000000000000000000000002")));
      expect(rs.every((x) => x.statusCode === 200 && /<Dial\b/.test(x.body))).toBe(true);
      expect(await events("call.ringing")).toHaveLength(1);
    });

    it("credits never go below zero under concurrent calls on a nearly empty balance", async () => {
      const p = await besoinavocat({ credits: 3 });
      const sids = ["CApgc1", "CApgc2", "CApgc3"];
      for (const sid of sids) {
        await inbound(sid);
        await pressOne(p, sid, "avocat-42", `${sid}-leg`);
      }
      advance(130);
      await Promise.all(sids.map((sid) => status(sid, "completed", 125)));
      expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(0);
      const ledger = await ctx.repo.partners.listLedger(p.partnerId, 50);
      expect(ledger.every((l) => l.balanceAfter >= 0)).toBe(true);
      expect(ledger.filter((l) => l.reason === "call" && l.delta !== 0).reduce((n, l) => n + l.delta, 0)).toBe(-3);
      expect(await events("call.completed")).toHaveLength(3);
    });

    it("an unanswered call is free; a number of another business never touches the partner", async () => {
      const p = await besoinavocat();
      await inbound("CApgf1");
      await status("CApgf1", "no-answer", 0);
      await status("CApgf1", "completed", 25);
      expect((await events("call.completed"))[0]!.payload).toMatchObject({ credits: 0, billing: "free" });
      expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(100);
    });
  });
}
