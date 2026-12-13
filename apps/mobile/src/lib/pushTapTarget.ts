import type { CallStatus } from "../services/call";

/**
 * Which conversation a tapped push opens.
 *
 * The server's native push payload carries the web path to open (`url`, e.g. `/messages/%40alice`
 * or `/messages/%2B15145550100`), not a `peer` field. Older payloads and local notifications use
 * `peer`. Accept both, and nothing else: anything that is not a plain message path opens nothing.
 */
export function peerFromPushData(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  if (typeof d.peer === "string" && d.peer.length > 0 && d.peer.length <= 128) return d.peer;
  if (typeof d.url !== "string") return null;
  const m = /^\/messages\/([^/?#]{1,300})$/u.exec(d.url);
  if (!m) return null;
  try {
    const peer = decodeURIComponent(m[1]!);
    return peer.length > 0 && peer.length <= 128 ? peer : null;
  } catch {
    return null;
  }
}

/** Only route a signed-in tap to a known destination. Never cover an active call. */
export function routeFromPushData(data: unknown, status: CallStatus): "/voicemail" | `/thread/${string}` | null {
  if (status !== "idle" && status !== "ended" && status !== "failed") return null;
  if (!data || typeof data !== "object") return null;
  const { url, template } = data as Record<string, unknown>;
  if (url === "/messagerie") {
    // A generic notice carries no caller details or recording ID. The signed-in mailbox loads its own data.
    return template === undefined || template === "voicemail_received" || template === "ai_receptionist_message"
      ? "/voicemail"
      : null;
  }
  const peer = peerFromPushData(data);
  return peer ? `/thread/${encodeURIComponent(peer)}` : null;
}
