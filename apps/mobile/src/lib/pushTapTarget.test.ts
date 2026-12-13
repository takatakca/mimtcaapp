import { describe, expect, it } from "vitest";
import { peerFromPushData, routeFromPushData } from "./pushTapTarget";

describe("peerFromPushData", () => {
  it("reads the legacy peer field", () => {
    expect(peerFromPushData({ peer: "@alice" })).toBe("@alice");
  });
  it("reads the server's message path, decoded", () => {
    expect(peerFromPushData({ url: "/messages/%40alice" })).toBe("@alice");
    expect(peerFromPushData({ url: "/messages/%2B15145550100" })).toBe("+15145550100");
  });
  it("prefers peer when both are present", () => {
    expect(peerFromPushData({ peer: "@bob", url: "/messages/%40alice" })).toBe("@bob");
  });
  it("ignores everything that is not a plain message path", () => {
    for (const url of ["/messages", "/messagerie", "/appels", "/compte/securite", "/messages/a/b", "/messages/x?y=1", "https://evil.example/messages/a", "/messages/%E0%A4%A"]) {
      expect(peerFromPushData({ url })).toBeNull();
    }
    expect(peerFromPushData(null)).toBeNull();
    expect(peerFromPushData({ peer: 5, url: 7 })).toBeNull();
    expect(peerFromPushData({ peer: "x".repeat(200) })).toBeNull();
  });
});

describe("routeFromPushData", () => {
  it("opens the signed-in mailbox for the generic, ordinary and AI notices", () => {
    for (const template of [undefined, "voicemail_received", "ai_receptionist_message"]) {
      expect(routeFromPushData({ url: "/messagerie", template }, "idle")).toBe("/voicemail");
    }
    expect(routeFromPushData({ url: "/messagerie", template: "other" }, "idle")).toBeNull();
  });
  it("does not forward an arbitrary URL or select a recording from a notification", () => {
    for (const url of ["/messagerie?selected=4", "/messagerie/4", "https://example.org/messagerie", "/compte"]) {
      expect(routeFromPushData({ url, template: "voicemail_received" }, "idle")).toBeNull();
    }
  });
  it("keeps the current call visible when a message or voicemail arrives", () => {
    for (const state of ["incoming", "connecting", "ringing", "connected", "reconnecting"] as const) {
      expect(routeFromPushData({ url: "/messagerie" }, state)).toBeNull();
      expect(routeFromPushData({ peer: "@bob" }, state)).toBeNull();
    }
  });
  it("preserves the encoded conversation and mailbox links after a call", () => {
    expect(routeFromPushData({ url: "/messages/%40alex" }, "ended")).toBe("/thread/%40alex");
    expect(routeFromPushData({ url: "/messagerie" }, "failed")).toBe("/voicemail");
  });
});
