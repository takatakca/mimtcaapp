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

describe("loaded phone-network activity", () => {
  it("counts terminal outcomes separately from unknowns and times both directions only when connected", () => {
    const completed = { status: "completed", durationS: 61 };
    const records = [
      item(1, completed), item(1, completed), item(2, { from: "private" }), item(3, { status: "busy" }),
      item(4, { status: "ringing" }), item(5, { ...completed, durationS: null }),
      item(6, { ...completed, durationS: 0 }), item(7, { ...completed, durationS: -1 }),
      item(8, { ...completed, durationS: NaN }), item(9, { ...completed, kind: "emergency" }),
      item(10, { ...completed, kind: "app" }),
      item(11, { ...completed, direction: "outbound", from: line, to: peer, durationS: 3600 }),
      item(12, { status: "failed", direction: "outbound", from: line, to: peer, durationS: 15 }),
    ];
    const review = callReview(records);
    expect(review.loaded).toBe(12);
    expect(review.stats).toEqual({ inbound: 8, answered: 1, missed: 2, unclassified: 5, seconds: 3661, averageSeconds: 1831 });
    expect(review.lines).toEqual([line]);
    expect(callReview([item(1)]).stats.averageSeconds).toBeNull();
  });

  it("includes both edges of a Montréal daylight-saving day and filters by the business side of each call", () => {
    const selected = callReview([
      item(1, { startedAt: "2026-03-08T04:59:59.999Z" }),
      item(2, { startedAt: "2026-03-08T05:00:00.000Z" }),
      item(3, { startedAt: "2026-03-09T03:59:59.999Z", direction: "outbound", from: line, to: peer, status: "busy" }),
      item(4, { startedAt: "2026-03-09T04:00:00.000Z" }),
      item(5, { startedAt: "2026-03-08T06:00:00.000Z", to: "+14185550103" }),
      item(6, { startedAt: "invalid" }),
    ], { line, start: "2026-03-08", end: "2026-03-08" });
    expect(selected.all.map((row) => row.id)).toEqual(["3", "2"]);
    expect(selected.lines).toEqual(["+14185550103", line]);
    expect(selected.stats.missed).toBe(1);
    expect(selected.followUp.map((row) => row.id)).toEqual(["2"]);
  });

  it("honours a later connection beyond the period but doesn't treat identical timestamps as later", () => {
    const missed = item(1, { startedAt: "2026-12-11T15:00:00Z" });
    const connection = item(2, { startedAt: "2026-12-12T15:00:00Z", status: "completed", durationS: 10 });
    const result = callReview([missed, connection], { end: "2026-12-11" });
    expect(result.missed).toEqual([missed]);
    expect(result.followUp).toEqual([]);
    expect(result.stats.seconds).toBe(0);
    expect(callReview([{ ...connection, startedAt: missed.startedAt }, missed]).followUp).toEqual([missed]);
    expect(callReview([missed], { start: "2026-12-12", end: "2026-12-11" }).all).toEqual([]);
  });
});
