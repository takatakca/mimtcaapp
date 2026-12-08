import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { MemoryRepository } from "../src/repo/memory.js";
import { PostgresRepository } from "../src/repo/postgres.js";
import type { Repository } from "../src/repo/types.js";
import type { CallerIdentityInput } from "../src/repo/callerIdentity.js";

// Same behaviour from the memory and Postgres repositories (supabase/migrations/0037_member_caller_identity.sql).
// The Postgres half only runs with TEST_DATABASE_URL (CI); locally it is skipped.
const pgUrl = process.env.TEST_DATABASE_URL;
const impls: Array<[string, () => Repository, boolean]> = [
  ["memory", () => new MemoryRepository(), true],
  ["postgres", () => new PostgresRepository(pgUrl ?? "postgres://unused", { max: 4 }), Boolean(pgUrl)],
];

const day = [{ open: "09:00", close: "17:00" }];
const weekly = { mon: day, tue: day, wed: day, thu: day, fri: day, sat: [], sun: [] };

for (const [name, make, enabled] of impls) {
  describe.skipIf(!enabled)(`caller identity repository contract: ${name}`, () => {
    let repo: Repository;
    beforeAll(() => {
      repo = make();
    });
    afterAll(() => repo.close());
    beforeEach(async () => {
      if (repo instanceof PostgresRepository) {
        await repo.sql.unsafe("truncate member_caller_identities, business_schedules, businesses, business_members, telecom_accounts, users cascade");
      } else repo = make();
    });

    const member = async (tag: string) => {
      const u = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: tag });
      const acct = await repo.createAccount({ ownerUserId: u.id, kind: "business", status: "ACTIVE_MANAGED", riskTier: "new" });
      const b = await repo.pbx.createBusiness({ name: tag, takatakBusinessId: null, telecomAccountId: acct.id, mainNumber: null, locale: "fr-CA" });
      const m = await repo.pbx.addMember({ businessId: b.id, userId: u.id, email: `${tag}@test.ca`, role: "owner", status: "active", invitedBy: null });
      return { businessId: b.id, memberId: m.id };
    };

    it("returns null when nothing is stored", async () => {
      const { memberId } = await member("A");
      expect(await repo.callerIdentities.get(memberId)).toBeNull();
      expect(await repo.callerIdentities.remove(memberId)).toBe(false);
    });

    it("stores a primary choice of each kind and replaces it (one row per member)", async () => {
      const { memberId } = await member("A");
      await repo.callerIdentities.put(memberId, { primary: { kind: "business" }, secondary: null });
      expect(await repo.callerIdentities.get(memberId)).toMatchObject({ memberId, primary: { kind: "business" }, secondary: null });
      await repo.callerIdentities.put(memberId, { primary: { kind: "extension" }, secondary: null });
      expect((await repo.callerIdentities.get(memberId))!.primary).toEqual({ kind: "extension" });
      const row = await repo.callerIdentities.put(memberId, { primary: { kind: "number", e164: "+14185550122" }, secondary: null });
      expect(row.primary).toEqual({ kind: "number", e164: "+14185550122" });
      expect((await repo.callerIdentities.get(memberId))!.primary).toEqual({ kind: "number", e164: "+14185550122" });
    });

    it("stores a secondary identity with its schedule, then clears it", async () => {
      const { businessId, memberId } = await member("A");
      const sched = await repo.schedules.create(businessId, { name: "Bureau", weekly, holidays: [], quebecHolidays: true });
      const input: CallerIdentityInput = {
        primary: { kind: "extension" },
        secondary: { choice: { kind: "number", e164: "+14185550122" }, scheduleId: sched.id, when: "closed" },
      };
      await repo.callerIdentities.put(memberId, input);
      expect(await repo.callerIdentities.get(memberId)).toMatchObject(input);
      await repo.callerIdentities.put(memberId, { primary: { kind: "extension" }, secondary: null });
      expect((await repo.callerIdentities.get(memberId))!.secondary).toBeNull();
    });

    it("is scoped per member and removable", async () => {
      const a = await member("A");
      const b = await member("B");
      await repo.callerIdentities.put(a.memberId, { primary: { kind: "business" }, secondary: null });
      expect(await repo.callerIdentities.get(b.memberId)).toBeNull();
      expect(await repo.callerIdentities.remove(a.memberId)).toBe(true);
      expect(await repo.callerIdentities.get(a.memberId)).toBeNull();
    });

    it("deleting the schedule keeps the row but the secondary has no schedule (inactive)", async () => {
      const { businessId, memberId } = await member("A");
      const sched = await repo.schedules.create(businessId, { name: "Bureau", weekly, holidays: [], quebecHolidays: true });
      await repo.callerIdentities.put(memberId, { primary: { kind: "business" }, secondary: { choice: { kind: "business" }, scheduleId: sched.id, when: "open" } });
      await repo.schedules.remove(businessId, sched.id);
      const row = await repo.callerIdentities.get(memberId);
      expect(row?.primary).toEqual({ kind: "business" });
      // Postgres: ON DELETE SET NULL. Memory has no cascade: the engine treats a missing schedule as inactive either way.
      if (repo instanceof PostgresRepository) expect(row?.secondary?.scheduleId).toBeNull();
    });
  });
}
