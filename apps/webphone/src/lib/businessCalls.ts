import { BUSINESS_TIMEZONE, type BusinessCallRecord } from "@mimt/shared";
import { isNanpE164 } from "./dial";

// The business CDR exposes carrier status and duration, not agent pickup, voicemail or queue time.
const unanswered = new Set(["busy", "no-answer", "failed", "canceled"]);

export function isUnanswered(call: BusinessCallRecord) {
  return call.kind === "pstn" && call.direction === "inbound" && unanswered.has(call.status);
}

function connectedSeconds(call: BusinessCallRecord) {
  const seconds = call.durationS ?? 0;
  return call.kind === "pstn" && call.status === "completed" && Number.isSafeInteger(seconds) && seconds > 0 ? seconds : 0;
}

function ownLine(call: BusinessCallRecord) {
  if (call.kind !== "pstn") return null;
  const number = call.direction === "inbound" ? call.to : call.from;
  return isNanpE164(number) ? number : null;
}

const day = new Intl.DateTimeFormat("sv-SE", { timeZone: BUSINESS_TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit" });

export interface CallFilters {
  /** Inclusive calendar dates in the PBX time zone, independent of the viewer's location and DST. */
  start?: string;
  end?: string;
  line?: string;
}

function matches(call: BusinessCallRecord, filters: CallFilters) {
  if (filters.line && ownLine(call) !== filters.line) return false;
  if (!filters.start && !filters.end) return true;
  const time = Date.parse(call.startedAt);
  if (!Number.isFinite(time)) return false;
  const date = day.format(time);
  return (!filters.start || date >= filters.start) && (!filters.end || date <= filters.end);
}

function activity(calls: readonly BusinessCallRecord[]) {
  let inbound = 0, answered = 0, missed = 0, seconds = 0, connected = 0;
  for (const call of calls) {
    if (call.kind !== "pstn") continue;
    const duration = connectedSeconds(call);
    if (duration) {
      connected++;
      seconds += duration;
    }
    if (call.direction !== "inbound") continue;
    inbound++;
    if (duration) answered++;
    else if (isUnanswered(call)) missed++;
  }
  return {
    inbound, answered, missed, unclassified: inbound - answered - missed, seconds,
    averageSeconds: connected ? Math.round(seconds / connected) : null,
  };
}

/** The newest missed call in the selected period represents each caller and line.
 * A later connection anywhere in the loaded history closes it, even after the selected period. */
export function callReview(records: readonly BusinessCallRecord[], filters: CallFilters = {}) {
  const loaded = [...new Map(records.map((call) => [call.id, call])).values()]
    .sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt));
  const lines = new Set<string>();
  const lastConnection = new Map<string, number>();
  const pending = new Map<string, BusinessCallRecord>();
  const all = loaded.filter((call) => matches(call, filters));
  const missed = all.filter(isUnanswered);
  for (const call of loaded) {
    const line = ownLine(call);
    if (!line) continue;
    lines.add(line);
    const peer = call.direction === "inbound" ? call.from : call.to;
    const at = Date.parse(call.startedAt);
    if (!isNanpE164(peer) || !Number.isFinite(at) || !connectedSeconds(call)) continue;
    const key = line + "/" + peer;
    lastConnection.set(key, Math.max(lastConnection.get(key) ?? -Infinity, at));
  }
  for (const call of missed) {
    const at = Date.parse(call.startedAt);
    if (!ownLine(call) || !isNanpE164(call.from) || !Number.isFinite(at)) continue;
    const key = call.to + "/" + call.from;
    if ((lastConnection.get(key) ?? -Infinity) <= at && !pending.has(key)) pending.set(key, call);
  }
  return { all, missed, followUp: [...pending.values()], lines: [...lines].sort(), loaded: loaded.length, stats: activity(all) };
}
