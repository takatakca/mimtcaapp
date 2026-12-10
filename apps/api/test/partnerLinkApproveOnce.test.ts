// Fourteenth rehearsal layer: linking a lawyer to the BesoinAvocat portal. One code, approved twice at the same
// instant (two tabs, a double tap, two accounts), must create ONE link and send ONE member.linked. Memory + PostgreSQL.
// Twilio is mocked; no real call, no secret.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MemoryRepository } from "../src/repo/memory.js";
import { PostgresRepository } from "../src/repo/postgres.js";
import type { Repository } from "../src/repo/types.js";
import { fakeTwilio, makeUser, setup, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";
import { acceptTerms, approveBody, scopeItems } from "./partnerConsentFixtures.js";

const pgUrl = process.env.TEST_DATABASE_URL;
const impls: Array<[string, () => Repository, boolean]> = [
  ["memory", () => new MemoryRepository(), true],
  ["postgres", () => new PostgresRepository(pgUrl ?? "postgres://unused", { max: 8 }), Boolean(pgUrl)],
];

let ctx: Ctx;
let now: Date;
type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
const call = (method: Method, url: string, headers: Record<string, string> = {}, payload?: unknown) =>
  ctx.app.inject({ method, url, headers, ...(payload !== undefined ? { payload: payload as object } : {}) });
const bearer = (key: string) => ({ authorization: `Bearer ${key}` });
/** Partner « BesoinAvocat » (slug besoinavocat) with a key, a webhook, credits and two members. */
async function makePartner(opts: { credits?: number } = {}) {
  const biz = await makeBusiness(ctx);
  const admin = await makeUser(ctx);
  ctx.deps.config.CATALOG_ADMIN_USER_IDS.push(admin.user.id);
  const created = await call("POST", "/v1/admin/partners", admin.auth, { businessId: biz.business.id, name: "BesoinAvocat", slug: "besoinavocat" });
  expect(created.statusCode).toBe(201);
  const partnerId = created.json().id as string;
  const k = await call("POST", `/v1/admin/partners/${partnerId}/keys`, admin.auth, { label: "portail" });
  const hook = await call("PUT", `/v1/admin/partners/${partnerId}/webhook`, admin.auth, { url: "https://portail.besoinavocat.ca/api/mimt/webhook" });
  expect(hook.statusCode).toBe(200);
  await acceptTerms(ctx, admin.auth, partnerId);
  if (opts.credits ?? 1000) {
    const t = await call("POST", `/v1/admin/partners/${partnerId}/credits`, admin.auth, { credits: opts.credits ?? 1000, idempotencyKey: `topup-${partnerId.slice(0, 8)}` });
    expect(t.statusCode).toBe(200);
  }
  const h = bearer(k.json().key as string);
  expect((await call("PUT", "/v1/partner/members/avocat-42", h, { name: "Me Tremblay", phone: "+15145550142" })).statusCode).toBe(201);
  expect((await call("PUT", "/v1/partner/members/avocat-7", h, { name: "Me Roy" })).statusCode).toBe(201);
  return { ...biz, admin, partnerId, h, secret: hook.json().secret as string };
}
type P = Awaited<ReturnType<typeof makePartner>>;
const requestLink = async (p: P, externalId = "avocat-42") => {
  const res = await call("POST", `/v1/partner/members/${externalId}/link-requests`, p.h, { scopes: scopeItems() });
  expect(res.statusCode).toBe(201);
  return res.json() as { requestId: string; code: string; url: string; expiresAt: string };
};
/** The person approves, checking every requested scope. */
const approve = (auth: Record<string, string>, body: { code: string; requestId?: string }) => call("POST", "/v1/me/partner-links/approve", auth, approveBody(body));

const FAR = new Date("2099-01-01T00:00:00Z");
const linked = async () => (await ctx.repo.partners.listDueEvents(FAR, 500)).filter((e) => e.eventType === "member.linked");

for (const [name, make, enabled] of impls) {
  describe.skipIf(!enabled)(`link code approved twice at once: ${name}`, () => {
    let repo: Repository;
    beforeEach(async () => {
      now = new Date("2026-12-10T15:00:00Z");
      repo = make();
      if (repo instanceof PostgresRepository) await repo.sql.unsafe("truncate users, telecom_accounts, partners cascade");
      ctx = await setup({ repo, config: { PARTNERS: "on", PARTNER_CREDIT_PER_MINUTE: "2" }, now: () => now, twilio: fakeTwilio() });
    });
    afterEach(async () => {
      await ctx.app.close();
      await repo.close();
    });

    it("the same person approving the same code 4 times at once (two tabs): one link, one member.linked, no 5xx", async () => {
      const p = await makePartner();
      const lawyer = await makeUser(ctx, { number: "+15145550177" });
      const r = await requestLink(p);
      const rs = await Promise.all(Array.from({ length: 4 }, () => approve(lawyer.auth, { code: r.code, requestId: r.requestId })));
      expect(rs.every((x) => x.statusCode < 500)).toBe(true);
      expect(rs.filter((x) => x.statusCode === 201).length).toBeGreaterThanOrEqual(1);
      expect(await linked()).toHaveLength(1);
      const mine = await call("GET", "/v1/me/partner-links", lawyer.auth);
      expect(mine.json().links ?? mine.json()).toHaveLength(1);
    });

    it("two different accounts approving the same code at once: one wins, the other gets a clean refusal, one member.linked", async () => {
      const p = await makePartner();
      const a = await makeUser(ctx, { number: "+15145550177" });
      const b = await makeUser(ctx, { number: "+15145550178" });
      const r = await requestLink(p);
      const rs = await Promise.all([approve(a.auth, { code: r.code, requestId: r.requestId }), approve(b.auth, { code: r.code, requestId: r.requestId })]);
      expect(rs.every((x) => x.statusCode < 500)).toBe(true);
      expect(rs.filter((x) => x.statusCode === 201)).toHaveLength(1);
      expect(await linked()).toHaveLength(1);
      const member = (await ctx.repo.partners.getMember(p.partnerId, "avocat-42"))!;
      expect(await ctx.repo.partners.getActiveLinkByMember(member.id)).toBeTruthy();
    });

    it("two different codes for the same lawyer approved by two accounts at once: still one active link", async () => {
      const p = await makePartner();
      const a = await makeUser(ctx, { number: "+15145550177" });
      const b = await makeUser(ctx, { number: "+15145550178" });
      const r1 = await requestLink(p);
      const r2 = await requestLink(p);
      const rs = await Promise.all([approve(a.auth, { code: r1.code, requestId: r1.requestId }), approve(b.auth, { code: r2.code, requestId: r2.requestId })]);
      expect(rs.every((x) => x.statusCode < 500)).toBe(true);
      expect(rs.filter((x) => x.statusCode === 201)).toHaveLength(1);
      expect(await linked()).toHaveLength(1);
    });
  });
}
