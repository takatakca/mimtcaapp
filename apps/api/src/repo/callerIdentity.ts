import type { CallerIdentityChoice } from "@mimt/shared";

/** Afficheur sortant préféré d'un membre (supabase/migrations/0038_member_caller_identity.sql). */
export interface CallerIdentityRow {
  memberId: string;
  primary: CallerIdentityChoice;
  secondary: { choice: CallerIdentityChoice; scheduleId: string | null; when: "open" | "closed" } | null;
  createdAt: Date;
  updatedAt: Date;
}
export type CallerIdentityInput = Pick<CallerIdentityRow, "primary" | "secondary">;

export interface CallerIdentityRepository {
  get(memberId: string): Promise<CallerIdentityRow | null>;
  /** Insert or replace (one row per member). */
  put(memberId: string, input: CallerIdentityInput): Promise<CallerIdentityRow>;
  remove(memberId: string): Promise<boolean>;
}
