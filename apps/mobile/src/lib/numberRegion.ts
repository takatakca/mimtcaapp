import { CANADIAN_AREA_CODES, isCanadianAreaCode, NANP_E164 } from "@mimt/shared";

const popular = ["514", "438", "450", "418", "819", "416"];
const codes = [...new Set([...popular, ...Object.keys(CANADIAN_AREA_CODES).sort()])].filter(isCanadianAreaCode);

/** Only a complete, supported code may trigger a fetch. Never truncate pasted phone numbers. */
export function areaInput(raw: string) {
  const valid = isCanadianAreaCode(raw);
  const matches = codes.filter((code) => code.startsWith(raw));
  const error = !raw || valid ? null :
    !/^\d{1,3}$/.test(raw) ? "numberRegion.format" as const :
    !matches.length ? "numberRegion.unknown" as const : "numberRegion.short" as const;
  return { selected: valid ? raw : null, shortcuts: valid ? [] : matches.slice(0, 6), error };
}

/** Reject legacy defaults, overlays, malformed responses and out-of-area results. */
export function exactInventory(code: string, reply: unknown): string[] {
  if (!isCanadianAreaCode(code) || !reply || typeof reply !== "object" ||
    !("numbers" in reply) || !Array.isArray(reply.numbers) || ("fallback" in reply && reply.fallback)) {
    throw Error("Unexpected area code response");
  }
  if ("areaCode" in reply ? reply.areaCode !== code :
    !("areaCodes" in reply) || !Array.isArray(reply.areaCodes) || reply.areaCodes.length !== 1 || reply.areaCodes[0] !== code) {
    throw Error("Unexpected area code");
  }
  const out = new Set<string>();
  for (const row of reply.numbers) {
    const number = row?.e164;
    if (typeof number === "string" && NANP_E164.test(number) && number.startsWith("+1" + code)) out.add(number);
  }
  if (reply.numbers.length && !out.size) throw Error("Unexpected number");
  return [...out];
}
