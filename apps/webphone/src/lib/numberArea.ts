import { CANADIAN_AREA_CODES, isCanadianAreaCode, NANP_E164, type AvailableNumbersResponse, type PublicNumberSearchResponse } from "@mimt/shared";

export const supportedCodes = Object.keys(CANADIAN_AREA_CODES).filter(isCanadianAreaCode).sort();

/** null = inconsistent answer (including an old server's fallback), [] = verified empty. */
export function exactNumbers(code: string, response: AvailableNumbersResponse | PublicNumberSearchResponse): string[] | null {
  if (!isCanadianAreaCode(code) || !Array.isArray(response?.numbers) || "fallback" in response) return null;
  if ("areaCodes" in response) {
    if (!Array.isArray(response.areaCodes) || response.areaCodes.length !== 1 || response.areaCodes[0] !== code) return null;
  } else if (response.areaCode !== code) return null;
  const valid = new Set<string>();
  for (const row of response.numbers) {
    const number = row?.e164;
    if (typeof number === "string" && NANP_E164.test(number) && number.slice(2, 5) === code) valid.add(number);
  }
  return response.numbers.length && !valid.size ? null : [...valid];
}
