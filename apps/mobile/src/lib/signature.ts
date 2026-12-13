/** SecureStore is byte-limited. The API and the native composer count UTF-16 units. */
export const SIGNATURE_BYTES = 512;
export const MESSAGE_LIMIT = 1600;

export function validSignature(value: string) {
  const text = value.trim();
  return !!text && !/[\uD800-\uDFFF]/u.test(text) && new TextEncoder().encode(text).length <= SIGNATURE_BYTES;
}

/** Invoked only by the insert action. Keep every character of the draft, including whitespace. */
export function insertSignature(draft: string, value: string): string | null {
  if (!validSignature(value)) return null;
  const result = draft + (draft && !draft.endsWith("\n") ? "\n" : "") + value.trim();
  return result.length <= MESSAGE_LIMIT ? result : null;
}

// Ordinary drafts keep following the existing new-message line picker. After an insertion,
// all edits to that draft stay with its original sender, including a change to/from @name.
// This map belongs to the mounted conversation only. It is never written to storage.
export function draftFor(drafts: Map<string, string>, sender: string | null | undefined) {
  return drafts.get(sender ?? "") ?? drafts.get("") ?? "";
}

export function editDraft(drafts: Map<string, string>, sender: string | null | undefined, body: string, signed = false) {
  const next = new Map(drafts);
  const scoped = next.size > (next.has("") ? 1 : 0);
  const key = sender && (signed || scoped) ? sender : "";
  if (key && !next.has(key)) next.delete("");
  if (body) next.set(key, body);
  else next.delete(key);
  return next;
}
