import type { BusinessCallRecord } from "@mimt/shared";
import { isNanpE164 } from "./dial";

// Matches the API's terminal unanswered statuses. This endpoint does not report voicemail or queue wait time.
const unanswered = new Set(["busy", "no-answer", "failed", "canceled"]);

export function isUnanswered(call: BusinessCallRecord) {
  return call.kind === "pstn" && call.direction === "inbound" && unanswered.has(call.status);
}

/** Newest first. Group only dialable callers on the same business line. An unsuccessful callback
 * doesn't close the follow-up. A completed carrier leg is evidence of a connection, not a human answer. */
export function callReview(records: readonly BusinessCallRecord[]) {
  const calls = [...new Map(records.map((call) => [call.id, call])).values()]
    .sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt));
  const pending = new Map<string, BusinessCallRecord>();
  const connected = new Set<string>();
  const missed = calls.filter(isUnanswered);
  for (const call of calls) {
    if (call.kind !== "pstn") continue;
    const [line, peer] = call.direction === "inbound" ? [call.to, call.from] : [call.from, call.to];
    if (!isNanpE164(peer) || !isNanpE164(line)) continue;
    const key = line + "/" + peer;
    if (call.status === "completed" && (call.durationS ?? 0) > 0) connected.add(key);
    if (isUnanswered(call) && !connected.has(key) && !pending.has(key)) pending.set(key, call);
  }
  return { all: calls, missed, followUp: [...pending.values()] };
}
