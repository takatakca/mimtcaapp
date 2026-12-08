// Choix de l'afficheur sortant d'un membre (MIMT-DASHBOARD-SPEC §8-9). Logique pure : aucune E/S, aucune horloge cachée.
// Règle de sécurité : le résultat est toujours un numéro que l'entreprise détient (`held`), sinon son numéro principal
// s'il est détenu, sinon null (l'appelant refuse alors l'appel comme avant). Le 9-1-1 ne passe jamais par ici.

import { BUSINESS_TIMEZONE, type CallerIdentityChoice, type Holiday, type WeeklySchedule } from "@mimt/shared";
import { isOpen } from "./router.js";

export interface IdentitySchedule {
  weekly: WeeklySchedule;
  holidays: Holiday[];
  quebecHolidays: boolean;
}

export interface IdentityPrefs {
  primary: CallerIdentityChoice;
  /** Absent, ou `schedule` null (horaire supprimé) : jamais appliquée. */
  secondary?: { choice: CallerIdentityChoice; when: "open" | "closed"; schedule: IdentitySchedule | null } | null;
}

export interface PickCallerIdentityInput {
  /** Numéros (E.164) que l'entreprise détient actuellement (états actifs seulement). */
  held: ReadonlySet<string>;
  mainNumber: string | null;
  extensionDid: string | null;
  /** Numéro demandé par l'application ; sert seulement quand le membre n'a aucun réglage. */
  requested?: string | undefined;
  prefs?: IdentityPrefs | null;
  now: Date;
}

export type IdentitySource = "requested" | "secondary" | "primary" | "default" | "main" | "none";
export interface PickedIdentity {
  callerId: string | null;
  source: IdentitySource;
}

const heldOrNull = (held: ReadonlySet<string>, e164: string | null | undefined) => (e164 && held.has(e164) ? e164 : null);

/** Numéro d'un choix, ou null s'il n'est pas utilisable (non détenu, poste sans numéro direct). */
export function resolveChoice(
  choice: CallerIdentityChoice,
  ctx: { held: ReadonlySet<string>; mainNumber: string | null; extensionDid: string | null },
): string | null {
  switch (choice.kind) {
    case "business":
      return heldOrNull(ctx.held, ctx.mainNumber);
    case "extension":
      return heldOrNull(ctx.held, ctx.extensionDid);
    case "number":
      return heldOrNull(ctx.held, choice.e164);
  }
}

/** True when the schedule is open at `at` (same rules as the business hours). */
export function scheduleOpenAt(s: IdentitySchedule, at: Date): boolean {
  return isOpen(
    {
      businessId: "identity",
      timezone: BUSINESS_TIMEZONE,
      weekly: s.weekly,
      holidays: s.holidays,
      quebecHolidays: s.quebecHolidays,
      openTarget: { type: "directory" },
      closedTarget: { type: "directory" },
    },
    at,
  );
}

export function pickCallerIdentity(input: PickCallerIdentityInput): PickedIdentity {
  const { held, mainNumber, extensionDid, prefs, now } = input;
  const ctx = { held, mainNumber, extensionDid };
  const main = heldOrNull(held, mainNumber);

  if (!prefs) {
    // Aucun réglage : numéro demandé par l'application (s'il est détenu), sinon poste puis principal.
    const requested = heldOrNull(held, input.requested);
    if (requested) return { callerId: requested, source: "requested" };
    const ext = heldOrNull(held, extensionDid);
    if (ext) return { callerId: ext, source: "default" };
    return main ? { callerId: main, source: "default" } : { callerId: null, source: "none" };
  }

  const sec = prefs.secondary;
  if (sec?.schedule && scheduleOpenAt(sec.schedule, now) === (sec.when === "open")) {
    const n = resolveChoice(sec.choice, ctx);
    if (n) return { callerId: n, source: "secondary" };
  }
  const first = resolveChoice(prefs.primary, ctx);
  if (first) return { callerId: first, source: "primary" };
  // Choix inutilisable (numéro libéré, poste sans numéro direct) : toujours le numéro principal de l'entreprise.
  return main ? { callerId: main, source: "main" } : { callerId: null, source: "none" };
}
