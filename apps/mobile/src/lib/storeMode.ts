// How the native store builds handle paid plans (pure, unit-tested). Set at build time with STORE_PURCHASES
// (app.config.ts → extra.storePurchases):
// - "iap" (default): plans and "Sans pub" are sold with Apple / Google in-app purchase (services/iap.ts).
// - "companion": nothing is sold in the app (App Review Guideline 3.1.3(f), Play "consumption-only"): no prices,
//   no buy buttons, no text pointing to a website. A plan bought on mimt.ca still shows as active.
// Either way the app never opens Stripe: the web (mimt.ca, app.mimt.ca) keeps Stripe as its own channel.

export type StorePurchasesMode = "iap" | "companion";

export function resolveStoreMode(value: unknown): StorePurchasesMode {
  return value === "companion" ? "companion" : "iap";
}

// Which store a build is for (build time, STORE_TARGET → app.config.ts → extra.storeTarget; the resolution lives in
// app.config.ts because Expo cannot import ./src there).
// - "play" (default): Google Play / sideloaded test APK, with Google services (FCM push, Play Billing, AdMob).
// - "amazon" (Fire tablets, Fire OS) and "huawei" (AppGallery): devices WITHOUT Google services. No FCM, so no push
//   (the app cannot ring when closed: said in the listing), no Play Billing (companion mode, nothing sold in the app),
//   no AdMob. Details: docs/store/AMAZON-HUAWEI.md.
export type StoreTarget = "play" | "amazon" | "huawei";

/** Runtime switch read from `extra`: false only when the build says so (default: ads allowed, as before). */
export function adsAllowed(extra: unknown): boolean {
  return (extra as { adsEnabled?: unknown } | undefined)?.adsEnabled !== false;
}
