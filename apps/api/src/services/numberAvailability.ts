import { isCanadianAreaCode, type AvailableNumber } from "@mimt/shared";
import { z } from "zod";
import type { AppDeps } from "../deps.js";
import { classifyDestination } from "../lib/phone.js";

export const AreaCode = z.string().refine(isCanadianAreaCode, "Entrez un indicatif canadien à trois chiffres.");

/** Carrier inventory can contain overlays or duplicate results. Filter before caching or checking holds. */
export function numbersInArea(numbers: AvailableNumber[], code: string): AvailableNumber[] {
  const seen = new Set<string>();
  return numbers.filter(({ e164 }) => {
    // Both consumer and business claims require the same Canadian destination classification.
    if (typeof e164 !== "string" || !e164.startsWith("+1" + code) || classifyDestination(e164) !== "ca" || seen.has(e164)) return false;
    seen.add(e164);
    return true;
  });
}

/** Recheck local availability for every request, even when the carrier list is cached. */
export async function stillAvailable(deps: AppDeps, numbers: AvailableNumber[]): Promise<AvailableNumber[]> {
  if (!numbers.length) return [];
  const candidates = numbers.map((n) => n.e164);
  const [held, unreleased] = await Promise.all([
    deps.repo.numberHolds.liveHeld(candidates, deps.now()),
    deps.repo.unreleasedNumbers(candidates),
  ]);
  return numbers.filter((n) => !held.has(n.e164) && !unreleased.has(n.e164));
}
