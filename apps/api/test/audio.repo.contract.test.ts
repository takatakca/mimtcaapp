import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { MemoryRepository } from "../src/repo/memory.js";
import { PostgresRepository } from "../src/repo/postgres.js";
import type { Repository } from "../src/repo/types.js";

const pgUrl = process.env.TEST_DATABASE_URL;
const impls: Array<[string, () => Repository, boolean]> = [
  ["memory", () => new MemoryRepository(), true],
  ["postgres", () => new PostgresRepository(pgUrl ?? "postgres://unused", { max: 2 }), Boolean(pgUrl)],
];
for (const [name, make, enabled] of impls) {
  describe.skipIf(!enabled)(`business audio repository contract: ${name}`, () => {
    let repo: Repository;
    beforeAll(() => { repo = make(); });
    afterAll(() => repo.close());
    beforeEach(async () => {
      if (repo instanceof PostgresRepository) await repo.sql.unsafe("truncate business_audio_assets, businesses, telecom_accounts, users cascade");
      else repo = make();
    });
    async function business(label: string) {
      const user = await repo.createUser({ globalUserId: null, locale: "fr-CA", displayName: label });
      const account = await repo.createAccount({ ownerUserId: user.id, kind: "business", status: "ACTIVE_INDEPENDENT", riskTier: "standard" });
      return (await repo.pbx.createBusiness({ name: label, takatakBusinessId: null, telecomAccountId: account.id, mainNumber: null, locale: "fr-CA" })).id;
    }
    it("stores, lists, reads and deletes assets only inside their business", async () => {
      const a = await business("Audio A"), b = await business("Audio B");
      const bytes = Buffer.from("ID3\x04\x00\x00\x00\x00\x00\x00");
      const created = await repo.audio.create({ businessId: a, name: "Accueil", kind: "greeting", contentType: "audio/mpeg", audioBytes: bytes });
      expect((await repo.audio.list(a)).map(x => x.id)).toEqual([created.id]);
      expect(await repo.audio.list(b)).toEqual([]);
      expect(await repo.audio.get(b, created.id)).toBeNull();
      expect(await repo.audio.remove(b, created.id)).toBe(false);
      expect((await repo.audio.get(a, created.id))?.audioBytes).toEqual(bytes);
      expect((await repo.audio.getById(created.id))?.businessId).toBe(a);
      expect(await repo.audio.remove(a, created.id)).toBe(true);
      expect(await repo.audio.getById(created.id)).toBeNull();
    });
    it("PostgreSQL rejects cross-business IVR references and clears the reference on asset deletion", async () => {
      if (!(repo instanceof PostgresRepository)) return;
      const a = await business("Audio owner"), b = await business("Other business");
      const asset = await repo.audio.create({ businessId: a, name: "Greeting", kind: "greeting", contentType: "audio/mpeg", audioBytes: Buffer.from("ID3") });
      const menuInput = {
        name: "Main", greeting: { fr: "Bonjour", en: "Hello" }, greetingRecordingUrl: null,
        options: [{ digit: "1", target: { type: "voicemail" as const } }],
        timeoutS: 6, maxRetries: 2, timeoutTarget: null, invalidTarget: null, scheduleId: null, closedTarget: null,
      };
      await expect(repo.pbx.createIvrMenu({ businessId: b, ...menuInput, greetingAudioAssetId: asset.id })).rejects.toThrow();
      const menu = await repo.pbx.createIvrMenu({ businessId: a, ...menuInput, greetingAudioAssetId: asset.id });
      expect(menu.greetingAudioAssetId).toBe(asset.id);
      expect(await repo.audio.remove(a, asset.id)).toBe(true);
      expect((await repo.pbx.getIvrMenu(menu.id))?.greetingAudioAssetId).toBeNull();
    });

    it("persists tenant-scoped ring-group queue settings and enforces the hold-music foreign key", async () => {
      const a = await business("Queue owner"), b = await business("Other queue");
      const asset = await repo.audio.create({ businessId: a, name: "Hold", kind: "hold_music", contentType: "audio/mpeg", audioBytes: Buffer.from("ID3") });
      const group = await repo.pbx.createRingGroup({
        businessId: a, name: "Sales", number: "200", strategy: "simultaneous", memberExtensionIds: [], timeoutS: 20,
        overflow: null, scheduleId: null, queue: { enabled: true, maxWaitS: 120, audioAssetId: asset.id },
      });
      expect((await repo.pbx.getRingGroup(group.id))?.queue).toEqual({ enabled: true, maxWaitS: 120, audioAssetId: asset.id });
      expect((await repo.pbx.listRingGroups(a)).map((x) => x.id)).toContain(group.id);
      expect(await repo.pbx.listRingGroups(b)).toEqual([]);
      await repo.pbx.updateRingGroup(group.id, { queue: { enabled: false, maxWaitS: 300, audioAssetId: null } });
      expect((await repo.pbx.getRingGroup(group.id))?.queue).toEqual({ enabled: false, maxWaitS: 300, audioAssetId: null });
      if (repo instanceof PostgresRepository) {
        await expect(repo.pbx.createRingGroup({
          businessId: b, name: "Foreign asset", number: "201", strategy: "simultaneous", memberExtensionIds: [], timeoutS: 20,
          overflow: null, scheduleId: null, queue: { enabled: true, maxWaitS: 120, audioAssetId: asset.id },
        })).rejects.toThrow();
        await repo.pbx.updateRingGroup(group.id, { queue: { enabled: true, maxWaitS: 120, audioAssetId: asset.id } });
        expect(await repo.audio.remove(a, asset.id)).toBe(true);
        expect((await repo.pbx.getRingGroup(group.id))?.queue?.audioAssetId).toBeNull();
      }
    });

    it("keeps binary data out of list summaries", async () => {
      const id = await business("Audio list");
      await repo.audio.create({ businessId: id, name: "Attente", kind: "hold_music", contentType: "audio/mpeg", audioBytes: Buffer.from("ID3") });
      const [item] = await repo.audio.list(id);
      expect(item).not.toHaveProperty("audioBytes");
    });
  });
}
