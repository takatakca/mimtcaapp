import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Outlet, Route, Routes } from "react-router";
import { afterEach, expect, it, vi } from "vitest";
import { I18nProvider } from "../i18n/I18nProvider";
import { NumberCheckout } from "./NumberCheckout";
import { Numbers } from "./business/Numbers";

const mocks = vi.hoisted(() => ({
  hold: vi.fn(), numberHold: vi.fn(), checkout: vi.fn(), numberAvailability: vi.fn(),
}));
vi.mock("../api/client", () => ({
  setApiLocale: vi.fn(),
  api: {
    ...mocks,
    dids: async () => ({ routes: [] }), extensions: async () => ({ extensions: [] }),
    ringGroups: async () => ({ ringGroups: [] }), ivrMenus: async () => ({ menus: [] }),
  },
}));
vi.mock("../lib/numberHold", () => ({
  takeHoldFromHash: mocks.hold, pendingHold: () => null, clearPendingHold: vi.fn(),
}));
vi.mock("../auth/SessionProvider", () => ({
  useSession: () => ({
    status: "signedIn", businesses: [],
    me: { account: { id: "a", plan: "free" }, e911: { addressRegistered: true, noticeAccepted: true } },
  }),
}));
vi.mock("./Account", () => ({ E911Section: () => null }));

afterEach(() => {
  expect(mocks.checkout).not.toHaveBeenCalled();
  expect(mocks.numberAvailability).not.toHaveBeenCalled();
  vi.clearAllMocks();
});

function checkout(plan: string, status: string, lang: "fr" | "en") {
  mocks.hold.mockReturnValue({ id: "held", token: "test-token", plan });
  mocks.numberHold.mockResolvedValue({
    id: "held", e164: "+15145550102", status,
    expiresAt: new Date(Date.now() + (status === "held" ? 60000 : -60000)).toISOString(),
  });
  return render(<MemoryRouter><I18nProvider initial={lang}><NumberCheckout /></I18nProvider></MemoryRouter>);
}

it.each([
  ["business", "fr", "https://mimt.ca/affaires/#numero-affaires"],
  ["business", "en", "https://mimt.ca/en/business/#numero-affaires"],
  ["lock", "fr", "https://mimt.ca/#numero"],
  ["premium", "en", "https://mimt.ca/en/?plan=premium#numero"],
  ["business_pro", "fr", "https://mimt.ca/affaires/?plan=business_pro#numero-affaires"],
] as const)("routes expired %s holds to the %s picker", async (plan, lang, href) => {
  checkout(plan, "expired", lang);
  expect(await screen.findByRole("link")).toHaveAttribute("href", href);
  expect(screen.getByRole("combobox")).toBeVisible();
});

it.each(["lock", "premium", "business", "business_pro"])("preselects %s and preserves both plans in its family", async (plan) => {
  const { container } = checkout(plan, "held", "fr");
  await screen.findByRole("heading", { name: "514 555-0102" });
  const choices = [...container.querySelectorAll<HTMLInputElement>('input[name="plan"]')];
  expect(choices.map((node) => node.value)).toEqual(plan.startsWith("business") ? ["business", "business_pro"] : ["lock", "premium"]);
  expect(choices.filter((node) => node.checked).map((node) => node.value)).toEqual([plan]);
});

it("keeps both business plans available after selecting Business Pro without opening checkout", async () => {
  const { container } = checkout("business", "held", "en");
  await screen.findByRole("heading", { name: "(514) 555-0102" });
  const choices = () => [...container.querySelectorAll<HTMLInputElement>('input[name="plan"]')];
  expect(choices().map((node) => node.value)).toEqual(["business", "business_pro"]);
  fireEvent.click(choices()[1]!);
  expect(choices().map((node) => node.value)).toEqual(["business", "business_pro"]);
  expect(choices()[1]).toBeChecked();
  expect(screen.queryByRole("combobox")).toBeNull();
});

it.each([true, false])("respects business admin access (%s)", async (canAdmin) => {
  const context = { id: "office", canAdmin, biz: { business: { id: "office" } } };
  render(
    <MemoryRouter><I18nProvider initial="en">
      <Routes><Route element={<Outlet context={context} />}><Route index element={<Numbers />} /></Route></Routes>
    </I18nProvider></MemoryRouter>,
  );
  await screen.findByText(/no numbers|no phone numbers|no business numbers/i);
  expect(!!screen.queryByLabelText("Canadian area code")).toBe(canAdmin);
});
