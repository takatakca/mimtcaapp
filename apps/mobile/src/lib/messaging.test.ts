import { describe, expect, it, vi } from "vitest";
import type { MessageDto } from "../api/types";
import { errorKeyFor } from "../api/errors";
import { outboundParams } from "./business";
import { canBlock } from "./callControls";
import { canPlaceCall, formatPhone, rateQuoteTarget, toDialableVoice } from "./dial";
import { outgoingText, retryableText, routePeer, sendingLine, sendingLines, textPeer, threadLink, threadPage } from "./messaging";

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

describe("Line-scoped history and retries", () => {
  const row: MessageDto = {
    id: "m1", direction: "outbound", status: "failed", peer: recipient, ourNumber: work, body: "Hello",
    segments: 1, numMedia: 0, createdAt: "2026-12-12T18:00:00Z",
  };
  it("does not request combined history while the sender is unknown", async () => {
    const fetch = vi.fn();
    expect(await threadPage(fetch, recipient, null)).toEqual({ messages: [], nextCursor: null, scoped: false });
    expect(fetch).not.toHaveBeenCalled();
    expect(sendingLine([work], "")).toBeNull();
  });
  it("passes the exact line before paging and accepts the server scope only if all rows match", async () => {
    const fetch = vi.fn(async () => ({ messages: [{ ...row, id: "m2" }, row], ourNumber: work, nextCursor: null }));
    const page = await threadPage(fetch, recipient, work, "cursor");
    expect(fetch).toHaveBeenCalledExactlyOnceWith(recipient, "cursor", work);
    expect(page.scoped).toBe(true);
    expect(page.messages.map((m) => m.id)).toEqual(["m1", "m2"]);
    fetch.mockResolvedValueOnce({ messages: [{ ...row, ourNumber: home }, { ...row, peer: home }, row], ourNumber: work, nextCursor: null });
    expect(await threadPage(fetch, recipient, work)).toEqual({ messages: [row], scoped: false, nextCursor: null });
  });
  it("keeps the older cursor if every result comes from another line on an older server", async () => {
    const fetch = vi.fn().mockResolvedValueOnce({ messages: [{ ...row, ourNumber: home }], nextCursor: "older" })
      .mockResolvedValueOnce({ messages: [row], nextCursor: null });
    expect(await threadPage(fetch, recipient, work)).toEqual({ messages: [], nextCursor: "older", scoped: false });
    expect(await threadPage(fetch, recipient, work, "older")).toEqual({ messages: [row], nextCursor: null, scoped: false });
    expect(fetch).toHaveBeenNthCalledWith(2, recipient, "older", work);
  });
  it("does not offer dead retries, cross-line sends or caption-only MMS retries", () => {
    expect(retryableText(row, recipient, work, false, false)).toBe(true);
    expect(retryableText(row, recipient, home, false, true)).toBe(false);
    expect(retryableText(row, recipient, null, false, true)).toBe(false);
    const international = "+33123456789";
    expect(retryableText({ ...row, peer: international }, international, work, false, true)).toBe(false);
    expect(retryableText({ ...row, numMedia: 1 }, recipient, work, false, true)).toBe(false);
    expect(retryableText({ ...row, numMedia: 1 }, recipient, work, true, false)).toBe(false);
    expect(retryableText({ ...row, numMedia: 1 }, recipient, work, true, true)).toBe(true);
  });
});
