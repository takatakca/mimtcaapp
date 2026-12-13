import { render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { I18nProvider } from "../../i18n/I18nProvider";
import { BusinessOverview } from "./Overview";

const state = vi.hoisted(() => ({ canAdmin: false, usage: vi.fn(), calls: vi.fn() }));
vi.mock("../../api/client", () => ({ api: { businessUsage: state.usage, businessCalls: state.calls }, setApiLocale: vi.fn() }));
vi.mock("../../auth/SessionProvider", () => ({ useSession: () => ({ me: { account: { plan: "business" } } }) }));
vi.mock("./shared", () => ({
  useBusiness: () => ({
    id: "company",
    canAdmin: state.canAdmin,
    biz: {
      seats: 1,
      business: { recordingPolicy: { mode: "off", consentPrompt: { fr: "", en: "" }, retentionDays: 30 } },
    },
  }),
}));

beforeEach(() => {
  state.canAdmin = false;
  state.calls.mockReset().mockResolvedValue({ calls: [], nextCursor: null });
  const pool = { used: 2, cap: 100 };
  state.usage.mockReset().mockResolvedValue({
    seats: 1,
    pooled: { outboundMinutes: pool, inboundMinutes: pool, messages: pool, concurrentCalls: { cap: 2 } },
  });
});

it("keeps the member call review without requesting restricted pooled usage", async () => {
  render(<I18nProvider initial="fr"><BusinessOverview /></I18nProvider>);
  expect(await screen.findByLabelText("Activité téléphonique")).toBeVisible();
  expect(state.calls).toHaveBeenCalledWith("company");
  expect(state.usage).not.toHaveBeenCalled();
  expect(screen.queryByText("Utilisation partagée ce mois-ci")).toBeNull();
});

it("loads pooled usage for managers and removes it when the role changes to member", async () => {
  state.canAdmin = true;
  const view = render(<I18nProvider initial="fr"><BusinessOverview /></I18nProvider>);
  expect(await screen.findByText("Jusqu'à 2 appels simultanés.")).toBeVisible();
  expect(state.usage).toHaveBeenCalledWith("company");
  state.canAdmin = false;
  view.rerender(<I18nProvider initial="fr"><BusinessOverview /></I18nProvider>);
  expect(screen.queryByText("Utilisation partagée ce mois-ci")).toBeNull();
  expect(state.usage).toHaveBeenCalledTimes(1);
});
