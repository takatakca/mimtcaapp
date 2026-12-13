import { fallbackMessage } from "@mimt/shared";
import { afterEach, describe, expect, it, vi } from "vitest";
import { loadInventory } from "../lib/numberClaim";
import { api } from "./client";

vi.mock("expo-constants", () => ({ default: {} }));
vi.mock("../services/ads", () => ({ setPersonalisedConsent: vi.fn() }));
vi.mock("./tokens", () => ({
  loadSession: async () => ({ accessToken: "fixture", refreshToken: "fixture", expiresAt: Date.now() + 60_000 }),
  saveSession: vi.fn(), clearSession: vi.fn(), toSession: vi.fn(),
}));
afterEach(() => vi.unstubAllGlobals());

it("does not refresh and replay an unauthorized claim", async () => {
  const http = vi.fn(async (_url: string, _init: RequestInit) => new Response("{}", { status: 401 }));
  vi.stubGlobal("fetch", http);
  const signal = new AbortController().signal;
  await expect(api.claimNumber("+15145550101", signal)).rejects.toMatchObject({ status: 401 });
  expect(http).toHaveBeenCalledOnce();
  expect(http.mock.calls[0]?.[0]).toMatch(/\/v1\/numbers\/claim$/);
  expect(http.mock.calls[0]?.[1]).toMatchObject({ method: "POST", signal, redirect: "error" });
});

it("cannot dispatch a claim past its deadline", async () => {
  const http = vi.fn();
  vi.stubGlobal("fetch", http);
  const controller = new AbortController();
  controller.abort();
  await expect(api.claimNumber("+15145550101", controller.signal)).rejects.toMatchObject({ code: "network" });
  expect(http).not.toHaveBeenCalled();
});

describe("anonymous area code preview", () => {
  const number = "+15145550101";
  const exact = { label: { fr: "514", en: "514" }, areaCodes: ["514"], numbers: [{ e164: number }] };
  const fallback = {
    from: "514", to: "438",
    message: { fr: fallbackMessage("514", "438", "fr"), en: fallbackMessage("514", "438", "en") },
  };
  const sold = { ...exact, numbers: [{ e164: "+14385550103" }], fallback };
  const invalid = { status: 400, data: { error: "invalid_request" } };

  function responses(...queue: { status: number; data: unknown }[]) {
    const http = vi.fn(async (_url: string, _init: RequestInit) => {
      const next = queue.shift();
      if (!next) throw new Error("Unexpected extra request");
      return new Response(JSON.stringify(next.data), { status: next.status });
    });
    vi.stubGlobal("fetch", http);
    return http;
  }

  it("uses a single exact read on a current API", async () => {
    const http = responses({ status: 200, data: exact });
    expect(await loadInventory("514", api.previewNumbers)).toEqual([number]);
    expect(http).toHaveBeenCalledOnce();
    expect(http.mock.calls[0]?.[0]).toMatch(/\/v1\/public\/numbers\/search\?areaCode=514$/);
  });

  it("recognizes native invalid_request and reuses the same deadline on the legacy read", async () => {
    const http = responses(invalid, { status: 200, data: exact });
    const controller = new AbortController();
    expect(await loadInventory("514", api.previewNumbers, controller)).toEqual([number]);
    expect(http.mock.calls.map(([url]) => new URL(url).search)).toEqual(["?areaCode=514", "?q=514"]);
    for (const [url, init] of http.mock.calls) {
      expect(new URL(url).pathname).toBe("/v1/public/numbers/search");
      expect(init.method).toBe("GET");
      expect(init.signal).toBe(controller.signal);
      expect(init.headers).not.toHaveProperty("Authorization");
    }
  });

  it("does not show a neighbouring number for the known bilingual sold-out reply", async () => {
    const http = responses(invalid, { status: 200, data: sold });
    expect(await loadInventory("514", api.previewNumbers)).toEqual([]);
    expect(http).toHaveBeenCalledTimes(2);
  });

  it.each([
    { ...sold, fallback: { ...fallback, message: { ...fallback.message, fr: "Service indisponible" } } },
    { ...sold, fallback: { ...fallback, message: { fr: fallback.message.fr } } },
    { ...sold, numbers: [] },
    { ...sold, numbers: exact.numbers },
    { ...sold, areaCodes: ["438"] },
    { ...exact, numbers: sold.numbers },
  ])("reports ambiguous legacy inventory as a failure (%#)", async data => {
    const http = responses(invalid, { status: 200, data });
    await expect(loadInventory("514", api.previewNumbers)).rejects.toThrow();
    expect(http).toHaveBeenCalledTimes(2);
  });

  it.each([[400, "other"], [401, "invalid_request"], [429, "rate_limited"], [503, "carrier_unavailable"]] as const)(
    "keeps native errors on HTTP %s without a legacy read", async (status, code) => {
      const http = responses({ status, data: { error: code } });
      await expect(api.previewNumbers("514")).rejects.toMatchObject({ name: "ApiClientError", status, code });
      expect(http).toHaveBeenCalledOnce();
    });

  it("never repeats a failed legacy lookup or changes authenticated inventory syntax", async () => {
    const http = responses(invalid, invalid, invalid);
    await expect(api.previewNumbers("514")).rejects.toMatchObject({ status: 400, code: "invalid_request" });
    expect(http).toHaveBeenCalledTimes(2);
    await expect(api.availableNumbers("514")).rejects.toMatchObject({ status: 400, code: "invalid_request" });
    expect(http).toHaveBeenCalledTimes(3);
    expect(http.mock.calls[2]?.[0]).toMatch(/\/v1\/numbers\/available\?areaCode=514$/);
  });

  it("never searches with an incomplete code or after cancellation", async () => {
    const http = responses();
    await expect(api.previewNumbers("51")).rejects.toThrow();
    const controller = new AbortController();
    controller.abort();
    await expect(api.previewNumbers("514", controller.signal)).rejects.toThrow();
    expect(http).not.toHaveBeenCalled();
  });
});
