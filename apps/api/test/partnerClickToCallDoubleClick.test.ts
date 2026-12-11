// Twelfth rehearsal layer: click-to-call from the BesoinAvocat portal. A double click (two requests in the same
// instant) must place ONE call, not ring the lawyer twice and bill the partner twice. Memory + PostgreSQL.
// Twilio is mocked; no real call, no secret.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRepository } from "../src/repo/memory.js";
import { PostgresRepository } from "../src/repo/postgres.js";
import type { Repository } from "../src/repo/types.js";
import { fakeTwilio, makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";
import { acceptTerms, approveBody, scopeItems } from "./partnerConsentFixtures.js";

const pgUrl = process.env.TEST_DATABASE_URL;
const impls: Array<[string, () => Repository, boolean]> = [
  ["memory", () => new MemoryRepository(), true],
  ["postgres", () => new PostgresRepository(pgUrl ?? "postgres://unused", { max: 8 }), Boolean(pgUrl)],
];

let ctx: Ctx;
let now: Date;
let sids = 0;
const createCall = vi.fn(async (_input: { to: string; from: string; url: string; statusCallback?: string }) => {
  await new Promise((r) => setTimeout(r, 30)); // Twilio takes a moment to answer the API request
  return { sid: `CAc2c${++sids}` };
});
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

/** A lawyer: their own MIMT account and number, linked to avocat-42. */
async function linkedLawyer(p: P, externalId = "avocat-42", number = "+15145550177") {
  const lawyer = await makeUser(ctx, { number });
  const r = await requestLink(p, externalId);
  const res = await approve(lawyer.auth, { code: r.code, requestId: r.requestId });
  expect(res.statusCode).toBe(201);
  return { ...lawyer, linkId: res.json().id as string };
}

async function readyLawyer(p: P) {
  const lawyer = await linkedLawyer(p, "avocat-42", "+15145550177");
  expect((await call("PUT", "/v1/partner/members/avocat-42/number", p.h, { e164: "+15145550177" })).statusCode).toBe(200);
  return lawyer;
}
const c2c = (p: P, body: Record<string, unknown>, externalId = "avocat-42") => call("POST", `/v1/partner/members/${externalId}/calls`, p.h, body);

for (const [name, make, enabled] of impls) {
  describe.skipIf(!enabled)(`click-to-call double click: ${name}`, () => {
    let repo: Repository;
    beforeEach(async () => {
      now = new Date("2026-12-10T15:00:00Z");
      createCall.mockClear();
      sids = 0;
      repo = make();
      if (repo instanceof PostgresRepository) await repo.sql.unsafe("truncate users, telecom_accounts, partners cascade");
      ctx = await setup({ repo, config: { PARTNERS: "on", PARTNER_CREDIT_PER_MINUTE: "2" }, now: () => now, twilio: { ...fakeTwilio(), createCall } });
    });
    afterEach(async () => {
      await ctx.app.close();
      await repo.close();
    });

    it("4 simultaneous requests for one member: one Twilio call, one 201, three 409 call_in_progress", async () => {
      const p = await makePartner();
      await readyLawyer(p);
      const rs = await Promise.all(Array.from({ length: 4 }, () => c2c(p, { to: "+15145550199" })));
      expect(rs.map((r) => r.statusCode).sort()).toEqual([201, 409, 409, 409]);
      expect(rs.filter((r) => r.statusCode === 409).every((r) => r.json().error === "call_in_progress")).toBe(true);
      expect(createCall).toHaveBeenCalledTimes(1);
      expect(await ctx.repo.partners.listOpenCalls(new Date(now.getTime() + 3600_000), 10)).toHaveLength(1);
    });

    it("a failed Twilio request frees the member at once: the next click works", async () => {
      const p = await makePartner();
      await readyLawyer(p);
      createCall.mockImplementationOnce(async () => { throw new Error("twilio 500"); });
      expect((await c2c(p, { to: "+15145550199" })).statusCode).toBeGreaterThanOrEqual(500);
      expect((await c2c(p, { to: "+15145550199" })).statusCode).toBe(201);
      expect(createCall).toHaveBeenCalledTimes(2);
    });

    it("two different members can call at the same time", async () => {
      const p = await makePartner();
      await readyLawyer(p);
      await linkedLawyer(p, "avocat-7", "+15145550178");
      expect((await call("PUT", "/v1/partner/members/avocat-7/number", p.h, { e164: "+15145550178" })).statusCode).toBe(200);
      const rs = await Promise.all([c2c(p, { to: "+15145550199" }), c2c(p, { to: "+15145550199" }, "avocat-7")]);
      expect(rs.map((r) => r.statusCode)).toEqual([201, 201]);
      expect(createCall).toHaveBeenCalledTimes(2);
      expect(twilioPost).toBeTypeOf("function");
    });
  });
}
