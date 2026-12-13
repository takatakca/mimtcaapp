import { PLANS, type NumberState, type PlanCode } from "@mimt/shared";
import type { TKey } from "../i18n/core";

export function retentionLabel(state: NumberState, plan: PlanCode): TKey {
  if (state === "grace") return "check.grace";
  if (state === "porting_in" || state === "porting_out") return "check.transfer";
  if (state === "released" || state === "quarantine") return "check.unavailable";
  return state === "locked" || PLANS[plan].caps.inactivityDays === null ? "check.kept" : "check.active";
}

export function inboundLabel(push: boolean, signedIn: boolean, registered: boolean): TKey {
  if (!push) return "check.noPush";
  if (!signedIn) return "check.signIn";
  return registered ? "check.registered" : "check.waiting";
}

export function permissionLabel(status: string | null): TKey {
  if (status === "granted") return "check.allowed";
  if (status === "denied") return "check.denied";
  if (status === "undetermined") return "check.notAsked";
  return "check.unknown";
}

export function healthyResponse(ok: boolean, payload: unknown) {
  return ok && !!payload && typeof payload === "object" && "ok" in payload && payload.ok === true;
}
