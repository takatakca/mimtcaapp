import { isHandle, NANP_E164, normalizeHandle, type MeResponse, type MessageDto, type MessagesResponse, type SendMessageRequest } from "@mimt/shared";
import { toDialable } from "./dial";

/** Never turn a @name, pasted address or emergency short code into a carrier text. */
export function textPeer(raw: string): string | null {
  const value = raw.trim();
  if (value.startsWith("@")) return normalizeHandle(value);
  if (!/^\+?[0-9 ().-]+$/.test(value)) return null;
  const number = toDialable(value);
  return number && NANP_E164.test(number) ? number : null;
}

/** Expo decodes path parameters. Older links can still have one layer of escaping. */
export function routePeer(raw: string): string | null {
  try {
    const value = decodeURIComponent(raw);
    // Keep read access to messages from non-NANP numbers, but do not offer outbound texts.
    return /^\+[1-9]\d{6,14}$/.test(value) ? value : textPeer(value);
  } catch {
    return null;
  }
}

/** Mirrors HELD_STATES in the API. The server rechecks ownership on every send. */
export function sendingLines(numbers: MeResponse["numbers"]): string[] {
  return numbers.filter((n) => ["active", "locked", "grace", "porting_in"].includes(n.state)).map((n) => n.e164);
}

/** Never fall back to another caller identity when an old line is no longer held. */
export function sendingLine(lines: string[], selected?: string): string | null {
  if (selected !== undefined) return lines.includes(selected) ? selected : null;
  return lines.length === 1 ? lines[0]! : null;
}

export function outgoingText(peer: string, sender: string, text: string, mediaId?: string): SendMessageRequest | null {
  const to = textPeer(peer);
  const body = text.trim();
  if (!to || (!body && !mediaId)) return null;
  if (isHandle(to)) {
    if (!isHandle(sender) || sender === to || mediaId) return null;
    return { to, body };
  }
  if (!NANP_E164.test(sender)) return null;
  return { from: sender, to, body, ...(mediaId ? { mediaIds: [mediaId] } : {}) };
}

export function threadLink(peer: string, line?: string | null): string {
  const query = line && !isHandle(peer) ? "?line=" + encodeURIComponent(line) : "";
  return "/thread/" + encodeURIComponent(peer) + query;
}

/** Scope history at the server, then again locally for releases which ignore the line filter.
 * Keep the server cursor even if a legacy page contains only the peer's other conversations. */
export async function threadPage(
  fetch: (peer: string, cursor?: string, ourNumber?: string) => Promise<MessagesResponse>,
  peer: string,
  line: string | null | undefined,
  cursor?: string,
) {
  if (!line) return { messages: [], nextCursor: null, scoped: false };
  const page = await fetch(peer, cursor, line);
  const messages = page.messages.filter((row) => row.peer === peer && row.ourNumber === line);
  const scoped = page.ourNumber === line && messages.length === page.messages.length;
  return { messages: messages.reverse(), nextCursor: page.nextCursor, scoped };
}

export function retryableText(
  row: Pick<MessageDto, "status" | "peer" | "ourNumber" | "direction" | "numMedia" | "body">,
  peer: string | null,
  from: string | null | undefined,
  hasLocalPhoto: boolean,
  canMms: boolean,
) {
  if (!from || !peer || row.peer !== peer || row.ourNumber !== from || row.direction !== "outbound") return false;
  if (row.status !== "failed" && row.status !== "undelivered") return false;
  if (row.numMedia > 0) return row.numMedia === 1 && canMms && hasLocalPhoto && NANP_E164.test(from) && NANP_E164.test(peer);
  return !!outgoingText(peer, from, row.body);
}
