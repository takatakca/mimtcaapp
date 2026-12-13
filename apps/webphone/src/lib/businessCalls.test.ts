import type { BusinessCallRecord } from "@mimt/shared";
import { describe, expect, it } from "vitest";
import { callReview } from "./businessCalls";

const peer = "+15145550101";
const line = "+18195550102";
function item(minute: number, changes: Partial<BusinessCallRecord> = {}): BusinessCallRecord {
  return {
    id: String(minute), direction: "inbound", kind: "pstn", userId: null, from: peer, to: line,
    status: "no-answer", startedAt: new Date(minute * 60000).toISOString(), endedAt: null, durationS: 0, ...changes,
  };
}

describe("business call review", () => {
  it("keeps only the most recent missed call per pair and ignores duplicate page entries", () => {
    const last = item(4);
    const other = item(2, { to: "+14185550102" });
    const result = callReview([item(1), last, other, last, item(5, { direction: "outbound", from: line, to: peer, status: "busy" })]);
    expect(result.all).toHaveLength(4);
    expect(result.missed).toHaveLength(3);
    expect(result.followUp).toEqual([last, other]);
  });

  it("closes only after a later completed call with a positive duration on the same line", () => {
    const missed = item(2);
    const ok = { status: "completed", durationS: 4 };
    expect(callReview([missed, item(3, { ...ok, from: line, to: peer, direction: "outbound" })]).followUp).toEqual([]);
    expect(callReview([missed, item(3, ok)]).followUp).toEqual([]);
    expect(callReview([missed, item(1, ok), item(3, { ...ok, durationS: 0 }), item(4, { ...ok, to: "+14185550102" })]).followUp).toEqual([missed]);
  });

  it("never suggests withheld numbers, app identities, invalid inputs or emergency calls", () => {
    const result = callReview([item(1, { kind: "emergency" }), item(2, { kind: "app" }), item(3, { from: "911" }), item(4, { from: "private" })]);
    expect(result.all).toHaveLength(4);
    expect(result.followUp).toEqual([]);
  });
});
