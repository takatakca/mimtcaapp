// Seventeenth rehearsal layer: the portal changes its webhook (new URL, new secret) while events are waiting; they must go to the NEW URL, signed with the NEW secret, never leak to the old URL; on the
// in-memory repository AND on a real, throwaway PostgreSQL (TEST_DATABASE_URL). Nothing real is called; no secret.
import { createHmac } from "node:crypto";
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

/** What the portal does: recompute t.body HMAC with the secret it holds. */
const verifies = (secret: string, signature: string, body: string) => {
  const t = /t=(\d+)/.exec(signature)?.[1];
  const v1 = /v1=([0-9a-f]+)/.exec(signature)?.[1];
  return Boolean(t && v1 && createHmac("sha256", secret).update(`${t}.${body}`).digest("hex") === v1);
};

for (const [name, make, enabled] of impls) {
  describe.skipIf(!enabled)(`webhook change while events wait: ${name}`, () => {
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

    const capture = () => {
      const posts: Array<{ url: string; signature: string; body: string }> = [];
      const fetchImpl = (async (url: string, init: { headers: Record<string, string>; body: string }) => {
        posts.push({ url, signature: init.headers["x-mimt-signature"]!, body: init.body });
        return new Response("ok", { status: 200 });
      }) as unknown as typeof fetch;
      return { posts, fetchImpl };
    };

    it("events queued before the change are sent to the new URL and verify with the new secret only", async () => {
      const p = await besoinavocat();
      await inbound("CApgr1");
      expect(await events("call.ringing")).toHaveLength(1);
      const changed = await api("PUT", `/v1/admin/partners/${p.partnerId}/webhook`, p.admin.auth, { url: "https://nouveau.besoinavocat.test/hook", rotateSecret: true });
      expect(changed.statusCode).toBe(200);
      const newSecret = changed.json().secret as string;
      expect(newSecret).toMatch(/^whsec_/);
      expect(newSecret).not.toBe(p.secret);
      const { posts, fetchImpl } = capture();
      await deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl });
      expect(posts).toHaveLength(1);
      expect(posts[0]!.url).toBe("https://nouveau.besoinavocat.test/hook");
      expect(verifies(newSecret, posts[0]!.signature, posts[0]!.body)).toBe(true);
      expect(verifies(p.secret, posts[0]!.signature, posts[0]!.body)).toBe(false);
    });

    it("a URL change without rotation keeps the same secret: the portal's existing secret still verifies", async () => {
      const p = await besoinavocat();
      await inbound("CApgr4");
      const changed = await api("PUT", `/v1/admin/partners/${p.partnerId}/webhook`, p.admin.auth, { url: "https://nouveau.besoinavocat.test/hook" });
      expect(changed.json().secret).toBeNull();
      const { posts, fetchImpl } = capture();
      await deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl });
      expect(posts).toHaveLength(1);
      expect(verifies(p.secret, posts[0]!.signature, posts[0]!.body)).toBe(true);
    });

    it("nothing is ever sent to the old URL after the change", async () => {
      const p = await besoinavocat();
      await inbound("CApgr2");
      await inbound("CApgr3");
      await api("PUT", `/v1/admin/partners/${p.partnerId}/webhook`, p.admin.auth, { url: "https://nouveau.besoinavocat.test/hook" });
      const { posts, fetchImpl } = capture();
      await deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl });
      expect(posts).toHaveLength(2);
      expect(posts.every((x) => !x.url.includes("portail.besoinavocat.test"))).toBe(true);
    });
  });
}
