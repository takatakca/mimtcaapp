// <AdsProvider>: reads the "ads_personalised" consent first, then loads AdSense with the right npa flag;
// never loads for ad-free accounts; a failed consent read means non-personalised ads.
import { MemoryRouter } from "react-router";
import { render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const consents = vi.fn();
let account: { plan: string; addOns?: string[] } = { plan: "free" };

vi.mock("../api/client", () => ({ api: { consents: () => consents() } }));
vi.mock("../auth/SessionProvider", () => ({ useSession: () => ({ me: { account } }) }));
vi.mock("../phone/PhoneProvider", () => ({ usePhone: () => ({ state: { status: "idle" } }) }));
vi.mock("../env", () => ({ env: { mock: false, adsense: {} } }));

vi.mock("../i18n/I18nProvider", () => ({ useI18n: () => ({ lang: "fr", t: (key: string) => key }) }));

const { AdsProvider, AdSlot } = await import("./Ads");
const { adSenseConfig, ADSENSE_SCRIPT_ID } = await import("./adsense");
const CONFIG = adSenseConfig({ client: "ca-pub-0123456789012345", slotBanner: "1234567890" });
const npa = () => (window as unknown as { adsbygoogle?: { requestNonPersonalizedAds?: number } }).adsbygoogle?.requestNonPersonalizedAds;
const script = () => document.getElementById(ADSENSE_SCRIPT_ID);

function renderAds(config = CONFIG, path = "/messages") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AdsProvider config={config}><AdSlot placement="banner" /></AdsProvider>
    </MemoryRouter>,
  );
}

afterEach(() => {
  script()?.remove();
  delete (window as unknown as { adsbygoogle?: unknown }).adsbygoogle;
  consents.mockReset();
  account = { plan: "free" };
});

describe("AdsProvider", () => {
  it("never queues an ad while the consent read is pending", () => {
    consents.mockReturnValue(new Promise(() => {}));
    const { container } = renderAds();
    expect(container.querySelector("ins")).toBeNull();
    expect(script()).toBeNull();
    expect((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle).toBeUndefined();
  });

  it("keeps the loader off account pages even for an eligible plan", async () => {
    consents.mockResolvedValue({ consents: [] });
    const { container } = renderAds(CONFIG, "/compte");
    await waitFor(() => expect(consents).toHaveBeenCalled());
    expect(container.querySelector("ins")).toBeNull();
    expect(script()).toBeNull();
  });

  it("loads AdSense with personalised ads (npa = 0) only after ads_personalised was granted", async () => {
    consents.mockResolvedValue({ consents: [{ kind: "ads_personalised", granted: true }] });
    renderAds();
    await waitFor(() => expect(script()).not.toBeNull());
    expect(npa()).toBe(0);
  });

  it("requests non-personalised ads (npa = 1) without the consent, after a withdrawal, or when the read fails", async () => {
    for (const answer of [
      () => Promise.resolve({ consents: [] }),
      () => Promise.resolve({ consents: [{ kind: "ads_personalised", granted: false }] }),
      () => Promise.reject(new Error("offline")),
    ]) {
      consents.mockImplementationOnce(answer);
      const { unmount } = renderAds();
      await waitFor(() => expect(script()).not.toBeNull());
      expect(npa()).toBe(1);
      unmount();
      script()?.remove();
    }
  });

  it("never loads AdSense for Premium, the « Sans pub » add-on, or without AdSense ids", async () => {
    consents.mockResolvedValue({ consents: [] });
    for (const [acc, config] of [
      [{ plan: "premium" }, CONFIG],
      [{ plan: "free", addOns: ["no_ads"] }, CONFIG],
      [{ plan: "free" }, null],
    ] as const) {
      account = acc as typeof account;
      const { unmount } = renderAds(config);
      await new Promise((r) => setTimeout(r, 20));
      expect(script()).toBeNull();
      unmount();
    }
    expect(consents).not.toHaveBeenCalled();
  });
});
