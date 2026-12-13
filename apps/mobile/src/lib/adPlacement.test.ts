import { describe, expect, it } from "vitest";
import { showMobileAds } from "./adPlacement";

describe("ads stay outside communication", () => {
  it("rejects incoming, starting, live and reconnecting calls", () => {
    for (const state of ["incoming","connecting","ringing","connected","reconnecting"] as const)
      expect(showMobileAds(state, true)).toBe(false);
  });
  it("renders only on the selected surface", () => {
    for (const state of ["idle","ended","failed"] as const) {
      expect(showMobileAds(state, false)).toBe(false);
      expect(showMobileAds(state, true)).toBe(true);
    }
  });
});
