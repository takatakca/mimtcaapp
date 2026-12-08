import type { BusinessHours, IvrMenu } from "@mimt/shared";
import { describe, expect, it, vi } from "vitest";
import {
  alwaysOpenWeekly,
  draftFrom,
  hoursRequest,
  isAlwaysOpen,
  menuRequest,
  resetHoursRequest,
  saveAttendant,
  validateAttendant,
  type AttendantApi,
} from "./attendant";

const ctx = { extensionIds: ["e1"], ringGroupIds: [], ivrMenuIds: ["m1"], selfIvrId: null };
const hours = (over: Partial<BusinessHours> = {}): BusinessHours => ({
  businessId: "b",
  timezone: "America/Montreal",
  weekly: { mon: [{ open: "09:00", close: "17:00" }], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] },
  holidays: [],
  quebecHolidays: true,
  openTarget: { type: "ivr", ivrMenuId: "m1" },
  closedTarget: { type: "voicemail" },
  holidayTarget: { type: "external", number: "+15145550123" },
  ...over,
});
const menu: IvrMenu = {
  id: "m1",
  businessId: "b",
  name: "Principal",
  greeting: { fr: "Bonjour", en: "Hello" },
  greetingRecordingUrl: null,
  options: [{ digit: "1", target: { type: "extension", extensionId: "e1" } }],
  timeoutS: 6,
  maxRetries: 2,
  timeoutTarget: null,
  invalidTarget: null,
} as IvrMenu;

describe("assistant du réceptionniste (helpers)", () => {
  it("24/7 means every day 00:00–24:00", () => {
    expect(isAlwaysOpen(alwaysOpenWeekly())).toBe(true);
    expect(isAlwaysOpen(hours().weekly)).toBe(false);
  });

  it("starts from the existing hours and menu; empty business starts at 24/7 with a first option", () => {
    const d = draftFrom(hours(), [menu], "e1");
    expect(d).toMatchObject({ mode: "weekly", quebecHolidays: true, menuName: "Principal", holidayTarget: { type: "external" } });
    const fresh = draftFrom(null, [], "e1");
    expect(fresh.mode).toBe("always");
    expect(fresh.options).toEqual([{ digit: "1", target: { type: "extension", extensionId: "e1" } }]);
  });


  it("preserves a selected private audio greeting when the attendant wizard saves", () => {
    const audioMenu = { ...menu, greetingAudioAssetId: "11111111-1111-4111-8111-111111111111" };
    const draft = draftFrom(hours(), [audioMenu], "e1");
    expect(menuRequest(draft).greetingAudioAssetId).toBe(audioMenu.greetingAudioAssetId);
  });

  it("validates per step: hours, menu, greetings", () => {
    const d = draftFrom(hours(), [menu], "e1");
    expect(validateAttendant(d, ctx)).toEqual({ hours: [], menu: [], greetings: [], review: [] });
    const bad = { ...d, weekly: { ...d.weekly, mon: [{ open: "17:00", close: "09:00" }] }, options: [], greeting: { fr: " ", en: "" } };
    const v = validateAttendant(bad, ctx);
    expect(v.hours.map((i) => i.code)).toContain("time_order");
    expect(v.menu.map((i) => i.code)).toContain("no_options");
    expect(v.greetings.map((i) => i.code)).toContain("greeting_fr_required");
  });

  it("an emergency number is refused as the after-hours target (9-1-1 never a destination)", () => {
    const d = draftFrom(hours(), [menu], "e1");
    const v = validateAttendant({ ...d, closedTarget: { type: "external", number: "911" } }, ctx);
    expect(v.hours.some((i) => i.field === "closedTarget")).toBe(true);
  });

  it("always mode ignores weekly, Quebec holidays and the holiday target", () => {
    const d = { ...draftFrom(hours(), [menu], "e1"), mode: "always" as const };
    const req = hoursRequest(d, "m1");
    expect(isAlwaysOpen(req.weekly)).toBe(true);
    expect(req).toMatchObject({ quebecHolidays: false, holidayTarget: null, openTarget: { type: "ivr", ivrMenuId: "m1" } });
  });

  it("reset: 24/7 to the first extension (or voicemail), nothing else kept", () => {
    expect(resetHoursRequest("e1")).toMatchObject({ openTarget: { type: "extension", extensionId: "e1" }, closedTarget: { type: "voicemail" }, holidays: [], quebecHolidays: false, holidayTarget: null });
    expect(resetHoursRequest().openTarget).toEqual({ type: "voicemail" });
    expect(isAlwaysOpen(resetHoursRequest().weekly)).toBe(true);
  });

  it("save writes the menu first, then the hours; a retry after a hours failure does not duplicate the menu", async () => {
    const calls: string[] = [];
    let failHours = true;
    const api: AttendantApi = {
      createIvrMenu: vi.fn(async () => (calls.push("create"), { id: "new" } as IvrMenu)),
      updateIvrMenu: vi.fn(async (_b, id) => (calls.push("update"), { id } as IvrMenu)),
      putHours: vi.fn(async () => {
        calls.push("hours");
        if (failHours) throw new Error("boom");
      }),
    };
    const d = draftFrom(null, [], "e1");
    const progress = {};
    await expect(saveAttendant(api, "b", d, null, progress)).rejects.toThrow("boom");
    failHours = false;
    await saveAttendant(api, "b", d, null, progress);
    expect(calls).toEqual(["create", "hours", "hours"]);
    expect((api.putHours as ReturnType<typeof vi.fn>).mock.calls[1]![1]).toMatchObject({ openTarget: { type: "ivr", ivrMenuId: "new" } });
    // Existing menu: updated in place.
    const api2 = { ...api, updateIvrMenu: vi.fn(async (_b: string, id: string) => ({ id }) as IvrMenu) };
    await saveAttendant(api2, "b", d, "m1", {});
    expect(api2.updateIvrMenu).toHaveBeenCalledWith("b", "m1", menuRequest(d));
  });
});

describe("attendant retry regressions", () => {
  it("updates the same menu after an edited retry and on subsequent saves", async () => {
    let fail = true;
    const api = {
      createIvrMenu: vi.fn(async () => ({ id: "new" }) as IvrMenu),
      updateIvrMenu: vi.fn(async (_b: string, id: string) => ({ id }) as IvrMenu),
      putHours: vi.fn(async () => { if (fail) throw new Error("hours failed"); }),
    };
    const progress = {};
    const d = draftFrom(null, [], "e1");
    await expect(saveAttendant(api, "b", d, null, progress)).rejects.toThrow("hours failed");
    fail = false;
    const edited = { ...d, menuName: "Edited" };
    await saveAttendant(api, "b", edited, null, progress);
    await saveAttendant(api, "b", { ...edited, menuName: "Next" }, null, progress);
    expect(api.createIvrMenu).toHaveBeenCalledTimes(1);
    expect(api.updateIvrMenu).toHaveBeenNthCalledWith(1, "b", "new", menuRequest(edited));
    expect(api.updateIvrMenu).toHaveBeenNthCalledWith(2, "b", "new", menuRequest({ ...edited, menuName: "Next" }));
  });

  it("does not reuse a previous business menu when switching businesses", async () => {
    const api = {
      createIvrMenu: vi.fn(async (b: string) => ({ id: b + "-menu" }) as IvrMenu),
      updateIvrMenu: vi.fn(async (_b: string, id: string) => ({ id }) as IvrMenu),
      putHours: vi.fn(async () => {}),
    };
    const progress = {};
    const d = draftFrom(null, [], "e1");
    await saveAttendant(api, "b", d, null, progress);
    await saveAttendant(api, "other", d, null, progress);
    expect(api.createIvrMenu).toHaveBeenCalledTimes(2);
    expect(api.updateIvrMenu).not.toHaveBeenCalled();
  });
});
