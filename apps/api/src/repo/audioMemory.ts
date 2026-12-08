import { randomUUID } from "node:crypto";
import type { AudioRepository, BusinessAudioAsset, NewBusinessAudioAsset } from "./audio.js";
const clone = <T>(value: T): T => structuredClone(value);
export class MemoryAudioRepository implements AudioRepository {
  readonly assets = new Map<string, BusinessAudioAsset>();
  async create(input: NewBusinessAudioAsset) {
    const row: BusinessAudioAsset = { ...clone(input), id: randomUUID(), createdAt: new Date() };
    this.assets.set(row.id, row);
    const { audioBytes: _bytes, ...summary } = row;
    return summary;
  }
  async list(businessId: string) {
    return [...this.assets.values()].filter(x => x.businessId === businessId)
      .sort((a,b) => b.createdAt.getTime()-a.createdAt.getTime())
      .map(({audioBytes: _bytes, ...row}) => clone(row));
  }
  async get(businessId: string, id: string) {
    const row = this.assets.get(id);
    return row?.businessId === businessId ? clone(row) : null;
  }
  async getById(id: string) { return clone(this.assets.get(id) ?? null); }
  async remove(businessId: string, id: string) {
    const row = this.assets.get(id);
    return row?.businessId === businessId ? this.assets.delete(id) : false;
  }
}
