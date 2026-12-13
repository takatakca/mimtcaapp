import { NANP_E164, type MeResponse, type MessageDto } from "@mimt/shared";

export function sendingLines(me: Pick<MeResponse, "numbers"> | null): string[] {
  return (me?.numbers ?? [])
    .filter((n) => (n.state === "active" || n.state === "locked") && NANP_E164.test(n.e164))
    .map((n) => n.e164);
}

export function threadPath(peer: string, ourNumber?: string) {
  const query = ourNumber ? `?ourNumber=${encodeURIComponent(ourNumber)}` : "";
  return `/messages/${encodeURIComponent(peer)}${query}`;
}

/** Account APIs may return multiple lines for a peer. Keep new links on refresh without
 * dropping other pages, changing order or introducing messages from an adjacent line. */
export function mergeThread(
  previous: MessageDto[], incoming: MessageDto[], peer: string, ourNumber: string, refresh = false,
) {
  const rows = new Map(previous.map((message) => [message.id, message]));
  for (const message of incoming) {
    if (message.peer === peer && message.ourNumber === ourNumber && (!refresh || rows.has(message.id))) rows.set(message.id, message);
  }
  return [...rows.values()];
}
