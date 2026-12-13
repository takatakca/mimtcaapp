import { CANADIAN_AREA_CODES } from "@mimt/shared";
import { describe, expect, it } from "vitest";
import { areaInput, exactInventory } from "./numberRegion";

describe("Choose by area code", () => {
  it("offers at most six numeric shortcuts without loading default inventory", () => {
    expect(areaInput("")).toMatchObject({ selected: null, error: null });
    expect(areaInput("").shortcuts).toHaveLength(6);
    expect(areaInput("43").shortcuts).toContain("438");
    expect(areaInput("43").shortcuts.every(c => c.startsWith("43"))).toBe(true);
    expect(areaInput("51").error).toBe("numberRegion.short");
  });
  it.each(["Montréal", "Toronto", "5", "51", "(514)", "5145550100", "514 ", "5141", "911", "212", "000", "１２３", "+1514", "51a"])(
    "avoids lookup for %s", raw => {
      expect(areaInput(raw).selected).toBeNull();
      expect(areaInput(raw).error).toBeTruthy();
    });
  it("offers exact search for each Canadian code in the service directory", () => {
    for (const code of Object.keys(CANADIAN_AREA_CODES)) {
      expect(areaInput(code)).toEqual({ selected: code, shortcuts: [], error: null });
      expect(exactInventory(code, { areaCode: code, numbers: [] })).toEqual([]);
    }
  });
  it("keeps unique numbers with an exact area match and never shows localities", () => {
    const number = { e164: "+15145550101", locality: "A" };
    const numbers = [number, number, null, { e164: "+14385550101" }, { e164: "+15141111111" }, { e164: 1 }];
    expect(exactInventory("514", { areaCodes: ["514"], numbers })).toEqual([number.e164]);
    expect(exactInventory("514", { areaCode: "514", numbers })).toEqual([number.e164]);
  });
  it.each([null, {}, { areaCode: "438", numbers: [] }, { areaCodes: ["514","438"], numbers: [] },
    { areaCodes: ["514"], numbers: [], fallback: { to: "438" } }, { areaCode: "514", numbers: [{e164:"+14385550102"}] }])(
    "fails closed for invalid or stale inventory %j", reply => {
      expect(() => exactInventory("514", reply)).toThrow();
    });
});
