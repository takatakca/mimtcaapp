import { isHandle, NANP_E164, PLANS } from "@mimt/shared";
import type { MeResponse } from "../api/types";
import { translate, type Lang } from "../i18n/core";
import type { CallSnapshot } from "../services/call";
import { formatPhone } from "./dial";
import { sendingLines } from "./messaging";

type Context = Pick<CallSnapshot, "emergency" | "direction" | "peer" | "requestedLine" | "domesticTarget" | "status">;
type Account = Pick<MeResponse, "numbers" | "usage"> & { account: Pick<MeResponse["account"], "kind" | "plan"> };

/** The invite has no destination DID. Never guess it, or treat a PBX selection as personal usage.
 * The last monthly balance is independent of elapsed time and isn't a quote for this destination. */
export function callDetail(call: Context, me: Account | null, lang: Lang) {
  if (call.emergency || !call.peer || !call.direction || ["failed", "ended", "idle"].includes(call.status)) return null;
  const app = isHandle(call.peer);
  if (call.direction === "inbound") return app ? { line: translate(lang, "callDetail.app"), plan: null } : null;

  const held = sendingLines(me?.numbers ?? []);
  const number = call.requestedLine ?? (held.length === 1 ? held[0] : null);
  let line: string;
  if (app) line = translate(lang, "callDetail.app");
  else {
    if (!number || !NANP_E164.test(number)) return null;
    line = translate(lang, call.requestedLine ? "callDetail.selected" : "callDetail.personal", { number: formatPhone(number) });
  }
  if (me?.account.kind !== "consumer" || (!app && (!number || !held.includes(number)))) return { line, plan: null };

  const plan = PLANS[me.account.plan].name[lang];
  const { usage } = me;
  // Use only server limits, which already include bonuses and trial adjustments.
  if (!usage.limits || (!app && call.domesticTarget !== call.peer)) return { line, plan };
  const internal = app && usage.limits.onNetMinutes !== null;
  const key = internal ? "onNetMinutes" : "outboundMinutes";
  const cap = usage.limits[key];
  const used = usage[key];
  if (!cap || used === undefined || !Number.isFinite(used) || used < 0) return { line, plan };
  const minutes = Math.max(0, Math.floor(cap - used));
  return { line, plan: translate(lang, internal ? "callDetail.internal" : "callDetail.outbound", { plan, minutes }) };
}
