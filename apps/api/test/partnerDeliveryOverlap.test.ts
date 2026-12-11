// Eleventh rehearsal layer: two delivery runs that overlap (a slow tick, a rolling redeploy with two instances) must not POST the same event twice; on the
// in-memory repository AND on a real, throwaway PostgreSQL (TEST_DATABASE_URL). Nothing real is called; no secret.
import { afterAll, afterEach, beforeEach, describe, expect, it } from "vitest";
import { deliverPartnerWebhooks } from "../src/services/partners.js";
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

const silentLog = { warn: () => undefined, error: () => undefined };

for (const [name, make, enabled] of impls) {
  describe.skipIf(!enabled)(`overlapping delivery runs: ${name}`, () => {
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

    /** A portal that answers slowly, recording every POST by delivery id. */
    const slowPortal = (status = 200) => {
      const hits: string[] = [];
      const fetchImpl = (async (_url: unknown, init: { headers: Record<string, string> }) => {
        hits.push(init.headers["x-mimt-delivery"]!);
        await new Promise((r) => setTimeout(r, 40));
        return new Response("ok", { status });
      }) as unknown as typeof fetch;
      return { hits, fetchImpl };
    };

    it("3 runs at the same instant: each due event is POSTed once, all are marked delivered", async () => {
      const p = await besoinavocat();
      for (const sid of ["CApgv1", "CApgv2", "CApgv3"]) await inbound(sid);
      const queued = (await events("call.ringing")).length;
      expect(queued).toBe(3);
      const { hits, fetchImpl } = slowPortal();
      const rs = await Promise.all([1, 2, 3].map(() => deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl })));
      expect(hits).toHaveLength(3);
      expect(new Set(hits).size).toBe(3);
      expect(rs.reduce((n, r) => n + r.delivered, 0)).toBe(3);
      expect(await events("call.ringing")).toHaveLength(0); // none left due
      expect(p.partnerId).toBeTruthy();
    });

    it("a slow full batch gives the last POST a fresh lease, signature and retry delay", async () => {
      const { partnerId } = await besoinavocat();
      for (let i = 0; i < 50; i++) {
        await repo.partners.enqueueEvent({ partnerId, eventType: "call.ringing", payload: { i }, at: now });
      }
      const posts: string[] = [];
      const overlaps: string[] = [];
      let lastSignature = "";
      let leaseRemaining = 0;
      const fetchImpl: typeof fetch = async (_url, init) => {
        const headers = new Headers(init?.headers);
        const id = headers.get("x-mimt-delivery")!;
        posts.push(id);
        if (posts.length < 50) {
          advance(8); // Each request finishes within 10 s, but 49 requests take 392 s.
          return new Response(null, { status: 204 });
        }
        lastSignature = headers.get("x-mimt-signature")!;
        leaseRemaining = (await repo.partners.getEvent(id))!.nextAttemptAt!.getTime() - now.getTime();
        advance(8);
        await deliverPartnerWebhooks(ctx.deps, silentLog, {
          fetchImpl: async (_url, request) => {
            overlaps.push(new Headers(request?.headers).get("x-mimt-delivery")!);
            return new Response(null, { status: 204 });
          },
        });
        return new Response(null, { status: 503 });
      };
      const started = now.getTime();
      expect(await deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl })).toEqual({ delivered: 49, failed: 1 });
      expect(new Set(posts).size).toBe(50);
      expect.soft(overlaps).toEqual([]);
      expect.soft(leaseRemaining).toBe(120_000);
      expect.soft(lastSignature.startsWith(`t=${started / 1000 + 49 * 8},v1=`)).toBe(true);
      expect(await repo.partners.getEvent(posts[49]!)).toMatchObject({
        deliveredAt: null, attempts: 1, nextAttemptAt: new Date(now.getTime() + 30_000),
      });
    });

    it("a failing portal under overlapping runs: one attempt per event, one backoff step", async () => {
      await besoinavocat();
      await inbound("CApgv9");
      const { hits, fetchImpl } = slowPortal(503);
      await Promise.all([1, 2].map(() => deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl })));
      expect(hits).toHaveLength(1);
      const [ev] = await ctx.repo.partners.listDueEvents(FAR, 10);
      expect(ev!.attempts).toBe(1);
      expect(ev!.nextAttemptAt!.getTime() - now.getTime()).toBe(30_000);
    });

    it("an event claimed by a run that then dies is retried later, never lost", async () => {
      await besoinavocat();
      await inbound("CApgv10");
      const dying = (async () => { throw new Error("boom"); }) as unknown as typeof fetch;
      const { hits, fetchImpl } = slowPortal();
      await deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl: dying }); // fails: backoff 30 s
      advance(31);
      await deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl });
      expect(hits).toHaveLength(1);
      expect(await events("call.ringing")).toHaveLength(0);
    });
  });
}
