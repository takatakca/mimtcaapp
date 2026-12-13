import { AREA_CODE_FALLBACKS, fallbackMessage, isCanadianAreaCode, type PublicNumberSearchResponse } from "./numberSearch.js";
import { NANP_E164 } from "./numbers.js";

type ReadInventory = (query: { areaCode: string } | { q: string }) => Promise<PublicNumberSearchResponse>;

/**
 * Only anonymous, read-only inventory supports both API versions. No retry of
 * an authenticated request, hold, checkout or claim. Keep the caller's timeout.
 */
export async function searchExactPublicNumbers(
  areaCode: string, read: ReadInventory, signal?: AbortSignal,
): Promise<PublicNumberSearchResponse> {
  if (!isCanadianAreaCode(areaCode)) throw new Error("Unsupported area code");
  const check = () => { if (signal?.aborted) throw new Error("Inventory request cancelled"); };
  check();
  let reply: PublicNumberSearchResponse;
  let legacy = false;
  try {
    reply = await read({ areaCode });
  } catch (err) {
    if (!err || typeof err !== "object" || !("status" in err) || err.status !== 400 ||
        !("code" in err) || err.code !== "invalid_request") throw err;
    check();
    legacy = true;
    reply = await read({ q: areaCode });
  }
  check();
  if (!reply || !Array.isArray(reply.areaCodes) || reply.areaCodes.length !== 1 ||
      reply.areaCodes[0] !== areaCode || !Array.isArray(reply.numbers)) {
    throw new Error("Unconfirmed inventory");
  }
  const fallback = reply.fallback;
  if (fallback) {
    // The old endpoint can also offer an overlay during a carrier outage.
    // Only its known bilingual sold-out response is evidence of empty stock.
    if (!legacy || fallback.from !== areaCode || !AREA_CODE_FALLBACKS[areaCode]?.includes(fallback.to) ||
        fallback.message?.fr !== fallbackMessage(areaCode, fallback.to, "fr") ||
        fallback.message?.en !== fallbackMessage(areaCode, fallback.to, "en") ||
        !reply.numbers.length || !reply.numbers.every(n => typeof n?.e164 === "string" &&
          NANP_E164.test(n.e164) && n.e164.startsWith("+1" + fallback.to))) {
      throw new Error("Unconfirmed inventory");
    }
    return { areaCodes: [areaCode], numbers: [], label: { fr: areaCode, en: areaCode } };
  }
  if (legacy && reply.numbers.some(n => typeof n?.e164 !== "string" ||
      !NANP_E164.test(n.e164) || !n.e164.startsWith("+1" + areaCode))) {
    throw new Error("Inconsistent legacy inventory");
  }
  // Clients still filter and deduplicate each exact response immediately before rendering.
  return reply;
}
