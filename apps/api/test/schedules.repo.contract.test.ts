import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { MemoryRepository } from "../src/repo/memory.js";
import { PostgresRepository } from "../src/repo/postgres.js";
import type { Repository } from "../src/repo/types.js";
import { SCHEDULE_NAME_TAKEN, type ScheduleInput } from "../src/repo/schedules.js";

// Same behaviour from the memory and Postgres schedules repositories (supabase/migrations/0031_business_schedules.sql).
const pgUrl = process.env.TEST_DATABASE_URL;
const impls: Array<[string, () => Repository, boolean]> = [
  ["memory", () => new MemoryRepository(), true],
  ["postgres", () => new PostgresRepository(pgUrl ?? "postgres://unused", { max: 4 }), Boolean(pgUrl)],
];

const day = [{ open: "09:00", close: "17:00" }];
const input = (name: string): ScheduleInput => ({
  name,
  weekly: { mon: day, tue: day, wed: [], thu: [], fri: [], sat: [], sun: [] },
  holidays: [{ date: "2026-12-26", name: "Lendemain de Noël" }],
  quebecHolidays: true,
});

for (const [name, make, enabled] of impls) {
  describe.skipIf(!enabled)(`schedules repository contract: ${name}`, () => {
    let repo: Repository;
    beforeAll(() => {
      repo = make();
    });
    afterAll(() => repo.close());
    beforeEach(async () => {
      if (repo instanceof PostgresRepository) {
        await repo.sql.unsafe("truncate business_schedules, businesses, business_members, telecom_accounts, users cascade");
      } else repo = make();
    });

    const business = async (tag: string) => {
      const u = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: tag });
      const acct = await repo.createAccount({ ownerUserId: u.id, kind: "business", status: "ACTIVE_MANAGED", riskTier: "new" });
      return (await repo.pbx.createBusiness({ name: tag, takatakBusinessId: null, telecomAccountId: acct.id, mainNumber: null, locale: "fr-CA" })).id;
    };

    it("creates, lists in name order, gets, updates and removes; scoped per business", async () => {
      const a = await business("A");
      const b = await business("B");
      const s2 = await repo.schedules.create(a, input("Zèbre"));
      const s1 = await repo.schedules.create(a, input("Alpha"));
      expect((await repo.schedules.list(a)).map((x) => x.name)).toEqual(["Alpha", "Zèbre"]);
      expect(await repo.schedules.list(b)).toEqual([]);
      expect(await repo.schedules.get(a, s1.id)).toMatchObject({ name: "Alpha", quebecHolidays: true, holidays: [{ date: "2026-12-26", name: "Lendemain de Noël" }] });
      expect(await repo.schedules.get(b, s1.id)).toBeNull();

      const upd = await repo.schedules.update(a, s2.id, { ...input("Omega"), quebecHolidays: false });
      expect(upd).toMatchObject({ id: s2.id, name: "Omega", quebecHolidays: false });
      expect(await repo.schedules.update(b, s2.id, input("X"))).toBeNull();

      expect(await repo.schedules.remove(b, s1.id)).toBe(false);
      expect(await repo.schedules.remove(a, s1.id)).toBe(true);
      expect(await repo.schedules.remove(a, s1.id)).toBe(false);
    });

    it("names are unique per business on create and update, free across businesses", async () => {
      const a = await business("A");
      const b = await business("B");
      const first = await repo.schedules.create(a, input("Été"));
      await expect(repo.schedules.create(a, input("Été"))).rejects.toThrow(SCHEDULE_NAME_TAKEN);
      await repo.schedules.create(b, input("Été"));
      const other = await repo.schedules.create(a, input("Hiver"));
      await expect(repo.schedules.update(a, other.id, input("Été"))).rejects.toThrow(SCHEDULE_NAME_TAKEN);
      expect(await repo.schedules.update(a, first.id, input("Été"))).toMatchObject({ id: first.id });
    });

    it("a ring group keeps its scheduleId, can clear it, and deleting the schedule nulls it (Postgres: ON DELETE SET NULL)", async () => {
      const a = await business("A");
      const sch = await repo.schedules.create(a, input("Soir"));
      const g = await repo.pbx.createRingGroup({
        businessId: a, name: "Ventes", number: null, strategy: "sequential", memberExtensionIds: [], timeoutS: 20, overflow: null, scheduleId: sch.id,
      });
      expect((await repo.pbx.getRingGroup(g.id))?.scheduleId).toBe(sch.id);
      expect((await repo.pbx.updateRingGroup(g.id, { scheduleId: null }))?.scheduleId ?? null).toBeNull();
      await repo.pbx.updateRingGroup(g.id, { scheduleId: sch.id });
      expect((await repo.pbx.getRingGroup(g.id))?.scheduleId).toBe(sch.id);
      await repo.schedules.remove(a, sch.id);
      const after = (await repo.pbx.getRingGroup(g.id))?.scheduleId ?? null;
      if (repo instanceof PostgresRepository) expect(after).toBeNull();
      else expect([null, sch.id]).toContain(after);
    });

    it("an IVR menu keeps scheduleId and closedTarget, can clear them, and deleting the schedule nulls scheduleId (Postgres)", async () => {
      const a = await business("A");
      const sch = await repo.schedules.create(a, input("Jour"));
      const m = await repo.pbx.createIvrMenu({
        businessId: a, name: "Principal", greeting: { fr: "Bonjour", en: "Hello" }, greetingRecordingUrl: null, options: [],
        timeoutS: 6, maxRetries: 2, timeoutTarget: null, invalidTarget: null, scheduleId: sch.id, closedTarget: { type: "voicemail" },
      });
      expect(await repo.pbx.getIvrMenu(m.id)).toMatchObject({ scheduleId: sch.id, closedTarget: { type: "voicemail" } });
      expect(await repo.pbx.updateIvrMenu(m.id, { scheduleId: null, closedTarget: null })).toMatchObject({ scheduleId: null, closedTarget: null });
      await repo.pbx.updateIvrMenu(m.id, { scheduleId: sch.id, closedTarget: { type: "hangup" } });
      expect((await repo.pbx.getIvrMenu(m.id))?.closedTarget).toEqual({ type: "hangup" });
      await repo.schedules.remove(a, sch.id);
      const after = (await repo.pbx.getIvrMenu(m.id))?.scheduleId ?? null;
      if (repo instanceof PostgresRepository) expect(after).toBeNull();
      else expect([null, sch.id]).toContain(after);
    });
  });
}
