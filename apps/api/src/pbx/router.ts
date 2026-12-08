// MIMT Affaires call routing engine. Pure: given a snapshot of a business's PBX configuration, the time and
// a target, it returns TwiML. No database or network access, so every branch is unit-tested (test/pbx.router.test.ts).
// The webhooks in ./webhooks.ts load the snapshot and call these functions.

import {
  BUSINESS_TIMEZONE,
  quebecHolidaysCurrentAndNext,
  type BilingualText,
  type BusinessHours,
  type RouteTarget,
  type Weekday,
  type WeeklySchedule,
} from "@mimt/shared";
import type twilio from "twilio";
import { classifyDestination } from "../lib/phone.js";
import type { BusinessRow, ExtensionRow, IvrMenuRow, RingGroupRow } from "../repo/pbxTypes.js";
import type { ScheduleRow } from "../repo/schedules.js";
import { VoiceResponse } from "../routes/twiml.js";
import { enqueueCaller, queueName } from "./queue.js";

type VR = twilio.twiml.VoiceResponse;
type DialAttrs = Parameters<VR["dial"]>[0];

/** Path of the AI receptionist webhook (owned by the AI module); the PBX only redirects there. */
export const AI_RECEPTIONIST_PATH = "/webhooks/twilio/ai/receptionist";
export const PBX_PATH = "/webhooks/twilio/pbx";
export const VOICEMAIL_MAX_S = 180;
/** Hard ceiling on a forwarded call to an external number. */
export const EXTERNAL_FORWARD_MAX_S = 2 * 3600;
const MAX_HOPS = 8;

export const PROMPTS = {
  invalid: { fr: "Ce choix n'est pas valide.", en: "That is not a valid choice." },
  goodbye: { fr: "Merci d'avoir appelé. Au revoir.", en: "Thank you for calling. Goodbye." },
  unavailable: { fr: "Cette personne n'est pas disponible. Veuillez rappeler plus tard.", en: "This person is not available. Please call back later." },
  directory: { fr: "Entrez le numéro de poste, suivi du carré.", en: "Enter the extension number, followed by the pound key." },
  directoryName: {
    fr: "Entrez les premières lettres du prénom ou du nom de famille sur le clavier, suivies du carré.",
    en: "Enter the first letters of a first or last name on the keypad, followed by the pound key.",
  },
  directoryNoMatch: { fr: "Aucun résultat.", en: "No match found." },
  directoryTooMany: { fr: "Trop de résultats. Entrez plus de lettres.", en: "Too many results. Enter more letters." },
  notAllowed: { fr: "Ce transfert n'est pas permis.", en: "This transfer is not allowed." },
  whisper: { fr: "Appel MIMT Affaires, appuyez sur 1.", en: "MIMT Business call, press 1 to accept." },
  clickToCall: { fr: "Appel sortant pour votre client. Appuyez sur 1 pour le joindre.", en: "Outgoing call to your client. Press 1 to connect." },
} satisfies Record<string, BilingualText>;

export function defaultVoicemailGreeting(name: string | null): BilingualText {
  return name
    ? {
        fr: `Vous avez joint la boîte vocale de ${name}. Laissez votre message après le signal.`,
        en: `You have reached the voicemail of ${name}. Please leave a message after the tone.`,
      }
    : {
        fr: "Vous avez joint notre boîte vocale. Laissez votre message après le signal.",
        en: "You have reached our voicemail. Please leave a message after the tone.",
      };
}

/** Everything the router needs about one business. */
export interface PbxSnapshot {
  business: Pick<BusinessRow, "id" | "name" | "recordingPolicy">;
  extensions: ExtensionRow[];
  ringGroups: RingGroupRow[];
  ivrMenus: IvrMenuRow[];
  hours: BusinessHours | null;
  /** Named schedules of the business library (ring groups may reference one). Absent: every group is always on. */
  schedules?: ScheduleRow[];
  /** Plan feature call_recording (Affaires Pro). Recording and its prompt are skipped without it. */
  canRecord: boolean;
  /** Plan feature vm_transcription. */
  transcribe: boolean;
  /**
   * « MIMT Connect » partner business (PARTNERS=on): each member leg reports to the leg webhook, so we know who
   * answered and for how long (services/partners.ts). Absent or false: TwiML is unchanged.
   */
  legEvents?: boolean;
  /**
   * « MIMT Connect » lot B: extensions of partner members who are not available right now (busy, offline, outside
   * their weekly windows). Ring groups skip them; with nobody left, the group's no-answer fallback runs at once.
   * Absent or empty (every non-partner business, PARTNERS=off): ring groups ring exactly as before.
   */
  unavailableExtensionIds?: string[];
}

export interface RouteContext {
  snap: PbxSnapshot;
  now: Date;
  /** PUBLIC_BASE_URL without trailing slash. */
  base: string;
  /** Business number (phone_numbers.id) that was called; voicemails are filed under it. */
  numberId: string;
  /** Caller ID for <Dial> legs when the call comes from an app (PSTN callers keep their own number). */
  callerId?: string;
  /** Menus the caller came through, oldest first (max IVR_STACK_MAX); lets "back" return to the previous menu. */
  ivrStack?: string[];
}

export const IVR_STACK_MAX = 5;

// ----------------------------------------------------------------------------------------- time

const WEEKDAY_BY_SHORT: Record<string, Weekday> = { Mon: "mon", Tue: "tue", Wed: "wed", Thu: "thu", Fri: "fri", Sat: "sat", Sun: "sun" };
const fmt = new Intl.DateTimeFormat("en-US", {
  timeZone: BUSINESS_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  weekday: "short",
  hourCycle: "h23",
});

/** Local date/time in America/Montreal. */
export function localTime(at: Date): { date: string; year: number; weekday: Weekday; minutes: number } {
  const parts = Object.fromEntries(fmt.formatToParts(at).map((p) => [p.type, p.value]));
  const hour = Number(parts.hour) % 24;
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    year: Number(parts.year),
    weekday: WEEKDAY_BY_SHORT[parts.weekday ?? ""] ?? "mon",
    minutes: hour * 60 + Number(parts.minute),
  };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

/** Holiday name when `at` falls on a closure day (custom or Quebec statutory), else null. */
export function holidayAt(hours: BusinessHours, at: Date): string | null {
  const t = localTime(at);
  const custom = hours.holidays.find((h) => h.date === t.date);
  if (custom) return custom.name;
  if (hours.quebecHolidays) {
    const qc = quebecHolidaysCurrentAndNext(t.year).find((h) => h.date === t.date);
    if (qc) return qc.name;
  }
  return null;
}

/** True when `at` falls inside one of the weekly windows (America/Montreal; `close` exclusive). */
export function inWeekly(weekly: WeeklySchedule, at: Date): boolean {
  const t = localTime(at);
  return (weekly[t.weekday] ?? []).some((r) => t.minutes >= toMinutes(r.open) && t.minutes < toMinutes(r.close));
}

/** True when the business is open at `at` (weekly schedule in America/Montreal, minus holidays). */
export function isOpen(hours: BusinessHours, at: Date): boolean {
  if (holidayAt(hours, at)) return false;
  return inWeekly(hours.weekly, at);
}

/**
 * Where a call goes under a business's hours: its own holiday destination on a holiday (when set), else open or closed.
 * Without `holidayTarget`, holidays follow `closedTarget` exactly as before.
 */
export function hoursTarget(hours: BusinessHours, at: Date): RouteTarget {
  if (hours.holidayTarget && holidayAt(hours, at)) return hours.holidayTarget;
  return isOpen(hours, at) ? hours.openTarget : hours.closedTarget;
}

// ----------------------------------------------------------------------------------------- urls

export function pbxUrl(base: string, step: string, params: Record<string, string | number | undefined>): string {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined) q.set(k, String(v));
  return `${base}${PBX_PATH}/${step}?${q.toString()}`;
}

// --------------------------------------------------------------------------------------- helpers

export function say(vr: { say: VR["say"] }, text: BilingualText) {
  vr.say({ language: "fr-CA" }, text.fr);
  vr.say({ language: "en-CA" }, text.en);
}

/** External numbers: Canada/US only, never premium-rate or Caribbean/high-cost NANP. */
export const externalAllowed = (e164: string) => {
  const zone = classifyDestination(e164);
  return zone === "ca" || zone === "us";
};

const recordingOn = (snap: PbxSnapshot) => snap.canRecord && snap.business.recordingPolicy.mode === "all";

/** Consent prompt (French first) whenever a call to this business may be recorded. */
export function consentPrompt(vr: VR, snap: PbxSnapshot) {
  if (snap.canRecord && snap.business.recordingPolicy.mode !== "off") say(vr, snap.business.recordingPolicy.consentPrompt);
}

function recordAttrs(ctx: RouteContext, extensionId?: string): DialAttrs {
  const caller: DialAttrs = ctx.callerId ? { callerId: ctx.callerId } : {};
  if (!recordingOn(ctx.snap)) return caller;
  return {
    ...caller,
    record: "record-from-answer-dual",
    recordingStatusCallback: pbxUrl(ctx.base, "recording", { b: ctx.snap.business.id, s: "all", x: extensionId }),
    recordingStatusCallbackMethod: "POST",
    recordingStatusCallbackEvent: ["completed"],
  };
}

const ringable = (e: ExtensionRow) => Boolean(e.userId || (e.forwardToMobile && externalAllowed(e.forwardToMobile)));

/**
 * Status callbacks of a member leg (partner businesses only). App legs report "answered"; mobile legs report only
 * "completed", their answer is the press-1 of the whisper (a carrier voicemail picking up is not an answer).
 */
function legCallbacks(ctx: RouteContext, ext: ExtensionRow, events: Array<"answered" | "completed">) {
  if (!ctx.snap.legEvents) return {};
  return {
    statusCallback: pbxUrl(ctx.base, "leg", { b: ctx.snap.business.id, x: ext.id }),
    statusCallbackMethod: "POST" as const,
    statusCallbackEvent: events,
  };
}

/** Adds the user's apps and (optionally) their mobile with the press-1 whisper to a <Dial>. */
function addLegs(ctx: RouteContext, dial: ReturnType<VR["dial"]>, ext: ExtensionRow) {
  if (ext.userId) {
    if (ctx.snap.legEvents) dial.client(legCallbacks(ctx, ext, ["answered", "completed"]), ext.userId);
    else dial.client(ext.userId);
  }
  if (ext.forwardToMobile && externalAllowed(ext.forwardToMobile)) {
    const whisperUrl = pbxUrl(ctx.base, "whisper", { b: ctx.snap.business.id, ...(ctx.snap.legEvents ? { x: ext.id } : {}) });
    dial.number({ url: whisperUrl, method: "POST", ...legCallbacks(ctx, ext, ["completed"]) }, ext.forwardToMobile);
  }
}

// ---------------------------------------------------------------------------------------- steps

export function voicemail(ctx: RouteContext, box: { extensionId?: string; ringGroupId?: string }, vr: VR = new VoiceResponse()): VR {
  const ext = box.extensionId ? ctx.snap.extensions.find((e) => e.id === box.extensionId) : undefined;
  const group = box.ringGroupId ? ctx.snap.ringGroups.find((g) => g.id === box.ringGroupId) : undefined;
  if (ext && !ext.voicemail.enabled) {
    say(vr, PROMPTS.unavailable);
    vr.hangup();
    return vr;
  }
  say(vr, ext?.voicemail.greeting ?? defaultVoicemailGreeting(ext?.displayName ?? group?.name ?? ctx.snap.business.name));
  vr.record({
    maxLength: VOICEMAIL_MAX_S,
    playBeep: true,
    action: `${ctx.base}/webhooks/twilio/voice/hangup`,
    method: "POST",
    recordingStatusCallback: pbxUrl(ctx.base, "voicemail-recorded", { b: ctx.snap.business.id, n: ctx.numberId, x: ext?.id, g: group?.id }),
    recordingStatusCallbackMethod: "POST",
    recordingStatusCallbackEvent: ["completed"],
    ...(ctx.snap.transcribe ? { transcribe: true, transcribeCallback: `${ctx.base}/webhooks/twilio/voice/transcription` } : {}),
  });
  return vr;
}

export function dialExtension(ctx: RouteContext, ext: ExtensionRow, vr: VR = new VoiceResponse()): VR {
  if (!ringable(ext)) return voicemail(ctx, { extensionId: ext.id }, vr);
  const dial = vr.dial({
    timeout: ext.ringTimeoutS,
    answerOnBridge: true,
    action: pbxUrl(ctx.base, "dial-result", { b: ctx.snap.business.id, n: ctx.numberId, k: "ext", id: ext.id }),
    method: "POST",
    ...recordAttrs(ctx, ext.id),
  });
  addLegs(ctx, dial, ext);
  return vr;
}

/**
 * Ring group. Simultaneous: one <Dial> with every member. Sequential: member `index` only; the dial-result
 * webhook moves to index + 1, and past the last member to the overflow target (default: the group's voicemail).
 */
function enqueueRingGroup(ctx: RouteContext, group: RingGroupRow): VR {
  const params = { b: ctx.snap.business.id, g: group.id, n: ctx.numberId };
  return enqueueCaller({
    businessId: ctx.snap.business.id,
    groupId: group.id,
    waitUrl: pbxUrl(ctx.base, "queue-wait", params),
    actionUrl: pbxUrl(ctx.base, "queue-action", params),
  });
}

export function dialRingGroup(ctx: RouteContext, group: RingGroupRow, index = 0, vr: VR = new VoiceResponse(), hops = 0): VR {
  // Group schedule (library): outside it the group does not ring; the no-answer fallback runs at once. A missing
  // schedule (deleted, not loaded) means always on, so a configuration gap never silences a group. Entry only.
  if (index === 0 && !groupOpen(ctx, group)) return overflow(ctx, group, vr, hops);
  const members = group.memberExtensionIds
    .map((id) => ctx.snap.extensions.find((e) => e.id === id))
    .filter((e): e is ExtensionRow => Boolean(e && ringable(e)));
  const action = (i: number) => pbxUrl(ctx.base, "dial-result", { b: ctx.snap.business.id, n: ctx.numberId, k: "rg", id: group.id, i });
  // Partner members who are not available now are skipped (never rung); nobody else is ever skipped.
  const unavailable = new Set(ctx.snap.unavailableExtensionIds ?? []);
  const available = (e: ExtensionRow) => !unavailable.has(e.id);

  if (group.strategy === "simultaneous") {
    const ringing = members.filter(available);
    if (!ringing.length || index > 0) return group.queue?.enabled ? enqueueRingGroup(ctx, group) : overflow(ctx, group, vr, hops);
    const dial = vr.dial({ timeout: group.timeoutS, answerOnBridge: true, action: action(0), method: "POST", ...recordAttrs(ctx) });
    for (const m of ringing) addLegs(ctx, dial, m);
    return vr;
  }
  // Positions stay those of the full list, so a member becoming available mid-call never shifts who rings next.
  let at = index;
  while (members[at] && !available(members[at]!)) at++;
  const member = members[at];
  if (!member) return group.queue?.enabled ? enqueueRingGroup(ctx, group) : overflow(ctx, group, vr, hops);
  const dial = vr.dial({ timeout: group.timeoutS, answerOnBridge: true, action: action(at), method: "POST", ...recordAttrs(ctx, member.id) });
  addLegs(ctx, dial, member);
  return vr;
}

/** True when the menu has no schedule, the schedule is unknown, or it is open now. */
export function menuOpen(ctx: RouteContext, menu: IvrMenuRow): boolean {
  return scheduleOpen(ctx, menu.scheduleId);
}

/** True when the group has no schedule, the schedule is unknown, or it is open now. */
export function groupOpen(ctx: RouteContext, group: RingGroupRow): boolean {
  return scheduleOpen(ctx, group.scheduleId);
}

/** Fail-open evaluation of a library schedule: no id or an unknown (deleted/not loaded) id means always on. */
function scheduleOpen(ctx: RouteContext, scheduleId: string | null | undefined): boolean {
  if (!scheduleId) return true;
  const s = ctx.snap.schedules?.find((x) => x.id === scheduleId);
  if (!s) return true;
  return isOpen({ businessId: s.businessId, timezone: BUSINESS_TIMEZONE, weekly: s.weekly, holidays: s.holidays, quebecHolidays: s.quebecHolidays, openTarget: { type: "directory" }, closedTarget: { type: "directory" } }, ctx.now);
}

export function overflow(ctx: RouteContext, group: RingGroupRow, vr: VR = new VoiceResponse(), hops = 0): VR {
  return group.overflow ? route(ctx, group.overflow, vr, hops + 1) : voicemail(ctx, { ringGroupId: group.id }, vr);
}

export function ivrMenu(ctx: RouteContext, menu: IvrMenuRow, attempt = 0, vr: VR = new VoiceResponse()): VR {
  const gather = vr.gather({
    numDigits: 1,
    timeout: menu.timeoutS,
    action: pbxUrl(ctx.base, "ivr-input", { b: ctx.snap.business.id, n: ctx.numberId, m: menu.id, a: attempt, p: ctx.ivrStack?.length ? ctx.ivrStack.join(",") : undefined }),
    method: "POST",
    actionOnEmptyResult: true,
  });
  if (menu.greetingRecordingUrl) gather.play(menu.greetingRecordingUrl);
  else say(gather, menu.greeting);
  return vr;
}

/** Key press (or none) on an IVR menu. */
export function ivrInput(ctx: RouteContext, menu: IvrMenuRow, digits: string | undefined, attempt: number): VR {
  const vr = new VoiceResponse();
  const pressed = (digits ?? "").slice(0, 1);
  if (pressed) {
    const option = menu.options.find((o) => o.digit === pressed);
    if (option) return ivrOption(ctx, menu, option.target, vr);
    say(vr, PROMPTS.invalid);
    if (attempt < menu.maxRetries) return ivrMenu(ctx, menu, attempt + 1, vr);
    const fallback = menu.invalidTarget ?? menu.timeoutTarget;
    return fallback ? route(ctx, fallback, vr) : goodbye(vr);
  }
  if (attempt < menu.maxRetries) return ivrMenu(ctx, menu, attempt + 1, vr);
  return menu.timeoutTarget ? route(ctx, menu.timeoutTarget, vr) : goodbye(vr);
}

/** An IVR key leads to a target. Sub-menus remember where the caller came from; repeat/back are handled here. */
function ivrOption(ctx: RouteContext, menu: IvrMenuRow, target: RouteTarget, vr: VR): VR {
  const stack = ctx.ivrStack ?? [];
  if (target.type === "ivr_repeat") return ivrMenu(ctx, menu, 0, vr);
  if (target.type === "ivr_back") {
    const parent = stack.length ? ctx.snap.ivrMenus.find((m) => m.id === stack[stack.length - 1]) : undefined;
    return parent ? ivrMenu({ ...ctx, ivrStack: stack.slice(0, -1) }, parent, 0, vr) : ivrMenu(ctx, menu, 0, vr);
  }
  if (target.type === "ivr") return route({ ...ctx, ivrStack: [...stack, menu.id].slice(-IVR_STACK_MAX) }, target, vr);
  return route(ctx, target, vr);
}

export function directory(ctx: RouteContext, vr: VR = new VoiceResponse()): VR {
  const gather = vr.gather({
    finishOnKey: "#",
    timeout: 6,
    action: pbxUrl(ctx.base, "directory-input", { b: ctx.snap.business.id, n: ctx.numberId }),
    method: "POST",
  });
  say(gather, PROMPTS.directory);
  return goodbye(vr);
}

export function directoryInput(ctx: RouteContext, digits: string | undefined): VR {
  const ext = ctx.snap.extensions.find((e) => e.number === (digits ?? "").replace(/#$/, ""));
  if (ext) return dialExtension(ctx, ext);
  const group = ctx.snap.ringGroups.find((g) => g.number && g.number === digits);
  if (group) return dialRingGroup(ctx, group);
  const vr = new VoiceResponse();
  say(vr, PROMPTS.invalid);
  return directory(ctx, vr);
}

// ------------------------------------------------------------------------------- dial by name

const KEYPAD: Record<string, string> = { a: "2", b: "2", c: "2", d: "3", e: "3", f: "3", g: "4", h: "4", i: "4", j: "5", k: "5", l: "5", m: "6", n: "6", o: "6", p: "7", q: "7", r: "7", s: "7", t: "8", u: "8", v: "8", w: "9", x: "9", y: "9", z: "9" };
export const DIRECTORY_NAME_MAX_CHOICES = 9;
export const DIRECTORY_NAME_MAX_ATTEMPTS = 2;

/** Keypad digits of a name's letters (accents removed; anything that is not a letter is skipped). */
export function keypadDigits(text: string): string {
  let out = "";
  for (const ch of text.normalize("NFD").toLowerCase()) out += KEYPAD[ch] ?? "";
  return out;
}

/** Extensions whose first or last word starts with the keyed digits (stable order: name, then number). */
export function directoryNameMatches(extensions: ExtensionRow[], digits: string): ExtensionRow[] {
  if (!/^[2-9]{1,12}$/.test(digits)) return [];
  return extensions
    .filter((e) => e.displayName.trim().split(/[\s-]+/).some((word) => keypadDigits(word).startsWith(digits)))
    .sort((a, b) => a.displayName.localeCompare(b.displayName, "fr") || a.number.localeCompare(b.number));
}

export function directoryName(ctx: RouteContext, attempt = 0, vr: VR = new VoiceResponse()): VR {
  const gather = vr.gather({
    finishOnKey: "#",
    timeout: 8,
    action: pbxUrl(ctx.base, "directory-name-input", { b: ctx.snap.business.id, n: ctx.numberId, a: attempt }),
    method: "POST",
  });
  say(gather, PROMPTS.directoryName);
  return goodbye(vr);
}

/** Letters keyed by the caller: one match rings it, a few are read out for a choice, none or too many ask again. */
export function directoryNameInput(ctx: RouteContext, digits: string | undefined, attempt: number): VR {
  const keyed = (digits ?? "").replace(/#$/, "");
  const matches = directoryNameMatches(ctx.snap.extensions, keyed);
  const vr = new VoiceResponse();
  if (matches.length === 1) return dialExtension(ctx, matches[0]!, vr);
  if (matches.length >= 2 && matches.length <= DIRECTORY_NAME_MAX_CHOICES) return directoryNameChoices(ctx, keyed, matches, vr);
  say(vr, matches.length === 0 ? PROMPTS.directoryNoMatch : PROMPTS.directoryTooMany);
  return attempt < DIRECTORY_NAME_MAX_ATTEMPTS ? directoryName(ctx, attempt + 1, vr) : goodbye(vr);
}

function directoryNameChoices(ctx: RouteContext, keyed: string, matches: ExtensionRow[], vr: VR): VR {
  const gather = vr.gather({
    numDigits: 1,
    timeout: 8,
    action: pbxUrl(ctx.base, "directory-name-pick", { b: ctx.snap.business.id, n: ctx.numberId, d: keyed }),
    method: "POST",
    actionOnEmptyResult: true,
  });
  matches.forEach((e, i) => say(gather, { fr: `Pour ${e.displayName}, appuyez sur ${i + 1}.`, en: `For ${e.displayName}, press ${i + 1}.` }));
  return vr;
}

/** Key press on the list read by directoryNameChoices; the list is rebuilt from the signed digits `d`. */
export function directoryNamePick(ctx: RouteContext, keyed: string, pressed: string | undefined): VR {
  const matches = directoryNameMatches(ctx.snap.extensions, keyed).slice(0, DIRECTORY_NAME_MAX_CHOICES);
  const ext = matches[Number(pressed) - 1];
  if (ext) return dialExtension(ctx, ext);
  const vr = new VoiceResponse();
  say(vr, PROMPTS.invalid);
  return directoryName(ctx, 0, vr);
}

function goodbye(vr: VR): VR {
  say(vr, PROMPTS.goodbye);
  vr.hangup();
  return vr;
}

/** Routes the call to `target`, appending to `vr`. */
export function route(ctx: RouteContext, target: RouteTarget, vr: VR = new VoiceResponse(), hops = 0): VR {
  if (hops > MAX_HOPS) return goodbye(vr);
  const { snap } = ctx;
  switch (target.type) {
    case "schedule": {
      if (!snap.hours) return voicemail(ctx, {}, vr);
      return route(ctx, hoursTarget(snap.hours, ctx.now), vr, hops + 1);
    }
    case "extension": {
      const ext = snap.extensions.find((e) => e.id === target.extensionId);
      return ext ? dialExtension(ctx, ext, vr) : voicemail(ctx, {}, vr);
    }
    case "ring_group": {
      const group = snap.ringGroups.find((g) => g.id === target.ringGroupId);
      return group ? dialRingGroup(ctx, group, 0, vr, hops) : voicemail(ctx, {}, vr);
    }
    case "voicemail":
      return voicemail(ctx, { extensionId: target.extensionId, ringGroupId: target.ringGroupId }, vr);
    case "ivr": {
      const menu = snap.ivrMenus.find((m) => m.id === target.ivrMenuId);
      if (!menu) return voicemail(ctx, {}, vr);
      // Outside the menu's own schedule: skip the greeting and follow the closed target (default: voicemail). Entry only.
      if (!menuOpen(ctx, menu)) return menu.closedTarget ? route(ctx, menu.closedTarget, vr, hops + 1) : voicemail(ctx, {}, vr);
      return ivrMenu(ctx, menu, 0, vr);
    }
    case "external": {
      // Checked again here (not only when saved): forwarding is paid outbound PSTN.
      if (!externalAllowed(target.number)) {
        say(vr, PROMPTS.notAllowed);
        vr.hangup();
        return vr;
      }
      vr.dial({ timeLimit: EXTERNAL_FORWARD_MAX_S, answerOnBridge: true, ...recordAttrs(ctx) }).number(target.number);
      return vr;
    }
    case "ai_receptionist":
      vr.redirect({ method: "POST" }, `${ctx.base}${AI_RECEPTIONIST_PATH}?${new URLSearchParams({ b: snap.business.id, n: ctx.numberId })}`);
      return vr;
    case "directory":
      return directory(ctx, vr);
    case "directory_name":
      return directoryName(ctx, 0, vr);
    case "hangup":
      return goodbye(vr);
    case "ivr_repeat":
    case "ivr_back":
      // Only meaningful inside a menu (ivrOption); anywhere else it must not silence the call.
      return voicemail(ctx, {}, vr);
  }
}

/** Entry point for a call to a business DID: consent prompt (if recording is possible), then the DID's target. */
export function inbound(ctx: RouteContext, target: RouteTarget): VR {
  const vr = new VoiceResponse();
  consentPrompt(vr, ctx.snap);
  return route(ctx, target, vr);
}

/** <Dial action> result for an extension or a ring group. */
export function dialResult(ctx: RouteContext, kind: "ext" | "rg", id: string, index: number, dialStatus: string | undefined): VR {
  const vr = new VoiceResponse();
  if (dialStatus === "completed" || dialStatus === "answered") {
    vr.hangup();
    return vr;
  }
  if (kind === "ext") return voicemail(ctx, { extensionId: id }, vr);
  const group = ctx.snap.ringGroups.find((g) => g.id === id);
  if (!group) return voicemail(ctx, {}, vr);
  return group.strategy === "sequential" ? dialRingGroup(ctx, group, index + 1, vr) : group.queue?.enabled ? enqueueRingGroup(ctx, group) : overflow(ctx, group, vr);
}

/** Played to the mobile leg of a forwarded call: press 1 to accept, so carrier voicemail never takes the call. */
export function whisper(base: string, businessId: string, extensionId?: string): VR {
  const vr = new VoiceResponse();
  const gather = vr.gather({ numDigits: 1, timeout: 8, action: pbxUrl(base, "whisper-input", { b: businessId, x: extensionId }), method: "POST" });
  say(gather, PROMPTS.whisper);
  vr.hangup();
  return vr;
}

export function whisperInput(digits: string | undefined): VR {
  const vr = new VoiceResponse();
  // An empty response connects the call; anything else drops this leg only.
  if (digits !== "1") vr.hangup();
  return vr;
}

// ------------------------------------------------------------------------------- MIMT Connect click-to-call

/**
 * « MIMT Connect » click-to-call (services/partnerLinks.ts): Twilio first calls the member (apps or cellphone); these
 * steps run when they pick up. Every value comes from the signed URL we wrote: business, destination, caller ID (the
 * member's own line), time limit (what the partner's credits pay for) and whether the member is on a cellphone.
 */
export interface ClickToCallStep {
  b: string;
  to: string;
  cid: string;
  tl: number;
  /** 1: the member is on a cellphone and must press 1 (a carrier voicemail never places the call). */
  w: 0 | 1;
}

const c2cParams = (s: ClickToCallStep) => ({ b: s.b, to: s.to, cid: s.cid, tl: s.tl, w: s.w });

/** The member picked up: on a cellphone, the press-1 whisper first; in the apps, the destination is dialed at once. */
export function clickToCallAnswer(base: string, s: ClickToCallStep): VR {
  if (s.w !== 1) return clickToCallConnect(base, s);
  const vr = new VoiceResponse();
  const gather = vr.gather({ numDigits: 1, timeout: 8, action: pbxUrl(base, "c2c-connect", c2cParams(s)), method: "POST" });
  say(gather, PROMPTS.clickToCall);
  vr.hangup();
  return vr;
}

/** Dials the destination with the member's line as caller ID; the leg reports answered/completed (talk time). */
export function clickToCallConnect(base: string, s: ClickToCallStep): VR {
  const vr = new VoiceResponse();
  if (!externalAllowed(s.to)) {
    say(vr, PROMPTS.notAllowed);
    vr.hangup();
    return vr;
  }
  const dial = vr.dial({ callerId: s.cid, timeLimit: s.tl, timeout: 30, answerOnBridge: true });
  dial.number(
    { statusCallback: pbxUrl(base, "c2c-leg", { b: s.b }), statusCallbackMethod: "POST", statusCallbackEvent: ["answered", "completed"] },
    s.to,
  );
  return vr;
}
