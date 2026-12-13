import { describe, expect, it } from "vitest";
import { estimateSms, messageEstimate } from "./messageEstimate.js";

describe("SMS carrier preview", () => {
  it("handles GSM accents, escape pairs and concatenation overhead", () => {
    expect(estimateSms("é".repeat(160))).toEqual({ encoding: "GSM-7", segments: 1 });
    expect(estimateSms("€".repeat(80))).toEqual({ encoding: "GSM-7", segments: 1 });
    expect(estimateSms("€".repeat(81)).segments).toBe(2);
    expect(estimateSms("a".repeat(306)).segments).toBe(2);
    expect(estimateSms("a".repeat(152) + "^" + "b".repeat(152)).segments).toBe(3);
  });

  it("uses the North American toll-free concatenation sizes for a toll-free sender", () => {
    expect(estimateSms("a".repeat(305), "+18005550100").segments).toBe(3);
    expect(estimateSms("â".repeat(133), "+18555550100").segments).toBe(3);
    expect(estimateSms("â".repeat(133), "+15145550100").segments).toBe(2);
  });

  it("switches the whole message to Unicode and keeps surrogate pairs together", () => {
    expect(estimateSms("👍".repeat(35))).toEqual({ encoding: "Unicode", segments: 1 });
    expect(estimateSms("a".repeat(70) + "ê").segments).toBe(2);
    expect(estimateSms("👍".repeat(67)).segments).toBe(3);
  });
});

const me = {
  usage: {
    periodStart: "2026-12-01T00:00:00.000Z", outboundMinutes: 0, inboundMinutes: 0, messages: 99, mmsOut: 8,
    limits: { messages: 100, outboundMinutes: 40, inboundMinutes: 60, mmsOut: 10, onNetMinutes: null },
  },
};
const draft = { peer: "+15145550100", body: " a ", locale: "fr-CA" as const, me };

describe("message composer", () => {
  it("never treats an empty, invalid or emergency target as a chargeable number", () => {
    for (const peer of [null, "", "911", "+1911", "@ab", "514", "+33 1 40 00 00 00"]) {
      expect(messageEstimate({ ...draft, peer })).toBeNull();
    }
    expect(messageEstimate({ ...draft, body: " " })).toBeNull();
  });

  it("does not apply a carrier quota to handles", () => {
    expect(messageEstimate({ ...draft, peer: "@Camille" })).toEqual({ warn: false, text: "Entre apps MIMT, sans déduction de textos." });
    expect(messageEstimate({ ...draft, peer: "@camille", mms: true })).toBeNull();
  });

  it("warns when the estimated off-network message would exceed the latest allowance", () => {
    expect(messageEstimate({ ...draft, peer: "(514) 555-0100" })).toEqual({ warn: false, text: "Hors MIMT, ≈ 1 segment SMS (GSM-7). 1 unité avant envoi." });
    const result = messageEstimate({ ...draft, peer: "1-514-555-0100", locale: "en", body: "x".repeat(161) });
    expect(result?.warn).toBe(true);
    expect(result?.text).toContain("2 SMS segments");
    expect(result?.text).toContain("Allowance may be insufficient");
  });

  it("does not invent a balance when the server did not report effective limits", () => {
    expect(messageEstimate({ ...draft, me: { usage: { ...me.usage, limits: undefined } } })).toEqual({
      text: "Hors MIMT, ≈ 1 segment SMS (GSM-7)", warn: false,
    });
  });

  it("accounts for the separate MMS and shared message pools even without a caption", () => {
    const photo = { ...draft, mms: true, body: "", locale: "en-CA" as const };
    expect(messageEstimate(photo)).toEqual({ text: "1 MMS. 1 unit before sending, 2 MMS left.", warn: false });
    expect(messageEstimate({ ...photo, body: "Caption".repeat(70) })?.warn).toBe(false);
    for (const delta of [{ mmsOut: 10 }, { messages: 101 }]) {
      expect(messageEstimate({ ...photo, me: { usage: { ...me.usage, ...delta } } })?.warn).toBe(true);
    }
  });
});
