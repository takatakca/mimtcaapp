import type { CallStatus } from "../services/call";

/** Default to no ads when the screen loses focus or a call is underway. */
export function showMobileAds(status: CallStatus, focused: boolean) {
  return focused && (status === "idle" || status === "ended" || status === "failed");
}
