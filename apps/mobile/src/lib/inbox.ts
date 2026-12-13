import type { ConversationDto } from "../api/types";

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const digits = (s: string) => s.replace(/\D/g, "");

/** Search the downloaded previews only. Keep the API's newest-first order and complete line identity. */
export function inboxView(rows: ConversationDto[], query: string, line: string | null, needsReply: boolean) {
  const lines = [...new Set(rows.map((row) => row.ourNumber))];
  const term = fold(query.trim());
  const number = /^[+()\d .-]+$/.test(term) ? digits(term) : "";
  const matches = (s: string) => fold(s).includes(term) || (!!number && s.startsWith("+") && digits(s).includes(number));
  const results = rows.filter((row) => {
    if (line !== null && row.ourNumber !== line) return false;
    return !term || matches(row.peer) || matches(row.ourNumber) || fold(row.lastMessage.preview).includes(term);
  });
  // The API has no read receipts. Only the direction of the last message is known.
  const inbound = results.filter((row) => row.lastMessage.direction === "inbound");
  return { lines, total: results.length, replies: inbound.length, items: needsReply ? inbound : results };
}

/** Split on the first matching phrase, preserving accents, combining marks and emoji in the displayed excerpt. */
export function previewMatch(preview: string, query: string) {
  const term = fold(query.trim());
  if (!term) return null;
  const index = fold(preview).indexOf(term);
  if (index < 0) return null;
  let start = 0;
  let end = 0;
  let offset = 0;
  for (const char of preview) {
    const width = fold(char).length;
    if (width && offset >= index + term.length) break;
    end += char.length;
    offset += width;
    if (offset <= index) start = end;
  }
  return { before: preview.slice(0, start), match: preview.slice(start, end), after: preview.slice(end) };
}
