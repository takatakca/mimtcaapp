// MIMT Connect: « is this hunt group ready to take a real call? » (read-only) and one bounded test call to its DID.
// Admin only (routes/partners.ts). The check never changes anything; the test call rings the group exactly like a caller would.
import type { PartnerHuntGroupDto } from "@mimt/shared";
import type { AppDeps } from "../deps.js";
import { conflict, notConfigured, notFound } from "../lib/errors.js";
import { expectedNumberUrls, numberUrlIssues } from "../routes/adminTwilio.js";
import type { PartnerRow } from "../repo/partners.js";
import { HELD_STATES } from "./accounts.js";
import { huntGroupDto, memberRingUser, partnersOn } from "./partners.js";
import { unavailableExtensions } from "./partnerMembers.js";

/** The caller leg of a test call hangs up after this long, so an answered test call bills at most one minute. */
export const TEST_CALL_HOLD_S = 20;

export interface HuntGroupReadiness {
  partner: { id: string; slug: string | null; status: string };
  huntGroup: PartnerHuntGroupDto | null;
  members: { inGroup: number; active: number; reachable: number; away: number; ringableNow: number };
  /** The DID's settings read at Twilio (voice and status webhooks); `checked: false` when Twilio could not be read. */
  twilio: { checked: boolean; found: boolean; issues: string[] };
  testCall: { configured: boolean; holdS: number; maxCredits: number };
  /**
   * Empty when ready. Codes: partners_off, partner_not_active, hunt_group_missing, did_missing, did_not_held, no_active_members,
   * no_reachable_members, all_members_away, and, from Twilio's side, twilio:not_found, twilio:voice_url_differs, twilio:voice_uses_twiml_app,
   * twilio:voice_method_not_post, twilio:status_callback_differs, twilio:status_callback_method_not_post.
   */
  issues: string[];
  ready: boolean;
}

export async function huntGroupReadiness(deps: AppDeps, p: PartnerRow, key: string): Promise<HuntGroupReadiness> {
  const issues: string[] = [];
  if (!partnersOn(deps)) issues.push("partners_off");
  if (p.status !== "active") issues.push("partner_not_active");

  const huntGroup = await huntGroupDto(deps, p, key);
  const members = { inGroup: 0, active: 0, reachable: 0, away: 0, ringableNow: 0 };
  const twilio = { checked: false, found: false, issues: [] as string[] };
  if (!huntGroup) issues.push("hunt_group_missing");
  else {
    if (!huntGroup.did) issues.push("did_missing");
    else {
      const number = await deps.repo.getNumberByE164(huntGroup.did);
      if (!number || !HELD_STATES.has(number.state)) issues.push("did_not_held");
      await checkTwilioSide(deps, huntGroup.did, twilio);
      issues.push(...twilio.issues.map((i) => `twilio:${i}`));
    }
    const business = await deps.repo.pbx.getBusiness(p.businessId);
    const inGroup = new Set(huntGroup.members);
    const rows = (await deps.repo.partners.listMembers(p.id)).filter((m) => inGroup.has(m.externalId));
    const away = new Set(await unavailableExtensions(deps, p.id, deps.now()));
    members.inGroup = rows.length;
    for (const m of rows) {
      if (!m.active || !m.extensionId) continue;
      members.active++;
      const ringUser = business ? await memberRingUser(deps, business, m) : null;
      if (!m.phone && !ringUser) continue;
      members.reachable++;
      if (away.has(m.extensionId)) members.away++;
      else members.ringableNow++;
    }
    if (members.active === 0) issues.push("no_active_members");
    else if (members.reachable === 0) issues.push("no_reachable_members");
    else if (members.ringableNow === 0) issues.push("all_members_away");
  }
  return {
    partner: { id: p.id, slug: p.slug, status: p.status },
    huntGroup,
    members,
    twilio,
    testCall: {
      configured: Boolean(deps.twilio?.createCall && deps.config.PARTNER_TEST_CALL_FROM),
      holdS: TEST_CALL_HOLD_S,
      maxCredits: Math.ceil(TEST_CALL_HOLD_S / 60) * (p.creditPerMinute ?? deps.config.PARTNER_CREDIT_PER_MINUTE),
    },
    issues,
    ready: issues.length === 0,
  };
}

/**
 * Places one call from PARTNER_TEST_CALL_FROM to the group's DID. It enters the normal inbound path (signature-checked
 * webhook, PBX, partner call record, hunt group), so it proves the whole route. Refused unless the group is ready.
 * An answered test call bills like any call (ceil(talk/60) × rate); the caller leg hangs up after TEST_CALL_HOLD_S.
 */
export async function placeHuntGroupTestCall(deps: AppDeps, p: PartnerRow, key: string, actor: { actorUserId: string; ip?: string }) {
  const from = deps.config.PARTNER_TEST_CALL_FROM;
  if (!deps.twilio?.createCall || !from) throw notConfigured("Test call");
  const report = await huntGroupReadiness(deps, p, key);
  if (!report.huntGroup) throw notFound("hunt_group_not_found", "Groupe de chasse introuvable.");
  if (!report.ready) throw conflict("hunt_group_not_ready", `Le groupe n'est pas prêt : ${report.issues.join(", ")}`);
  const did = report.huntGroup.did!;
  if (did === from) throw conflict("test_caller_is_did", "La ligne d'appel de test ne peut pas être le numéro appelé.");
  const base = deps.config.PUBLIC_BASE_URL.replace(/\/$/, "");
  const placed = await deps.twilio.createCall({ to: did, from, url: `${base}/webhooks/twilio/voice/partner-test-leg` });
  await deps.repo.audit({
    actorUserId: actor.actorUserId,
    action: "partner.test_call",
    targetType: "partner",
    targetId: p.id,
    ip: actor.ip ?? null,
    meta: { huntGroup: key, did, callSid: placed.sid },
  });
  return { callSid: placed.sid, to: did, huntGroup: key, holdS: TEST_CALL_HOLD_S, maxCredits: report.testCall.maxCredits };
}

/**
 * Reads the DID at Twilio and compares its voice and status webhooks with MIMT's (the same rules as the admin diagnostics).
 * A wrong status callback is the one that matters most: the call would never close, so no debit and no call.completed.
 * SMS settings are not a partner-call concern. Unreadable Twilio: `checked` stays false and nothing is reported as wrong.
 */
async function checkTwilioSide(deps: AppDeps, did: string, out: { checked: boolean; found: boolean; issues: string[] }) {
  if (!deps.twilio?.diagnostics) return;
  try {
    const report = await deps.twilio.diagnostics();
    out.checked = true;
    const n = report.numbers.find((x) => x.e164 === did);
    if (!n) {
      out.issues.push("not_found");
      return;
    }
    out.found = true;
    out.issues.push(...numberUrlIssues(n, expectedNumberUrls(deps.config.PUBLIC_BASE_URL.replace(/\/$/, ""))).filter((i) => i !== "sms_url_differs"));
  } catch {
    out.checked = false;
  }
}
