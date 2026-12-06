import type { Holiday, WeeklySchedule } from "@mimt/shared";

/** A named, reusable opening schedule (supabase/migrations/0031_business_schedules.sql). */
export interface ScheduleRow {
  id: string;
  businessId: string;
  name: string;
  weekly: WeeklySchedule;
  holidays: Holiday[];
  quebecHolidays: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export type ScheduleInput = Pick<ScheduleRow, "name" | "weekly" | "holidays" | "quebecHolidays">;

export interface SchedulesRepository {
  list(businessId: string): Promise<ScheduleRow[]>;
  get(businessId: string, id: string): Promise<ScheduleRow | null>;
  /** Throws SCHEDULE_NAME_TAKEN when the name already exists for the business. */
  create(businessId: string, input: ScheduleInput): Promise<ScheduleRow>;
  update(businessId: string, id: string, input: ScheduleInput): Promise<ScheduleRow | null>;
  remove(businessId: string, id: string): Promise<boolean>;
}

export const SCHEDULE_NAME_TAKEN = "SCHEDULE_NAME_TAKEN";
