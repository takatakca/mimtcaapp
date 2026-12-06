import { randomUUID } from "node:crypto";
import { SCHEDULE_NAME_TAKEN, type ScheduleInput, type ScheduleRow, type SchedulesRepository } from "./schedules.js";

const clone = <T>(v: T): T => structuredClone(v);

export class MemorySchedulesRepository implements SchedulesRepository {
  rows: ScheduleRow[] = [];

  async list(businessId: string) {
    return this.rows.filter((r) => r.businessId === businessId).sort((a, b) => a.name.localeCompare(b.name)).map(clone);
  }
  async get(businessId: string, id: string) {
    const r = this.rows.find((x) => x.businessId === businessId && x.id === id);
    return r ? clone(r) : null;
  }
  async create(businessId: string, input: ScheduleInput) {
    if (this.rows.some((r) => r.businessId === businessId && r.name === input.name)) throw new Error(SCHEDULE_NAME_TAKEN);
    const now = new Date();
    const row: ScheduleRow = { ...clone(input), id: randomUUID(), businessId, createdAt: now, updatedAt: now };
    this.rows.push(row);
    return clone(row);
  }
  async update(businessId: string, id: string, input: ScheduleInput) {
    const r = this.rows.find((x) => x.businessId === businessId && x.id === id);
    if (!r) return null;
    if (this.rows.some((x) => x.businessId === businessId && x.id !== id && x.name === input.name)) throw new Error(SCHEDULE_NAME_TAKEN);
    Object.assign(r, clone(input), { updatedAt: new Date() });
    return clone(r);
  }
  async remove(businessId: string, id: string) {
    const before = this.rows.length;
    this.rows = this.rows.filter((x) => !(x.businessId === businessId && x.id === id));
    return this.rows.length < before;
  }
}
