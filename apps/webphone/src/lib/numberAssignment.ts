import { PLANS, type MeResponse } from "@mimt/shared";
import { api } from "../api/client";
import { ApiClientError, toErrorKey } from "../api/errors";
import type { TKey } from "../i18n/core";
import { exactNumbers } from "./numberArea";
import { pendingHold } from "./numberHold";

export interface AssignmentAccount {
  me: MeResponse;
  refreshMe: () => Promise<void>;
}

/** Same first-line onboarding boundary as mobile. /me returns held lines, not extra-line entitlement counts. */
export function assignmentIssue(me: MeResponse): TKey | null {
  if (!me.user?.id || !me.account?.id || !Array.isArray(me.numbers)
    || !["ACTIVE_INDEPENDENT", "ACTIVE_MANAGED", "active"].includes(me.account.status)) {
    return "account.claim.restricted";
  }
  if (!PLANS[me.account.plan]?.caps?.hasNumber) return "account.claim.plan";
  if (me.numbers.length) return "account.claim.capacity";
  if (me.e911?.addressRegistered !== true) return "account.claim.address";
  if (me.e911.noticeAccepted !== true || !me.e911.noticeVersion) return "account.claim.notice";
  return null;
}

export function sameAssignmentAccount(a: MeResponse, b: MeResponse) {
  return a.account.id === b.account.id && a.user.id === b.user.id && a.account.plan === b.account.plan
    && a.account.kind === b.account.kind && a.account.status === b.account.status
    && a.e911.noticeVersion === b.e911.noticeVersion;
}

/** Read-only checks after confirmation. Never treat public results, an old profile or a paid hold as permission. */
export async function checkSelection(me: MeResponse, code: string, number: string): Promise<TKey | null> {
  const hold = pendingHold();
  if (hold) {
    const info = await api.numberHold(hold.id, hold.token);
    if (info.id !== hold.id || !["expired", "released", "failed"].includes(info.status)) return "account.claim.hold";
  }
  const [profile, security] = await Promise.all([api.me(), api.securityStatus()]);
  if (!sameAssignmentAccount(me, profile)) return "account.claim.changed";
  const issue = assignmentIssue(profile);
  if (issue) return issue;
  // The service exposes a masked step-up phone only for a verified phone. Never send an OTP here.
  if (!security.stepUpPhone?.trim()) return "account.claim.phone";
  const fresh = exactNumbers(code, await api.numberAvailability(code, "account"));
  if (!fresh) return "account.lookup.mismatch";
  if (!fresh.includes(number)) return "error.numberTaken";
  return null;
}

/** Only definite refusals may reopen the picker. Unknown outcomes need a read-only profile check. */
export function assignmentRefusal(err: unknown): TKey | null {
  if (!(err instanceof ApiClientError)) return null;
  if ((err.status ?? 0) >= 500 && err.code !== "not_configured") return null;
  switch (err.code) {
    case "number_unavailable":
    case "number_taken": return "error.numberTaken";
    case "number_limit_reached": return "account.claim.limit";
    case "number_requires_paid_plan": return "account.claim.plan";
    case "verification_required":
    case "phone_verification_required":
    case "device_attestation_required": return "account.claim.phone";
    case "e911_address_required": return "account.claim.address";
    case "e911_ack_required": return "account.claim.notice";
    case "account_restricted":
    case "account_suspended": return "account.claim.restricted";
    case "not_configured": return "error.notConfigured";
    default: return [400, 401, 402, 403, 429].includes(err.status ?? 0) ? toErrorKey(err) : null;
  }
}

export function inventoryError(err: unknown): TKey {
  return err instanceof ApiClientError && err.code === "carrier_unavailable" ? "account.claim.unavailable" : toErrorKey(err);
}

export interface LineCheck {
  number: string;
  id?: string;
}

// A route change must not re-enable a second order while the first one is unresolved.
// Keep only the selected number and expected line ID in memory, never in a URL or browser storage.
export const unresolvedLines = new Map<string, LineCheck>();

export async function withDeadline<T>(work: Promise<T>, milliseconds: number): Promise<T> {
  let timer: number | undefined;
  try {
    return await Promise.race([work, new Promise<never>((_, reject) => {
      timer = window.setTimeout(() => reject(new Error("timeout")), milliseconds);
    })]);
  } finally {
    window.clearTimeout(timer);
  }
}
