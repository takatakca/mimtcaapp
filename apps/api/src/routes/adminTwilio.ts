import type { FastifyInstance, FastifyRequest } from "fastify";
import { z } from "zod";
import { numberKindOf } from "@mimt/shared";
import type { AppDeps } from "../deps.js";
import { requireUser } from "../auth/guard.js";
import { requireRecentAuth } from "../auth/stepUp.js";
import { isTwilioAccountSid, twilioAuthTokenFor, type TwilioDiagnostics } from "../gateways/twilio.js";
import { badRequest, conflict, forbidden, notConfigured, notFound } from "../lib/errors.js";
import { parse } from "../lib/validate.js";
import { Nanp } from "../pbx/access.js";
import { ensureAccount, getFeatures } from "../services/accounts.js";
import { planOf } from "../plansConfig.js";
import type { TelecomAccount } from "../repo/types.js";
import { effectiveCaps } from "../fraud/caps.js";

const ImportBody = z
  .object({
    e164: Nanp,
    /** Defaults to the admin making the call (Matt's own test account). */
    ownerUserId: z.uuid().optional(),
    /**
     * A MIMT Affaires business (for example a MIMT Connect partner such as besoinavocat): the number goes to the
     * business's own account, so its owner can route it (hunt group `did`, DID route). Not with ownerUserId.
     */
    businessId: z.uuid().optional(),
  })
  .refine((b) => !(b.ownerUserId && b.businessId), { message: "ownerUserId or businessId, not both" });

const SubaccountBody = z.object({ name: z.string().trim().min(2).max(64) });
const TransferBody = z.object({ e164: Nanp, subaccountSid: z.string().refine(isTwilioAccountSid, "invalid subaccount SID") });
const UsageQuery = z.object({ from: z.coerce.date(), to: z.coerce.date() });

/** What MIMT's webhooks expect on a number; the import only reports differences, it never changes Twilio. */
export function expectedNumberUrls(base: string) {
  return {
    voiceUrl: `${base}/webhooks/twilio/voice/inbound`,
    smsUrl: `${base}/webhooks/twilio/sms/inbound`,
    statusCallback: `${base}/webhooks/twilio/voice/status`,
    outboundUrl: `${base}/webhooks/twilio/voice/outbound`,
  };
}

/** A number's Twilio settings as far as the checks below need them; methods are absent when not read. */
export interface NumberUrls {
  voiceUrl: string | null;
  smsUrl: string | null;
  statusCallback: string | null;
  voiceApplicationSid: string | null;
  voiceMethod?: string | null;
  statusCallbackMethod?: string | null;
}

/**
 * Differences between a number's Twilio settings and what MIMT's webhooks expect. Read-only: used by the import and the
 * diagnostics, never to change Twilio. `status_callback_differs` matters most for inbound business and partner lines:
 * the status callback is the only path that ends the call record, debits partner credits and sends `call.completed`.
 */
export function numberUrlIssues(n: NumberUrls, want: ReturnType<typeof expectedNumberUrls>): string[] {
  const issues: string[] = [];
  if (n.voiceApplicationSid) issues.push("voice_uses_twiml_app");
  else if (n.voiceUrl !== want.voiceUrl) issues.push("voice_url_differs");
  else if (n.voiceMethod && n.voiceMethod.toUpperCase() !== "POST") issues.push("voice_method_not_post");
  if (n.smsUrl !== want.smsUrl) issues.push("sms_url_differs");
  if (n.statusCallback !== want.statusCallback) issues.push("status_callback_differs");
  else if (n.statusCallbackMethod && n.statusCallbackMethod.toUpperCase() !== "POST") issues.push("status_callback_method_not_post");
  return issues;
}

/**
 * MIMT staff (CATALOG_ADMIN_USER_IDS): read-only Twilio checks and the import of a number that already exists in the
 * API's Twilio account (for example the owner's test line) into the MIMT database.
 *
 * Owner rule: numbers created before 2026-10-23 are never touched. The import writes only our database: the number keeps
 * Twilio's own creation date as `created_at`, so the lifecycle job (NUMBER_LIFECYCLE_FROM) and the fallback backfill
 * skip an older number, and nothing at Twilio is updated or released.
 */
export async function adminTwilioRoutes(app: FastifyInstance, deps: AppDeps) {
  const { repo, config } = deps;
  const admin = {
    preHandler: [
      requireUser(deps),
      async (req: FastifyRequest) => {
        if (!config.CATALOG_ADMIN_USER_IDS.includes(req.userId)) throw forbidden("admin_only", "Réservé aux administrateurs MIMT.");
      },
    ],
  };
  const base = () => config.PUBLIC_BASE_URL.replace(/\/$/, "");

  app.get("/v1/admin/twilio/diagnostics", admin, async (_req, reply) => {
    if (!deps.twilio?.diagnostics) throw notConfigured("Twilio");
    void reply.header("cache-control", "no-store");
    const report: TwilioDiagnostics = await deps.twilio.diagnostics();
    const want = expectedNumberUrls(base());
    // Per number: Twilio settings against our webhooks, then MIMT's side (owner account, business, partner, DID route).
    // Answers « is the 855 ready for a partner call? » in one read, without the Twilio console.
    const numbers = [];
    for (const n of report.numbers) {
      const issues = numberUrlIssues(n, want);
      const row = await repo.getNumberByE164(n.e164);
      let mimt = null;
      if (!row || row.state === "released") issues.push("not_in_mimt");
      else {
        if (row.state !== "active") issues.push("not_active");
        const business = row.telecomAccountId ? await repo.pbx.getBusinessByAccount(row.telecomAccountId) : null;
        const partner = business ? await repo.partners.getPartnerByBusiness(business.id) : null;
        const route = await repo.pbx.getDidRouteByE164(row.e164);
        if (business && !route) issues.push("not_routed_yet");
        if (partner && partner.status !== "active") issues.push("partner_suspended");
        mimt = {
          kind: row.kind,
          state: row.state,
          businessId: business?.id ?? null,
          partner: partner ? { id: partner.id, slug: partner.slug, status: partner.status, webhookConfigured: Boolean(partner.webhookUrl) } : null,
          route: route ? route.target.type : null,
        };
      }
      numbers.push({ ...n, mimt, issues });
    }
    return { ...report, numbers, expected: want };
  });

  /**
   * Points a number that is already imported into MIMT at MIMT's webhooks (voice, SMS, status; all POST). The import only
   * reports differences; this is the one explicit write to Twilio. Refused when the number uses a TwiML App (that would
   * override someone's setup) or when Twilio's SID differs from the one we recorded. Fallback URLs are not touched.
   */
  app.post("/v1/admin/numbers/configure-urls", admin, async (req) => {
    await requireRecentAuth(deps, req);
    const { e164 } = parse(z.object({ e164: Nanp }), req.body);
    if (!deps.twilio?.findIncomingNumber || !deps.twilio.configureIncomingNumberUrls) throw notConfigured("Twilio");
    const number = await repo.getNumberByE164(e164);
    if (!number || number.state !== "active") throw notFound("number_not_imported", "Importez d'abord ce numéro dans MIMT.");
    const found = await deps.twilio.findIncomingNumber(e164);
    if (!found) throw conflict("not_in_mimt_twilio_account", "Ce numéro n'est pas dans le compte Twilio utilisé par l'API MIMT.");
    if (found.sid !== number.twilioSid) throw conflict("twilio_sid_mismatch", "Le SID Twilio ne correspond pas à celui enregistré dans MIMT.");
    if (found.voiceApplicationSid) throw conflict("voice_uses_twiml_app", "Ce numéro utilise une App TwiML : réglez-le dans la console Twilio.");
    const want = expectedNumberUrls(base());
    const before = numberUrlIssues(found, want);
    if (before.length === 0) return { e164, changed: false, before, expected: want };
    await deps.twilio.configureIncomingNumberUrls(found.sid, { voiceUrl: want.voiceUrl, smsUrl: want.smsUrl, statusCallback: want.statusCallback });
    await repo.audit({ actorUserId: req.userId, action: "number.urls_configured", targetType: "phone_number", targetId: number.id, meta: { e164, before } });
    return { e164, changed: true, before, expected: want };
  });

  app.post("/v1/admin/numbers/import", admin, async (req, reply) => {
    // Attaching a phone line to an account routes its calls and texts: recent passkey or SMS confirmation first.
    await requireRecentAuth(deps, req);
    const body = parse(ImportBody, req.body);
    if (!deps.twilio?.findIncomingNumber) throw notConfigured("Twilio");

    const existing = await repo.getNumberByE164(body.e164);
    if (existing && existing.state !== "released") throw conflict("number_exists", "Ce numéro est déjà dans MIMT.");

    const found = await deps.twilio.findIncomingNumber(body.e164);
    if (!found) {
      // Twilio signs each webhook with the auth token of the account that owns the number: a number from another
      // account would be refused by our signature check, so it cannot simply be pointed at MIMT.
      throw conflict(
        "not_in_mimt_twilio_account",
        "Ce numéro n'est pas dans le compte Twilio utilisé par l'API MIMT. Ses appels seraient refusés (signature) : il faut le transférer dans ce compte.",
      );
    }

    let account: TelecomAccount;
    let businessId: string | null = null;
    if (body.businessId) {
      const business = await repo.pbx.getBusiness(body.businessId);
      const owned = business ? await repo.getAccount(business.telecomAccountId) : null;
      if (!business || !owned) throw notFound("business_not_found", "Entreprise introuvable.");
      account = owned;
      businessId = business.id;
    } else {
      const owner = await repo.getUser(body.ownerUserId ?? req.userId);
      if (!owner) throw notFound("user_not_found", "Utilisateur introuvable.");
      account = await ensureAccount(repo, owner);
    }
    const now = deps.now();
    // A ported or bought 8XX line is a toll-free number: never recycled (jobs/numberLifecycle.ts), never a 9-1-1 caller ID.
    const kind = numberKindOf(found.e164);
    const fields = {
      twilioSid: found.sid,
      telecomAccountId: account.id,
      kind,
      state: "active" as const,
      lastActivityAt: now,
      stateChangedAt: now,
      quarantineUntil: null,
      warningsSent: [],
    };
    const number = existing
      ? await repo.updateNumber(existing.id, fields)
      : await repo.createNumber({ e164: found.e164, ...fields, ...(found.dateCreated ? { createdAt: found.dateCreated } : {}) });

    const want = expectedNumberUrls(base());
    const warnings = numberUrlIssues(found, want);
    // A plan with no inbound minutes sends every call straight to voicemail (fraud/caps.ts): say so before the test call.
    const { plan, trialing } = await getFeatures(repo, account.id);
    const caps = effectiveCaps(plan, account.riskTier, account.createdAt, now, trialing);
    if (caps.inboundMinutes <= 0) warnings.push("plan_sends_calls_to_voicemail");
    // A local number on a plan that reclaims idle lines (free plan: 30 days) can be recycled; toll-free lines never are.
    // Lines that existed before NUMBER_LIFECYCLE_FROM (owner rule) are never touched, so they get no warning.
    if (kind === "local" && number.createdAt >= config.NUMBER_LIFECYCLE_FROM && planOf(plan).caps.inactivityDays !== null) {
      warnings.push("recycled_if_idle_on_this_plan");
    }
    // A business number with no route rings the owner's apps only: route it (hunt group `did` or DID route) before calls come in.
    if (businessId && !(await repo.pbx.getDidRouteByE164(number.e164))) warnings.push("not_routed_yet");

    await repo.audit({
      actorUserId: req.userId,
      action: "number.imported",
      targetType: "phone_number",
      targetId: number.id,
      meta: { e164: number.e164, kind, telecomAccountId: account.id, businessId, warnings },
    });
    return reply.code(201).send({
      id: number.id,
      e164: number.e164,
      state: number.state,
      kind: number.kind,
      telecomAccountId: account.id,
      businessId,
      twilio: { dateCreated: found.dateCreated?.toISOString() ?? null, voiceUrl: found.voiceUrl, smsUrl: found.smsUrl, statusCallback: found.statusCallback },
      expected: want,
      plan,
      warnings,
    });
  });
  // ── Model A: one Twilio subaccount per client (owner decision). Admin + recent authentication; no secret is ever returned.

  app.post("/v1/admin/twilio/subaccounts", admin, async (req, reply) => {
    await requireRecentAuth(deps, req);
    const body = parse(SubaccountBody, req.body);
    if (!deps.twilio?.createSubaccount) throw notConfigured("Twilio");
    const sub = await deps.twilio.createSubaccount(body.name);
    // The subaccount's auth token is NOT returned (nor stored by MIMT): the owner reads it in the Twilio console and adds
    // it to TWILIO_SUBACCOUNT_TOKENS. Until then, calls to a number moved there would fail the signature check.
    const tokenRegistered = twilioAuthTokenFor(config, sub.sid) !== null;
    await repo.audit({ actorUserId: req.userId, action: "twilio.subaccount_created", targetType: "twilio_subaccount", targetId: sub.sid, meta: { friendlyName: sub.friendlyName } });
    return reply.code(201).send({ ...sub, tokenRegistered, nextStep: tokenRegistered ? "transfer_number" : "register_auth_token_in_TWILIO_SUBACCOUNT_TOKENS" });
  });

  app.post("/v1/admin/numbers/transfer-to-subaccount", admin, async (req, reply) => {
    await requireRecentAuth(deps, req);
    const body = parse(TransferBody, req.body);
    if (!deps.twilio?.findIncomingNumber || !deps.twilio.transferNumberToSubaccount) throw notConfigured("Twilio");
    // Refuse before moving anything: once the number is in a subaccount, its webhooks are signed with that account's token.
    if (twilioAuthTokenFor(config, body.subaccountSid) === null || body.subaccountSid === config.TWILIO_ACCOUNT_SID) {
      throw conflict("subaccount_token_missing", "Le jeton du sous-compte n'est pas enregistré (TWILIO_SUBACCOUNT_TOKENS) : les appels seraient refusés (signature).");
    }
    const row = await repo.getNumberByE164(body.e164);
    if (!row || row.state !== "active") throw notFound("number_not_imported", "Ce numéro n'est pas actif dans MIMT : importez-le d'abord.");
    const found = await deps.twilio.findIncomingNumber(body.e164);
    if (!found) throw conflict("not_in_mimt_twilio_account", "Ce numéro n'est pas dans le compte Twilio principal de l'API MIMT (déjà déplacé ?).");
    if (row.twilioSid !== found.sid) throw conflict("twilio_sid_mismatch", "Le SID Twilio du numéro ne correspond pas à celui de MIMT : vérification manuelle requise.");
    const moved = await deps.twilio.transferNumberToSubaccount(found.sid, body.subaccountSid);
    await repo.audit({
      actorUserId: req.userId,
      action: "number.moved_to_subaccount",
      targetType: "phone_number",
      targetId: row.id,
      meta: { e164: row.e164, subaccountSid: body.subaccountSid },
    });
    return { e164: row.e164, twilioSid: moved.sid, subaccountSid: moved.accountSid, nextStep: "place_test_call_then_check_status_callback" };
  });

  app.get("/v1/admin/twilio/subaccounts/:sid/usage", admin, async (req, reply) => {
    const { sid } = parse(z.object({ sid: z.string().refine(isTwilioAccountSid, "invalid subaccount SID") }), req.params);
    const q = parse(UsageQuery, req.query);
    if (q.to <= q.from || q.to.getTime() - q.from.getTime() > 93 * 86_400_000) throw badRequest("invalid_period", "Période invalide (93 jours maximum).");
    if (!deps.twilio?.subaccountUsage) throw notConfigured("Twilio");
    void reply.header("cache-control", "no-store");
    const usage = await deps.twilio.subaccountUsage(sid, q.from, q.to);
    // Cost to MIMT in CAD (billing base of the client's invoice: add the MIMT margin and taxes there).
    return { ...usage, totalPriceCad: Number((usage.totalPriceUsd * config.USD_TO_CAD).toFixed(2)), usdToCad: config.USD_TO_CAD };
  });
}
