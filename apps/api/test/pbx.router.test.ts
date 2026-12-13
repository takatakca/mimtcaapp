import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { isValidExtension, DEFAULT_RECORDING_POLICY, DEFAULT_WEEKLY_SCHEDULE, quebecStatutoryHolidays, type BusinessHours, type RouteTarget } from "@mimt/shared";
import * as router from "../src/pbx/router.js";
import { queueName } from "../src/pbx/queue.js";
import type { ExtensionRow, IvrMenuRow, RingGroupRow } from "../src/repo/pbxTypes.js";
import { setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

const BASE = "https://api.test.mimt.ca";
const BIZ = "00000000-0000-4000-8000-0000000000b1";
const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const created = new Date("2026-01-01T00:00:00Z");

const ext = (n: number, over: Partial<ExtensionRow> = {}): ExtensionRow => ({
  id: id(n),
  businessId: BIZ,
  number: String(100 + n),
  userId: `user-${n}`,
  displayName: `Poste ${n}`,
  voicemail: { enabled: true, greeting: null },
  forwardToMobile: null,
  did: null,
  ringTimeoutS: 20,
  createdAt: created,
  ...over,
});

const group = (over: Partial<RingGroupRow> = {}): RingGroupRow => ({
  id: id(50),
  businessId: BIZ,
  name: "Ventes",
  number: "200",
  strategy: "sequential",
  memberExtensionIds: [id(1), id(2)],
  timeoutS: 15,
  overflow: null,
  createdAt: created,
  ...over,
});

const menu = (over: Partial<IvrMenuRow> = {}): IvrMenuRow => ({
  id: id(70),
  businessId: BIZ,
  name: "Principal",
  greeting: { fr: "Pour les ventes, faites le 1.", en: "For sales, press 1." },
  greetingRecordingUrl: null,
  options: [
    { digit: "1", target: { type: "ring_group", ringGroupId: id(50) } },
    { digit: "2", target: { type: "extension", extensionId: id(1) } },
  ],
  timeoutS: 5,
  maxRetries: 1,
  timeoutTarget: { type: "voicemail" },
  invalidTarget: null,
  createdAt: created,
  ...over,
});

const hours = (over: Partial<BusinessHours> = {}): BusinessHours => ({
  businessId: BIZ,
  timezone: "America/Montreal",
  weekly: DEFAULT_WEEKLY_SCHEDULE,
  holidays: [],
  quebecHolidays: true,
  openTarget: { type: "ivr", ivrMenuId: id(70) },
  closedTarget: { type: "voicemail" },
  ...over,
});

function ctxOf(over: Partial<router.PbxSnapshot> = {}, now = new Date("2026-10-14T14:00:00Z")): router.RouteContext {
  return {
    snap: {
      business: { id: BIZ, name: "Café Test", recordingPolicy: DEFAULT_RECORDING_POLICY },
      extensions: [ext(1), ext(2)],
      ringGroups: [group()],
      ivrMenus: [menu()],
      hours: hours(),
      canRecord: false,
      transcribe: false,
      ...over,
    },
    now,
    base: BASE,
    numberId: id(900),
  };
}

const xml = (vr: { toString(): string }) => vr.toString();

describe("PBX hours (America/Montreal)", () => {
  it("is open on a weekday at 10:00 local and closed at 20:00 and on Saturday", () => {
    const h = hours();
    expect(router.isOpen(h, new Date("2026-10-14T14:00:00Z"))).toBe(true); // Wed 10:00 EDT
    expect(router.isOpen(h, new Date("2026-10-15T00:00:00Z"))).toBe(false); // Wed 20:00 EDT
    expect(router.isOpen(h, new Date("2026-10-17T14:00:00Z"))).toBe(false); // Sat
    expect(router.isOpen(h, new Date("2026-01-14T15:30:00Z"))).toBe(true); // Wed 10:30 EST (winter offset)
    expect(router.isOpen(h, new Date("2026-10-14T21:00:00Z"))).toBe(false); // 17:00 local: close is exclusive
  });

  it("closes on Quebec statutory holidays only when quebecHolidays is on", () => {
    const thanksgiving = new Date("2026-10-12T14:00:00Z"); // Monday 10:00, Action de grâces 2026
    expect(router.holidayAt(hours(), thanksgiving)).toBe("Action de grâces");
    expect(router.isOpen(hours(), thanksgiving)).toBe(false);
    expect(router.isOpen(hours({ quebecHolidays: false }), thanksgiving)).toBe(true);
    // Fête nationale (Wed June 24, 2026) and Good Friday (April 3, 2026).
    expect(router.isOpen(hours(), new Date("2026-06-24T14:00:00Z"))).toBe(false);
    expect(router.isOpen(hours(), new Date("2026-04-03T14:00:00Z"))).toBe(false);
  });

  it("computes the Quebec holiday rules (Sunday shifts, Patriotes, Easter)", () => {
    const y2027 = quebecStatutoryHolidays(2027).map((h) => h.date);
    expect(y2027).toContain("2027-03-26"); // Good Friday (Easter March 28)
    expect(y2027).toContain("2027-05-24"); // Monday before May 25
    expect(y2027).toContain("2027-06-24");
    expect(y2027).toContain("2027-10-11"); // 2nd Monday of October
    // 2029: June 24 is a Sunday → June 25; 2029 July 1 is a Sunday → July 2.
    const y2029 = quebecStatutoryHolidays(2029).map((h) => h.date);
    expect(y2029).toContain("2029-06-25");
    expect(y2029).toContain("2029-07-02");
  });

  it("honours custom closures", () => {
    const h = hours({ holidays: [{ date: "2026-10-14", name: "Inventaire" }] });
    expect(router.holidayAt(h, new Date("2026-10-14T14:00:00Z"))).toBe("Inventaire");
    expect(router.isOpen(h, new Date("2026-10-14T14:00:00Z"))).toBe(false);
  });

  it("a holiday goes to its own target when one is set, and to the closed target otherwise", () => {
    const day = new Date("2026-10-14T14:00:00Z"); // an open Wednesday, declared a holiday below
    const withHoliday = { holidays: [{ date: "2026-10-14", name: "Inventaire" }] };
    const plain = hours(withHoliday);
    expect(router.hoursTarget(plain, day)).toEqual(plain.closedTarget);
    const own = hours({ ...withHoliday, holidayTarget: { type: "hangup" } });
    expect(router.hoursTarget(own, day)).toEqual({ type: "hangup" });
    expect(xml(router.inbound(ctxOf({ hours: own }, day), { type: "schedule" }))).toContain("<Hangup");
    // Not a holiday: open and closed targets are unchanged by holidayTarget.
    const ordinary = hours({ holidayTarget: { type: "hangup" } });
    expect(router.hoursTarget(ordinary, day)).toEqual(ordinary.openTarget);
    expect(router.hoursTarget(ordinary, new Date("2026-10-11T14:00:00Z"))).toEqual(ordinary.closedTarget); // a Sunday
    // Quebec statutory holidays count too (Christmas).
    expect(router.hoursTarget(hours({ holidayTarget: { type: "hangup" } }), new Date("2026-12-25T15:00:00Z"))).toEqual({ type: "hangup" });
    // null behaves like absent.
    expect(router.hoursTarget(hours({ ...withHoliday, holidayTarget: null }), day)).toEqual(plain.closedTarget);
  });

  it("a schedule DID goes to the open target when open and the closed target otherwise", () => {
    const schedule: RouteTarget = { type: "schedule" };
    const open = xml(router.inbound(ctxOf(), schedule));
    expect(open).toContain("<Gather");
    expect(open).toContain("ivr-input");
    const closed = xml(router.inbound(ctxOf({}, new Date("2026-10-12T14:00:00Z")), schedule));
    expect(closed).not.toContain("<Gather");
    expect(closed).toContain("<Record");
    expect(closed).toContain("Vous avez joint la boîte vocale de Café Test");
    // No hours stored: general voicemail.
    expect(xml(router.inbound(ctxOf({ hours: null }), schedule))).toContain("<Record");
  });
});

describe("PBX IVR", () => {
  const m = menu();

  it("plays the greeting French first inside a one-digit Gather", () => {
    const out = xml(router.ivrMenu(ctxOf(), m));
    expect(out).toMatch(/<Gather[^>]*numDigits="1"/);
    expect(out.indexOf('language="fr-CA"')).toBeLessThan(out.indexOf('language="en-CA"'));
  });

  it("routes a valid key to its target", () => {
    const out = xml(router.ivrInput(ctxOf(), m, "2", 0));
    expect(out).toContain("<Client>user-1</Client>");
    expect(out).toContain("k=ext");
  });

  it("replays on an invalid key, then falls back to the timeout target", () => {
    const retry = xml(router.ivrInput(ctxOf(), m, "9", 0));
    expect(retry).toContain("Ce choix n'est pas valide.");
    expect(retry).toContain("<Gather");
    expect(retry).toContain("a=1");
    const last = xml(router.ivrInput(ctxOf(), m, "9", 1));
    expect(last).not.toContain("<Gather");
    expect(last).toContain("<Record");
  });

  it("replays on no input and says goodbye when there is no timeout target", () => {
    expect(xml(router.ivrInput(ctxOf(), m, undefined, 0))).toContain("<Gather");
    const bye = xml(router.ivrInput(ctxOf(), menu({ timeoutTarget: null }), undefined, 1));
    expect(bye).toContain("Merci d'avoir appelé. Au revoir.");
    expect(bye).toContain("<Hangup/>");
  });
});

describe("PBX ring groups", () => {
  it("sequential: rings one member at a time, then overflows to the group voicemail", () => {
    const ctx = ctxOf();
    const g = group();
    const first = xml(router.dialRingGroup(ctx, g));
    expect(first).toContain("<Client>user-1</Client>");
    expect(first).not.toContain("user-2");
    const second = xml(router.dialResult(ctx, "rg", g.id, 0, "no-answer"));
    expect(second).toContain("<Client>user-2</Client>");
    const over = xml(router.dialResult(ctx, "rg", g.id, 1, "busy"));
    expect(over).toContain("<Record");
    expect(over).toContain("Ventes");
  });

  it("simultaneous: rings everyone once, then the overflow target", () => {
    const g = group({ strategy: "simultaneous", overflow: { type: "extension", extensionId: id(2) } });
    const ctx = ctxOf({ ringGroups: [g] });
    const all = xml(router.dialRingGroup(ctx, g));
    expect(all).toContain("<Client>user-1</Client>");
    expect(all).toContain("<Client>user-2</Client>");
    const over = xml(router.dialResult(ctx, "rg", g.id, 0, "no-answer"));
    expect(over).toContain("<Client>user-2</Client>");
    expect(over).toContain("k=ext");
  });

  it("queues callers after an unanswered ring group when queueing is explicitly enabled", () => {
    const g = group({ queue: { enabled: true, maxWaitS: 120, audioAssetId: null } });
    const ctx = ctxOf({ ringGroups: [g] });
    const first = xml(router.dialRingGroup(ctx, g));
    expect(first).toContain("<Client>user-1</Client>");
    const second = xml(router.dialResult(ctx, "rg", g.id, 0, "no-answer"));
    expect(second).toContain("<Client>user-2</Client>");
    const queued = xml(router.dialResult(ctx, "rg", g.id, 1, "no-answer"));
    expect(queued).toContain("<Enqueue");
    expect(queued).toContain("queue-wait");
    expect(queued).toContain("queue-action");
    expect(queued).toContain(g.id);
  });

  it("preserves the old overflow behavior when queueing is disabled", () => {
    const g = group({ queue: { enabled: false, maxWaitS: 300, audioAssetId: null } });
    const queued = xml(router.dialResult(ctxOf({ ringGroups: [g] }), "rg", g.id, 1, "no-answer"));
    expect(queued).not.toContain("<Enqueue");
    expect(queued).toContain("<Record");
  });

  it("an answered call ends without voicemail", () => {
    expect(xml(router.dialResult(ctxOf(), "rg", id(50), 0, "completed"))).toBe('<?xml version="1.0" encoding="UTF-8"?><Response><Hangup/></Response>');
  });

  it("an overflow loop is cut by the hop limit", () => {
    const g = group({ id: id(51), memberExtensionIds: [], overflow: { type: "ring_group", ringGroupId: id(51) } });
    const out = xml(router.route(ctxOf({ ringGroups: [g] }), { type: "ring_group", ringGroupId: g.id }));
    expect(out).toContain("Au revoir");
  });
});

describe("PBX ring group schedule", () => {
  const SCHED = id(80);
  const schedule = (over: Record<string, unknown> = {}) => ({
    id: SCHED,
    businessId: BIZ,
    name: "Heures du groupe",
    weekly: DEFAULT_WEEKLY_SCHEDULE,
    holidays: [],
    quebecHolidays: false,
    createdAt: created,
    updatedAt: created,
    ...over,
  });
  // 2026-10-14 is a Wednesday: 14:00Z = 10:00 in Montréal (open), 03:00Z = 23:00 the day before (closed).
  const OPEN = new Date("2026-10-14T14:00:00Z");
  const CLOSED = new Date("2026-10-14T03:00:00Z");

  it("rings the members during the schedule", () => {
    const g = group({ scheduleId: SCHED });
    const ctx = ctxOf({ ringGroups: [g], schedules: [schedule()] as never }, OPEN);
    expect(xml(router.dialRingGroup(ctx, g))).toContain("<Client>user-1</Client>");
  });

  it("outside the schedule it skips the members and runs the overflow", () => {
    const g = group({ scheduleId: SCHED, overflow: { type: "extension", extensionId: id(2) } });
    const ctx = ctxOf({ ringGroups: [g], schedules: [schedule()] as never }, CLOSED);
    const out = xml(router.dialRingGroup(ctx, g));
    expect(out).not.toContain("<Client>user-1</Client>");
    expect(out).toContain("<Client>user-2</Client>");
  });

  it("outside the schedule with no overflow it goes to the group voicemail", () => {
    const g = group({ scheduleId: SCHED });
    const ctx = ctxOf({ ringGroups: [g], schedules: [schedule()] as never }, CLOSED);
    const out = xml(router.dialRingGroup(ctx, g));
    expect(out).toContain("<Record");
    expect(out).not.toContain("<Client>");
  });

  it("a missing schedule fails open: the group keeps ringing", () => {
    const g = group({ scheduleId: SCHED });
    const ctx = ctxOf({ ringGroups: [g], schedules: [] }, CLOSED);
    expect(xml(router.dialRingGroup(ctx, g))).toContain("<Client>user-1</Client>");
    expect(router.groupOpen(ctx, g)).toBe(true);
  });

  it("no schedule means always on", () => {
    const g = group();
    expect(router.groupOpen(ctxOf({ ringGroups: [g], schedules: [schedule()] as never }, CLOSED), g)).toBe(true);
  });

  it("only the entry is checked: later sequential legs still ring", () => {
    const g = group({ scheduleId: SCHED });
    const ctx = ctxOf({ ringGroups: [g], schedules: [schedule()] as never }, CLOSED);
    expect(xml(router.dialResult(ctx, "rg", g.id, 0, "no-answer"))).toContain("<Client>user-2</Client>");
  });

  it("a closed all-day schedule is respected", () => {
    const closedAll = { ...DEFAULT_WEEKLY_SCHEDULE, wed: [] };
    const g = group({ scheduleId: SCHED });
    const ctx = ctxOf({ ringGroups: [g], schedules: [schedule({ weekly: closedAll })] as never }, OPEN);
    expect(router.groupOpen(ctx, g)).toBe(false);
  });
});

describe("PBX multilevel IVR (sub-menus, repeat, back)", () => {
  const SUB = id(71);
  const root = menu({
    options: [
      { digit: "1", target: { type: "ivr", ivrMenuId: SUB } },
      { digit: "2", target: { type: "extension", extensionId: id(1) } },
      { digit: "8", target: { type: "ivr_repeat" } },
    ],
  });
  const sub = menu({
    id: SUB,
    name: "Ventes",
    greeting: { fr: "Sous-menu des ventes.", en: "Sales sub-menu." },
    options: [
      { digit: "1", target: { type: "extension", extensionId: id(2) } },
      { digit: "8", target: { type: "ivr_repeat" } },
      { digit: "9", target: { type: "ivr_back" } },
    ],
  });
  const snap = { ivrMenus: [root, sub] };
  const stackOf = (out: string) => new URL(out.match(/action="([^"]+)"/)![1]!.replace(/&amp;/g, "&")).searchParams.get("p");

  it("a sub-menu key plays the sub-menu and remembers the parent in the next gather", () => {
    const out = xml(router.ivrInput(ctxOf(snap), root, "1", 0));
    expect(out).toContain("Sous-menu des ventes.");
    expect(stackOf(out)).toBe(root.id);
  });

  it("back returns to the parent menu and drops it from the stack", () => {
    const ctx = ctxOf(snap);
    const out = xml(router.ivrInput({ ...ctx, ivrStack: [root.id] }, sub, "9", 0));
    expect(out).toContain("Pour les ventes, faites le 1.");
    expect(stackOf(out)).toBeNull();
  });

  it("back at the top level replays the same menu; repeat replays the current one", () => {
    expect(xml(router.ivrInput(ctxOf(snap), root, "8", 0))).toContain("Pour les ventes, faites le 1.");
    const sw = xml(router.ivrInput(ctxOf(snap), sub, "9", 0));
    expect(sw).toContain("Sous-menu des ventes.");
    const rep = xml(router.ivrInput({ ...ctxOf(snap), ivrStack: [root.id] }, sub, "8", 0));
    expect(rep).toContain("Sous-menu des ventes.");
    expect(stackOf(rep)).toBe(root.id);
  });

  it("retries after no input keep the stack, so back still works afterwards", () => {
    const out = xml(router.ivrInput({ ...ctxOf(snap), ivrStack: [root.id] }, sub, undefined, 0));
    expect(out).toContain("Sous-menu des ventes.");
    expect(stackOf(out)).toBe(root.id);
  });

  it("the stack is capped, and a stale parent id is ignored (replay)", () => {
    const deep = Array.from({ length: 8 }, () => root.id);
    let ctx = { ...ctxOf(snap), ivrStack: deep };
    const out = xml(router.ivrInput(ctx, root, "1", 0));
    expect(stackOf(out)!.split(",").length).toBe(router.IVR_STACK_MAX);
    ctx = { ...ctxOf(snap), ivrStack: [id(999)] };
    expect(xml(router.ivrInput(ctx, sub, "9", 0))).toContain("Sous-menu des ventes.");
  });

  it("repeat/back used outside a menu never silence the call (voicemail)", () => {
    const ctx = ctxOf(snap);
    expect(xml(router.route(ctx, { type: "ivr_back" }))).toContain("<Record");
    expect(xml(router.route(ctx, { type: "ivr_repeat" }))).toContain("<Record");
  });

  it("a closed-hours entry into a sub-menu still follows that menu's own schedule", () => {
    // ivrOption routes through route(), so the entry check of the sub-menu applies.
    const SCHED = id(82);
    const closed = { id: SCHED, businessId: BIZ, name: "Jour", weekly: DEFAULT_WEEKLY_SCHEDULE, holidays: [], quebecHolidays: false, createdAt: created, updatedAt: created };
    const gated = { ...sub, scheduleId: SCHED, closedTarget: { type: "extension", extensionId: id(2) } as RouteTarget };
    const out = xml(router.ivrInput(ctxOf({ ivrMenus: [root, gated], schedules: [closed] as never }, new Date("2026-10-14T03:00:00Z")), root, "1", 0));
    expect(out).toContain("<Client>user-2</Client>");
    expect(out).not.toContain("Sous-menu des ventes.");
  });
});

describe("PBX IVR menu schedule", () => {
  const SCHED = id(81);
  const sched = {
    id: SCHED, businessId: BIZ, name: "Heures du menu", weekly: DEFAULT_WEEKLY_SCHEDULE, holidays: [], quebecHolidays: false, createdAt: created, updatedAt: created,
  };
  const OPEN = new Date("2026-10-14T14:00:00Z"); // mercredi 10 h à Montréal
  const CLOSED = new Date("2026-10-14T03:00:00Z"); // mardi 23 h
  const ivrTarget: RouteTarget = { type: "ivr", ivrMenuId: id(70) };

  it("plays the greeting during the schedule", () => {
    const ctx = ctxOf({ ivrMenus: [menu({ scheduleId: SCHED })], schedules: [sched] as never }, OPEN);
    expect(xml(router.route(ctx, ivrTarget))).toContain("<Gather");
  });

  it("outside the schedule it skips the greeting and follows the closed target", () => {
    const ctx = ctxOf({ ivrMenus: [menu({ scheduleId: SCHED, closedTarget: { type: "extension", extensionId: id(2) } })], schedules: [sched] as never }, CLOSED);
    const out = xml(router.route(ctx, ivrTarget));
    expect(out).not.toContain("<Gather");
    expect(out).toContain("<Client>user-2</Client>");
  });

  it("outside the schedule with no closed target it goes to voicemail", () => {
    const ctx = ctxOf({ ivrMenus: [menu({ scheduleId: SCHED })], schedules: [sched] as never }, CLOSED);
    const out = xml(router.route(ctx, ivrTarget));
    expect(out).toContain("<Record");
    expect(out).not.toContain("<Gather");
  });

  it("a missing schedule fails open, and no schedule is always on", () => {
    const withMissing = ctxOf({ ivrMenus: [menu({ scheduleId: SCHED })], schedules: [] }, CLOSED);
    expect(xml(router.route(withMissing, ivrTarget))).toContain("<Gather");
    expect(xml(router.route(ctxOf({ ivrMenus: [menu()], schedules: [sched] as never }, CLOSED), ivrTarget))).toContain("<Gather");
  });

  it("a closed target that loops back to the same menu is cut by the hop limit", () => {
    const m = menu({ scheduleId: SCHED, closedTarget: ivrTarget });
    const out = xml(router.route(ctxOf({ ivrMenus: [m], schedules: [sched] as never }, CLOSED), ivrTarget));
    expect(out).toContain("Au revoir");
  });

  it("key presses and retries inside an open menu are never re-checked against the schedule", () => {
    const m = menu({ scheduleId: SCHED });
    const ctx = ctxOf({ ivrMenus: [m], schedules: [sched] as never }, CLOSED);
    expect(xml(router.ivrInput(ctx, m, "2", 0))).toContain("<Client>user-1</Client>");
  });
});

describe("PBX recording consent and forwarding", () => {
  const policy = { ...DEFAULT_RECORDING_POLICY, mode: "all" as const };

  it("plays the consent prompt (French first) before anything else and records answered legs", () => {
    const ctx = ctxOf({ business: { id: BIZ, name: "Café Test", recordingPolicy: policy }, canRecord: true });
    const out = xml(router.inbound(ctx, { type: "extension", extensionId: id(1) }));
    const consentFr = out.indexOf("Cet appel peut être enregistré");
    expect(consentFr).toBeGreaterThan(-1);
    expect(consentFr).toBeLessThan(out.indexOf("This call may be recorded"));
    expect(consentFr).toBeLessThan(out.indexOf("<Dial"));
    expect(out).toContain('record="record-from-answer-dual"');
  });

  it("never records or prompts without the call_recording feature or with policy off", () => {
    const noPlan = xml(router.inbound(ctxOf({ business: { id: BIZ, name: "x", recordingPolicy: policy }, canRecord: false }), { type: "extension", extensionId: id(1) }));
    expect(noPlan).not.toContain("enregistré");
    expect(noPlan).not.toContain("record=");
    const off = xml(router.inbound(ctxOf({ canRecord: true }), { type: "extension", extensionId: id(1) }));
    expect(off).not.toContain("enregistré");
  });

  it("on_demand: prompt is played but nothing is recorded automatically", () => {
    const ctx = ctxOf({ business: { id: BIZ, name: "x", recordingPolicy: { ...policy, mode: "on_demand" } }, canRecord: true });
    const out = xml(router.inbound(ctx, { type: "extension", extensionId: id(1) }));
    expect(out).toContain("Cet appel peut être enregistré");
    expect(out).not.toContain("record=");
  });

  it("forwards only to Canada/US non-premium numbers", () => {
    expect(xml(router.route(ctxOf(), { type: "external", number: "+15145550123" }))).toContain("<Number>+15145550123</Number>");
    const premium = xml(router.route(ctxOf(), { type: "external", number: "+19005550123" }));
    expect(premium).not.toContain("<Dial");
    expect(premium).toContain("Ce transfert n'est pas permis.");
    expect(xml(router.route(ctxOf(), { type: "external", number: "+18765550123" }))).not.toContain("<Dial");
  });

  it("mobile forwarding gets the press-1 whisper so carrier voicemail never answers", () => {
    const out = xml(router.dialExtension(ctxOf(), ext(3, { userId: null, forwardToMobile: "+14385550111" })));
    expect(out).toContain("<Number");
    expect(out).toContain("whisper");
    expect(xml(router.whisperInput("1"))).not.toContain("Hangup");
    expect(xml(router.whisperInput("2"))).toContain("<Hangup/>");
  });

  it("an AI receptionist target redirects to the AI webhook", () => {
    expect(xml(router.route(ctxOf(), { type: "ai_receptionist" }))).toContain("/webhooks/twilio/ai/receptionist?b=");
  });
});

// ------------------------------------------------------------------------------------- webhooks

describe("PBX through the Twilio webhooks", () => {
  let ctx: Ctx;
  beforeEach(async () => {
    ctx = await setup({ now: () => new Date("2026-10-14T14:00:00Z") });
  });
  afterEach(() => ctx.app.close());

  it("a call to a business DID is routed by the PBX (open hours → IVR)", async () => {
    const { business, ext: e, didNumber } = await makeBusiness(ctx);
    const m = await ctx.repo.pbx.createIvrMenu({
      businessId: business.id,
      name: "Principal",
      greeting: { fr: "Bienvenue chez Café Test.", en: "Welcome to Café Test." },
      greetingRecordingUrl: null,
      options: [{ digit: "1", target: { type: "extension", extensionId: e.id } }],
      timeoutS: 5,
      maxRetries: 1,
      timeoutTarget: null,
      invalidTarget: null,
    });
    await ctx.repo.pbx.putHours({ ...hours(), businessId: business.id, openTarget: { type: "ivr", ivrMenuId: m.id } });
    await ctx.repo.pbx.upsertDidRoute({ businessId: business.id, phoneNumberId: didNumber.id, e164: didNumber.e164, target: { type: "schedule" } });

    const res = await twilioPost(ctx, "/webhooks/twilio/voice/inbound", { CallSid: "CA-biz-1", From: "+14185550199", To: didNumber.e164 });
    expect(res.body).toContain("Bienvenue chez Café Test.");
    expect(res.body).toContain("/webhooks/twilio/pbx/ivr-input");
    const call = await ctx.repo.getCallBySid("CA-biz-1");
    expect(call).toMatchObject({ direction: "inbound", telecomAccountId: business.telecomAccountId });

    // The caller presses 1: the IVR webhook (signed) rings extension 101.
    const action = /action="([^"]+)"/.exec(res.body)![1]!.replace(/&amp;/g, "&");
    const path = action.replace("https://api.test.mimt.ca", "");
    const input = await twilioPost(ctx, path, { CallSid: "CA-biz-1", Digits: "1" });
    expect(input.body).toContain(`<Client>${e.userId}</Client>`);
    // Unsigned PBX webhooks are refused.
    const forged = await twilioPost(ctx, path, { CallSid: "CA-biz-1", Digits: "1" }, "bad-signature");
    expect(forged.statusCode).toBe(403);
  });

  it("multilevel IVR over signed webhooks: sub-menu, then back to the parent", async () => {
    const { business, ext: e, didNumber } = await makeBusiness(ctx);
    const base = { businessId: business.id, greetingRecordingUrl: null, timeoutS: 5, maxRetries: 1, timeoutTarget: null, invalidTarget: null };
    const sub = await ctx.repo.pbx.createIvrMenu({ ...base, name: "Ventes", greeting: { fr: "Sous-menu ventes.", en: "Sales." }, options: [{ digit: "9", target: { type: "ivr_back" } }] });
    const root = await ctx.repo.pbx.createIvrMenu({ ...base, name: "Principal", greeting: { fr: "Menu principal.", en: "Main." }, options: [{ digit: "1", target: { type: "ivr", ivrMenuId: sub.id } }, { digit: "2", target: { type: "extension", extensionId: e.id } }] });
    await ctx.repo.pbx.putHours({ ...hours(), businessId: business.id, openTarget: { type: "ivr", ivrMenuId: root.id } });
    await ctx.repo.pbx.upsertDidRoute({ businessId: business.id, phoneNumberId: didNumber.id, e164: didNumber.e164, target: { type: "schedule" } });
    const pathOf = (body: string) => /action="([^"]+)"/.exec(body)![1]!.replace(/&amp;/g, "&").replace("https://api.test.mimt.ca", "");

    const first = await twilioPost(ctx, "/webhooks/twilio/voice/inbound", { CallSid: "CA-ml-1", From: "+14185550199", To: didNumber.e164 });
    expect(first.body).toContain("Menu principal.");
    const inSub = await twilioPost(ctx, pathOf(first.body), { CallSid: "CA-ml-1", Digits: "1" });
    expect(inSub.body).toContain("Sous-menu ventes.");
    expect(pathOf(inSub.body)).toContain(`p=${root.id}`);
    const back = await twilioPost(ctx, pathOf(inSub.body), { CallSid: "CA-ml-1", Digits: "9" });
    expect(back.body).toContain("Menu principal.");
    expect(pathOf(back.body)).not.toContain("p=");
    // A forged stack is covered by the signature; a malformed one is refused (hangup, no routing).
    const tampered = pathOf(inSub.body).replace(`p=${root.id}`, "p=not-a-menu");
    const bad = await twilioPost(ctx, tampered, { CallSid: "CA-ml-1", Digits: "9" });
    expect(bad.body).toContain("<Hangup");
  });

  it("a call to a business DID on a holiday goes to the closed target", async () => {
    await ctx.app.close();
    ctx = await setup({ now: () => new Date("2026-10-12T14:00:00Z") });
    const { business, didNumber } = await makeBusiness(ctx);
    await ctx.repo.pbx.putHours({ ...hours(), businessId: business.id, openTarget: { type: "directory" } });
    await ctx.repo.pbx.upsertDidRoute({ businessId: business.id, phoneNumberId: didNumber.id, e164: didNumber.e164, target: { type: "schedule" } });
    const res = await twilioPost(ctx, "/webhooks/twilio/voice/inbound", { CallSid: "CA-biz-2", From: "+14185550199", To: didNumber.e164 });
    expect(res.body).toContain("<Record");
    expect(res.body).not.toContain("directory-input");
  });

  it("a member dials an extension from the app: free internal call", async () => {
    const { staff, owner } = await makeBusiness(ctx);
    const res = await twilioPost(ctx, "/webhooks/twilio/voice/outbound", { CallSid: "CA-int-1", From: `client:${owner.user.id}`, To: "101" });
    expect(res.body).toContain(`<Client>${staff.user.id}</Client>`);
    expect(await ctx.repo.getCallBySid("CA-int-1")).toMatchObject({ kind: "app", toNumber: "ext:101" });
  });

  it("resolves duplicate extensions only in the selected business, including 4-digit ring groups", async () => {
    const a = await makeBusiness(ctx);
    const b = await makeBusiness(ctx, { did: "+15145550101" });
    await ctx.repo.pbx.addMember({
      businessId: b.business.id, userId: a.owner.user.id, email: "other@test.ca", role: "member", status: "active", invitedBy: b.owner.user.id,
    });
    await ctx.repo.pbx.createRingGroup({
      businessId: b.business.id, name: "Sales", number: "2200", strategy: "sequential", memberExtensionIds: [b.ext.id],
      timeoutS: 5, overflow: null, scheduleId: null,
    });
    for (const n of ["101", "2200"]) {
      const sid = "CA-scoped-" + n;
      const res = await twilioPost(ctx, "/webhooks/twilio/voice/outbound", {
        CallSid: sid, From: `client:${a.owner.user.id}`, To: "mimt-extension", MimtBusinessId: b.business.id, MimtExtension: n,
      });
      expect(res.body).toContain(`<Client>${b.staff.user.id}</Client>`);
      expect(res.body).not.toContain(a.staff.user.id);
      expect(await ctx.repo.getCallBySid(sid)).toMatchObject({
        kind: "app", toNumber: "ext:" + n, telecomAccountId: b.business.telecomAccountId,
      });
    }
  });

  it("never falls back from a scoped request to an unrelated extension, phone number or service code", async () => {
    const { owner, business } = await makeBusiness(ctx);
    const other = await makeBusiness(ctx, { did: "+15145550101" });
    const base = { From: `client:${owner.user.id}`, To: "mimt-extension" };
    const attempts: Record<string, string>[] = [
      { MimtExtension: "101" }, { MimtBusinessId: business.id },
      { MimtBusinessId: other.business.id, MimtExtension: "101" },
      ...["102", "911", "1911", "933", "988", "411", "+15145550101"].map((n) => ({ MimtBusinessId: business.id, MimtExtension: n })),
    ];
    for (const [i, params] of attempts.entries()) {
      const sid = "CA-refused-" + i;
      const res = await twilioPost(ctx, "/webhooks/twilio/voice/outbound", { ...base, ...params, CallSid: sid });
      expect(res.body).toContain("<Hangup");
      expect(res.body).not.toContain("<Dial");
      expect(await ctx.repo.getCallBySid(sid)).toBeNull();
    }
    const emergency = await twilioPost(ctx, "/webhooks/twilio/voice/outbound", {
      ...base, To: "9-1-1", CallSid: "CA-emergency-business", MimtExtension: "101", MimtBusinessId: business.id,
    });
    expect(emergency.body).toContain("<Number>911</Number>");
  });

  it("runs the signed Twilio hold queue end-to-end and lets an authorized group member dequeue", async () => {
    const { business, owner, staff, ext, didNumber } = await makeBusiness(ctx);
    const asset = await ctx.repo.audio.create({ businessId: business.id, name: "Musique d'attente", kind: "hold_music", contentType: "audio/mpeg", audioBytes: Buffer.from("ID3-test-audio") });
    const group = await ctx.repo.pbx.createRingGroup({
      businessId: business.id, name: "Réception", number: "200", strategy: "sequential", memberExtensionIds: [ext.id], timeoutS: 5,
      overflow: null, scheduleId: null, queue: { enabled: true, maxWaitS: 60, audioAssetId: asset.id },
    });
    await ctx.repo.pbx.upsertDidRoute({ businessId: business.id, phoneNumberId: didNumber.id, e164: didNumber.e164, target: { type: "ring_group", ringGroupId: group.id } });
    const inbound = await twilioPost(ctx, "/webhooks/twilio/voice/inbound", { CallSid: "CA-queue-1", From: "+14185550199", To: didNumber.e164 });
    const dialAction = /action="([^"]+)"/.exec(inbound.body)![1]!.replace(/&amp;/g, "&").replace("https://api.test.mimt.ca", "");
    const queued = await twilioPost(ctx, dialAction, { CallSid: "CA-queue-1", DialCallStatus: "no-answer" });
    expect(queued.body).toContain("<Enqueue");
    const waitUrl = /waitUrl="([^"]+)"/.exec(queued.body)![1]!.replace(/&amp;/g, "&").replace("https://api.test.mimt.ca", "");
    const wait = await twilioPost(ctx, waitUrl, { CallSid: "CA-queue-1", QueueTime: "10", QueuePosition: "1" });
    expect(wait.body).toContain("/v1/business-audio/");
    expect(wait.body).toContain("token=");
    expect(wait.body).toContain(asset.id);
    expect(wait.body).toContain("<Gather");
    expect(wait.body).toContain("queue-wait-input");
    expect(wait.body).toContain("press zero");
    const inputUrl = /action="([^"]+)"/.exec(wait.body)![1]!.replace(/&amp;/g, "&").replace("https://api.test.mimt.ca", "");
    const leave = await twilioPost(ctx, inputUrl, { CallSid: "CA-queue-1", Digits: "0", QueueTime: "10" });
    expect(leave.body).toContain("<Leave");
    const deadline = await twilioPost(ctx, waitUrl, { CallSid: "CA-queue-1", QueueTime: "60", QueuePosition: "1" });
    expect(deadline.body).toContain("<Leave");
    const actionUrl = /action="([^"]+)"/.exec(queued.body)![1]!.replace(/&amp;/g, "&").replace("https://api.test.mimt.ca", "");
    const overflow = await twilioPost(ctx, actionUrl, { CallSid: "CA-queue-1", QueueResult: "leave", QueueTime: "60" });
    expect(overflow.body).toContain("<Record");
    const forged = await twilioPost(ctx, waitUrl, { CallSid: "CA-queue-1", QueueTime: "10" }, "bad-signature");
    expect(forged.statusCode).toBe(403);

    const agent = await twilioPost(ctx, "/webhooks/twilio/voice/outbound", { CallSid: "CA-queue-agent-1", From: `client:${staff.user.id}`, To: "200" });
    expect(agent.body).toContain("<Queue ");
    expect(agent.body).toContain(queueName(business.id, group.id));
    expect(agent.body).toContain("queue-connecting");
    const connectUrl = /url="([^"]+)"/.exec(agent.body)![1]!.replace(/&amp;/g, "&").replace("https://api.test.mimt.ca", "");
    const connecting = await twilioPost(ctx, connectUrl, { CallSid: "CA-queue-agent-1", QueueTime: "10", QueueSid: "QU-test" });
    expect(connecting.body).toContain("Nous vous mettons en relation");
    expect(connecting.body).toContain("We are connecting you");
    expect(agent.body).not.toContain("<Client>");
    expect(await ctx.repo.getCallBySid("CA-queue-agent-1")).toMatchObject({ kind: "app", userId: staff.user.id, toNumber: "ext:200" });
  });

  it("9-1-1 from a business extension goes straight to 9-1-1, even with the business suspended", async () => {
    const { staff, business } = await makeBusiness(ctx);
    await ctx.repo.updateAccount(business.telecomAccountId, { status: "SUSPENDED" });
    for (const dialed of ["911", "9-1-1", "+1911"]) {
      const res = await twilioPost(ctx, "/webhooks/twilio/voice/outbound", { CallSid: `CA-e-${dialed}`, From: `client:${staff.user.id}`, To: dialed });
      expect(res.body).toContain("<Number>911</Number>");
      expect(res.body).not.toContain("<Say");
      expect(res.body).not.toContain("<Client>");
    }
  });

  it("an extension can never be 911 or another N11 code", () => {
    for (const n of ["911", "933", "9911", "411", "011"]) expect(isValidExtension(n)).toBe(false);
    expect(isValidExtension("101")).toBe(true);
  });
});

describe("dial by name (directory_name)", () => {
  const people = [
    ext(11, { number: "301", displayName: "Éloïse Tremblay" }),
    ext(12, { number: "302", displayName: "Marc-André Gagnon" }),
    ext(13, { number: "303", displayName: "Tania Gagné" }),
  ];
  const numbers = (digits: string) => router.directoryNameMatches(people, digits).map((e) => e.number);

  it("maps letters to keypad digits, ignoring accents and punctuation", () => {
    expect(router.keypadDigits("Éloïse")).toBe("356473");
    expect(router.keypadDigits("Marc-André")).toBe("627226373");
  });

  it("matches the first letters of any word of a name, in a stable order, and only real keypad digits", () => {
    expect(numbers("873")).toEqual(["301"]); // TRE…
    expect(numbers("42")).toEqual(["302", "303"]); // GA… (Gagnon, Gagné), sorted by name
    expect(numbers("42466")).toEqual(["302"]); // GAGNO…
    expect(numbers("627")).toEqual(["302"]); // MAR…
    expect(numbers("999")).toEqual([]);
    expect(numbers("abc")).toEqual([]);
    expect(numbers("")).toEqual([]);
    expect(numbers("1")).toEqual([]); // 0 and 1 are not letter keys
  });

  it("rings the only match, reads a short list for a choice, and asks again on none or too many", () => {
    const ctx = ctxOf({ extensions: people });
    const one = router.directoryNameInput(ctx, "873#", 0).toString();
    expect(one).toContain("<Dial");
    const several = router.directoryNameInput(ctx, "42#", 0).toString();
    expect(several).toContain("directory-name-pick");
    expect(several).toContain("Pour Marc-André Gagnon, appuyez sur 1.");
    expect(several).toContain("Pour Tania Gagné, appuyez sur 2.");
    expect(several).toContain("d=42");
    const none = router.directoryNameInput(ctx, "999#", 0).toString();
    expect(none).toContain("Aucun résultat.");
    expect(none).toContain("directory-name-input");
    expect(router.directoryNameInput(ctx, "999#", router.DIRECTORY_NAME_MAX_ATTEMPTS).toString()).toContain("<Hangup");
    // more matches than the list can read out: keep asking for letters
    const crowd = Array.from({ length: 12 }, (_, n) => ext(20 + n, { number: String(400 + n), displayName: `Alain ${n}` }));
    expect(router.directoryNameInput(ctxOf({ extensions: crowd }), "2#", 0).toString()).toContain("Trop de résultats");
  });

  it("dials the extension chosen from the list and rejects a key that is not on it", () => {
    const ctx = ctxOf({ extensions: people });
    expect(router.directoryNamePick(ctx, "42", "2").toString()).toContain("<Dial");
    const bad = router.directoryNamePick(ctx, "42", "7").toString();
    expect(bad).toContain("Ce choix n'est pas valide.");
    expect(bad).toContain("directory-name-input");
    expect(router.directoryNamePick(ctx, "42", undefined).toString()).toContain("directory-name-input");
  });

  it("is a routable target: the caller is asked for letters", () => {
    const xml = router.route(ctxOf({ extensions: people }), { type: "directory_name" }).toString();
    expect(xml).toContain("directory-name-input");
    expect(xml).toContain("premières lettres");
  });
});
