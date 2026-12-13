// Law 25 ad consent on mimt.ca: one stored choice, read by the head script (lib/root-layout) and the banner.

export const CONSENT_KEY = "mimt-ads-consent";
/** Fired (on window) by the footer link to reopen the banner. */
export const CONSENT_OPEN_EVENT = "mimt:consent-open";

export type ConsentChoice = "granted" | "denied";

type AdsWindow = Window & { __mimtMeasurementAllowed?: boolean; gtag?: (...args: unknown[]) => void; adsbygoogle?: { requestNonPersonalizedAds?: number }; __mimtLoadConsentTags?: () => void };

/** Tells Google about a choice: Consent Mode v2 update plus AdSense's non-personalised flag. */
export function applyConsent(choice: ConsentChoice, w: AdsWindow = window): void {
  // Stop collecting before telling already loaded tags about a withdrawal.
  w.__mimtMeasurementAllowed = choice === "granted";
  w.gtag?.("consent", "update", { ad_storage: choice, ad_user_data: choice, ad_personalization: choice, analytics_storage: choice });
  w.adsbygoogle = w.adsbygoogle || ([] as unknown as { requestNonPersonalizedAds?: number });
  w.adsbygoogle.requestNonPersonalizedAds = choice === "granted" ? 0 : 1;
  if (choice === "granted") w.__mimtLoadConsentTags?.();
}
