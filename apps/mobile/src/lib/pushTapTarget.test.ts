import { describe, expect, it } from "vitest";
import { peerFromPushData } from "./pushTapTarget";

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
