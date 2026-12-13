import { NUMBER_SEARCH_CACHE_SECONDS, type MeResponse } from "@mimt/shared";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { coreEndpoints } from "../api/core";
import { ApiClientError } from "../api/errors";
import { createHttpClient } from "../api/http";
import { I18nProvider } from "../i18n/I18nProvider";
import { assignmentIssue, assignmentRefusal, unresolvedLines } from "../lib/numberAssignment";
import { NumberLookup } from "./NumberLookup";

const api = vi.hoisted(() => ({
  me: vi.fn(), securityStatus: vi.fn(), numberAvailability: vi.fn(), numberHold: vi.fn(), claimNumber: vi.fn(),
}));
vi.mock("../api/client", () => ({ api, setApiLocale: vi.fn() }));
const refresh = vi.fn();
const number = "+15145550185";
const line = { id: "line", e164: number, state: "active" as const };
const inventory = { areaCode: "514", numbers: [{ e164: number, locality: null, region: null }] };
const profile: MeResponse = {
  user: { id: "owner", globalUserId: null, locale: "en-CA", displayName: null },
  account: { id: "acct", kind: "consumer", plan: "lock", status: "ACTIVE_MANAGED" },
  e911: { addressRegistered: true, noticeAccepted: true, noticeVersion: "v1" },
  numbers: [], usage: { outboundMinutes: 0, inboundMinutes: 0, messages: 0, periodStart: "2026-01-01" },
};

beforeEach(() => {
  vi.resetAllMocks();
  api.me.mockResolvedValue(profile);
  api.securityStatus.mockResolvedValue({ stepUpPhone: "•••-0185" });
  api.numberAvailability.mockResolvedValue(inventory);
  api.claimNumber.mockResolvedValue(line);
  refresh.mockResolvedValue({ ...profile, numbers: [line] });
});
afterEach(() => {
  vi.useRealTimers();
  unresolvedLines.clear();
  sessionStorage.removeItem("mimt-number-hold");
});

function Account({ initial = profile, lang = "en" }: { initial?: MeResponse; lang?: "en" | "fr" }) {
  const [me, setMe] = useState(initial);
  return <I18nProvider initial={lang}>
    <NumberLookup access="account" assignment={{ me, refreshMe: async () => { setMe(await refresh()); } }} />
  </I18nProvider>;
}
const button = (name: string | RegExp) => screen.getByRole("button", { name });
async function search() {
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "514" } });
  await act(async () => { fireEvent.click(button(/^(Search|Rechercher)$/)); });
}
async function review() {
  await search();
  fireEvent.click(button(/^Review/));
  fireEvent.click(screen.getByRole("checkbox"));
}
async function confirm() {
  await act(async () => { fireEvent.click(button(/^Confirm assignment/)); });
}

it("leaves the signed-in standalone and public pickers read-only, with copy", async () => {
  for (const access of ["public", "account"] as const) {
    const view = render(<I18nProvider initial="en"><NumberLookup access={access} /></I18nProvider>);
    await search();
    expect(button(/^Copy/)).toBeVisible();
    expect(screen.queryByRole("button", { name: /^Review/ })).toBeNull();
    view.unmount();
  }
  expect(api.claimNumber).not.toHaveBeenCalled();
});

it("requires consent for that exact number, checks the latest inventory, posts once and verifies the account", async () => {
  render(<Account />);
  await review();
  expect(screen.getByText(/may incur costs/)).toBeVisible();
  fireEvent.click(button("Cancel"));
  expect(screen.getByRole("combobox")).toHaveFocus();
  fireEvent.click(button("Review (514) 555-0185"));
  const order = button("Confirm assignment of (514) 555-0185");
  expect(order).toBeDisabled();
  fireEvent.click(order);
  expect(api.me).not.toHaveBeenCalled();
  expect(api.claimNumber).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("checkbox"));
  await act(async () => { fireEvent.click(order); fireEvent.click(order); });
  expect(api.numberAvailability.mock.calls).toEqual([["514", "account"], ["514", "account"]]);
  expect(api.securityStatus).toHaveBeenCalledOnce();
  expect(api.claimNumber.mock.calls).toEqual([[number, expect.any(AbortSignal)]]);
  expect(refresh).toHaveBeenCalledOnce();
  expect(screen.getByText("(514) 555-0185 is active on your account.")).toBeVisible();
  expect(unresolvedLines.size).toBe(0);
  await search();
  expect(screen.queryByRole("button", { name: /^Review/ })).toBeNull();
});

it("explains costs in French and invalidates consent on a change of area code", async () => {
  render(<Account lang="fr" />);
  await search();
  fireEvent.click(button("Examiner le 514 555-0185"));
  expect(screen.getByText(/peut entraîner des frais/)).toBeVisible();
  fireEvent.click(screen.getByRole("checkbox"));
  expect(button(/^Confirmer/)).toBeEnabled();
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "438" } });
  expect(screen.queryByRole("checkbox")).toBeNull();
  expect(api.claimNumber).not.toHaveBeenCalled();
});

it("limits assignment to first numbers, an active plan and current 911 prerequisites", () => {
  const { account, e911 } = profile;
  expect(assignmentIssue({ ...profile, account: { ...account, status: "suspended" } })).toBe("account.claim.restricted");
  expect(assignmentIssue({ ...profile, account: { ...account, plan: "free" } })).toBe("account.claim.plan");
  for (const state of ["active", "locked", "porting_in", "grace"] as const) {
    expect(assignmentIssue({ ...profile, numbers: [{ ...line, state }] })).toBe("account.claim.capacity");
  }
  expect(assignmentIssue({ ...profile, e911: { ...e911, addressRegistered: false } })).toBe("account.claim.address");
  expect(assignmentIssue({ ...profile, e911: { ...e911, noticeAccepted: false } })).toBe("account.claim.notice");
});

it.each([
  ["identity", { ...profile, user: { ...profile.user, id: "different" } }],
  ["account", { ...profile, account: { ...profile.account, id: "other" } }],
  ["plan", { ...profile, account: { ...profile.account, plan: "premium" } }],
  ["notice", { ...profile, e911: { ...profile.e911, noticeVersion: "v2" } }],
  ["capacity", { ...profile, numbers: [line] }],
])("blocks a change in %s between search and order", async (_, changed) => {
  api.me.mockResolvedValue(changed);
  render(<Account />);
  await review();
  await confirm();
  expect(screen.getByRole("alert")).toBeVisible();
  expect(api.claimNumber).not.toHaveBeenCalled();
});

it("links incomplete onboarding to 911, and distinguishes empty inventory from an unavailable carrier", async () => {
  const initial = { ...profile, e911: { ...profile.e911, noticeAccepted: false } };
  render(<Account initial={initial} />);
  await search();
  expect(screen.getByRole("link", { name: "9-1-1 address" })).toHaveAttribute("href", "#e911");
  expect(screen.queryByRole("button", { name: /^Review/ })).toBeNull();
  api.numberAvailability.mockResolvedValueOnce({ ...inventory, numbers: [] });
  await search();
  expect(screen.getByText(/No numbers available for area code 514/)).toBeVisible();
  api.numberAvailability.mockRejectedValueOnce(new ApiClientError(503, "carrier_unavailable", "error.server", "offline"));
  await search();
  expect(screen.getByRole("alert")).toHaveTextContent("service is unavailable");
  expect(api.claimNumber).not.toHaveBeenCalled();
});

it("blocks open reservations, unconfirmed phones, and numbers no longer available", async () => {
  render(<Account />);
  sessionStorage.setItem("mimt-number-hold", JSON.stringify({ id: "held", token: "test", plan: "lock" }));
  api.numberHold.mockResolvedValueOnce({ id: "held", status: "held" }).mockResolvedValue({ id: "held", status: "expired" });
  await review();
  await confirm();
  expect(screen.getByRole("alert")).toHaveTextContent("reservation");
  api.securityStatus.mockResolvedValueOnce({ stepUpPhone: null });
  await review();
  await confirm();
  expect(screen.getByRole("alert")).toHaveTextContent("phone verification");
  await review();
  api.numberAvailability.mockResolvedValueOnce({ ...inventory, numbers: [] });
  await confirm();
  expect(screen.getByRole("alert")).toHaveTextContent("just taken");
  expect(api.claimNumber).not.toHaveBeenCalled();
});

it("never orders after expiry or after navigating away during eligibility checks", async () => {
  vi.useFakeTimers();
  const view = render(<Account />);
  await review();
  act(() => { vi.advanceTimersByTime(NUMBER_SEARCH_CACHE_SECONDS * 1000); });
  expect(screen.getByRole("alert")).toHaveTextContent("expired");
  await review();
  let finish!: (value: MeResponse) => void;
  api.me.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
  await confirm();
  view.unmount();
  await act(async () => finish(profile));
  expect(api.claimNumber).not.toHaveBeenCalled();
});

it("reports definite carrier refusals and only allows a new search", async () => {
  const rejected = (code: string) => new ApiClientError(403, code, "error.network", "fixture");
  expect(assignmentRefusal(rejected("e911_address_required"))).toBe("account.claim.address");
  expect(assignmentRefusal(rejected("e911_ack_required"))).toBe("account.claim.notice");
  expect(assignmentRefusal(rejected("verification_required"))).toBe("account.claim.phone");
  api.claimNumber.mockRejectedValue(rejected("number_limit_reached"));
  render(<Account />);
  await review();
  await confirm();
  expect(screen.getByRole("alert")).toHaveTextContent("limit");
  expect(button("Search")).toBeEnabled();
  expect(refresh).not.toHaveBeenCalled();
});

it("requires the refreshed active line with the same ID and number, even across navigation", async () => {
  refresh.mockResolvedValueOnce({ ...profile, numbers: [{ ...line, id: "different" }] })
    .mockResolvedValueOnce({ ...profile, numbers: [{ ...line, state: "locked" }] })
    .mockResolvedValueOnce({ ...profile, numbers: [{ ...line, e164: "+15145550186" }] })
    .mockRejectedValueOnce(new Error("offline"));
  const view = render(<Account />);
  await review();
  await confirm();
  expect(screen.getByRole("alert")).toHaveTextContent("unconfirmed");
  view.unmount();
  render(<Account />);
  for (let i = 0; i < 4; i++) {
    expect(screen.getByRole("alert")).toHaveTextContent("unconfirmed");
    expect(button("Search")).toBeDisabled();
    await act(async () => { fireEvent.click(button("Check account without ordering")); });
  }
  expect(screen.getByText(/is active on your account/)).toBeVisible();
  expect(api.claimNumber).toHaveBeenCalledOnce();
});

it.each(["offline", "server", "wrong number", "inactive", "missing ID"])("avoids false success on %s", async (failure) => {
  if (failure === "offline") api.claimNumber.mockRejectedValueOnce(new Error("offline"));
  if (failure === "server") api.claimNumber.mockRejectedValueOnce(new ApiClientError(500, null, "error.server", "server"));
  if (failure === "wrong number") api.claimNumber.mockResolvedValueOnce({ ...line, e164: "+15145550186" });
  if (failure === "inactive") api.claimNumber.mockResolvedValueOnce({ ...line, state: "grace" });
  if (failure === "missing ID") api.claimNumber.mockResolvedValueOnce({ ...line, id: "" });
  render(<Account />);
  await review();
  await confirm();
  expect(screen.getByRole("alert")).toHaveTextContent("unconfirmed");
  expect(button("Search")).toBeDisabled();
  expect(api.claimNumber).toHaveBeenCalledOnce();
});

it("treats a timed-out order as unknown, aborts the client request, and checks without replay", async () => {
  vi.useFakeTimers();
  api.claimNumber.mockReturnValue(new Promise(() => {}));
  render(<Account />);
  await review();
  await confirm();
  expect(screen.getByRole("combobox")).toBeDisabled();
  await act(async () => { await vi.advanceTimersByTimeAsync(30_000); });
  expect(api.claimNumber.mock.calls[0]?.[1].aborted).toBe(true);
  expect(screen.getByRole("alert")).toHaveTextContent("unconfirmed");
  await act(async () => { fireEvent.click(button("Check account without ordering")); });
  expect(screen.getByText(/is active on your account/)).toBeVisible();
  expect(api.claimNumber).toHaveBeenCalledOnce();
});

it("never issues an anonymous order when the session is unavailable", async () => {
  const fetch = vi.fn();
  const http = createHttpClient({
    baseUrl: "https://unit.invalid", appVersion: "test", fetch,
    store: { access: () => null, refreshToken: () => null, set: vi.fn(), clear: vi.fn() },
  });
  await expect(coreEndpoints(http.request).claimNumber(number, new AbortController().signal))
    .rejects.toMatchObject({ status: 401 });
  expect(fetch).not.toHaveBeenCalled();
});

it("never replays a 401 or redirects the carrier order, and rejects non-Canadian numbers locally", async () => {
  const fetch = vi.fn().mockResolvedValue(new Response("{}", { status: 401 }));
  const http = createHttpClient({
    baseUrl: "https://unit.invalid", appVersion: "test", fetch,
    store: {
      access: () => ({ token: "test", expiresAt: Date.now() + 999_999 }),
      refreshToken: () => "fixture", set: vi.fn(), clear: vi.fn(),
    },
  });
  const endpoints = coreEndpoints(http.request);
  const signal = new AbortController().signal;
  await expect(endpoints.claimNumber("+12125550185", signal)).rejects.toThrow(RangeError);
  expect(fetch).not.toHaveBeenCalled();
  await expect(endpoints.claimNumber(number, signal)).rejects.toMatchObject({ status: 401 });
  expect(fetch).toHaveBeenCalledOnce();
  expect(fetch).toHaveBeenCalledWith("https://unit.invalid/v1/numbers/claim", expect.objectContaining({
    body: JSON.stringify({ e164: number }), method: "POST", redirect: "error", signal,
  }));
});
