import { createHash } from "node:crypto";
import { describe, expect, it, vi } from "vitest";

const storage = vi.hoisted(() => new Map<string, string>());
vi.mock("expo-crypto", () => ({
  CryptoDigestAlgorithm: { SHA256: "sha256" },
  digestStringAsync: async (algorithm: string, text: string) => createHash(algorithm).update(text).digest("hex"),
}));
vi.mock("expo-secure-store", () => ({
  WHEN_UNLOCKED_THIS_DEVICE_ONLY: "local",
  getItemAsync: async (key: string) => storage.get(key) ?? null,
  setItemAsync: vi.fn(async (key: string, value: string) => { storage.set(key, value); }),
}));
import * as SecureStore from "expo-secure-store";
import { readSignature, saveSignature } from "./signature";

const scope = { userId: "member", accountId: "work", sender: "+15145550123" };

describe("device signature", () => {
  it("writes only the requested signature under an opaque, scoped key", async () => {
    expect(await readSignature(scope)).toBe("");
    expect(storage.size).toBe(0);
    await saveSignature(scope, "Jo");
    expect(SecureStore.setItemAsync).toHaveBeenCalledWith(expect.stringMatching(/^mimt\.signature\.[a-f0-9]{64}$/),
      "Jo", { keychainAccessible: "local" });
    expect(await readSignature(scope)).toBe("Jo");
    for (const change of [{ sender: "+14165550123" }, { sender: "@jojo" }, { userId: "other" }, { accountId: "other" }]) {
      expect(await readSignature({ ...scope, ...change })).toBe("");
    }
    expect(storage.size).toBe(1);
  });
  it("rejects invalid input or missing identity and surfaces save failures", async () => {
    await expect(saveSignature(scope, " ")).rejects.toThrow();
    await expect(saveSignature({ ...scope, sender: "" }, "Jo")).rejects.toThrow();
    vi.mocked(SecureStore.setItemAsync).mockRejectedValueOnce(new Error("Unavailable"));
    await expect(saveSignature(scope, "Alex")).rejects.toThrow("Unavailable");
  });
});
