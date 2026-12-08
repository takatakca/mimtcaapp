import { describe, expect, it } from "vitest";
import type { WeeklySchedule } from "@mimt/shared";
import { pickCallerIdentity, resolveChoice, scheduleOpenAt, type IdentityPrefs, type IdentitySchedule } from "../src/pbx/identity.js";

const MAIN = "+15145550100";
const DIRECT = "+15145550111";
const SECOND = "+14185550122";
const FOREIGN = "+14165559999";
const held = new Set([MAIN, DIRECT, SECOND]);

const day = [{ open: "09:00", close: "17:00" }];
const weekly: WeeklySchedule = { mon: day, tue: day, wed: day, thu: day, fri: day, sat: [], sun: [] };
const office: IdentitySchedule = { weekly, holidays: [], quebecHolidays: true };
const OPEN = new Date("2026-10-14T14:00:00Z"); // mercredi 10 h à Montréal
const CLOSED = new Date("2026-10-14T23:00:00Z"); // mercredi 19 h
const SAT = new Date("2026-10-17T15:00:00Z");

const base = { held, mainNumber: MAIN, extensionDid: DIRECT, now: OPEN };

describe("scheduleOpenAt", () => {
  it("follows the weekly hours, America/Montreal, and holidays", () => {
    expect(scheduleOpenAt(office, OPEN)).toBe(true);
    expect(scheduleOpenAt(office, CLOSED)).toBe(false);
    expect(scheduleOpenAt(office, SAT)).toBe(false);
    expect(scheduleOpenAt({ ...office, holidays: [{ date: "2026-10-14", name: "Congé" }] }, OPEN)).toBe(false);
  });
});

describe("resolveChoice", () => {
  const ctx = { held, mainNumber: MAIN, extensionDid: DIRECT };
  it("maps each kind and refuses numbers the business does not hold", () => {
    expect(resolveChoice({ kind: "business" }, ctx)).toBe(MAIN);
    expect(resolveChoice({ kind: "extension" }, ctx)).toBe(DIRECT);
    expect(resolveChoice({ kind: "number", e164: SECOND }, ctx)).toBe(SECOND);
    expect(resolveChoice({ kind: "number", e164: FOREIGN }, ctx)).toBeNull();
    expect(resolveChoice({ kind: "extension" }, { ...ctx, extensionDid: null })).toBeNull();
    expect(resolveChoice({ kind: "business" }, { ...ctx, held: new Set([DIRECT]) })).toBeNull();
  });
});

describe("pickCallerIdentity without preferences (previous behaviour)", () => {
  it("uses the requested number when held, else the extension number, then the main number", () => {
    expect(pickCallerIdentity({ ...base, requested: SECOND })).toEqual({ callerId: SECOND, source: "requested" });
    expect(pickCallerIdentity(base)).toEqual({ callerId: DIRECT, source: "default" });
    expect(pickCallerIdentity({ ...base, extensionDid: null })).toEqual({ callerId: MAIN, source: "default" });
    expect(pickCallerIdentity({ ...base, held: new Set([MAIN]) })).toEqual({ callerId: MAIN, source: "default" });
  });
  it("never returns a number the business does not hold, even if requested", () => {
    expect(pickCallerIdentity({ ...base, requested: FOREIGN })).toEqual({ callerId: DIRECT, source: "default" });
    expect(pickCallerIdentity({ ...base, requested: FOREIGN, extensionDid: FOREIGN, held: new Set([MAIN]) }).callerId).toBe(MAIN);
    expect(pickCallerIdentity({ ...base, held: new Set(), requested: MAIN })).toEqual({ callerId: null, source: "none" });
  });
});

describe("pickCallerIdentity with preferences", () => {
  const prefs = (p: Partial<IdentityPrefs> = {}): IdentityPrefs => ({ primary: { kind: "number", e164: SECOND }, ...p });

  it("the primary choice wins over the requested number (the app only selects the business)", () => {
    expect(pickCallerIdentity({ ...base, requested: DIRECT, prefs: prefs() })).toEqual({ callerId: SECOND, source: "primary" });
    expect(pickCallerIdentity({ ...base, prefs: { primary: { kind: "business" } } }).callerId).toBe(MAIN);
    expect(pickCallerIdentity({ ...base, prefs: { primary: { kind: "extension" } } }).callerId).toBe(DIRECT);
  });

  it("dual identity: the secondary applies only while its schedule matches", () => {
    const whenClosed: IdentityPrefs = prefs({ secondary: { choice: { kind: "business" }, when: "closed", schedule: office } });
    expect(pickCallerIdentity({ ...base, now: OPEN, prefs: whenClosed })).toEqual({ callerId: SECOND, source: "primary" });
    expect(pickCallerIdentity({ ...base, now: CLOSED, prefs: whenClosed })).toEqual({ callerId: MAIN, source: "secondary" });
    expect(pickCallerIdentity({ ...base, now: SAT, prefs: whenClosed }).source).toBe("secondary");
    const whenOpen: IdentityPrefs = prefs({ secondary: { choice: { kind: "extension" }, when: "open", schedule: office } });
    expect(pickCallerIdentity({ ...base, now: OPEN, prefs: whenOpen })).toEqual({ callerId: DIRECT, source: "secondary" });
    expect(pickCallerIdentity({ ...base, now: CLOSED, prefs: whenOpen }).callerId).toBe(SECOND);
  });

  it("a secondary with a deleted schedule (null) is inactive: the primary is used", () => {
    const p = prefs({ secondary: { choice: { kind: "business" }, when: "closed", schedule: null } });
    expect(pickCallerIdentity({ ...base, now: CLOSED, prefs: p })).toEqual({ callerId: SECOND, source: "primary" });
    expect(pickCallerIdentity({ ...base, now: CLOSED, prefs: prefs({ secondary: null }) }).source).toBe("primary");
  });

  it("falls back to the business main number when a choice is no longer usable", () => {
    // Number released by the business, or extension without a direct number.
    expect(pickCallerIdentity({ ...base, held: new Set([MAIN, DIRECT]), prefs: prefs() })).toEqual({ callerId: MAIN, source: "main" });
    expect(pickCallerIdentity({ ...base, extensionDid: null, prefs: { primary: { kind: "extension" } } })).toEqual({ callerId: MAIN, source: "main" });
    // Unusable secondary falls through to the primary, not to a foreign number.
    const dead = prefs({ secondary: { choice: { kind: "number", e164: FOREIGN }, when: "closed", schedule: office } });
    expect(pickCallerIdentity({ ...base, now: CLOSED, prefs: dead })).toEqual({ callerId: SECOND, source: "primary" });
  });

  it("returns null (the caller refuses the call) when not even the main number is held", () => {
    expect(pickCallerIdentity({ ...base, held: new Set([SECOND]), mainNumber: null, prefs: { primary: { kind: "business" } } })).toEqual({ callerId: null, source: "none" });
  });

  it("fail-if-broken: whatever the preferences, the result is held or null", () => {
    const choices = [{ kind: "business" }, { kind: "extension" }, { kind: "number", e164: FOREIGN }, { kind: "number", e164: SECOND }] as const;
    const heldSets = [held, new Set([MAIN]), new Set<string>(), new Set([SECOND])];
    for (const h of heldSets) for (const a of choices) for (const b of choices) for (const when of ["open", "closed"] as const) for (const now of [OPEN, CLOSED]) {
      const r = pickCallerIdentity({ held: h, mainNumber: MAIN, extensionDid: FOREIGN, now, requested: FOREIGN, prefs: { primary: a, secondary: { choice: b, when, schedule: office } } });
      expect(r.callerId === null || h.has(r.callerId)).toBe(true);
      expect(r.callerId).not.toBe(FOREIGN);
    }
  });
});
