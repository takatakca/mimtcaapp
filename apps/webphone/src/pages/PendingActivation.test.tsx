import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { coreEndpoints } from "../api/core";
import { I18nProvider } from "../i18n/I18nProvider";
import { pendingHold } from "../lib/numberHold";
import { BillingResult } from "./BillingResult";
import { NumberCheckout } from "./NumberCheckout";
import { Security } from "./Security";

const mocks = vi.hoisted(() => ({
  api: {
    numberHold: vi.fn(), securityStatus: vi.fn(), me: vi.fn(), checkout: vi.fn(),
    otpStart: vi.fn(), otpVerify: vi.fn(), stepUpSmsStart: vi.fn(), claimNumber: vi.fn(),
    sessions: vi.fn(), passkeys: vi.fn(),
  },
  refreshMe: vi.fn(),
}));
vi.mock("../api/client", () => ({ setApiLocale: vi.fn(), api: mocks.api }));
vi.mock("../auth/SessionProvider", () => ({
  useSession: () => ({ me, businesses: [], status: "signedIn", refreshMe: mocks.refreshMe }),
}));
vi.mock("./Account", () => ({ E911Section: () => null }));
vi.mock("../lib/passkeys", () => ({ passkeysSupported: () => true }));
const { api } = mocks;
const selection = { id: "selection", token: "fixture-only", plan: "lock" };
const pending = { id: selection.id, status: "checkout", e164: "+15145550102", expiresAt: "2099-01-01T00:00:00Z" };
const phone = { stepUpPhone: "•••-•••-0123", passkeys: 0, passkeysEnabled: true };
const me = {
  user: { id: "user" }, account: { id: "account", plan: "lock" },
  e911: { addressRegistered: true, noticeAccepted: true },
  numbers: [] as Array<{ state: string; e164: string }>,
};

function view(path = "/billing/success", lang: "en" | "fr" = "en") {
  return render(<MemoryRouter initialEntries={[path]}>
    <I18nProvider initial={lang}>
      <Routes>
        <Route path="/billing/success" element={<BillingResult outcome="success" />} />
        <Route path="/compte/securite" element={<Security />} />
        <Route path="/numero" element={<NumberCheckout />} />
      </Routes>
    </I18nProvider>
  </MemoryRouter>);
}
beforeEach(() => {
  vi.resetAllMocks();
  sessionStorage.setItem("mimt-number-hold", JSON.stringify(selection));
  me.numbers.length = 0;
  api.numberHold.mockResolvedValue(pending);
  api.me.mockResolvedValue(me);
  api.securityStatus.mockResolvedValue(phone);
  api.passkeys.mockResolvedValue({ passkeys: [] });
  api.sessions.mockResolvedValue({ sessions: [] });
});
afterEach(() => {
  vi.useRealTimers();
  sessionStorage.removeItem("mimt-number-hold");
  expect(api.otpStart).not.toHaveBeenCalled();
  expect(api.otpVerify).not.toHaveBeenCalled();
  expect(api.stepUpSmsStart).not.toHaveBeenCalled();
  expect(api.claimNumber).not.toHaveBeenCalled();
});

it("checks an unconfirmed phone on demand without a code, payment assertion, or redirect to sign-in", async () => {
  api.securityStatus.mockResolvedValueOnce({ ...phone, stepUpPhone: null });
  view("/billing/success?session_id=fixture");
  expect(await screen.findByText(/Phone verification may be needed/)).toBeVisible();
  expect(screen.getByText(/payment result is unknown/)).toBeVisible();
  expect(screen.queryByRole("link", { name: /passkeys/i })).toBeNull();
  expect(screen.queryByText(/payment received|number is active/i)).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: /Recheck phone status/ }));
  expect(await screen.findByText(/This account has a verified phone/)).toBeVisible();
  expect(api.securityStatus).toHaveBeenCalledTimes(2);
  expect(api.me).toHaveBeenCalledTimes(2);
  expect(document.body.textContent).not.toContain("0123");
  expect(document.body.innerHTML).not.toContain(selection.token);
  expect(api.checkout).not.toHaveBeenCalled();
});

it("returns to the same hold from passkey settings, without starting checkout", async () => {
  view("/numero", "fr");
  fireEvent.click(await screen.findByRole("link", { name: "Vérifier l’activation sans payer" }));
  expect(await screen.findByText(/Un téléphone est vérifié/)).toBeVisible();
  fireEvent.click(screen.getByRole("link", { name: "Gérer les clés d’accès" }));
  const back = await screen.findByRole("link", { name: "Revenir au suivi de l’activation" });
  expect(back).toHaveAttribute("href", "/billing/success");
  api.securityStatus.mockResolvedValue({ ...phone, passkeys: 1 });
  fireEvent.click(back);
  expect(await screen.findByText(/Une clé d’accès est enregistrée/)).toBeVisible();
  expect(screen.queryByText(/numéro est actif/)).toBeNull();
  expect(pendingHold()).toEqual(selection);
  expect(api.checkout).not.toHaveBeenCalled();
});

it.each(["account", "identity", "offline"])("does not use the phone signal when checking fails on %s", async (kind) => {
  if (kind === "account") api.me.mockResolvedValue({ ...me, account: { ...me.account, id: "other" } });
  if (kind === "identity") api.me.mockResolvedValue({ ...me, user: { id: "other" } });
  if (kind === "offline") api.securityStatus.mockRejectedValue(new Error("offline"));
  view();
  expect(await screen.findByRole("alert")).toHaveTextContent(/couldn’t check/);
  expect(screen.queryByText(/has a verified phone/)).toBeNull();
  expect(screen.queryByRole("link", { name: /passkeys/i })).toBeNull();
  expect(api.checkout).not.toHaveBeenCalled();
  expect(pendingHold()).toEqual(selection);
});

it("checks security only once while polling, and requires a converted reservation and an active account line", async () => {
  vi.useFakeTimers();
  view();
  await act(async () => { await vi.advanceTimersByTimeAsync(12_000); });
  expect(api.numberHold).toHaveBeenCalledTimes(5);
  expect(api.securityStatus).toHaveBeenCalledOnce();
  expect(mocks.refreshMe).not.toHaveBeenCalled();
  api.numberHold.mockResolvedValue({ ...pending, status: "converted" });
  mocks.refreshMe.mockImplementation(async () => { me.numbers.push({ e164: pending.e164, state: "active" }); });
  await act(async () => { await vi.advanceTimersByTimeAsync(3_000); });
  expect(screen.getByText("(514) 555-0102")).toBeVisible();
  expect(screen.queryByText(/phone status/i)).toBeNull();
  expect(pendingHold()).toBeNull();
  expect(api.checkout).not.toHaveBeenCalled();
});

it("bounds a stalled security check independently of the hold status", async () => {
  vi.useFakeTimers();
  api.securityStatus.mockReturnValue(new Promise(() => {}));
  await act(async () => { view(); });
  expect(api.securityStatus).toHaveBeenCalledOnce();
  await act(async () => { await vi.advanceTimersByTimeAsync(12_100); });
  expect(screen.getByRole("alert")).toHaveTextContent(/couldn’t check/);
  expect(screen.getByRole("button", { name: /Recheck phone/ })).toBeEnabled();
  expect(api.checkout).not.toHaveBeenCalled();
});

it.each(["converted", "checkout", "failed", "unreachable"])("shows only activation status and help for %s", async (status) => {
  if (status === "unreachable") api.numberHold.mockRejectedValue(new Error("offline"));
  else api.numberHold.mockResolvedValue({ ...pending, status });
  view("/numero");
  expect(await screen.findByRole("link", { name: /Check activation without paying/ })).toHaveAttribute("href", "/billing/success");
  expect(screen.queryByRole("button", { name: /pay and activate/i })).toBeNull();
  expect(screen.queryByText(/already active/)).toBeNull();
  expect(api.checkout).not.toHaveBeenCalled();
});

it("rechecks a held number before checkout, stopping if checkout has since opened", async () => {
  api.numberHold.mockResolvedValueOnce({ ...pending, status: "held" });
  view("/numero");
  const pay = await screen.findByRole("button", { name: /pay and activate/i });
  await act(async () => { fireEvent.click(pay); fireEvent.click(pay); });
  expect(screen.getByRole("link", { name: /Check activation without paying/ })).toBeVisible();
  expect(api.numberHold).toHaveBeenCalledTimes(2);
  expect(api.checkout).not.toHaveBeenCalled();
});

it("uses the no-replay contract for a held number and blocks a duplicate if creating checkout fails", async () => {
  const request = vi.fn().mockResolvedValue({});
  await coreEndpoints(request).checkout({ plan: "lock", numberHold: { id: selection.id, token: selection.token } });
  expect(request).toHaveBeenCalledWith("POST", "/v1/billing/checkout", expect.objectContaining({ noRetry: true }));
  api.numberHold.mockResolvedValue({ ...pending, status: "held" });
  api.checkout.mockRejectedValue(new Error("offline"));
  view("/numero");
  const pay = await screen.findByRole("button", { name: /pay and activate/i });
  await act(async () => { fireEvent.click(pay); fireEvent.click(pay); });
  expect(screen.queryByRole("button", { name: /pay and activate/i })).toBeNull();
  expect(api.checkout).toHaveBeenCalledOnce();
});


it("does not accept a different number returned for the same hold", async () => {
  vi.useFakeTimers();
  const other = "+15145550109";
  api.numberHold.mockResolvedValueOnce(pending).mockResolvedValue({ ...pending, status: "converted", e164: other });
  me.numbers.push({ e164: other, state: "active" });
  await act(async () => { view(); });
  await act(async () => { await vi.advanceTimersByTimeAsync(3_000); });
  expect(screen.getByText(/couldn’t check your number/)).toBeVisible();
  expect(screen.queryByText(/your number is active/i)).toBeNull();
  expect(mocks.refreshMe).not.toHaveBeenCalled();
  expect(pendingHold()).toEqual(selection);
});

it("does not create a checkout if the current tab switched to a different reservation", async () => {
  api.numberHold.mockResolvedValue({ ...pending, status: "held" });
  view("/numero");
  const pay = await screen.findByRole("button", { name: /pay and activate/i });
  const other = { ...selection, id: "another" };
  sessionStorage.setItem("mimt-number-hold", JSON.stringify(other));
  await act(async () => { fireEvent.click(pay); });
  expect(screen.getByRole("alert")).toBeVisible();
  expect(api.checkout).not.toHaveBeenCalled();
  expect(pendingHold()).toEqual(other);
});
