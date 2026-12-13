import type { CallRecord, ConversationDto, MessageDto, VoicemailDto } from "../api/types";

interface RecentItem {
  key: string;
  at: string;
  peer: string | null;
  line: string | null;
  preview: string;
  followUp: boolean;
}

export type Activity = RecentItem & (
  | { kind: "message"; direction?: MessageDto["direction"]; failed?: boolean; attachment?: boolean }
  | { kind: "connected"; direction: CallRecord["direction"]; durationS: number; spamLabel?: CallRecord["spamLabel"] }
  | { kind: "missed"; spamLabel?: CallRecord["spamLabel"] }
  | { kind: "voicemail"; voicemailId: string }
);

export interface HistoryScope { peer: string; line: string }

/** Only an explicit, held phone line is eligible. Never widen a malformed link to all activity. */
export function historyScope(peer: unknown, line: unknown, lines: string[]): HistoryScope | null {
  return typeof peer === "string" && /^\+[1-9]\d{6,14}$/.test(peer)
    && typeof line === "string" && lines.includes(line) ? { peer, line } : null;
}

/** Voicemail has no line identifier, so even an identical caller cannot place it in this history. */
export function contactActivity(scope: HistoryScope, messages: MessageDto[], calls: CallRecord[]): Activity[] {
  const matches = (row: MessageDto | CallRecord) => row.peer === scope.peer && row.ourNumber === scope.line;
  // Calling another MIMT-owned phone number routes in-app and still carries both numbers.
  const matchingCalls = calls.filter((c) => c.kind !== "emergency" && matches(c));
  const items = recentActivity([], matchingCalls, []);
  for (const c of matchingCalls) {
    if (c.missed || c.status !== "completed" || !c.durationS || c.durationS < 0) continue;
    items.push({
      ...scope, key: "call-" + c.id, at: c.startedAt, kind: "connected", direction: c.direction,
      durationS: c.durationS, spamLabel: c.spamLabel, preview: "", followUp: false,
    });
  }
  for (const m of messages) {
    if (!matches(m)) continue;
    items.push({
      ...scope, key: "message-" + m.id, at: m.createdAt, kind: "message", direction: m.direction,
      failed: m.status === "failed" || m.status === "undelivered", attachment: m.numMedia > 0,
      preview: m.body, followUp: false,
    });
  }
  return items.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}

/** Available previews only. No contact upload, signed URL, audio or persistent search index. */
export function recentActivity(conversations: ConversationDto[], calls: CallRecord[], voicemails: VoicemailDto[]): Activity[] {
  const items: Activity[] = [];
  for (const c of conversations) {
    items.push({
      kind: "message", key: "message-" + c.lastMessage.id, at: c.lastMessageAt,
      peer: c.peer, line: c.ourNumber, preview: c.lastMessage.preview,
      // No read receipts in the API. An inbound last message is a reply candidate, not an unread count.
      followUp: c.lastMessage.direction === "inbound",
    });
  }
  const connected = new Map<string, number>();
  for (const c of calls) {
    if (c.kind === "emergency" || c.missed || c.status !== "completed" || !c.durationS) continue;
    const key = [c.ourNumber, c.peer].join("|");
    connected.set(key, Math.max(connected.get(key) ?? 0, Date.parse(c.startedAt)));
  }
  for (const c of calls) {
    if (c.kind === "emergency" || c.direction !== "inbound" || !c.missed) continue;
    const answeredAt = connected.get([c.ourNumber, c.peer].join("|"));
    items.push({
      kind: "missed", key: "call-" + c.id, at: c.startedAt, peer: c.peer, line: c.ourNumber,
      preview: "", spamLabel: c.spamLabel, followUp: !answeredAt || answeredAt <= Date.parse(c.startedAt),
    });
  }
  for (const v of voicemails) {
    items.push({
      kind: "voicemail", key: "voicemail-" + v.id, voicemailId: v.id, at: v.createdAt, peer: v.from,
      line: null, preview: v.transcript ?? "", followUp: !v.listened,
    });
  }
  return items.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Local search of loaded results. Phone punctuation is optional, accents are folded. */
export function filterActivity(items: Activity[], query: string, followUp: boolean): Activity[] {
  const term = fold(query.trim());
  const digits = /^[+()\d .-]+$/.test(term) ? term.replace(/\D/g, "") : "";
  return items.filter((item) => {
    if (followUp && !item.followUp) return false;
    if (!term) return true;
    return [item.peer, item.line, item.preview].some((s) => !!s && (
      fold(s).includes(term) || (!!digits && s.startsWith("+") && s.includes(digits))
    ));
  });
}
