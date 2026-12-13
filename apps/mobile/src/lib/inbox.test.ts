import { describe, expect, it } from "vitest";
import type { ConversationDto } from "../api/types";
import { inboxView, previewMatch } from "./inbox";
import { threadLink } from "./messaging";

const peer = "+15145550101";
const home = "+14385550102";
const work = "+14165550103";
const rows: ConversationDto[] = [
  { peer, ourNumber: home, lastMessageAt: "2026-12-12T14:00Z", lastMessage: { id: "1", direction: "outbound", preview: "D’accord" } },
  { peer, ourNumber: work, lastMessageAt: "2026-12-12T13:00Z", lastMessage: { id: "2", direction: "inbound", preview: "Réunion à Québec?" } },
  { peer: "@alex", ourNumber: "@camille", lastMessageAt: "2026-12-12T12:00Z", lastMessage: { id: "3", direction: "inbound", preview: "" } },
];

describe("native inbox", () => {
  it("filters by last direction without merging lines or modifying the source list", () => {
    const view = inboxView(rows, "", null, true);
    expect(view.lines).toEqual([home, work, "@camille"]);
    expect([view.total, view.replies]).toEqual([3, 2]);
    expect(view.items).toEqual(rows.slice(1));
    expect(inboxView(rows, "", null, false).items).toEqual(rows);
  });
  it("combines exact line, formatted peer and reply filters", () => {
    const result = inboxView(rows, " (514) 555-0101 ", work, true);
    expect(result.items).toEqual([rows[1]]);
    expect(threadLink(result.items[0]!.peer, result.items[0]!.ourNumber)).toBe("/thread/%2B15145550101?line=%2B14165550103");
    expect(inboxView(rows, "514", home, true)).toMatchObject({ items: [], total: 1, replies: 0 });
    expect(inboxView(rows, "", "+14165550999", false).items).toEqual([]);
  });
  it("matches both identities and accented previews", () => {
    for (const query of ["@ALEX", "@Camille"]) expect(inboxView(rows, query, null, false).items).toEqual([rows[2]]);
    for (const query of ["416-555", "REUNION A QUEBEC"]) expect(inboxView(rows, query, null, true).items).toEqual([rows[1]]);
    expect(inboxView([], " ", null, false).items).toEqual([]);
  });
  it("highlights the original phrase even after surrogate pairs and decomposed accents", () => {
    expect(previewMatch("👋 Pre\u0301pare le café!", "PREPARE LE CAFE")).toEqual({ before: "👋 ", match: "Pre\u0301pare le café", after: "!" });
    expect(previewMatch("cafe\u0301!", "cafe")).toEqual({ before: "", match: "cafe\u0301", after: "!" });
    expect(previewMatch("hello", " ")).toBeNull();
    expect(previewMatch("", "@alex")).toBeNull();
  });
});
