import { describe, expect, it } from "vitest";
import { errorKeyFor } from "../api/errors";
import { outboundParams } from "./business";
import { canBlock } from "./callControls";
import { canPlaceCall, formatPhone, rateQuoteTarget, toDialableVoice } from "./dial";
import { outgoingText, routePeer, sendingLine, sendingLines, textPeer, threadLink } from "./messaging";

const home = "+15145550123";
const work = "+14165550124";
const recipient = "+14385550125";

describe("MIMT member messaging", () => {
  it("allows a free text by @handle without exposing a carrier number", () => {
    expect(outgoingText(" @Camille.T ", "@alex", "  Bonjour! ")).toEqual({ to: "@camille.t", body: "Bonjour!" });
    expect(outgoingText("@alex", "@alex", "hi")).toBeNull();
    expect(outgoingText("@camille", "@alex", "hi", "photo")).toBeNull();
    expect(outgoingText("@camille", home, "hi")).toBeNull();
    expect(outgoingText(home, "@camille", "hi")).toBeNull();
  });
  it("never recasts malformed names or emergency numbers as SMS destinations", () => {
    for (const v of ["alex", "@al", "@a..b", "x5145550123", "911", "9-1-1", "+1911", "+33123456789", ""]) {
      expect(textPeer(v)).toBeNull();
    }
    expect(textPeer("@5145550123")).toBe("@5145550123");
    expect(textPeer("1 (514) 555-0123")).toBe(home);
    expect(formatPhone("@5145550123")).toBe("@5145550123");
    expect(canBlock("@5145550123")).toBe(false);
  });
  it("maps account errors for the handle picker and composer", () => {
    expect(errorKeyFor(409, "handle_taken")).toBe("handle.taken");
    expect(errorKeyFor(409, "handle_already_set")).toBe("handle.alreadySet");
    expect(errorKeyFor(404, "handle_not_found")).toBe("handle.notFound");
    expect(errorKeyFor(400, "cannot_text_yourself")).toBe("handle.self");
    expect(errorKeyFor(403, "handle_required")).toBe("handle.choose");
  });
  it("keeps both encoded and decoded routes and rejects malformed deep links", () => {
    expect(routePeer("%40camille")).toBe("@camille");
    expect(routePeer(home)).toBe(home);
    expect(routePeer("%2B15145550123")).toBe(home);
    expect(routePeer("+33123456789")).toBe("+33123456789");
    expect(routePeer("%E0%A4%A")).toBeNull();
    expect(routePeer("911")).toBeNull();
    expect(threadLink("@alex", home)).toBe("/thread/%40alex");
    expect(threadLink(home, work)).toBe("/thread/%2B15145550123?line=%2B14165550124");
  });
});

describe("App-to-app voice", () => {
  it("distinguishes a handle from a carrier number in every voice action", () => {
    expect(toDialableVoice("@Camille")).toBe("@camille");
    expect(toDialableVoice("@5145550123")).toBe("@5145550123");
    expect(canPlaceCall("@camille", null)).toBe(true);
    expect(canPlaceCall(home, null)).toBe(false);
    expect(rateQuoteTarget("@camille")).toBeNull();
    expect(outboundParams("@camille", work)).toEqual({ To: "@camille" });
  });
  it("avoids routing aliases to an emergency line while preserving emergency calls", () => {
    for (const input of ["@alex911", "@abc1911", "@911", "@x..y", "@alex 5145550123"]) {
      expect(toDialableVoice(input)).toBeNull();
      expect(canPlaceCall(input, null)).toBe(false);
    }
    for (const input of ["911", "9-1-1", "+1911"]) {
      expect(toDialableVoice(input)).toBe("911");
      expect(canPlaceCall(input, null)).toBe(true);
      expect(outboundParams("911", work)).toEqual({ To: "911", Emergency: "true" });
    }
  });
});

describe("Outbound line and media", () => {
  it("never silently changes lines or picks the first when several are held", () => {
    const held = sendingLines([
      { id: "a", e164: home, state: "active" },
      { id: "b", e164: work, state: "locked" },
      { id: "c", e164: recipient, state: "released" },
    ]);
    expect(held).toEqual([home, work]);
    expect(sendingLine(held)).toBeNull();
    expect(sendingLine(held, work)).toBe(work);
    expect(sendingLine([home], work)).toBeNull();
    expect(sendingLine([home])).toBe(home);
  });
  it("sends a photo with or without a caption only through a numbered line", () => {
    expect(outgoingText(recipient, work, "")).toBeNull();
    expect(outgoingText(recipient, work, "", "photo")).toEqual({ from: work, to: recipient, body: "", mediaIds: ["photo"] });
    expect(outgoingText(recipient, home, " caption ", "photo")).toEqual({ from: home, to: recipient, body: "caption", mediaIds: ["photo"] });
    expect(outgoingText(recipient, home, "hi")).toEqual({ from: home, to: recipient, body: "hi" });
  });
});
