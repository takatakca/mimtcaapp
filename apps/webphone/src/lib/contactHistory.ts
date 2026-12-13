import type { CallRecord, ConversationDto, VoicemailDto } from "@mimt/shared";
import { threadPath } from "./messageLines";

export interface HistorySources {
  calls?: readonly CallRecord[];
  conversations?: readonly ConversationDto[];
  voicemails?: readonly VoicemailDto[];
}

export interface HistoryEntry {
  key: string;
  kind: "phone" | "messages" | "voicemail";
  peer: string | null;
  line: string | null;
  at: string;
  duration: number | null;
  text: string | null;
  label: "incoming" | "outgoing" | "missed" | "received" | "sent" | "voicemail" | "newVoicemail";
  to: string;
  spam?: boolean;
}

/** A read-only local timeline. Project only display fields, never signed audio links or internal client IDs. */
export function contactHistory({ calls = [], conversations = [], voicemails = [] }: HistorySources): HistoryEntry[] {
  const items: HistoryEntry[] = [];
  for (const c of calls) {
    if (c.kind === "emergency") continue;
    const filter = c.missed ? "missed" : c.direction;
    items.push({
      key: "call:" + c.id, kind: "phone", at: c.startedAt, line: c.ourNumber,
      peer: c.peer.startsWith("client:") ? null : c.peer, duration: c.durationS, text: null,
      label: c.missed ? "missed" : c.direction === "inbound" ? "incoming" : "outgoing",
      to: "/appels?filtre=" + filter, spam: !!c.spamLabel,
    });
  }
  for (const c of conversations) {
    items.push({
      key: "text:" + c.lastMessage.id, kind: "messages", at: c.lastMessageAt, line: c.ourNumber,
      peer: c.peer, duration: null, text: c.lastMessage.preview,
      label: c.lastMessage.direction === "inbound" ? "received" : "sent",
      to: threadPath(c.peer, c.ourNumber),
    });
  }
  for (const v of voicemails) {
    items.push({
      key: "vm:" + v.id, kind: "voicemail", at: v.createdAt, line: null, peer: v.from,
      duration: v.durationS, text: v.transcript, label: v.listened ? "voicemail" : "newVoicemail",
      to: "/messagerie",
    });
  }
  return items.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}

const fold = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function searchHistory(items: readonly HistoryEntry[], query: string, peer: string | null) {
  const term = fold(query.trim());
  const digits = /^[+()\d\s.-]+$/.test(term) ? term.replace(/\D/g, "") : "";
  return items.filter((item) => {
    if (peer !== null && item.peer !== peer) return false;
    if (!term) return true;
    if (item.text && fold(item.text).includes(term)) return true;
    return [item.peer, item.line].some((v) => !!v && (
      fold(v).includes(term) || (!!digits && v.startsWith("+") && v.includes(digits))
    ));
  });
}
