// Chargement des données de l'identité d'appel (E/S) pour pickCallerIdentity (logique pure dans ./identity.ts).

import type { AppDeps } from "../deps.js";
import type { CallerIdentityRow } from "../repo/callerIdentity.js";
import type { BusinessRow } from "../repo/pbxTypes.js";
import { HELD_STATES } from "../services/accounts.js";
import type { IdentityPrefs } from "./identity.js";

/** Numéros (E.164) que le compte de l'entreprise détient actuellement. */
export async function heldBusinessNumbers(deps: AppDeps, business: BusinessRow): Promise<Set<string>> {
  const all = await deps.repo.listNumbersByAccount(business.telecomAccountId);
  return new Set(all.filter((n) => HELD_STATES.has(n.state)).map((n) => n.e164));
}

/** Réglages du membre prêts pour pickCallerIdentity ; null = aucun réglage. Horaire supprimé : deuxième identité inactive. */
export async function loadIdentityPrefs(deps: AppDeps, businessId: string, row: CallerIdentityRow | null): Promise<IdentityPrefs | null> {
  if (!row) return null;
  let schedule = null;
  if (row.secondary?.scheduleId) {
    const s = await deps.repo.schedules.get(businessId, row.secondary.scheduleId);
    if (s) schedule = { weekly: s.weekly, holidays: s.holidays, quebecHolidays: s.quebecHolidays };
  }
  return { primary: row.primary, secondary: row.secondary ? { choice: row.secondary.choice, when: row.secondary.when, schedule } : null };
}
