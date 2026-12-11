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
