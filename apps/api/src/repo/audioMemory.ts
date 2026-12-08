import { randomUUID } from "node:crypto";
import type { AudioRepository, BusinessAudioAsset, NewBusinessAudioAsset } from "./audio.js";
const cloneAsset = (value: BusinessAudioAsset): BusinessAudioAsset => ({
  ...value,
  audioBytes: Buffer.from(value.audioBytes),
  createdAt: new Date(value.createdAt),
});
export class MemoryAudioRepository implements AudioRepository {
  readonly assets = new Map<string, BusinessAudioAsset>();
  async create(input: NewBusinessAudioAsset) {
    const row: BusinessAudioAsset = { ...input, audioBytes: Buffer.from(input.audioBytes), id: randomUUID(), createdAt: new Date() };
    this.assets.set(row.id, row);
    const { audioBytes: _bytes, ...summary } = row;
    return summary;
  }
  async list(businessId: string) {
    return [...this.assets.values()].filter(x => x.businessId === businessId)
      .sort((a,b) => b.createdAt.getTime()-a.createdAt.getTime())
      .map(({audioBytes: _bytes, ...row}) => ({ ...row, createdAt: new Date(row.createdAt) }));
  }
  async get(businessId: string, id: string) {
    const row = this.assets.get(id);
    return row?.businessId === businessId ? cloneAsset(row) : null;
  }
  async getById(id: string) {
    const row = this.assets.get(id);
    return row ? cloneAsset(row) : null;
  }
  async remove(businessId: string, id: string) {
    const row = this.assets.get(id);
    return row?.businessId === businessId ? this.assets.delete(id) : false;
  }
}
