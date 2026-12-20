// Push-token acquisition per store (pure and unit-tested; the React Native glue is in services/push.ts).
//
//   play   -> fcm  (Android with Google services; expo-notifications' native FCM token, as before)
//   ios    -> apns (as before)
//   amazon -> adm  (Amazon Device Messaging, Fire tablets)
//   huawei -> hms  (Huawei Push Kit, AppGallery)
//
// ADM/HMS Kotlin adapter sources and an Expo preparation plugin now exist under native-push/ and plugins/.
// They are still staged: app.config.ts does not reference the plugin, so the generated app does not register either
// NativeModule. Provider SDK/configuration, the ADM callback service, HMS message-to-UI bridge and real-device tests
// remain required; see docs/store/AMAZON-HUAWEI.md § « Notifications natives ». Until those pieces are integrated,
// `getNonGoogleToken` returns null and the app does not register: no crash, no fake token. Twilio's own call invite
// is NOT available on these stores; the server's « Appel entrant » alert is not a Voice invitation.
import type { StoreTarget } from "./storeMode";

export type PushProvider = "fcm" | "apns" | "hms" | "adm";

/** What the (future) native module must expose. Names are the contract the native step has to implement. */
export interface NativePushModule {
  getToken(): Promise<string | null | undefined>;
}

export const NATIVE_PUSH_MODULE_NAMES = { hms: "MimtHmsPush", adm: "MimtAdmPush" } as const;

/** Build-time store target from app.config.ts extra; anything unknown is "play" (the historical default). */
export function storeTargetFrom(extra: unknown): StoreTarget {
  const v = (extra as { storeTarget?: unknown } | undefined)?.storeTarget;
  return v === "amazon" || v === "huawei" ? v : "play";
}

/** Which push service this build/platform uses. iOS is always apns, whatever the store target. */
export function pushProviderFor(os: string, target: StoreTarget): PushProvider {
  if (os === "ios") return "apns";
  if (target === "amazon") return "adm";
  if (target === "huawei") return "hms";
  return "fcm";
}

/** True for the providers whose token must come from our own native module instead of expo-notifications. */
export function isNonGoogleProvider(p: PushProvider): p is "hms" | "adm" {
  return p === "hms" || p === "adm";
}

/**
 * The device token from the native module, or null when the module is not installed, the device has no token yet, the
 * module throws, or it takes longer than `timeoutMs` (a hung SDK must not block sign-in).
 */
export async function getNonGoogleToken(
  provider: "hms" | "adm",
  lookup: (name: string) => unknown,
  timeoutMs = 8000,
): Promise<string | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const mod = lookup(NATIVE_PUSH_MODULE_NAMES[provider]) as Partial<NativePushModule> | null | undefined;
    if (!mod || typeof mod.getToken !== "function") return null;
    const token = await Promise.race([
      mod.getToken(),
      new Promise<null>((resolve) => { timer = setTimeout(() => resolve(null), timeoutMs); }),
    ]);
    // Same shape the API accepts: printable ASCII, 8..4096.
    return typeof token === "string" && /^[\x21-\x7e]{8,4096}$/.test(token) ? token : null;
  } catch {
    return null;
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}
