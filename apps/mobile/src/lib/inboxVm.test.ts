import { describe, expect, it } from "vitest";
import { boundedTime, filterVoicemails, nextVmRate, playbackClock, voicemailCallback } from "./inboxVm";

const entries = [
  { id: "a", from: "+15145550100", transcript: "Réunion à Québec", listened: true },
  { id: "b", from: "@marie", transcript: "Call me tomorrow", listened: false },
  { id: "c", from: null, transcript: null, listened: false, audioUrl: "https://private/recording" },
];

describe("local voicemail inbox", () => {
  it("matches formatted numbers, handles and accents without retrieving audio", () => {
    for (const term of ["(514) 555-0100", " quebec ", "Réunion", "re\u0301u"]) {
      expect(filterVoicemails(entries, term, false, null)).toEqual(entries.slice(0, 1));
    }
    for (const term of ["@MARIE", "tomorrow"]) {
      expect(filterVoicemails(entries, term, true, null)).toEqual(entries.slice(1, 2));
    }
    expect(filterVoicemails(entries, "private", false, null)).toEqual([]);
  });

  it("preserves order and keeps a playing message visible until closed", () => {
    expect(filterVoicemails(entries, "", true, "a")).toEqual(entries);
    expect(filterVoicemails(entries, "", true, null)).toEqual(entries.slice(1));
    expect(filterVoicemails(entries, "québec", true, null)).toEqual([]);
    expect(filterVoicemails(entries, "tomorrow", true, "a")).toEqual(entries.slice(1, 2));
  });

  it("does not dial hidden IDs, malformed addresses or emergency codes", () => {
    for (const value of [null, "", "Anonymous", "9-1-1", "911", "@alex911", "tel:5145550100", "5145550100@example.org"]) {
      expect(voicemailCallback(value)).toBeNull();
    }
    expect(voicemailCallback("(514) 555-0100")).toBe("+15145550100");
    expect(voicemailCallback("@marie")).toBe("@marie");
    expect(voicemailCallback("+442079460000")).toBe("+442079460000");
  });
});

describe("voicemail transport", () => {
  it("prefers measured length and falls back while loading", () => {
    expect(playbackClock(2, 8, 10)).toEqual({ current: 2, total: 8, progress: 0.25 });
    expect(playbackClock(12, 0, 10)).toEqual({ current: 10, total: 10, progress: 1 });
    expect(playbackClock(NaN, Infinity, null)).toEqual({ current: 0, total: 0, progress: 0 });
  });

  it("bounds seeks and invalid positions", () => {
    expect(boundedTime(-4, 60)).toBe(0);
    expect(boundedTime(70, 60)).toBe(60);
    expect(boundedTime(13.5, 60)).toBe(13.5);
    expect(boundedTime(Infinity, 60)).toBe(0);
  });

  it("cycles through supported speeds back to normal", () => {
    expect([1, 1.25, 1.5, 2].map(nextVmRate)).toEqual([1.25, 1.5, 2, 1]);
  });
});
