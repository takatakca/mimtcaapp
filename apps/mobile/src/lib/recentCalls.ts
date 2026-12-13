import { isHandle, type CallRecord, type CallsResponse } from "@mimt/shared";
import type { TKey } from "../i18n/core";
import { canPlaceCall, formatPhone, normalizeDialInput, toDialableVoice, type CallGate } from "./dial";
import { sendingLine, textPeer } from "./messaging";
import { canBlock } from "./callControls";

export const callFilters = ["all", "missed", "inbound", "outbound"] as const;
export type CallFilter = (typeof callFilters)[number];

export function filterCalls(calls: CallRecord[], filter: CallFilter, query: string): CallRecord[] {
  const term = query.trim().toLowerCase();
  const digits = /^[+\d(). -]+$/.test(term) ? term.replace(/\D/g, "") : "";
  return calls.filter((row) => {
    if (filter !== "all" && (filter === "missed" ? !row.missed : row.direction !== filter)) return false;
    if (!term) return true;
    return [row.peer, row.ourNumber].some((value) => {
      if (!value || value.startsWith("client:")) return false;
      return value.toLowerCase().includes(term) || (!!digits && !isHandle(value) && value.replace(/\D/g, "").includes(digits));
    });
  });
}

export function displayNumber(value: string) {
  // An international number with exactly ten digits must retain its country code.
  return value.startsWith("+") && !value.startsWith("+1") ? value : formatPhone(value);
}

export function recentStatus(call: CallRecord): TKey | null {
  if (call.kind === "emergency") return "recent.emergency";
  if (call.missed) return "calls.missed";
  switch (call.status) {
    case "busy": return "recent.busy";
    case "failed": return "recent.failed";
    case "no-answer": return "recent.noAnswer";
    case "canceled": return "recent.cancelled";
    default: return null;
  }
}

/** A callback must keep its original line. Never substitute a personal line for a retired one. */
export function recentActions(call: CallRecord, lines: string[]) {
  const handle = isHandle(call.peer);
  const known = handle || /^\+?[\d ().-]+$/.test(call.peer);
  const target = known ? toDialableVoice(call.peer) : null;
  const emergency = target === "911" || call.kind === "emergency";
  const available = handle || (call.ourNumber ? lines.includes(call.ourNumber) : lines.length === 1);
  return {
    known,
    call: emergency ? target === "911" : !!target && available,
    callerId: !emergency && !handle && available ? call.ourNumber ?? lines[0] : undefined,
    text: !emergency && known && !!textPeer(call.peer) && (!call.ourNumber || available),
    block: !emergency && known && canBlock(call.peer),
    stale: !emergency && !!call.ourNumber && !available,
  };
}

/** The picker can return multiple numbers. Keep the first display of each and do not concatenate extensions. */
export function contactChoices(rows: { number?: string }[] = []): string[] {
  const choices = new Map<string, string>();
  for (const row of rows) {
    const raw = row.number?.trim();
    if (!raw || !/^\+?[\d ().-]+$/.test(raw)) continue;
    const input = normalizeDialInput(raw);
    const target = toDialableVoice(input);
    if (target && !choices.has(target)) choices.set(target, input);
  }
  return [...choices.values()];
}

export type CallHistory = CallsResponse & {
  loading: "refresh" | "older" | null;
  failure: "refresh" | "older" | null;
};

export const emptyHistory: CallHistory = { calls: [], nextCursor: null, loading: null, failure: null };

/** Ignore late pages after navigation or refresh. On errors, keep the last page and its retry cursor. */
export function callHistory(fetchPage: (cursor?: string) => Promise<CallsResponse>, update: (state: CallHistory) => void) {
  let state = emptyHistory;
  let request = 0;
  const publish = (next: CallHistory) => {
    state = next;
    update(next);
  };
  async function load(mode: "refresh" | "older") {
    const older = mode === "older";
    if (older && (!state.nextCursor || state.loading)) return;
    const current = ++request;
    const cursor = older ? state.nextCursor ?? undefined : undefined;
    publish({ ...state, loading: mode, failure: null });
    try {
      const page = await fetchPage(cursor);
      if (request !== current) return;
      const records = new Map((older ? state.calls : []).map((item) => [item.id, item]));
      for (const item of page.calls) records.set(item.id, item);
      publish({
        calls: [...records.values()],
        nextCursor: cursor === page.nextCursor ? null : page.nextCursor,
        loading: null,
        failure: null,
      });
    } catch {
      if (request === current) publish({ ...state, loading: null, failure: mode });
    }
  }
  return {
    refresh: () => load("refresh"),
    older: () => load("older"),
    cancel: () => { ++request; },
  };
}

/** The API enforces plans and credit. The dialler selects caller ID only for ordinary calls. */
export function keypadDecision(
  input: string,
  gate: CallGate | null | undefined,
  lines: string[],
  selected?: string,
): { error: TKey } | { callerId: string | undefined } {
  const target = toDialableVoice(input);
  if (target === "911" || (target && isHandle(target))) return { callerId: undefined };
  if (!target) return { error: "recent.badNumber" };
  if (!canPlaceCall(input, gate)) return { error: "calls.blockedNoE911" };
  const callerId = sendingLine(lines, selected);
  if (selected !== undefined && !callerId) return { error: "recent.retired" };
  if (lines.length > 1 && !callerId) return { error: "recent.selectLine" };
  return { callerId: callerId ?? undefined };
}
