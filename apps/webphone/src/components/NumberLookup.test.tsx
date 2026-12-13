import { fallbackMessage, NUMBER_SEARCH_CACHE_SECONDS } from "@mimt/shared";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { coreEndpoints } from "../api/core";
import { createHttpClient } from "../api/http";
import { I18nProvider } from "../i18n/I18nProvider";
import { exactNumbers, supportedCodes } from "../lib/numberArea";
import { NumberLookup } from "./NumberLookup";

const lookup = vi.hoisted(() => vi.fn());
vi.mock("../api/client", () => ({ api: { numberAvailability: lookup }, setApiLocale: vi.fn() }));
const sample = (e164: string) => ({ e164, locality: "Montréal", region: "QC" });
const inventory = { areaCode: "514", numbers: [sample("+15145550185")] };
const guest = { areaCodes: ["514"], numbers: inventory.numbers, label: { fr: "Montréal", en: "Montreal" } };
const exact438 = { areaCodes: ["438"], numbers: [sample("+14385550123")], label: { fr: "438", en: "438" } };
const invalid = ["", "51", "5148", "514 ", "(514)", "514a", "5145550185", "Montréal", "911", "212", "123", "000", "５１４"];

afterEach(() => {
  vi.useRealTimers();
  lookup.mockReset();
});

it("sends only validated codes to the GET endpoints with public requests explicitly anonymous", async () => {
  const request = vi.fn().mockResolvedValueOnce(inventory).mockResolvedValueOnce(exact438);
  const api = coreEndpoints(request);
  for (const code of invalid) {
    await expect(api.numberAvailability(code, "account")).rejects.toThrow();
    await expect(api.numberAvailability(code, "public")).rejects.toThrow();
  }
  expect(request).not.toHaveBeenCalled();
  await api.numberAvailability("514", "account");
  await api.numberAvailability("438", "public");
  expect(request.mock.calls).toEqual([
    ["GET", "/v1/numbers/available", { query: { areaCode: "514" } }],
    ["GET", "/v1/public/numbers/search", { query: { areaCode: "438" }, auth: false }],
  ]);
});

// Exercise the portal’s real HTTP error mapping with only local responses.
function fixture(...responses: Response[]) {
  const fetch = vi.fn(async (_url: string, _init: RequestInit) => {
    const response = responses.shift();
    if (!response) throw new Error("Unexpected request");
    return response;
  });
  const store = { access: vi.fn(() => null), refreshToken: vi.fn(() => null), set: vi.fn(), clear: vi.fn() };
  const http = createHttpClient({ baseUrl: "https://unit.invalid", appVersion: "test", fetch, store });
  return { api: coreEndpoints(http.request), fetch, store };
}
const response = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const legacy = () => response({ error: "invalid_request" }, 400);

it("retries an older public API once with exactly q=438, without consulting the session", async () => {
  const { api, fetch, store } = fixture(legacy(), response(exact438));
  const found = await api.numberAvailability("438", "public");
  expect(exactNumbers("438", found)).toEqual(["+14385550123"]);
  expect(fetch.mock.calls.map(([url, init]) => [init.method, url])).toEqual([
    ["GET", "https://unit.invalid/v1/public/numbers/search?areaCode=438"],
    ["GET", "https://unit.invalid/v1/public/numbers/search?q=438"],
  ]);
  expect(store.access).not.toHaveBeenCalled();
  expect(store.refreshToken).not.toHaveBeenCalled();
});

it.each([
  ["public", 400, "unknown_place"], ["public", 429, "rate_limited"],
  ["public", 503, "invalid_request"], ["account", 400, "invalid_request"],
] as const)("does not retry %s on %i %s", async (access, status, code) => {
  const { api, fetch } = fixture(response({ error: code }, status));
  await expect(api.numberAvailability("438", access)).rejects.toMatchObject({ status, code });
  expect(fetch).toHaveBeenCalledOnce();
});

it("propagates a second rejection without starting another legacy search", async () => {
  const { api, fetch } = fixture(legacy(), legacy());
  await expect(api.numberAvailability("438", "public")).rejects.toMatchObject({ status: 400, code: "invalid_request" });
  expect(fetch).toHaveBeenCalledTimes(2);
});

it("never offers neighbouring numbers, and keeps a failed availability check distinct from sold out", async () => {
  const message = { fr: fallbackMessage("514", "438", "fr"), en: fallbackMessage("514", "438", "en") };
  const fallback = {
    label: { fr: "514", en: "514" }, areaCodes: ["514"], numbers: exact438.numbers,
    fallback: { from: "514", to: "438", message },
  };
  const soldOut = fixture(legacy(), response(fallback));
  expect(exactNumbers("514", await soldOut.api.numberAvailability("514", "public"))).toEqual([]);
  const uncertain = fixture(legacy(), response({ ...fallback, fallback: { ...fallback.fallback, message: guest.label } }));
  await expect(uncertain.api.numberAvailability("514", "public")).rejects.toThrow();
  const mixed = fixture(legacy(), response({ ...exact438, numbers: [...exact438.numbers, ...inventory.numbers] }));
  await expect(mixed.api.numberAvailability("438", "public")).rejects.toThrow();
});

it("offers only supported three-digit codes and never searches while typing", async () => {
  lookup.mockResolvedValue(inventory);
  const { container } = render(<I18nProvider initial="fr"><NumberLookup access="account" /></I18nProvider>);
  const input = screen.getByLabelText("Indicatif régional canadien");
  const button = screen.getByRole("button", { name: "Rechercher" });
  const options = [...container.querySelectorAll("option")].map((option) => option.value);
  expect(options).toEqual(supportedCodes);
  expect(options).toContain("604");
  expect(options.every((code) => /^[2-9]\d{2}$/.test(code))).toBe(true);
  for (const value of invalid) {
    fireEvent.change(input, { target: { value } });
    expect(button).toBeDisabled();
    fireEvent.submit(input.closest("form")!);
  }
  fireEvent.change(input, { target: { value: "514" } });
  expect(button).toBeEnabled();
  expect(lookup).not.toHaveBeenCalled();
  fireEvent.click(button);
  expect(await screen.findByText("514 555-0185")).toBeVisible();
  expect(lookup.mock.calls).toEqual([["514", "account"]]);
  expect(screen.queryByText(/Montréal/)).toBeNull();
  fireEvent.change(input, { target: { value: "51" } });
  expect(screen.queryByText("514 555-0185")).toBeNull();
});

it("rejects legacy fallback and wrong-code responses, distinguishes empty, drops duplicates and malformed values", () => {
  const wrong = sample("+14385550123");
  expect(exactNumbers("514", { ...guest, fallback: { from: "514", to: "438", message: guest.label } })).toBeNull();
  expect(exactNumbers("514", { ...guest, areaCodes: ["514", "438"] })).toBeNull();
  expect(exactNumbers("514", { ...inventory, areaCode: "438" })).toBeNull();
  expect(exactNumbers("514", { ...inventory, numbers: [wrong] })).toBeNull();
  expect(exactNumbers("514", { ...inventory, numbers: [] })).toEqual([]);
  expect(exactNumbers("514", { ...guest, numbers: [
    wrong, sample("+15141550123"), sample("5145550185"), ...inventory.numbers, ...inventory.numbers,
  ] })).toEqual(["+15145550185"]);
});

it("does not replace a newer search when an earlier request resolves last", async () => {
  let finish!: (payload: typeof guest) => void;
  lookup.mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }))
    .mockResolvedValueOnce({ ...guest, areaCodes: ["438"], numbers: [sample("+14385550124")] });
  render(<I18nProvider initial="en"><NumberLookup access="public" /></I18nProvider>);
  const input = screen.getByLabelText("Canadian area code");
  const button = screen.getByRole("button", { name: "Search" });
  for (const value of ["514", "438"]) {
    fireEvent.change(input, { target: { value } });
    fireEvent.click(button);
  }
  expect(await screen.findByText("(438) 555-0124")).toBeVisible();
  await act(async () => finish(guest));
  expect(screen.getByText("(438) 555-0124")).toBeVisible();
  expect(screen.queryByText("(514) 555-0185")).toBeNull();
  expect(lookup.mock.calls).toEqual([["514", "public"], ["438", "public"]]);
});

it("expires inventory locally without making a background request", async () => {
  vi.useFakeTimers();
  lookup.mockResolvedValue(guest);
  render(<I18nProvider initial="en"><NumberLookup access="public" /></I18nProvider>);
  fireEvent.change(screen.getByLabelText("Canadian area code"), { target: { value: "514" } });
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Search" })); });
  expect(screen.getByText("(514) 555-0185")).toBeVisible();
  act(() => { vi.advanceTimersByTime(NUMBER_SEARCH_CACHE_SECONDS * 1000); });
  expect(screen.queryByText("(514) 555-0185")).toBeNull();
  expect(screen.getByRole("alert")).toHaveTextContent("expired");
  expect(lookup).toHaveBeenCalledTimes(1);
});
