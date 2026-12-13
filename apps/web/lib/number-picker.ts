import { CANADIAN_AREA_CODES, isCanadianAreaCode, NANP_E164, type PublicNumberSearchResponse } from "@mimt/shared";

const areaCodes = Object.keys(CANADIAN_AREA_CODES).sort();
const shortcuts = ["514", "438", "450", "418", "819", "416"];

/** Suggestions help complete a prefix. They make no claim about available inventory. */
export function areaCodeSuggestions(value: string): string[] {
  return /^[0-9]{1,2}$/.test(value)
    ? areaCodes.filter((code) => code.startsWith(value)).slice(0, 6)
    : shortcuts.filter(isCanadianAreaCode);
}

/** An older API may offer a neighbouring code. Never display or hold it under the selected code.
 * Return only the exact numbers needed by the UI, ignoring labels and carrier metadata. */
export function exactNumbers(value: unknown, code: string): string[] | null {
  if (!isCanadianAreaCode(code) || !value || typeof value !== "object") return null;
  const data = value as Partial<PublicNumberSearchResponse>;
  if (data.fallback || !Array.isArray(data.areaCodes) || data.areaCodes.length !== 1 ||
    data.areaCodes[0] !== code || !Array.isArray(data.numbers)) return null;
  const numbers = new Set<string>();
  for (const row of data.numbers) {
    const number = row?.e164;
    if (typeof number !== "string" || !NANP_E164.test(number) || number.slice(2, 5) !== code) return null;
    numbers.add(number);
  }
  return [...numbers];
}
