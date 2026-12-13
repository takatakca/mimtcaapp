import { QUEBEC_AREA_CODES } from "@mimt/shared";
import { describe, expect, it } from "vitest";
import { numberRegions } from "./numberRegion";

describe("Québec onboarding suggestions", () => {
  it("keeps the full local list in onboarding order when the filter is cleared", () => {
    const result = numberRegions("   ", "fr");
    expect(result.codes[0]).toBe("514");
    expect([...result.codes].sort()).toEqual([...QUEBEC_AREA_CODES].sort());
    expect(result.places).toEqual([]);
  });

  it("matches accented and hyphenated names in both languages", () => {
    expect(numberRegions("  montREAL ", "en")).toEqual({ codes: ["514", "438", "263"], places: ["Montréal"] });
    expect(numberRegions("Trois RivIÈres", "fr").codes).toEqual(["819", "873", "468"]);
    expect(numberRegions("Quebec City", "fr").places).toEqual(["Québec"]);
    expect(numberRegions("Rive-Sud", "en")).toEqual({ codes: ["450", "579", "354"], places: ["South Shore"] });
    expect(numberRegions("South sh", "fr").places).toEqual(["Rive-Sud"]);
  });

  it("keeps multiple matching cities and deduplicates their area codes", () => {
    const result = numberRegions("L", "fr");
    expect(result.places).toContain("Laval");
    expect(result.places).toContain("Lévis");
    expect(new Set(result.codes).size).toBe(result.codes.length);
    expect(result.codes).toContain("450");
    expect(result.codes).toContain("418");
  });

  it("narrows by area-code prefix and accepts a pasted area code", () => {
    expect(numberRegions("43", "fr").codes).toEqual(["438"]);
    expect(numberRegions("(514)", "en").codes).toEqual(["514"]);
  });

  it.each(["416", "Toronto", "Vancouver", "---", "constructor", "5145550100", "911"])(
    "offers no inventory for %s", (query) => {
      expect(numberRegions(query, "fr")).toEqual({ codes: [], places: [] });
    },
  );
});
