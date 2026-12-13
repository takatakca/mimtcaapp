import { describe, expect, it } from "vitest";
import type { CallRecord, ConversationDto, MessageDto, VoicemailDto } from "../api/types";
import { contactActivity, filterActivity, historyScope, recentActivity } from "./activity";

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

describe("Contact and line history", () => {
  const other = "+14385550125";
  const message: MessageDto = {
    id: "m", peer, ourNumber: line, direction: "outbound", body: "Montréal", createdAt: now,
    status: "undelivered", segments: 1, numMedia: 1,
  };
  const answered: CallRecord = {
    ...missed, missed: false, status: "completed", durationS: 30, direction: "outbound",
    id: "y", startedAt: "2026-12-10T15:00:00Z",
  };

  it("requires an exact held line and an explicit phone peer", () => {
    expect(historyScope(peer, line, [line])).toEqual({ peer, line });
    expect(historyScope(peer, line, [other])).toBeNull();
    expect(historyScope(peer, undefined, [line])).toBeNull();
    expect(historyScope([peer], line, [line])).toBeNull();
    expect(historyScope("911", line, [line])).toBeNull();
    expect(historyScope("@alice", line, [line])).toBeNull();
  });

  it("merges missed calls, connected calls and messages only on the specified pair", () => {
    const items = contactActivity({ peer, line }, [
      message, { ...message, peer: other }, { ...message, ourNumber: other },
    ], [
      missed, answered, { ...answered, peer: other }, { ...missed, ourNumber: other },
      { ...answered, ourNumber: null }, { ...answered, kind: "emergency" },
      { ...answered, durationS: 0 }, { ...answered, status: "busy" },
    ]);
    expect(items.map((item) => item.kind)).toEqual(["message", "connected", "missed"]);
    expect(items[0]).toMatchObject({ failed: true, attachment: true });
    expect(items[1]).toMatchObject({ direction: "outbound", durationS: 30 });
    expect(filterActivity(items, "montreal", false)).toHaveLength(1);
  });

  it("includes calls routed in-app only when both phone numbers match", () => {
    const app: CallRecord = { ...answered, kind: "app" };
    const items = contactActivity({ peer, line }, [], [
      app, { ...missed, kind: "app" }, { ...app, ourNumber: other },
      { ...app, peer: other }, { ...app, ourNumber: null }, { ...app, peer: "@alex" },
    ]);
    expect(items.map((item) => item.kind)).toEqual(["connected", "missed"]);
  });

  it("does not count the voicemail leg as a connected call", () => {
    const items = contactActivity({ peer, line }, [], [
      { ...answered, direction: "inbound", missed: true }, { ...answered, direction: "inbound", id: "z" },
    ]);
    expect(items.map((item) => item.kind)).toEqual(["missed", "connected"]);
  });
});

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
