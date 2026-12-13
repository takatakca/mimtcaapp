import { CANADIAN_AREA_CODES, isCanadianAreaCode, NANP_E164, type PaidPlanCode, type PublicNumberSearchResponse } from "@mimt/shared";

/** The public link can preselect a plan only within this page's family. */
export function requestedPlan(search: string, base: "lock" | "business"): PaidPlanCode | null {
  const values = new URLSearchParams(search).getAll("plan");
  if (values.length !== 1) return null;
  const [code] = values;
  if (code === base) return base;
  if (base === "lock" && code === "premium") return code;
  if (base === "business" && code === "business_pro") return code;
  return null;
}

const areaCodes = Object.keys(CANADIAN_AREA_CODES).sort();
const shortcuts = ["514", "438", "450", "418", "819", "416"];

/** Suggestions help complete a prefix. They make no claim about available inventory. */
export function areaCodeSuggestions(value: string): string[] {
  return /^[0-9]{1,2}$/.test(value)
    ? areaCodes.filter((code) => code.startsWith(value)).slice(0, 6)
    : shortcuts.filter(isCanadianAreaCode);
}

/** Leave retries and validation to the shared exact-area search. Never infer a code from an error message. */
export async function readPublicNumbers(
  origin: string,
  query: { areaCode: string } | { q: string },
  signal: AbortSignal,
  request: typeof fetch = fetch,
): Promise<PublicNumberSearchResponse> {
  const params = new URLSearchParams(query);
  const response = await request(`${origin}/v1/public/numbers/search?${params}`, { signal, redirect: "error" });
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    // The public API uses { error: "invalid_request" }. Older gateways may expose code directly.
    const code = body?.error?.code ?? body?.error ?? body?.code;
    throw Object.assign(new Error("Number search failed"), {
      status: response.status,
      code: typeof code === "string" ? code : undefined,
    });
  }
  return body;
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
