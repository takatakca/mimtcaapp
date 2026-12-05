import { PARTNER_EVENT_SCOPES } from "@mimt/shared";
import type { PartnerCallFinalizeInput, PartnerCallRow, PartnerMemberLinkRow, PartnerRow } from "./partners.js";

/** Pure calculation shared by the atomic memory and PostgreSQL finalizers. No provider call occurs here. */
export function callCompletionTerms(call: PartnerCallRow, partner: PartnerRow, input: PartnerCallFinalizeInput) {
  const endedAt = input.endedAt ?? input.at;
  if (!Number.isFinite(endedAt.getTime()) || !Number.isFinite(input.at.getTime())) throw new Error("invalid call completion time");
  const talkS = call.answeredAt
    ? (call.talkS ?? input.unknownTalkS ?? Math.max(0, Math.round((endedAt.getTime() - call.answeredAt.getTime()) / 1000)))
    : 0;
  const rate = partner.creditPerMinute ?? input.defaultCreditPerMinute;
  if (!Number.isFinite(talkS) || talkS < 0 || !Number.isFinite(rate) || rate < 0) throw new Error("invalid call completion cost");
  return { endedAt, talkS, cost: call.answeredAt ? Math.ceil(talkS / 60) * rate : 0 };
}

export function callCompletionPatch(call: PartnerCallRow, terms: ReturnType<typeof callCompletionTerms>, charged: number) {
  const billing: PartnerCallRow["billing"] = !call.answeredAt ? "free" : charged === terms.cost ? "billed" : charged === 0 ? "unbilled" : "partial";
  return { endedAt: terms.endedAt, talkS: terms.talkS, creditsCharged: charged, billing };
}

export function callCompletionPayload(call: PartnerCallRow, cost: number) {
  return {
    partner_id: call.partnerId,
    call_id: call.id,
    direction: call.direction,
    ...(call.direction === "outbound" ? { reference: call.reference, from: call.fromNumber, to: call.toNumber } : {}),
    member_external_id: call.externalId,
    hunt_group: call.huntGroupKey,
    answered_at: call.answeredAt?.toISOString() ?? null,
    ended_at: call.endedAt!.toISOString(),
    duration_s: call.talkS,
    credits: call.creditsCharged,
    billing: call.billing,
    unbilled_credits: cost - call.creditsCharged,
  };
}

export function callCompletionAllowed(call: PartnerCallRow, partner: PartnerRow, link: PartnerMemberLinkRow | null) {
  const scope = PARTNER_EVENT_SCOPES["call.completed"];
  return Boolean(partner.webhookUrl && (!call.linkId || (link && !link.revokedAt && scope && link.scopes.includes(scope))));
}
