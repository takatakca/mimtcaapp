import type { CallerIdentityInput, CallerIdentityRepository, CallerIdentityRow } from "./callerIdentity.js";

const clone = <T>(v: T): T => structuredClone(v);

export class MemoryCallerIdentityRepository implements CallerIdentityRepository {
  rows = new Map<string, CallerIdentityRow>();

  async get(memberId: string) {
    const r = this.rows.get(memberId);
    return r ? clone(r) : null;
  }
  async put(memberId: string, input: CallerIdentityInput) {
    const now = new Date();
    const prev = this.rows.get(memberId);
    const row: CallerIdentityRow = { memberId, ...clone(input), createdAt: prev?.createdAt ?? now, updatedAt: now };
    this.rows.set(memberId, row);
    return clone(row);
  }
  async remove(memberId: string) {
    return this.rows.delete(memberId);
  }
}
