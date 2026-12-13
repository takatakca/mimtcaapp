import { PLANS, type Plan } from "@mimt/shared";

export type Use = "app" | "phone" | "business";
export type Needs = {
  mode: Use;
  lines: number;
  outgoing: number;
  incoming: number;
  segments: number;
  photos: number;
  recording: boolean;
  voicemailText: boolean;
};

export const startingNeeds: Needs = {
  mode: "phone", lines: 1, outgoing: 45, incoming: 60, segments: 90, photos: 0,
  recording: false, voicemailText: false,
};

export function estimate(needs: Needs) {
  const team = needs.mode === "business";
  const app = needs.mode === "app";
  const lines = team ? needs.lines : 1;
  const incoming = app ? 0 : needs.incoming;
  const photos = app ? 0 : needs.photos;
  const units = app ? 0 : needs.segments + photos;
  if (![lines, needs.outgoing, incoming, units, photos, app ? 0 : needs.segments]
    .every(value => Number.isSafeInteger(value) && value >= 0 && value <= 999999)
    || lines < 1 || lines > 500) return null;

  function measure(plan: Plan) {
    const c = plan.caps;
    const remaining = {
      outgoing: (c.onNetMinutes ?? c.outboundMinutes) - needs.outgoing,
      incoming: c.inboundMinutes - incoming,
      messages: c.messages - units,
      photos: c.mms - photos,
    };
    const fits = Object.values(remaining).every(n => n >= 0)
      && (!needs.recording || !team || plan.features.includes("call_recording"))
      && (!needs.voicemailText || app || plan.features.includes("vm_transcription"));
    const monthly = plan.monthlyPriceCents * lines;
    const yearly = (plan.yearlyPriceCents ?? plan.monthlyPriceCents * 12) * lines;
    return { plan, remaining, fits, monthly, yearly, savings: 12 * monthly - yearly, lines };
  }

  // Compare the published base plans only. No trial, top-up, unpublished or account-specific pricing.
  const options = Object.values(PLANS).filter(p => p.perLine === team && (app || p.caps.hasNumber))
    .map(measure).sort((a, b) => a.monthly - b.monthly);
  return options.find(o => o.fits) ?? options[options.length - 1]!;
}
