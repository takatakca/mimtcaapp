import { describe, expect, it } from "vitest";
import { callDetail } from "./callDetail";

const call = { direction: "outbound", peer: "+14165550123", status: "connected", requestedLine: null, domesticTarget: "+14165550123", emergency: false } as const;
const line = { id: "one", state: "locked", e164: "+15145550123" } as const;
const other = { ...line, id: "two", e164: "+14385550123" };
const account = { kind: "consumer", plan: "lock" } as const;
const limits = { outboundMinutes: 90, inboundMinutes: 120, onNetMinutes: null, messages: 150, mmsOut: 0 };
const usage = { outboundMinutes: 51, inboundMinutes: 10, messages: 0, periodStart: "2026-12-01", limits };
const me = { account, usage, numbers: [line] };

describe("call details", () => {
  it("uses the sole held line and latest effective cap, including bonuses", () => {
    expect(callDetail(call, me, "fr")).toEqual({
      line: "Ma ligne · 514 555-0123", plan: "Essentiel · Dernier solde Canada et É.-U. · 39 min sortantes",
    });
  });
  it("never infers included minutes from +1 or a stale quote", () => {
    expect(callDetail({ ...call, peer: "+18765550123" }, me, "en")?.plan).toBe("Essential");
    expect(callDetail({ ...call, domesticTarget: null }, me, "en")?.plan).toBe("Essential");
  });
  it("hides ambiguous, inbound, emergency and ended call details", () => {
    expect(callDetail(call, { ...me, numbers: [line, other] }, "fr")).toBeNull();
    expect(callDetail({ ...call, direction: "inbound" }, me, "en")).toBeNull();
    expect(callDetail({ ...call, emergency: true, peer: "911", requestedLine: other.e164 }, me, "en")).toBeNull();
    expect(callDetail({ ...call, status: "ended" }, me, "fr")).toBeNull();
    expect(callDetail(call, null, "fr")).toBeNull();
  });
  it("labels a requested line without attaching a personal balance to a business call", () => {
    const requested = { ...call, requestedLine: other.e164 };
    expect(callDetail(requested, me, "en")).toEqual({ line: "Selected line · 438 555-0123", plan: null });
    expect(callDetail(requested, { ...me, numbers: [line, other] }, "en")?.plan).toContain("39 outgoing min");
  });
  it("uses only the applicable pool for handles and omits unconfirmed amounts", () => {
    const chat = { ...call, peer: "@alex" };
    const free = { account: { ...account, plan: "free" } as const, numbers: [],
      usage: { ...usage, limits: { ...limits, onNetMinutes: 120 }, onNetMinutes: 20 } };
    expect(callDetail(chat, free, "en")).toEqual({ line: "MIMT app call", plan: "Free · Last MIMT balance · 100 min" });
    expect(callDetail(chat, me, "en")?.plan).toContain("39 outgoing min");
    expect(callDetail({ ...chat, direction: "inbound" }, me, "en")?.plan).toBeNull();
    expect(callDetail({ ...call, peer: "+33123456789" }, me, "en")?.plan).toBe("Essential");
    expect(callDetail(call, { ...me, usage: { ...usage, limits: undefined } }, "fr")?.plan).toBe("Essentiel");
  });
});
