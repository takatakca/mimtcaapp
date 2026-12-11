import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRepository } from "../src/repo/memory.js";
import { PostgresRepository } from "../src/repo/postgres.js";
import type { Repository } from "../src/repo/types.js";
import type { PartnerGrant } from "../src/repo/partners.js";

// Same behaviour from the memory and Postgres « MIMT Connect » repositories (supabase/migrations/0023_partners.sql).
const pgUrl = process.env.TEST_DATABASE_URL;
const impls: Array<[string, () => Repository, boolean]> = [
  ["memory", () => new MemoryRepository(), true],
  ["postgres", () => new PostgresRepository(pgUrl ?? "postgres://unused", { max: 4 }), Boolean(pgUrl)],
];

const at = new Date("2026-10-29T12:00:00Z");
const grant: PartnerGrant = {
  scopes: ["calls.read", "calls.place", "line.manage"],
  requiredScopes: ["calls.read"],
  purposes: { "calls.read": "Suivre les appels de référence.", "calls.place": "Rappeler les clients.", "line.manage": "Choisir la ligne." },
  consentVersion: "2026-10-31",
  scopeSetVersion: 1,
};

for (const [name, make, enabled] of impls) {
  describe.skipIf(!enabled)(`partners repository contract: ${name}`, () => {
    let repo: Repository;
    beforeAll(() => {
      repo = make();
    });
    afterAll(() => repo.close());
    beforeEach(async () => {
      if (repo instanceof PostgresRepository) {
        await repo.sql.unsafe(
          "truncate partner_consultations, meetings, partner_access_log, partner_consent_receipts, partner_terms_acceptances, partner_member_availability, partner_member_links, partner_link_requests, partner_webhook_events, partner_calls, partner_credit_ledger, partner_hunt_groups, partner_members, partner_api_keys, partners, businesses, telecom_accounts, users cascade",
        );
      } else repo = make();
    });

    async function partner() {
      const u = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: "Owner" });
      const a = await repo.createAccount({ ownerUserId: u.id, kind: "business", status: "ACTIVE_INDEPENDENT", riskTier: "standard" });
      const b = await repo.pbx.createBusiness({ name: "Besoin Avocat", takatakBusinessId: null, telecomAccountId: a.id, mainNumber: null, locale: "fr-CA" });
      return repo.partners.createPartner({ businessId: b.id, name: "besoinavocat.ca", creditPerMinute: null, createdBy: u.id });
    }
    const credit = (partnerId: string, reason: "topup" | "call" | "adjustment", credits: number, key: string) =>
      repo.partners.applyCredit({ partnerId, reason, credits, idempotencyKey: key, reference: reason, at });

    it("one partner per business; patch keeps unspecified fields", async () => {
      const p = await partner();
      expect(p).toMatchObject({ status: "active", creditBalance: 0, creditPerMinute: null, webhookUrl: null });
      await expect(repo.partners.createPartner({ businessId: p.businessId, name: "dup", creditPerMinute: null, createdBy: null })).rejects.toThrow();
      const u = await repo.partners.updatePartner(p.id, { webhookUrl: "https://hooks.example.com/x", creditPerMinute: 3 });
      expect(u).toMatchObject({ name: "besoinavocat.ca", webhookUrl: "https://hooks.example.com/x", creditPerMinute: 3 });
      expect((await repo.partners.getPartnerByBusiness(p.businessId))?.id).toBe(p.id);
    });

    it("credits: idempotent, a call debit stops at zero, an adjustment below zero is refused", async () => {
      const p = await partner();
      expect(await credit(p.id, "topup", 5, "topup:a")).toMatchObject({ status: "applied", balance: 5, row: { delta: 5, balanceAfter: 5 } });
      expect(await credit(p.id, "topup", 5, "topup:a")).toMatchObject({ status: "duplicate", balance: 5 });
      expect(await credit(p.id, "call", 8, "call:CA1")).toMatchObject({ status: "applied", balance: 0, row: { delta: -5, balanceAfter: 0 } });
      expect(await credit(p.id, "call", 4, "call:CA2")).toMatchObject({ status: "applied", balance: 0, row: { delta: 0, balanceAfter: 0 } });
      expect(await credit(p.id, "call", 4, "call:CA2")).toMatchObject({ status: "duplicate" });
      expect(await credit(p.id, "adjustment", -1, "adj:1")).toEqual({ status: "insufficient", balance: 0 });
      expect((await repo.partners.getPartner(p.id))!.creditBalance).toBe(0);
      const ledger = await repo.partners.listLedger(p.id, 10);
      expect(ledger.map((l) => l.delta)).toEqual([0, -5, 5]);
      expect(ledger.every((l) => l.balanceAfter >= 0)).toBe(true);
    });

    it("concurrent debits never overdraw and pay once per key", async () => {
      const p = await partner();
      await credit(p.id, "topup", 10, "topup:b");
      const results = await Promise.all([1, 2, 3, 4, 5, 6].map((i) => credit(p.id, "call", 3, `call:C${i % 3}`)));
      expect(results.filter((r) => r.status === "applied")).toHaveLength(3);
      expect((await repo.partners.getPartner(p.id))!.creditBalance).toBe(1);
    });

    it("api keys by hash; revoke once", async () => {
      const p = await partner();
      const k = await repo.partners.createApiKey({ partnerId: p.id, prefix: "mimt_pk_abcdef", keySha256: "a".repeat(64), label: null, createdBy: null });
      expect((await repo.partners.findApiKeyByHash("a".repeat(64)))?.id).toBe(k.id);
      expect(await repo.partners.revokeApiKey(p.id, k.id, at)).toMatchObject({ revokedAt: at });
      expect(await repo.partners.revokeApiKey(p.id, k.id, at)).toBeNull();
    });

    it("members upsert on externalId; hunt groups on key", async () => {
      const p = await partner();
      const fields = { name: "Me Roy", email: null, phone: "+15145550107", handle: null, language: "fr" as const, active: true, extensionId: null };
      const a = await repo.partners.upsertMember(p.id, "avocat-7", fields);
      const b = await repo.partners.upsertMember(p.id, "avocat-7", { ...fields, active: false });
      expect([a.created, b.created]).toEqual([true, false]);
      expect(b.member).toMatchObject({ id: a.member.id, active: false });
      await repo.partners.upsertMember(p.id, "avocat-10", fields);
      expect((await repo.partners.listMembers(p.id)).map((m) => m.externalId)).toEqual(["avocat-10", "avocat-7"]);

      const g1 = await repo.pbx.createRingGroup({ businessId: p.businessId, name: "A", number: null, strategy: "simultaneous", memberExtensionIds: [], timeoutS: 20, overflow: null });
      const h = await repo.partners.upsertHuntGroup({ partnerId: p.id, key: "trouver-un-avocat", ringGroupId: g1.id });
      expect((await repo.partners.upsertHuntGroup({ partnerId: p.id, key: "trouver-un-avocat", ringGroupId: g1.id })).id).toBe(h.id);
      expect((await repo.partners.getHuntGroupByRingGroup(g1.id))?.key).toBe("trouver-un-avocat");
    });

    it("createCallOnce: exactly one of 8 concurrent webhook retries inserts the call; the others see the same row", async () => {
      const p = await partner();
      const input = { partnerId: p.id, direction: "inbound" as const, fromNumber: "+14385550199", toNumber: "+15145550100", huntGroupKey: "g", callSid: "CAonce", startedAt: at };
      const results = await Promise.all(Array.from({ length: 8 }, () => repo.partners.createCallOnce(input)));
      expect(results.filter((r) => r.created)).toHaveLength(1);
      expect(new Set(results.map((r) => r.call.id)).size).toBe(1);
      expect((await repo.partners.createCallOnce(input)).created).toBe(false);
      expect((await repo.partners.createCall(input)).id).toBe(results[0]!.call.id);
    });

    it("claimEventForDelivery: exactly one of 8 concurrent runs gets a due event; the lease hides it, then returns it", async () => {
      const p = await partner();
      const ev = await repo.partners.enqueueEvent({ partnerId: p.id, eventType: "member.number_changed", payload: { member_external_id: "avocat-7" }, at });
      const lease = new Date(at.getTime() + 120_000);
      const got = await Promise.all(Array.from({ length: 8 }, () => repo.partners.claimEventForDelivery(ev.id, at, lease)));
      expect(got.filter(Boolean)).toHaveLength(1);
      expect((await repo.partners.listDueEvents(at, 10)).some((e) => e.id === ev.id)).toBe(false);
      expect((await repo.partners.listDueEvents(lease, 10)).some((e) => e.id === ev.id)).toBe(true); // the run died: due again
      await repo.partners.markEventDelivered(ev.id, lease);
      expect(await repo.partners.claimEventForDelivery(ev.id, new Date(lease.getTime() + 1), lease)).toBe(false);
      expect(await repo.partners.claimEventForDelivery("00000000-0000-0000-0000-000000000000", at, lease)).toBe(false);
    });

    it("markCreditsExhausted: exactly one of 8 concurrent callers flips the flag; a top-up clearing it allows one more", async () => {
      const p = await partner();
      const results = await Promise.all(Array.from({ length: 8 }, () => repo.partners.markCreditsExhausted(p.id, at)));
      expect(results.filter(Boolean)).toHaveLength(1);
      expect((await repo.partners.getPartner(p.id))!.creditsExhaustedAt).not.toBeNull();
      await repo.partners.updatePartner(p.id, { creditsExhaustedAt: null });
      expect(await repo.partners.markCreditsExhausted(p.id, at)).toBe(true);
      expect(await repo.partners.markCreditsExhausted("00000000-0000-0000-0000-000000000000", at)).toBe(false);
    });

    it("calls: once per CallSid, first answer wins, finalized once, listed after `since`", async () => {
      const p = await partner();
      const m = (await repo.partners.upsertMember(p.id, "avocat-7", { name: "Me Roy", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const base = { partnerId: p.id, direction: "inbound" as const, fromNumber: "+14385550199", toNumber: "+15145550100", huntGroupKey: "g" };
      const c1 = await repo.partners.createCall({ ...base, callSid: "CA1", startedAt: at });
      expect((await repo.partners.createCall({ ...base, callSid: "CA1", startedAt: at })).id).toBe(c1.id);
      const later = new Date(at.getTime() + 60_000);
      await repo.partners.createCall({ ...base, callSid: "CA2", startedAt: later });

      expect(await repo.partners.markAnswered(c1.id, { memberId: m.id, externalId: "avocat-7", legSid: "L1", at })).toMatchObject({ externalId: "avocat-7", answeredLegSid: "L1" });
      expect(await repo.partners.markAnswered(c1.id, { memberId: m.id, externalId: "avocat-7", legSid: "L2", at })).toBeNull();
      const [x, y] = await Promise.all([repo.partners.claimFinalize(c1.id, at), repo.partners.claimFinalize(c1.id, at)]);
      expect([x, y].filter(Boolean)).toHaveLength(1);
      expect(await repo.partners.updateCall(c1.id, { talkS: 61, creditsCharged: 4, billing: "billed", endedAt: later })).toMatchObject({ talkS: 61, billing: "billed" });

      expect((await repo.partners.listCalls(p.id, { limit: 10 })).map((c) => c.callSid)).toEqual(["CA1", "CA2"]);
      expect((await repo.partners.listCalls(p.id, { since: at, limit: 10 })).map((c) => c.callSid)).toEqual(["CA2"]);
      expect((await repo.partners.listCalls(p.id, { externalId: "avocat-7", limit: 10 })).map((c) => c.callSid)).toEqual(["CA1"]);
      expect((await repo.partners.listRecentCalls(p.id, 1)).map((c) => c.callSid)).toEqual(["CA2"]);
    });

    async function completionFixture() {
      const p = await partner();
      await repo.partners.updatePartner(p.id, { webhookUrl: "https://hooks.example.test/partner" });
      await credit(p.id, "topup", 100, "topup:atomic");
      const m = (await repo.partners.upsertMember(p.id, "avocat-atomic", { name: "Fixture", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const c = await repo.partners.createCall({ partnerId: p.id, callSid: "CAatomic", direction: "inbound", fromNumber: "+15145550100", toNumber: "+15145550101", huntGroupKey: null, startedAt: at });
      await repo.partners.markAnswered(c.id, { memberId: m.id, externalId: m.externalId, legSid: "CAatomicLeg", at });
      return { p, c, input: { callSid: c.callSid, at: new Date(at.getTime() + 600_000), endedAt: new Date(at.getTime() + 150_000), defaultCreditPerMinute: 2 } };
    }

    it("atomic completion: concurrent callbacks/reconcilers debit once and enqueue once, including a lost successful response", async () => {
      const { p, input } = await completionFixture();
      const results = await Promise.all(Array.from({ length: 8 }, () => repo.partners.finalizeCall(input)));
      expect(results.filter(Boolean)).toHaveLength(1);
      expect((await repo.partners.getPartner(p.id))?.creditBalance).toBe(94);
      expect((await repo.partners.listLedger(p.id, 20)).filter((l) => l.reason === "call")).toHaveLength(1);
      expect((await repo.partners.listDueEvents(input.at, 20)).filter((e) => e.eventType === "call.completed")).toHaveLength(1);
      if (repo instanceof PostgresRepository) { await repo.close(); repo = make(); }
      // A caller that lost the COMMIT response retries against a new connection/process.
      expect(await repo.partners.finalizeCall(input)).toBeNull();
      expect((await repo.partners.getPartner(p.id))?.creditBalance).toBe(94);
      expect((await repo.partners.getCallBySid(input.callSid))?.talkS).toBe(150);
    });

    it("late leg writers cannot rewrite a finalized call or attach an answer after completion", async () => {
      const { p, c, input } = await completionFixture();
      expect(await repo.partners.recordLegDuration(c.id, "wrong-leg", 61)).toBe(false);
      expect(await repo.partners.recordLegDuration(c.id, "CAatomicLeg", 61)).toBe(true);
      expect(await repo.partners.finalizeCall(input)).toMatchObject({ cost: 4, charged: 4 });
      expect(await repo.partners.recordLegDuration(c.id, "CAatomicLeg", 150)).toBe(false);
      expect((await repo.partners.getCallBySid(c.callSid))?.talkS).toBe(61);
      expect((await repo.partners.getPartner(p.id))?.creditBalance).toBe(96);
      const unanswered = await repo.partners.createCall({ partnerId: p.id, callSid: "CAunansweredAtomic", direction: "inbound", fromNumber: "+15145550100", toNumber: "+15145550101", huntGroupKey: null, startedAt: at });
      await repo.partners.finalizeCall({ ...input, callSid: unanswered.callSid });
      const member = (await repo.partners.listMembers(p.id))[0]!;
      expect(await repo.partners.markAnswered(unanswered.id, { memberId: member.id, externalId: member.externalId, legSid: "CAlate", at })).toBeNull();
    });

    it("atomic completion: an outbox failure rolls back debit/call, then a fresh process retries exactly once", async () => {
      const { p, input } = await completionFixture();
      let restore = async () => {};
      if (repo instanceof PostgresRepository) {
        const pg = repo;
        await pg.sql.unsafe(`create or replace function test_fail_partner_completion() returns trigger language plpgsql as $$
          begin if new.event_type = 'call.completed' then raise exception 'injected completion outbox failure'; end if; return new; end $$;
          create trigger test_fail_partner_completion before insert on partner_webhook_events for each row execute function test_fail_partner_completion();`);
        restore = async () => { await pg.sql.unsafe("drop trigger test_fail_partner_completion on partner_webhook_events; drop function test_fail_partner_completion()"); };
      } else {
        // Memory's synchronous transaction has the same rollback contract; this hook fails after its debit.
        const spy = vi.spyOn(repo.partners as unknown as { enqueueEventSync: () => unknown }, "enqueueEventSync").mockImplementationOnce(() => { throw new Error("injected completion outbox failure"); });
        restore = async () => { spy.mockRestore(); };
      }
      try { await expect(repo.partners.finalizeCall(input)).rejects.toThrow(/injected completion outbox failure/); }
      finally { await restore(); }
      expect((await repo.partners.getPartner(p.id))?.creditBalance).toBe(100);
      expect((await repo.partners.getCallBySid(input.callSid))?.finalizedAt).toBeNull();
      expect((await repo.partners.listLedger(p.id, 20)).filter((l) => l.reason === "call")).toHaveLength(0);
      expect((await repo.partners.listDueEvents(input.at, 20)).filter((e) => e.eventType === "call.completed")).toHaveLength(0);
      if (repo instanceof PostgresRepository) { await repo.close(); repo = make(); }
      expect(await repo.partners.finalizeCall(input)).toMatchObject({ cost: 6, charged: 6, call: { talkS: 150, billing: "billed" } });
      expect(await repo.partners.finalizeCall(input)).toBeNull();
      expect((await repo.partners.getPartner(p.id))?.creditBalance).toBe(94);
      expect((await repo.partners.listDueEvents(input.at, 20)).filter((e) => e.eventType === "call.completed")).toHaveLength(1);
    });

    it("open-call keyset pagination visits every row once even when timestamps tie", async () => {
      const p = await partner();
      for (let i = 0; i < 5; i++) await repo.partners.createCall({ partnerId: p.id, callSid: `CApage${i}`, direction: "inbound", fromNumber: "+15145550100", toNumber: "+15145550101", huntGroupKey: null, startedAt: at });
      const cutoff = new Date(at.getTime() + 1);
      const first = await repo.partners.listOpenCalls(cutoff, 2);
      const second = await repo.partners.listOpenCalls(cutoff, 2, first[1]);
      const third = await repo.partners.listOpenCalls(cutoff, 2, second[1]);
      expect(new Set([...first, ...second, ...third].map((c) => c.id)).size).toBe(5);
      expect(third).toHaveLength(1);
      expect(await repo.partners.listOpenCalls(cutoff, 2, third[0])).toEqual([]);
    });

    it("lot A: slug unique; link requests single use, invalidated by a newer one or 5 wrong attempts", async () => {
      const p = await partner();
      expect(p.slug).toBeNull();
      expect(await repo.partners.updatePartner(p.id, { slug: "besoinavocat" })).toMatchObject({ slug: "besoinavocat" });
      expect((await repo.partners.getPartnerBySlug("besoinavocat"))?.id).toBe(p.id);
      const m = (await repo.partners.upsertMember(p.id, "avocat-7", { name: "Me Roy", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const exp = new Date(at.getTime() + 15 * 60_000);
      const r1 = await repo.partners.createLinkRequest({ partnerId: p.id, memberId: m.id, codeSha256: "1".repeat(64), expiresAt: exp, at });
      const r2 = await repo.partners.createLinkRequest({ partnerId: p.id, memberId: m.id, codeSha256: "2".repeat(64), expiresAt: exp, at });
      expect((await repo.partners.getLinkRequest(r1.id))?.invalidatedAt).toEqual(at);
      expect(await repo.partners.consumeLinkRequest(r1.id, at)).toBe(false);
      expect((await repo.partners.findLinkRequestByHash("2".repeat(64)))?.id).toBe(r2.id);
      expect(await repo.partners.consumeLinkRequest(r2.id, exp)).toBe(false); // expired at expiresAt
      const [a, b] = await Promise.all([repo.partners.consumeLinkRequest(r2.id, at), repo.partners.consumeLinkRequest(r2.id, at)]);
      expect([a, b].filter(Boolean)).toHaveLength(1);
      const r3 = await repo.partners.createLinkRequest({ partnerId: p.id, memberId: m.id, codeSha256: "3".repeat(64), expiresAt: exp, at });
      for (let i = 1; i <= 4; i++) expect((await repo.partners.recordLinkRequestFailure(r3.id, 5, at))?.invalidatedAt).toBeNull();
      expect(await repo.partners.recordLinkRequestFailure(r3.id, 5, at)).toMatchObject({ attempts: 5, invalidatedAt: at });
      await expect(repo.partners.createLinkRequest({ partnerId: p.id, memberId: m.id, codeSha256: "3".repeat(64), expiresAt: exp, at })).rejects.toThrow();
    });

    it("lot A: one active link per member and per user per partner; revoke once; number on active links only", async () => {
      const p = await partner();
      const mk = async (id: string) =>
        (await repo.partners.upsertMember(p.id, id, { name: id, email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const [m1, m2] = [await mk("avocat-1"), await mk("avocat-2")];
      const u1 = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: "Me Un" });
      const u2 = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: "Me Deux" });
      const l1 = await repo.partners.createLink({ partnerId: p.id, memberId: m1.id, userId: u1.id, requestId: null, at, grant });
      expect(l1.status).toBe("created");
      const link = l1.status === "created" ? l1.link : null;
      expect(await repo.partners.createLink({ partnerId: p.id, memberId: m1.id, userId: u2.id, requestId: null, at, grant })).toEqual({ status: "member_taken" });
      expect(await repo.partners.createLink({ partnerId: p.id, memberId: m2.id, userId: u1.id, requestId: null, at, grant })).toEqual({ status: "user_taken" });
      expect((await repo.partners.getActiveLinkByMember(m1.id))?.id).toBe(link!.id);
      expect((await repo.partners.getActiveLinkByUser(p.id, u1.id))?.id).toBe(link!.id);
      expect((await repo.partners.listActiveLinksByUser(u1.id)).map((l) => l.id)).toEqual([link!.id]);
      const acct = await repo.createAccount({ ownerUserId: u1.id, kind: "consumer", status: "ACTIVE_INDEPENDENT", riskTier: "standard" });
      const n = await repo.createNumber({ e164: "+15145550177", twilioSid: "PNlink", telecomAccountId: acct.id, kind: "local", state: "active", lastActivityAt: at, stateChangedAt: at });
      expect(await repo.partners.setLinkNumber(link!.id, n.id)).toMatchObject({ numberId: n.id });
      expect(await repo.partners.revokeLink(link!.id, "user", at)).toMatchObject({ revokedBy: "user", revokedAt: at });
      expect(await repo.partners.revokeLink(link!.id, "partner", at)).toBeNull();
      expect(await repo.partners.setLinkNumber(link!.id, null)).toBeNull();
      expect(await repo.partners.getActiveLinkByMember(m1.id)).toBeNull();
      expect((await repo.partners.createLink({ partnerId: p.id, memberId: m1.id, userId: u2.id, requestId: null, at, grant })).status).toBe("created");
    });

    it("lot A: outbound calls carry their member and reference; open ones are counted", async () => {
      const p = await partner();
      const m = (await repo.partners.upsertMember(p.id, "avocat-7", { name: "Me Roy", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const c = await repo.partners.createCall({
        partnerId: p.id, callSid: "CAout1", direction: "outbound", fromNumber: "+15145550177", toNumber: "+15145550199", huntGroupKey: null, startedAt: at,
        memberId: m.id, externalId: "avocat-7", reference: "dossier-1",
      });
      expect(c).toMatchObject({ memberId: m.id, externalId: "avocat-7", reference: "dossier-1", direction: "outbound" });
      expect(await repo.partners.countOpenOutboundCalls(m.id, new Date(at.getTime() - 1000))).toBe(1);
      // Reconciliation: open calls started before the cut-off, oldest first; a finalized call leaves the list.
      const open = (cutoff: Date) => repo.partners.listOpenCalls(cutoff, 10).then((rows) => rows.filter((r) => r.partnerId === p.id).map((r) => r.id));
      expect(await open(at)).toEqual([]);
      expect(await open(new Date(at.getTime() + 1000))).toEqual([c.id]);
      await repo.partners.claimFinalize(c.id, at);
      expect(await open(new Date(at.getTime() + 1000))).toEqual([]);
      expect(await repo.partners.countOpenOutboundCalls(m.id, new Date(at.getTime() - 1000))).toBe(0);
      const ev = await repo.partners.enqueueEvent({ partnerId: p.id, eventType: "member.number_changed", payload: { member_external_id: "avocat-7" }, at });
      expect((await repo.partners.getEvent(ev.id))?.payload).toEqual({ member_external_id: "avocat-7" });
    });

    it("lot B: availability defaults, patches only the given fields, null clears, weekly round-trips", async () => {
      const p = await partner();
      const mk = async (id: string) =>
        (await repo.partners.upsertMember(p.id, id, { name: id, email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const [m1, m2] = [await mk("avocat-1"), await mk("avocat-2")];
      expect(await repo.partners.getAvailability(m1.id)).toBeNull();
      expect(await repo.partners.listAvailability(p.id)).toEqual([]);

      const created = await repo.partners.upsertAvailability(p.id, m1.id, { userStatus: "busy" });
      expect(created).toMatchObject({ memberId: m1.id, partnerId: p.id, status: "available", weekly: null, until: null, userStatus: "busy" });
      const weekly = { mon: [{ open: "09:00", close: "12:00" }, { open: "13:00", close: "17:00" }], tue: [], wed: [], thu: [], fri: [{ open: "09:00", close: "17:00" }], sat: [], sun: [] };
      const until = new Date(at.getTime() + 3600_000);
      const set = await repo.partners.upsertAvailability(p.id, m1.id, { status: "offline", weekly, until });
      // userStatus left as it was (not in the patch).
      expect(set).toMatchObject({ status: "offline", weekly, until, userStatus: "busy" });
      const cleared = await repo.partners.upsertAvailability(p.id, m1.id, { weekly: null, until: null, userStatus: null });
      expect(cleared).toMatchObject({ status: "offline", weekly: null, until: null, userStatus: null });
      await repo.partners.upsertAvailability(p.id, m2.id, { status: "busy" });
      expect((await repo.partners.listAvailability(p.id)).map((a) => a.status).sort()).toEqual(["busy", "offline"]);
      expect((await repo.partners.getAvailability(m2.id))?.status).toBe("busy");
    });

    it("lot B: the subscription view sent is swapped only when it changes, on active links only", async () => {
      const p = await partner();
      const m = (await repo.partners.upsertMember(p.id, "avocat-9", { name: "Me Neuf", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const u = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: "Me Neuf" });
      const res = await repo.partners.createLink({ partnerId: p.id, memberId: m.id, userId: u.id, requestId: null, at, grant });
      const link = res.status === "created" ? res.link : null;
      expect(await repo.partners.swapLinkSubscriptionState(link!.id, "free|none|1")).toBe(true);
      expect(await repo.partners.swapLinkSubscriptionState(link!.id, "free|none|1")).toBe(false);
      expect(await repo.partners.swapLinkSubscriptionState(link!.id, "premium|active|1")).toBe(true);
      await repo.partners.revokeLink(link!.id, "user", at);
      expect(await repo.partners.swapLinkSubscriptionState(link!.id, "premium|canceled|1")).toBe(false);
      const ev = await repo.partners.enqueueEvent({ partnerId: p.id, eventType: "member.availability_changed", payload: { member_external_id: "avocat-9", effective_status: "busy" }, at });
      expect((await repo.partners.getEvent(ev.id))?.eventType).toBe("member.availability_changed");
      for (const type of ["member.subscription_changed", "member.port_in_updated"] as const) {
        expect((await repo.partners.enqueueEvent({ partnerId: p.id, eventType: type, payload: {}, at })).eventType).toBe(type);
      }
    });

    it("consent: a link keeps its grant; setLinkGrant on active links only; upgrade requests carry their link and scopes", async () => {
      const p = await partner();
      const m = (await repo.partners.upsertMember(p.id, "avocat-5", { name: "Me Cinq", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const u = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: "Me Cinq" });
      const res = await repo.partners.createLink({ partnerId: p.id, memberId: m.id, userId: u.id, requestId: null, at, grant });
      const link = res.status === "created" ? res.link : null;
      expect(link).toMatchObject({ ...grant, consentedAt: at });
      expect((await repo.partners.getLink(link!.id))?.purposes).toEqual(grant.purposes);
      const later = new Date(at.getTime() + 60_000);
      const upgraded = await repo.partners.setLinkGrant(link!.id, { ...grant, scopes: ["calls.read", "subscription.read"], requiredScopes: [], purposes: { "calls.read": "x".repeat(12) } }, later);
      expect(upgraded).toMatchObject({ scopes: ["calls.read", "subscription.read"], requiredScopes: [], consentedAt: later });
      expect((await repo.partners.listActiveLinksByUser(u.id))[0]?.scopes).toEqual(["calls.read", "subscription.read"]);
      const items = [{ scope: "porting.read" as const, purpose: "Suivre le transfert du numéro.", required: true }];
      const exp = new Date(at.getTime() + 15 * 60_000);
      const r = await repo.partners.createLinkRequest({ partnerId: p.id, memberId: m.id, codeSha256: "9".repeat(64), expiresAt: exp, at, kind: "upgrade", linkId: link!.id, scopes: items });
      expect(r).toMatchObject({ kind: "upgrade", linkId: link!.id, scopes: items });
      expect((await repo.partners.findLinkRequestByHash("9".repeat(64)))?.scopes).toEqual(items);
      // An upgrade needs its link, a plain link request has none (0029 check constraint).
      await expect(repo.partners.createLinkRequest({ partnerId: p.id, memberId: m.id, codeSha256: "8".repeat(64), expiresAt: exp, at, kind: "upgrade", linkId: null })).rejects.toThrow();
      await repo.partners.revokeLink(link!.id, "user", at);
      expect(await repo.partners.setLinkGrant(link!.id, grant, at)).toBeNull();
      if (repo instanceof PostgresRepository) {
        // Only known scope names (0029 check constraint).
        await expect(repo.sql.unsafe(`update partner_member_links set scopes = array['calls.write'] where id = $1`, [link!.id])).rejects.toThrow();
      }
    });

    it("consent: terms acceptances and receipts are append-only; latest terms wins; receipts newest first", async () => {
      const p = await partner();
      const recorder = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: "Admin" });
      const base = {
        partnerId: p.id, termsVersion: "2026-10-01", acceptedAt: at, signerName: "Julie Gagnon", signerTitle: "Présidente", legalName: "BesoinAvocat inc.",
        privacyContactEmail: "vieprivee@besoinavocat.ca", purposes: { "calls.read": "Suivre les appels de référence." }, recordedBy: recorder.id,
      };
      expect(await repo.partners.latestTermsAcceptance(p.id)).toBeNull();
      await repo.partners.addTermsAcceptance({ ...base, at });
      const t2 = await repo.partners.addTermsAcceptance({ ...base, termsVersion: "2026-10-31", purposes: { "calls.read": "a".repeat(12), "porting.read": "b".repeat(12) }, at: new Date(at.getTime() + 1000) });
      expect(await repo.partners.latestTermsAcceptance(p.id)).toMatchObject({ id: t2.id, termsVersion: "2026-10-31", purposes: { "calls.read": "a".repeat(12), "porting.read": "b".repeat(12) } });

      const m = (await repo.partners.upsertMember(p.id, "avocat-6", { name: "Me Six", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const u = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: "Me Six" });
      const res = await repo.partners.createLink({ partnerId: p.id, memberId: m.id, userId: u.id, requestId: null, at, grant });
      const link = res.status === "created" ? res.link : null;
      const receipt = {
        linkId: link!.id, partnerId: p.id, memberId: m.id, userId: u.id, actor: "user" as const, scopes: grant.scopes, changed: grant.scopes,
        requiredScopes: grant.requiredScopes, purposes: grant.purposes, consentVersion: "2026-10-31", scopeSetVersion: 1, termsVersion: "2026-10-31",
        device: "Chrome · Windows", network: "203.0.113.0/24",
      };
      await repo.partners.addConsentReceipt({ ...receipt, action: "granted", at });
      const second = await repo.partners.addConsentReceipt({ ...receipt, action: "scope_revoked", scopes: ["calls.read"], changed: ["calls.place"], at: new Date(at.getTime() + 1000) });
      const list = await repo.partners.listConsentReceipts(link!.id, 10);
      expect(list.map((r) => r.action)).toEqual(["scope_revoked", "granted"]);
      expect(list[0]).toMatchObject({ id: second.id, scopes: ["calls.read"], changed: ["calls.place"], purposes: grant.purposes, device: "Chrome · Windows", network: "203.0.113.0/24" });
      if (repo instanceof PostgresRepository) {
        await expect(repo.sql.unsafe(`update partner_consent_receipts set scopes = '{}' where id = $1`, [second.id])).rejects.toThrow(/never updated/);
        await expect(repo.sql.unsafe(`update partner_terms_acceptances set legal_name = 'x' where id = $1`, [t2.id])).rejects.toThrow(/never updated/);
        // A full IP address is refused: only a /24 or /48 network class fits.
        await expect(repo.partners.addConsentReceipt({ ...receipt, action: "granted", network: "203.0.113.57", at })).rejects.toThrow();
      }
    });

    it("consent: the access log lists newest first per link and prunes by age; calls and events remember their link", async () => {
      const p = await partner();
      const m = (await repo.partners.upsertMember(p.id, "avocat-8", { name: "Me Huit", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const u = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: "Me Huit" });
      const res = await repo.partners.createLink({ partnerId: p.id, memberId: m.id, userId: u.id, requestId: null, at, grant });
      const link = res.status === "created" ? res.link : null;
      const old = new Date(at.getTime() - 91 * 86_400_000);
      await repo.partners.logAccess({ partnerId: p.id, linkId: link!.id, scope: "calls.read", route: "GET /v1/partner/calls", outcome: "allowed", at: old });
      await repo.partners.logAccess({ partnerId: p.id, linkId: link!.id, scope: "subscription.read", route: "GET /v1/partner/members/:externalId/subscription", outcome: "denied", at });
      expect((await repo.partners.listAccessLog(link!.id, 50)).map((e) => [e.scope, e.outcome])).toEqual([["subscription.read", "denied"], ["calls.read", "allowed"]]);
      expect(await repo.partners.pruneAccessLog(new Date(at.getTime() - 90 * 86_400_000))).toBe(1);
      expect((await repo.partners.listAccessLog(link!.id, 50)).map((e) => e.scope)).toEqual(["subscription.read"]);

      const c = await repo.partners.createCall({ partnerId: p.id, callSid: "CAlink1", direction: "inbound", fromNumber: "+15145550199", toNumber: "+15145550100", huntGroupKey: null, startedAt: at });
      expect(c.linkId).toBeNull();
      expect(await repo.partners.markAnswered(c.id, { memberId: m.id, externalId: "avocat-8", legSid: "CAleg1", at, linkId: link!.id })).toMatchObject({ linkId: link!.id });
      await repo.partners.updateCall(c.id, { recordingId: null });
      expect((await repo.partners.getCallBySid("CAlink1"))?.linkId).toBe(link!.id);
      const ev = await repo.partners.enqueueEvent({ partnerId: p.id, eventType: "member.consent_updated", payload: { scopes: ["calls.read"] }, at, linkId: link!.id });
      expect(await repo.partners.getEvent(ev.id)).toMatchObject({ linkId: link!.id, eventType: "member.consent_updated", payload: { scopes: ["calls.read"] } });
    });

    it("video consultations (0030): video.host is a known scope; a consultation per meeting, newest first, per member", async () => {
      const p = await partner();
      const m = (await repo.partners.upsertMember(p.id, "avocat-9", { name: "Me Neuf", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const other = (await repo.partners.upsertMember(p.id, "avocat-10", { name: "Me Dix", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const u = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: "Me Neuf" });
      const res = await repo.partners.createLink({ partnerId: p.id, memberId: m.id, userId: u.id, requestId: null, at, grant: { ...grant, scopes: ["calls.read", "video.host"], purposes: { "video.host": "Consultations." } } });
      const link = res.status === "created" ? res.link : null;
      expect(link?.scopes).toEqual(["calls.read", "video.host"]);
      await repo.partners.logAccess({ partnerId: p.id, linkId: link!.id, scope: "video.host", route: "POST /v1/partner/members/:externalId/consultations", outcome: "allowed", at });
      const meeting = (title: string) =>
        repo.meetings.create({ businessId: p.businessId, hostUserId: u.id, title, roomName: `mimt-${title.repeat(32)}`, scheduledStart: null, scheduledEnd: null, lobbyEnabled: true });
      const [m1, m2] = [await meeting("a"), await meeting("b")];
      const c1 = await repo.partners.createConsultation({ partnerId: p.id, memberId: m.id, linkId: link!.id, meetingId: m1.id, reference: "dossier-1", at });
      const c2 = await repo.partners.createConsultation({ partnerId: p.id, memberId: m.id, linkId: link!.id, meetingId: m2.id, reference: null, at: new Date(at.getTime() + 60_000) });
      expect(c1).toMatchObject({ partnerId: p.id, memberId: m.id, linkId: link!.id, meetingId: m1.id, reference: "dossier-1" });
      expect(c1.createdAt.toISOString()).toBe(at.toISOString());
      await expect(repo.partners.createConsultation({ partnerId: p.id, memberId: m.id, linkId: link!.id, meetingId: m1.id, reference: null, at })).rejects.toThrow();
      expect((await repo.partners.listConsultations(p.id, { limit: 10 })).map((c) => c.id)).toEqual([c2.id, c1.id]);
      expect(await repo.partners.listConsultations(p.id, { memberId: other.id, limit: 10 })).toEqual([]);
      expect((await repo.partners.getConsultation(p.id, c1.id))?.meetingId).toBe(m1.id);
      expect((await repo.partners.getConsultationByMeeting(m2.id))?.id).toBe(c2.id);
      expect(await repo.partners.getConsultation(p.id, "00000000-0000-4000-8000-000000000000")).toBeNull();
      const ev = await repo.partners.enqueueEvent({ partnerId: p.id, eventType: "consultation.ended", payload: { consultation_id: c1.id }, at, linkId: link!.id });
      expect((await repo.partners.getEvent(ev.id))?.eventType).toBe("consultation.ended");
    });

    it("0029 migration (Postgres): links approved before scopes keep only the lot A scopes, with a « migrated » receipt", async () => {
      if (!(repo instanceof PostgresRepository)) return;
      const p = await partner();
      const m = (await repo.partners.upsertMember(p.id, "avocat-3", { name: "Me Trois", email: null, phone: null, handle: null, language: "fr", active: true, extensionId: null })).member;
      const u = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: "Me Trois" });
      const everything: PartnerGrant = { ...grant, scopes: ["calls.read", "calls.place", "line.manage", "subscription.read", "porting.read", "availability.manage", "recordings.read"] };
      const res = await repo.partners.createLink({ partnerId: p.id, memberId: m.id, userId: u.id, requestId: null, at, grant: everything });
      const link = res.status === "created" ? res.link : null;
      const pending = await repo.partners.createLinkRequest({ partnerId: p.id, memberId: m.id, codeSha256: "7".repeat(64), expiresAt: new Date(Date.now() + 600_000), at });
      // The data section of 0029, as it runs on a database with links from lots A and B.
      const sql = readFileSync(join(__dirname, "../../../supabase/migrations/0029_partner_consent.sql"), "utf8");
      const start = sql.indexOf("-- ---------------------------------------------------------------------- links approved before");
      const end = sql.indexOf("alter table partner_member_links\n  alter column consent_version");
      expect(start).toBeGreaterThan(0);
      expect(end).toBeGreaterThan(start);
      await repo.sql.unsafe(sql.slice(start, end));
      await repo.sql.unsafe(sql.slice(sql.indexOf("-- Pending codes were issued"), sql.indexOf("-- Calls answered or placed under a link")));
      expect(await repo.partners.getLink(link!.id)).toMatchObject({ scopes: ["calls.read", "calls.place", "line.manage"], consentVersion: "lot-a-2026-10-30", scopeSetVersion: 0 });
      const [receipt] = await repo.partners.listConsentReceipts(link!.id, 5);
      expect(receipt).toMatchObject({ action: "migrated", actor: "system", scopes: ["calls.read", "calls.place", "line.manage"], device: null, network: null });
      expect((await repo.partners.getLinkRequest(pending.id))?.invalidatedAt).not.toBeNull();
    });

    it("webhook outbox: due, failed with backoff, dead, delivered", async () => {
      const p = await partner();
      const e = await repo.partners.enqueueEvent({ partnerId: p.id, eventType: "call.ringing", payload: { call_id: "x" }, at });
      expect((await repo.partners.listDueEvents(at, 10)).map((r) => r.id)).toEqual([e.id]);
      await repo.partners.markEventFailed(e.id, "HTTP 500", new Date(at.getTime() + 30_000));
      expect(await repo.partners.listDueEvents(at, 10)).toEqual([]);
      expect(await repo.partners.getEvent(e.id)).toMatchObject({ attempts: 1, lastError: "HTTP 500", payload: { call_id: "x" } });
      await repo.partners.markEventDelivered(e.id, at);
      expect(await repo.partners.listDueEvents(new Date(at.getTime() + 3600_000), 10)).toEqual([]);
      const dead = await repo.partners.enqueueEvent({ partnerId: p.id, eventType: "call.completed", payload: {}, at });
      await repo.partners.markEventFailed(dead.id, "HTTP 410", null);
      expect(await repo.partners.listDueEvents(new Date(at.getTime() + 86_400_000), 10)).toEqual([]);
    });
  });
}
