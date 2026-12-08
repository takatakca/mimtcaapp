// Assistant « Réceptionniste automatique » en 4 étapes (pages/business/Attendant.tsx): helpers purs.
// Heures → menu → accueils → révision. Rien n'est écrit avant « Enregistrer » ; « Réinitialiser »
// remet les heures au défaut 24/7 sans supprimer aucun menu.
import type {
  BilingualText,
  BusinessHours,
  BusinessHoursRequest,
  IvrMenu,
  IvrMenuRequest,
  IvrOption,
  RouteTarget,
  WeeklySchedule,
} from "@mimt/shared";
import { WEEKDAYS } from "@mimt/shared";
import { validateIvrMenu, validateTarget, validateWeekly, type TargetContext, type ValidationIssue } from "./ivr";

export type AttendantHoursMode = "always" | "weekly";

export interface AttendantDraft {
  mode: AttendantHoursMode;
  weekly: WeeklySchedule;
  quebecHolidays: boolean;
  /** Après les heures. */
  closedTarget: RouteTarget;
  /** Fériés et événements spéciaux; null = comme « après les heures ». */
  holidayTarget: RouteTarget | null;
  holidays?: BusinessHours["holidays"];
  existingMenu?: IvrMenu;
  menuName: string;
  greeting: BilingualText;
  options: IvrOption[];
}

export const ATTENDANT_STEPS = ["hours", "menu", "greetings", "review"] as const;
export type AttendantStep = (typeof ATTENDANT_STEPS)[number];

/** 24/7 : chaque jour de 00:00 à 24:00 (l'API et le routeur acceptent 24:00). */
export function alwaysOpenWeekly(): WeeklySchedule {
  return Object.fromEntries(WEEKDAYS.map((d) => [d, [{ open: "00:00", close: "24:00" }]])) as WeeklySchedule;
}

export function isAlwaysOpen(weekly: WeeklySchedule): boolean {
  return WEEKDAYS.every((d) => {
    const r = weekly[d] ?? [];
    return r.length === 1 && r[0]!.open === "00:00" && r[0]!.close === "24:00";
  });
}

export const DEFAULT_ATTENDANT_GREETING: BilingualText = {
  fr: "Bonjour et merci d'avoir appelé. Pour joindre quelqu'un, faites le 1.",
  en: "Hello and thank you for calling. To reach someone, press 1.",
};

/** Départ de l'assistant, à partir de ce que l'entreprise a déjà (ou de rien). */
export function draftFrom(hours: BusinessHours | null, menus: readonly IvrMenu[], firstExtensionId?: string): AttendantDraft {
  const openMenuId = hours?.openTarget?.type === "ivr" ? hours.openTarget.ivrMenuId : null;
  const menu = menus.find((m) => m.id === openMenuId) ?? null;
  const fallbackOption: IvrOption[] = firstExtensionId ? [{ digit: "1", target: { type: "extension", extensionId: firstExtensionId } }] : [{ digit: "1", target: { type: "voicemail" } }];
  return {
    mode: !hours || isAlwaysOpen(hours.weekly) ? "always" : "weekly",
    weekly: hours?.weekly ?? alwaysOpenWeekly(),
    quebecHolidays: hours?.quebecHolidays ?? false,
    closedTarget: hours?.closedTarget ?? { type: "voicemail" },
    holidayTarget: hours?.holidayTarget ?? null,
    holidays: hours?.holidays ?? [],
    existingMenu: menu ?? undefined,
    menuName: menu?.name ?? "Accueil",
    greeting: menu?.greeting ?? DEFAULT_ATTENDANT_GREETING,
    options: menu?.options ?? fallbackOption,
  };
}

/** Validation par étape : l'étape suivante n'ouvre pas tant que la précédente est invalide. */
export function validateAttendant(d: AttendantDraft, ctx: TargetContext): Record<AttendantStep, ValidationIssue[]> {
  const hours: ValidationIssue[] = [
    ...(d.mode === "weekly" ? validateWeekly(d.weekly) : []),
    ...validateTarget(d.closedTarget, ctx, "closedTarget"),
    ...(d.holidayTarget ? validateTarget(d.holidayTarget, ctx, "holidayTarget") : []),
  ];
  const all = validateIvrMenu(menuRequest(d), ctx);
  const menu = all.filter((i) => i.field === "name" || i.field.startsWith("options") || i.field.startsWith("timeout") || i.field.startsWith("maxRetries"));
  const greetings = all.filter((i) => i.field.startsWith("greeting"));
  return { hours, menu, greetings, review: [] };
}

export function menuRequest(d: AttendantDraft): IvrMenuRequest {
  return {
    name: d.menuName.trim() || "Accueil",
    greeting: { fr: d.greeting.fr.trim(), en: d.greeting.en.trim() },
    greetingAudioAssetId: d.existingMenu?.greetingAudioAssetId ?? null,
    options: d.options,
    timeoutS: d.existingMenu?.timeoutS ?? 6,
    maxRetries: d.existingMenu?.maxRetries ?? 2,
    timeoutTarget: d.existingMenu?.timeoutTarget ?? null,
    invalidTarget: d.existingMenu?.invalidTarget ?? null,
    scheduleId: d.existingMenu?.scheduleId ?? null,
    closedTarget: d.existingMenu?.closedTarget ?? null,
  };
}

export function hoursRequest(d: AttendantDraft, menuId: string): BusinessHoursRequest {
  return {
    weekly: d.mode === "always" ? alwaysOpenWeekly() : d.weekly,
    holidays: d.mode === "always" ? [] : d.holidays ?? [],
    quebecHolidays: d.mode === "always" ? false : d.quebecHolidays,
    openTarget: { type: "ivr", ivrMenuId: menuId },
    closedTarget: d.closedTarget,
    holidayTarget: d.mode === "always" ? null : d.holidayTarget,
  };
}

/** Défaut 24/7 : toujours ouvert, appels vers le premier poste (ou la boîte vocale), aucun férié. Aucun menu supprimé. */
export function resetHoursRequest(firstExtensionId?: string): BusinessHoursRequest {
  const target: RouteTarget = firstExtensionId ? { type: "extension", extensionId: firstExtensionId } : { type: "voicemail" };
  return { weekly: alwaysOpenWeekly(), holidays: [], quebecHolidays: false, openTarget: target, closedTarget: { type: "voicemail" }, holidayTarget: null };
}

export interface AttendantApi {
  createIvrMenu(id: string, body: IvrMenuRequest): Promise<IvrMenu>;
  updateIvrMenu(id: string, menuId: string, body: IvrMenuRequest): Promise<IvrMenu>;
  putHours(id: string, body: BusinessHoursRequest): Promise<unknown>;
}

export interface AttendantProgress {
  menuId?: string;
  businessId?: string;
  savedMenuBody?: string;
}

/** « Enregistrer » : menu d'abord (création ou mise à jour), puis les heures qui y pointent. Reprise sans doublon via `progress`. */
export async function saveAttendant(api: AttendantApi, businessId: string, d: AttendantDraft, existingMenuId: string | null, progress: AttendantProgress = {}): Promise<AttendantProgress> {
  if (progress.businessId !== businessId) {
    progress.menuId = undefined;
    progress.savedMenuBody = undefined;
    progress.businessId = businessId;
  }
  const body = menuRequest(d);
  const serialized = JSON.stringify(body);
  const menuId = progress.menuId ?? existingMenuId;
  if (!progress.menuId || progress.savedMenuBody !== serialized) {
    progress.menuId = menuId ? (await api.updateIvrMenu(businessId, menuId, body)).id : (await api.createIvrMenu(businessId, body)).id;
    progress.savedMenuBody = serialized;
  }
  await api.putHours(businessId, hoursRequest(d, progress.menuId));
  // Keep the menu identity for subsequent saves, but force a fresh menu write.
  progress.savedMenuBody = undefined;
  return progress;
}
