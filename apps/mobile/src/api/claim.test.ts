import { afterEach, expect, it, vi } from "vitest";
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
