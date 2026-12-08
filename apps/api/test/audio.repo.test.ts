import { describe, expect, it } from "vitest";
import { MemoryAudioRepository } from "../src/repo/audioMemory.js";

describe("business audio repository tenant isolation", () => {
  it("never lists, reads or deletes another business' asset", async () => {
    const repo = new MemoryAudioRepository();
    const audioBytes = Buffer.from("ID3\x04\x00\x00\x00\x00\x00\x00");
    const asset = await repo.create({ businessId: "business-a", name: "Accueil", kind: "greeting", contentType: "audio/mpeg", audioBytes });
    expect((await repo.list("business-a")).map(x => x.id)).toEqual([asset.id]);
    expect(await repo.list("business-b")).toEqual([]);
    expect(await repo.get("business-b", asset.id)).toBeNull();
    expect(await repo.remove("business-b", asset.id)).toBe(false);
    expect(await repo.get("business-a", asset.id)).not.toBeNull();
    expect(await repo.remove("business-a", asset.id)).toBe(true);
  });

  it("does not expose audio bytes in list results", async () => {
    const repo = new MemoryAudioRepository();
    await repo.create({ businessId: "business-a", name: "Attente", kind: "hold_music", contentType: "audio/mpeg", audioBytes: Buffer.from("ID3") });
    const [item] = await repo.list("business-a");
    expect(item).not.toHaveProperty("audioBytes");
  });
});
