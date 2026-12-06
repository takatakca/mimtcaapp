import type { Holiday, WeeklySchedule } from "@mimt/shared";
import type postgres from "postgres";
import { SCHEDULE_NAME_TAKEN, type ScheduleInput, type ScheduleRow, type SchedulesRepository } from "./schedules.js";

type Sql = postgres.Sql<{}>;
type Row = Record<string, any>;

const toRow = (r: Row): ScheduleRow => ({
  id: r.id,
  businessId: r.businessId,
  name: r.name,
  weekly: r.weekly as WeeklySchedule,
  holidays: r.holidays as Holiday[],
  quebecHolidays: r.quebecHolidays,
  createdAt: r.createdAt,
  updatedAt: r.updatedAt,
});
const isUnique = (e: unknown) => (e as { code?: string })?.code === "23505";

export class PostgresSchedulesRepository implements SchedulesRepository {
  constructor(private readonly sql: Sql) {}

  async list(businessId: string) {
    const rows = await this.sql`select * from business_schedules where business_id = ${businessId} order by name`;
    return rows.map((r) => toRow(r as Row));
  }
  async get(businessId: string, id: string) {
    const rows = await this.sql`select * from business_schedules where business_id = ${businessId} and id = ${id}`;
    return rows[0] ? toRow(rows[0] as Row) : null;
  }
  async create(businessId: string, i: ScheduleInput) {
    try {
      const rows = await this.sql`insert into business_schedules (business_id, name, weekly, holidays, quebec_holidays)
        values (${businessId}, ${i.name}, ${this.sql.json(i.weekly as unknown as postgres.JSONValue)},
                ${this.sql.json(i.holidays as unknown as postgres.JSONValue)}, ${i.quebecHolidays}) returning *`;
      return toRow(rows[0] as Row);
    } catch (e) {
      if (isUnique(e)) throw new Error(SCHEDULE_NAME_TAKEN);
      throw e;
    }
  }
  async update(businessId: string, id: string, i: ScheduleInput) {
    try {
      const rows = await this.sql`update business_schedules set name = ${i.name},
          weekly = ${this.sql.json(i.weekly as unknown as postgres.JSONValue)},
          holidays = ${this.sql.json(i.holidays as unknown as postgres.JSONValue)}, quebec_holidays = ${i.quebecHolidays}
        where business_id = ${businessId} and id = ${id} returning *`;
      return rows[0] ? toRow(rows[0] as Row) : null;
    } catch (e) {
      if (isUnique(e)) throw new Error(SCHEDULE_NAME_TAKEN);
      throw e;
    }
  }
  async remove(businessId: string, id: string) {
    const rows = await this.sql`delete from business_schedules where business_id = ${businessId} and id = ${id} returning id`;
    return rows.length === 1;
  }
}
