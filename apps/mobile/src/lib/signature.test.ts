import { describe, expect, it } from "vitest";
import { estimateSms } from "@mimt/shared";
import { outgoingText } from "./messaging";
import { draftFor, editDraft, insertSignature, validSignature } from "./signature";

const a = "+15145550123";
const b = "+14385550123";

describe("editable signature insert", () => {
  it("keeps whitespace and adds only the necessary line break", () => {
    expect(insertSignature("", "  Jo  ")).toBe("Jo");
    expect(insertSignature("Merci  ", "Jo\nMontréal")).toBe("Merci  \nJo\nMontréal");
    expect(insertSignature("Hi\n", "Jo")).toBe("Hi\nJo");
    expect(insertSignature("Hi", "    ")).toBeNull();
  });
  it("protects UTF-8 storage and the API's UTF-16 limit without truncating", () => {
    expect(validSignature("é".repeat(256))).toBe(true);
    expect(validSignature("é".repeat(257))).toBe(false);
    expect(validSignature("🍁".repeat(128))).toBe(true);
    expect(validSignature("🍁".repeat(129))).toBe(false);
    expect(validSignature("\ud83c")).toBe(false);
    expect(insertSignature("x".repeat(1597), "🍁")).toHaveLength(1600);
    expect(insertSignature("x".repeat(1598), "🍁")).toBeNull();
  });
  it("keeps ordinary drafts portable, then keeps signed edits with each sender", () => {
    let drafts = editDraft(new Map(), null, "Hi");
    expect(draftFor(drafts, a)).toBe("Hi");
    drafts = editDraft(drafts, a, "Hi\nJo", true);
    expect(draftFor(drafts, b)).toBe("");
    expect(draftFor(drafts, "@alex")).toBe("");
    drafts = editDraft(drafts, b, "Work");
    drafts = editDraft(drafts, a, "Bonjour\nJoseph");
    expect(draftFor(drafts, b)).toBe("Work");
    expect(draftFor(drafts, a)).toBe("Bonjour\nJoseph");
    drafts = editDraft(drafts, a, "");
    expect(draftFor(drafts, a)).toBe("");
    expect(draftFor(drafts, b)).toBe("Work");
  });
  it("uses the editable body for segment counting and normal MMS checks", () => {
    const body = insertSignature("a".repeat(159), "Jo")!;
    expect(estimateSms(body, a).segments).toBe(2);
    expect(outgoingText(b, a, body, "image")).toEqual({ from: a, to: b, body, mediaIds: ["image"] });
    expect(outgoingText("@alex", "@sam", body, "image")).toBeNull();
  });
});
