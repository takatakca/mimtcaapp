import type { VoicemailDto } from "../api/types";
import { toDialableVoice } from "./dial";

type Entry = Pick<VoicemailDto, "id" | "from" | "transcript" | "listened">;

function fold(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

/** Only caller and transcript are searchable. Keep the recording being heard in New until closed. */
export function filterVoicemails<T extends Entry>(entries: T[], query: string, onlyNew: boolean, openId: string | null) {
  const term = fold(query.trim());
  const digits = /^\+?[\d ().-]+$/.test(term) ? term.replace(/\D/g, "") : "";
  return entries.filter((entry) => {
    if (onlyNew && entry.listened && entry.id !== openId) return false;
    if (!term) return true;
    const from = entry.from ?? "";
    return fold(from).includes(term) || fold(entry.transcript ?? "").includes(term)
      || (!!digits && !from.startsWith("@") && from.replace(/\D/g, "").includes(digits));
  });
}

export function voicemailCallback(from: string | null): string | null {
  const value = from?.trim();
  if (!value || (!value.startsWith("@") && !/^\+?[\d ().-]+$/.test(value))) return null;
  const target = toDialableVoice(value);
  return target === "911" ? null : target;
}

export function boundedTime(seconds: number, total: number) {
  return Number.isFinite(seconds) && Number.isFinite(total) ? Math.max(0, Math.min(seconds, total)) : 0;
}

export function playbackClock(time: number, duration: number, fallback: number | null) {
  const total = Number.isFinite(duration) && duration > 0 ? duration : boundedTime(fallback ?? 0, Number.MAX_SAFE_INTEGER);
  const current = boundedTime(time, total);
  return { current, total, progress: total ? current / total : 0 };
}

export function nextVmRate(rate: number) {
  return [1, 1.25, 1.5, 2].find((speed) => speed > rate) ?? 1;
}
