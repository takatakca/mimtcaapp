import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { I18nProvider } from "../i18n/I18nProvider";
import { pendingHold } from "../lib/numberHold";
import { BillingResult } from "./BillingResult";

const mocks = vi.hoisted(() => ({ numberHold: vi.fn(), refreshMe: vi.fn() }));
vi.mock("../api/client", () => ({ setApiLocale: vi.fn(), api: { numberHold: mocks.numberHold } }));
const selected = "+15145550102";
const previous = "+15145550101";
const selection = { id: "selection", token: "fixture", plan: "lock" };
const converted = { id: selection.id, status: "converted", e164: selected };
const numbers: Array<{ e164: string; state: string }> = [];
vi.mock("../auth/SessionProvider", () => ({
  useSession: () => ({
    me: { account: { id: "account", plan: "lock" }, numbers },
    businesses: [],
    refreshMe: mocks.refreshMe,
  }),
}));

beforeEach(() => {
  sessionStorage.setItem("mimt-number-hold", JSON.stringify(selection));
  numbers.splice(0, numbers.length, { e164: previous, state: "active" });
  mocks.numberHold.mockResolvedValue(converted);
  mocks.refreshMe.mockResolvedValue(undefined);
});
afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
  sessionStorage.removeItem("mimt-number-hold");
});

function view(outcome: "success" | "cancel" = "success", initial: "fr" | "en" = "en") {
  return render(<MemoryRouter><I18nProvider initial={initial}><BillingResult outcome={outcome} /></I18nProvider></MemoryRouter>);
}

it("preserves the selection on cancel even with a pre-existing active line", () => {
  view("cancel");
  expect(screen.getByRole("link")).toHaveAttribute("href", "/numero");
  expect(mocks.numberHold).not.toHaveBeenCalled();
  expect(pendingHold()).toEqual(selection);
});

it("never treats the return URL as a receipt", () => {
  sessionStorage.removeItem("mimt-number-hold");
  view();
  expect(screen.queryByText(/payment received|plan is up to date|number is active/i)).toBeNull();
  expect(screen.getByRole("link", { name: "Check my account" })).toHaveAttribute("href", "/compte#forfait");
  expect(mocks.numberHold).not.toHaveBeenCalled();
});

it("waits for conversion and an exact account line, then stops polling", async () => {
  vi.useFakeTimers();
  mocks.numberHold.mockResolvedValueOnce({ ...converted, status: "checkout" }).mockResolvedValueOnce({ ...converted, status: "checkout" });
  view("success", "fr");
  await act(async () => { await vi.advanceTimersByTimeAsync(3000); });
  expect(mocks.numberHold).toHaveBeenCalledWith(selection.id, selection.token);
  expect(mocks.refreshMe).not.toHaveBeenCalled();
  expect(screen.queryByText(/est actif/)).toBeNull();
  expect(pendingHold()).toEqual(selection);
  mocks.refreshMe.mockImplementationOnce(async () => { numbers.push({ e164: selected, state: "locked" }); });
  await act(async () => { await vi.advanceTimersByTimeAsync(3000); });
  expect(mocks.refreshMe).toHaveBeenCalledTimes(1);
  expect(screen.getByText("514 555-0102")).toBeVisible();
  expect(pendingHold()).toBeNull();
  await act(async () => { await vi.advanceTimersByTimeAsync(60_000); });
  expect(mocks.numberHold).toHaveBeenCalledTimes(3);
});

it("does not substitute the first account line for a converted hold", async () => {
  vi.useFakeTimers();
  view();
  await act(async () => { await vi.advanceTimersByTimeAsync(60_000); });
  expect(screen.getByText(/not been confirmed/)).toBeVisible();
  expect(pendingHold()).toEqual(selection);
  expect(mocks.refreshMe).toHaveBeenCalled();
});

it("does not confirm an unconverted number even if it appears in the account", async () => {
  vi.useFakeTimers();
  numbers.push({ e164: selected, state: "active" });
  mocks.numberHold.mockResolvedValue({ ...converted, status: "checkout" });
  view();
  await act(async () => { await vi.advanceTimersByTimeAsync(60_000); });
  expect(screen.getByText(/not been confirmed/)).toBeVisible();
  expect(pendingHold()).toEqual(selection);
  expect(mocks.refreshMe).not.toHaveBeenCalled();
});

it("exposes a read-only retry on a network error without clearing a newer hold", async () => {
  mocks.numberHold.mockRejectedValueOnce(new Error("offline"));
  numbers.push({ e164: selected, state: "active" });
  view();
  const retry = await screen.findByRole("button", { name: "Try again" });
  expect(pendingHold()).toEqual(selection);
  const next = { ...selection, id: "another" };
  sessionStorage.setItem("mimt-number-hold", JSON.stringify(next));
  fireEvent.click(retry);
  expect(await screen.findByText("(514) 555-0102")).toBeVisible();
  expect(pendingHold()).toEqual(next);
});

it.each(["failed", "expired", "released"])("does not count a %s reservation as confirmed", async (status) => {
  mocks.numberHold.mockResolvedValue({ ...converted, status });
  view();
  expect(await screen.findByText(/hold ended/)).toBeVisible();
  expect(mocks.refreshMe).not.toHaveBeenCalled();
  expect(pendingHold()).toEqual(selection);
});

it("rejects a mismatched response and a failed account refresh", async () => {
  numbers.push({ e164: selected, state: "active" });
  mocks.numberHold.mockResolvedValueOnce({ ...converted, id: "wrong" });
  mocks.refreshMe.mockRejectedValueOnce(new Error("offline"));
  view();
  fireEvent.click(await screen.findByRole("button", { name: "Try again" }));
  expect(await screen.findByText(/couldn’t check/)).toBeVisible();
  expect(mocks.refreshMe).toHaveBeenCalledTimes(1);
  expect(pendingHold()).toEqual(selection);
});
