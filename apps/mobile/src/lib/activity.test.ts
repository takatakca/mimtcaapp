import { describe, expect, it } from "vitest";
import type { CallRecord, ConversationDto, VoicemailDto } from "../api/types";
import { filterActivity, recentActivity } from "./activity";

const earlier = "2026-12-10T14:50:00Z";
const now = "2026-12-10T15:10:00Z";
const peer = "+15145550123";
const line = "+14165550124";
const thread: ConversationDto = {
  peer, ourNumber: line, lastMessageAt: now, lastMessage: { id: "t", direction: "inbound", preview: "Rendez-vous à Québec" },
};
const missed: CallRecord = {
  peer, ourNumber: line, direction: "inbound", kind: "pstn", startedAt: earlier, id: "x",
  missed: true, status: "no-answer", endedAt: earlier, durationS: 0, spamLabel: "spam",
};
const voicemail: VoicemailDto = {
  id: "v", from: null, createdAt: "2026-12-10T15:00:00Z", listened: false, durationS: 25,
  transcript: "Réunion demain", audioUrl: "private-link", audioUrlExpiresAt: now,
};

describe("Local recent activity", () => {
  it("orders cross-channel results, omits emergency records, preserves spam and excludes private audio URLs", () => {
    const list = recentActivity([thread], [missed, { ...missed, kind: "emergency" }], [voicemail]);
    expect(list.map((v) => v.kind)).toEqual(["message", "voicemail", "missed"]);
    expect(list[2]).toMatchObject({ spamLabel: "spam" });
    expect(JSON.stringify(list)).not.toContain("private-link");
    expect(filterActivity(list, "reunion", false)[0]?.kind).toBe("voicemail");
    expect(filterActivity(list, "QUEBEC", false)[0]?.kind).toBe("message");
    expect(filterActivity(list, "(514) 555-01", false)).toHaveLength(2);
    expect(filterActivity(list, "416", false)).toHaveLength(2);
  });
  it("keeps each line separate and excludes only later completed calls from follow-ups", () => {
    const answered = { ...missed, id: "y", startedAt: now, missed: false, status: "completed", durationS: 30 };
    const results = recentActivity([], [missed, answered, { ...missed, ourNumber: "+14385550125", id: "z" }], []);
    expect(filterActivity(results, "", true).map((v) => v.key)).toEqual(["call-z"]);
    expect(filterActivity(results, "", false)).toHaveLength(2);
    expect(filterActivity(recentActivity([], [missed, { ...answered, durationS: 0 }], []), "", true)).toHaveLength(1);
  });
  it("does not label outbound previews or played voicemail as requiring a response", () => {
    const out: ConversationDto = { ...thread, lastMessage: { ...thread.lastMessage, direction: "outbound" } };
    const items = recentActivity([out], [], [{ ...voicemail, listened: true }]);
    expect(filterActivity(items, "", true)).toEqual([]);
    expect(filterActivity(items, "", false)).toHaveLength(2);
  });
});
