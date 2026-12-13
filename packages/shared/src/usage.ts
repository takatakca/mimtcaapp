import type { MeResponse } from "./api.js";
import { PLANS, type PlanCode } from "./plans.js";

export type MonthUsage = Omit<MeResponse["usage"], "periodStart">;
export type UsageLevel = "ok" | "warn" | "full";
export interface UsageRow {
  key: keyof NonNullable<MonthUsage["limits"]>;
  used: number;
  cap: number;
  percent: number;
  level: UsageLevel;
}

export function usagePercent(used: number, cap: number): number {
  if (!Number.isFinite(used) || used <= 0) return 0;
  if (!Number.isFinite(cap) || cap <= 0 || used >= cap) return 100;
  // A nearly full pool (e.g. 399/400) must not trigger a false "limit reached".
  return Math.min(99, Math.round((used / cap) * 100));
}

export function usageLevel(percent: number): UsageLevel {
  if (percent >= 100) return "full";
  if (percent >= 80) return "warn";
  return "ok";
}

/** The server accounts for trial limits, configured plans and bonuses. Older servers only provide usage. */
export function usageRows(plan: PlanCode, usage: MonthUsage, multiplier = 1): UsageRow[] {
  const caps = PLANS[plan].caps;
  const limits = usage.limits ?? {
    outboundMinutes: caps.outboundMinutes * multiplier + (usage.bonusOutboundMinutes ?? 0),
    inboundMinutes: caps.inboundMinutes * multiplier,
    messages: caps.messages * multiplier + (usage.bonusMessages ?? 0),
    mmsOut: caps.mms * multiplier,
    onNetMinutes: caps.onNetMinutes === null ? null : caps.onNetMinutes * multiplier + (usage.bonusOnNetMinutes ?? 0),
  };
  const rows: UsageRow[] = [];
  for (const key of ["outboundMinutes", "inboundMinutes", "messages", "mmsOut", "onNetMinutes"] as const) {
    const cap = limits[key];
    const used = usage[key];
    if (cap === null || cap <= 0 || used === undefined) continue;
    const percent = usagePercent(used, cap);
    rows.push({ key, used, cap, percent, level: usageLevel(percent) });
  }
  return rows;
}
