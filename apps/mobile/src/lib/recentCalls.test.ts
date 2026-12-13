import type { CallRecord, CallsResponse } from "@mimt/shared";
import { describe, expect, it, vi } from "vitest";
import {
  callHistory, contactChoices, displayNumber, emptyHistory, filterCalls, keypadDecision,
  recentActions, recentStatus, type CallHistory,
} from "./recentCalls";
import { outboundParams } from "./business";

const line = "+15145550101";
const work = "+14385550123";
const peer = "+14165550122";
const ready = { addressRegistered: true, noticeAccepted: true };
const missed: CallRecord = {
  id: "one", peer, ourNumber: line, direction: "inbound", kind: "pstn",
  missed: true, status: "no-answer", startedAt: "2026-12-12T16:00:00Z", endedAt: null, durationS: 0,
};
const outgoing: CallRecord = { ...missed, id: "two", ourNumber: work, direction: "outbound", missed: false, status: "busy" };
const app: CallRecord = { ...missed, id: "three", kind: "app", peer: "@camille", ourNumber: null, missed: false, status: "completed" };

describe("Recent calls", () => {
  it("filters missed and incoming independently, including app calls", () => {
    const rows = [missed, outgoing, app];
    expect(filterCalls(rows, "missed", "")).toEqual([missed]);
    expect(filterCalls(rows, "inbound", "")).toEqual([missed, app]);
    expect(filterCalls(rows, "outbound", "")).toEqual([outgoing]);
    expect(filterCalls(rows, "all", "")).toEqual(rows);
    expect(recentStatus(missed)).toBe("calls.missed");
    expect(recentStatus(outgoing)).toBe("recent.busy");
    expect(recentStatus(app)).toBeNull();
  });
  it("searches the original line and peer locally, including punctuation and @names", () => {
    const rows = [missed, outgoing, app];
    expect(filterCalls(rows, "all", "(416) 555-01")).toEqual([missed, outgoing]);
    expect(filterCalls(rows, "all", "438 555")).toEqual([outgoing]);
    expect(filterCalls(rows, "inbound", " @Cami ")).toEqual([app]);
    expect(filterCalls(rows, "outbound", "camille")).toEqual([]);
    expect(filterCalls([{ ...missed, peer: "client:unknown" }], "all", "unknown")).toEqual([]);
  });
  it("preserves identities and never silently calls back using another line", () => {
    expect(recentActions(outgoing, [line, work])).toMatchObject({ call: true, callerId: work, text: true });
    expect(recentActions(outgoing, [line])).toMatchObject({ call: false, stale: true, text: false });
    expect(recentActions(app, [])).toMatchObject({ call: true, callerId: undefined, text: true, block: false });
    expect(recentActions({ ...app, peer: "@alex911" }, [])).toMatchObject({ call: false, text: true });
    expect(recentActions({ ...outgoing, peer: "+33142685300" }, [work])).toMatchObject({ call: true, text: false });
    expect(recentActions({ ...outgoing, peer: "client:911" }, [work])).toMatchObject({ call: false, text: false, block: false });
    expect(recentActions({ ...outgoing, ourNumber: null }, [line, work])).toMatchObject({ call: false });
  });
  it("offers emergency callbacks even with a missing or expired line and no other action", () => {
    const emergency = { ...outgoing, kind: "emergency" as const, peer: "911" };
    expect(recentStatus(emergency)).toBe("recent.emergency");
    expect(recentActions(emergency, [])).toMatchObject({ call: true, text: false, block: false, callerId: undefined });
  });
});

describe("Shared keypad", () => {
  it("asks which line to use and refuses stale selections", () => {
    expect(keypadDecision(peer, ready, [line, work])).toEqual({ error: "recent.selectLine" });
    expect(keypadDecision(peer, ready, [line, work], work)).toEqual({ callerId: work });
    expect(keypadDecision(peer, ready, [line], work)).toEqual({ error: "recent.retired" });
    expect(keypadDecision(peer, ready, [line])).toEqual({ callerId: line });
    expect(keypadDecision(peer, null, [line])).toEqual({ error: "calls.blockedNoE911" });
    expect(keypadDecision("123", ready, [line])).toEqual({ error: "recent.badNumber" });
  });
  it("does not wait for a selector, credit or setup for emergency or app calls", () => {
    for (const number of ["911", "9-1-1", "+1911", "1911"]) {
      expect(keypadDecision(number, null, [line, work])).toEqual({ callerId: undefined });
      expect(keypadDecision(number, null, [], work)).toEqual({ callerId: undefined });
    }
    expect(outboundParams("911", work)).toEqual({ To: "911", Emergency: "true" });
    expect(keypadDecision("@camille", null, [line, work])).toEqual({ callerId: undefined });
    expect(keypadDecision("@alex911", ready, [])).toEqual({ error: "recent.badNumber" });
  });
  it("keeps valid phone choices, skips extensions, deduplicates and preserves country codes", () => {
    expect(contactChoices([{ number: "514 555-0101" }, { number: line }, {}, { number: "123" },
      { number: "+1 416 555 0122 ext 123" }, { number: "+33 1 42 68 53 00" }])).toEqual(["5145550101", "+33142685300"]);
    expect(displayNumber("+3312345678")).toBe("+3312345678");
    expect(displayNumber("@camille")).toBe("@camille");
  });
});

describe("History refresh and cursor retries", () => {
  it("retains results and the cursor on failure, retries once, and merges duplicates", async () => {
    const fetch = vi.fn().mockResolvedValueOnce({ calls: [missed], nextCursor: "cursor" })
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce({ calls: [missed, outgoing], nextCursor: null });
    let state: CallHistory = emptyHistory;
    const list = callHistory(fetch, (next) => { state = next; });
    await list.refresh();
    await list.older();
    expect(state).toMatchObject({ calls: [missed], nextCursor: "cursor", failure: "older" });
    await Promise.all([list.older(), list.older()]);
    expect(fetch.mock.calls).toEqual([[undefined], ["cursor"], ["cursor"]]);
    expect(state).toEqual({ calls: [missed, outgoing], nextCursor: null, loading: null, failure: null });
  });
  it("does not let a stale page overwrite a refresh", async () => {
    let finish!: (value: CallsResponse) => void;
    const late = new Promise<CallsResponse>((resolve) => { finish = resolve; });
    const fetch = vi.fn().mockResolvedValueOnce({ calls: [missed], nextCursor: "cursor" })
      .mockReturnValueOnce(late).mockResolvedValueOnce({ calls: [app], nextCursor: null });
    let state: CallHistory = emptyHistory;
    const list = callHistory(fetch, (next) => { state = next; });
    await list.refresh();
    const old = list.older();
    await list.refresh();
    finish({ calls: [outgoing], nextCursor: null });
    await old;
    expect(state.calls).toEqual([app]);
  });
  it("retains the last result on refresh errors and ignores results after blur", async () => {
    const fetch = vi.fn().mockResolvedValueOnce({ calls: [missed], nextCursor: null })
      .mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce({ calls: [app], nextCursor: null });
    const update = vi.fn();
    const list = callHistory(fetch, update);
    await list.refresh();
    await list.refresh();
    expect(update).toHaveBeenLastCalledWith(expect.objectContaining({ calls: [missed], failure: "refresh" }));
    const pending = list.refresh();
    list.cancel();
    update.mockClear();
    await pending;
    expect(update).not.toHaveBeenCalled();
  });
});
