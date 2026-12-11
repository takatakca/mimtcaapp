import { describe, expect, it, vi } from "vitest";
import { getNonGoogleToken, isNonGoogleProvider, NATIVE_PUSH_MODULE_NAMES, pushProviderFor, storeTargetFrom } from "./nativePushProvider";

describe("pushProviderFor / storeTargetFrom", () => {
  it("maps store targets: amazon -> adm, huawei -> hms, play -> fcm, ios always apns", () => {
    expect(pushProviderFor("android", "amazon")).toBe("adm");
    expect(pushProviderFor("android", "huawei")).toBe("hms");
    expect(pushProviderFor("android", "play")).toBe("fcm");
    for (const t of ["play", "amazon", "huawei"] as const) expect(pushProviderFor("ios", t)).toBe("apns");
  });
  it("an unknown or missing store target is play (as before)", () => {
    expect(storeTargetFrom({ storeTarget: "amazon" })).toBe("amazon");
    expect(storeTargetFrom({ storeTarget: "huawei" })).toBe("huawei");
    expect(storeTargetFrom({ storeTarget: "samsung" })).toBe("play");
    expect(storeTargetFrom(undefined)).toBe("play");
  });
  it("only hms and adm use our native module", () => {
    expect(["fcm", "apns", "hms", "adm"].filter((p) => isNonGoogleProvider(p as never))).toEqual(["hms", "adm"]);
  });
});

describe("getNonGoogleToken", () => {
  it("contains a throwing native module lookup", async () => {
    expect(await getNonGoogleToken("hms", () => { throw new Error("native bridge unavailable"); })).toBeNull();
  });
  it("clears the timeout after successful or rejected token acquisition", async () => {
    vi.useFakeTimers();
    try {
      expect(await getNonGoogleToken("adm", () => ({ getToken: async () => "valid-token" }))).toBe("valid-token");
      expect(vi.getTimerCount()).toBe(0);
      expect(await getNonGoogleToken("hms", () => ({ getToken: async () => { throw new Error("SDK unavailable"); } }))).toBeNull();
      expect(vi.getTimerCount()).toBe(0);
    } finally { vi.useRealTimers(); }
  });
  it("returns null (no-op) when the native module is not installed", async () => {
    expect(await getNonGoogleToken("hms", () => undefined)).toBeNull();
    expect(await getNonGoogleToken("adm", () => null)).toBeNull();
    expect(await getNonGoogleToken("adm", () => ({}))).toBeNull();
  });
  it("looks up the documented module name and returns its token", async () => {
    const lookup = vi.fn(() => ({ getToken: async () => "amzn1.adm-registration.v3.abcdef" }));
    expect(await getNonGoogleToken("adm", lookup)).toBe("amzn1.adm-registration.v3.abcdef");
    expect(lookup).toHaveBeenCalledWith(NATIVE_PUSH_MODULE_NAMES.adm);
    await getNonGoogleToken("hms", lookup);
    expect(lookup).toHaveBeenLastCalledWith("MimtHmsPush");
  });
  it("null for a missing, malformed or throwing token, and for a hung SDK", async () => {
    for (const getToken of [async () => null, async () => "short", async () => "has space inside token", async () => { throw new Error("no HMS Core"); }]) {
      expect(await getNonGoogleToken("hms", () => ({ getToken }))).toBeNull();
    }
    expect(await getNonGoogleToken("hms", () => ({ getToken: () => new Promise<string>(() => undefined) }), 20)).toBeNull();
  });
});
