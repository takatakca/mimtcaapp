import type { CallRecord, ConversationDto, VoicemailDto } from "../api/types";

interface RecentItem {
  key: string;
  at: string;
  peer: string | null;
  line: string | null;
  preview: string;
  followUp: boolean;
}

export type Activity = RecentItem & (
  | { kind: "message" }
  | { kind: "missed"; spamLabel?: CallRecord["spamLabel"] }
  | { kind: "voicemail"; voicemailId: string }
);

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
