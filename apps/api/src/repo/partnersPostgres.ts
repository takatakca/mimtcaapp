import type postgres from "postgres";
import type {
  NewPartnerCall,
  PartnerApiKeyRow,
  PartnerAvailabilityPatch,
  PartnerAccessLogRow,
  PartnerConsultationRow,
  PartnerAvailabilityRow,
  PartnerCallPatch,
  PartnerCallCursor,
  PartnerCallFinalizeInput,
  PartnerCallFinalizeResult,
  PartnerCallRow,
  PartnerCreditInput,
  PartnerConsentReceiptRow,
  PartnerCreditResult,
  PartnerGrant,
  PartnerHuntGroupRow,
  PartnerLedgerRow,
  PartnerLinkCreateResult,
  PartnerLinkRequestRow,
  PartnerMemberLinkRow,
  PartnerMemberFields,
  PartnerMemberRow,
  PartnerPatch,
  PartnerRepository,
  PartnerRow,
  PartnerTermsAcceptanceRow,
  PartnerWebhookEventRow,
} from "./partners.js";
import type { PartnerScope, PartnerScopeRequestItem } from "@mimt/shared";

import { callCompletionAllowed, callCompletionPatch, callCompletionPayload, callCompletionTerms } from "./partnerCallFinalization.js";

type Sql = postgres.Sql<{}>;
type Json = postgres.JSONValue;

const PARTNER_COLS =
  "id, business_id, name, slug, status, credit_per_minute, credit_balance, webhook_url, webhook_secret_encrypted, credits_exhausted_at, created_by, created_at, updated_at";
const KEY_COLS = "id, partner_id, prefix, key_sha256, label, created_by, created_at, last_used_at, revoked_at";
const MEMBER_COLS = "id, partner_id, external_id, name, email, phone, handle, language, active, extension_id, created_at, updated_at";
const HUNT_COLS = "id, partner_id, key, ring_group_id, created_at, updated_at";
const LEDGER_COLS = "id, partner_id, delta, reason, reference, idempotency_key, balance_after, meta, created_by, created_at";
const CALL_COLS =
  "id, partner_id, call_sid, direction, from_number, to_number, hunt_group_key, member_id, external_id, answered_leg_sid, started_at, answered_at, ended_at, talk_s, credits_charged, billing, recording_id, reference, link_id, finalized_at, created_at";
// jsonb (purposes keyed by scope, request items) is read back as text and parsed here, like the event payload: the
// client's camelCase transform must never touch the stored shape.
const LINK_REQUEST_COLS = "id, partner_id, member_id, code_sha256, expires_at, attempts, used_at, invalidated_at, kind, link_id, scopes::text as scopes_text, created_at";
const LINK_COLS =
  "id, partner_id, member_id, user_id, number_id, request_id, created_at, updated_at, revoked_at, revoked_by, scopes, required_scopes, purposes::text as purposes_text, consent_version, scope_set_version, consented_at";
const TERMS_COLS =
  "id, partner_id, terms_version, accepted_at, signer_name, signer_title, legal_name, privacy_contact_email, purposes::text as purposes_text, recorded_by, created_at";
const RECEIPT_COLS =
  "id, link_id, partner_id, member_id, user_id, action, actor, scopes, changed, required_scopes, purposes::text as purposes_text, consent_version, scope_set_version, terms_version, device, network, created_at";
const ACCESS_COLS = "id, partner_id, link_id, scope, route, outcome, at";
const CONSULTATION_COLS = "id, partner_id, member_id, link_id, meeting_id, reference, created_at";
// Weekly windows are read back as text too (same camelCase transform concern, and it keeps the exact shape).
const AVAILABILITY_COLS = "member_id, partner_id, status, weekly::text as weekly_text, until, user_status, created_at, updated_at";
// The payload is read back as text: the client's camelCase transform would otherwise rename the snake_case keys
// the partner receives (call_id → callId).
const EVENT_COLS = "id, partner_id, event_type, payload::text as payload_text, attempts, next_attempt_at, delivered_at, last_error, link_id, created_at";

const first = <T>(rows: readonly unknown[]): T | null => (rows[0] as T | undefined) ?? null;

type EventRowText = Omit<PartnerWebhookEventRow, "payload"> & { payloadText: string };
const eventRow = ({ payloadText, ...r }: EventRowText): PartnerWebhookEventRow => ({ ...r, payload: JSON.parse(payloadText) as Record<string, unknown> });
const firstEvent = (rows: readonly unknown[]) => {
  const r = first<EventRowText>(rows);
  return r ? eventRow(r) : null;
};

type Purposes = Partial<Record<PartnerScope, string>>;
const parsePurposes = (t: string | null): Purposes => (t ? (JSON.parse(t) as Purposes) : {});

type LinkRowText = Omit<PartnerMemberLinkRow, "purposes"> & { purposesText: string };
const linkRow = ({ purposesText, ...r }: LinkRowText): PartnerMemberLinkRow => ({ ...r, purposes: parsePurposes(purposesText) });
const firstLink = (rows: readonly unknown[]) => {
  const r = first<LinkRowText>(rows);
  return r ? linkRow(r) : null;
};

type LinkRequestRowText = Omit<PartnerLinkRequestRow, "scopes"> & { scopesText: string };
const linkRequestRow = ({ scopesText, ...r }: LinkRequestRowText): PartnerLinkRequestRow => ({ ...r, scopes: JSON.parse(scopesText) as PartnerScopeRequestItem[] });
const firstLinkRequest = (rows: readonly unknown[]) => {
  const r = first<LinkRequestRowText>(rows);
  return r ? linkRequestRow(r) : null;
};

type TermsRowText = Omit<PartnerTermsAcceptanceRow, "purposes"> & { purposesText: string };
const termsRow = ({ purposesText, ...r }: TermsRowText): PartnerTermsAcceptanceRow => ({ ...r, purposes: parsePurposes(purposesText) });

type ReceiptRowText = Omit<PartnerConsentReceiptRow, "purposes"> & { purposesText: string };
const receiptRow = ({ purposesText, ...r }: ReceiptRowText): PartnerConsentReceiptRow => ({ ...r, purposes: parsePurposes(purposesText) });

type AvailabilityRowText = Omit<PartnerAvailabilityRow, "weekly"> & { weeklyText: string | null };
const availabilityRow = ({ weeklyText, ...r }: AvailabilityRowText): PartnerAvailabilityRow => ({
  ...r,
  weekly: weeklyText ? (JSON.parse(weeklyText) as PartnerAvailabilityRow["weekly"]) : null,
});

/** Partner columns a patch may set (camelCase field → column). */
const PARTNER_PATCH: Record<keyof PartnerPatch, string> = {
  name: "name",
  slug: "slug",
  status: "status",
  creditPerMinute: "credit_per_minute",
  webhookUrl: "webhook_url",
  webhookSecretEncrypted: "webhook_secret_encrypted",
  creditsExhaustedAt: "credits_exhausted_at",
};
const CALL_PATCH: Record<keyof PartnerCallPatch, string> = {
  endedAt: "ended_at",
  talkS: "talk_s",
  creditsCharged: "credits_charged",
  billing: "billing",
  recordingId: "recording_id",
};

/** Builds `set a = $2, b = $3` from the defined fields of a patch ($1 is the id). */
function setClause<P extends object>(patch: P, columns: Record<keyof P, string>): { sql: string; values: unknown[] } {
  const entries = Object.entries(patch).filter(([k, v]) => v !== undefined && k in columns) as [keyof P, unknown][];
  return { sql: entries.map(([k], i) => `${columns[k]} = $${i + 2}`).join(", "), values: entries.map(([, v]) => v) };
}

/** MIMT Connect on Postgres (0023_partners.sql). Credit moves are one transaction after `select … for update` on the partner. */
export class PostgresPartnerRepository implements PartnerRepository {
  constructor(private readonly sql: Sql) {}

  async createPartner(p: { businessId: string; name: string; slug?: string | null; creditPerMinute: number | null; createdBy: string | null }) {
    return first<PartnerRow>(
      await this.sql.unsafe(`insert into partners (business_id, name, slug, credit_per_minute, created_by) values ($1, $2, $3, $4, $5) returning ${PARTNER_COLS}`, [
        p.businessId,
        p.name,
        p.slug ?? null,
        p.creditPerMinute,
        p.createdBy,
      ]),
    )!;
  }

  async getPartnerBySlug(slug: string) {
    return first<PartnerRow>(await this.sql.unsafe(`select ${PARTNER_COLS} from partners where slug = $1`, [slug]));
  }

  async getPartner(id: string) {
    return first<PartnerRow>(await this.sql.unsafe(`select ${PARTNER_COLS} from partners where id = $1`, [id]));
  }

  async getPartnerByBusiness(businessId: string) {
    return first<PartnerRow>(await this.sql.unsafe(`select ${PARTNER_COLS} from partners where business_id = $1`, [businessId]));
  }

  async listPartners() {
    return (await this.sql.unsafe(`select ${PARTNER_COLS} from partners order by created_at`)) as unknown as PartnerRow[];
  }

  async updatePartner(id: string, patch: PartnerPatch) {
    const set = setClause(patch, PARTNER_PATCH);
    if (!set.values.length) return this.getPartner(id);
    return first<PartnerRow>(await this.sql.unsafe(`update partners set ${set.sql} where id = $1 returning ${PARTNER_COLS}`, [id, ...set.values] as never[]));
  }

  async markCreditsExhausted(id: string, at: Date) {
    const rows = await this.sql.unsafe(`update partners set credits_exhausted_at = $2, updated_at = now() where id = $1 and credits_exhausted_at is null returning id`, [id, at] as never[]);
    return rows.length > 0;
  }

  async createApiKey(k: Pick<PartnerApiKeyRow, "partnerId" | "prefix" | "keySha256" | "label" | "createdBy">) {
    return first<PartnerApiKeyRow>(
      await this.sql.unsafe(`insert into partner_api_keys (partner_id, prefix, key_sha256, label, created_by) values ($1, $2, $3, $4, $5) returning ${KEY_COLS}`, [
        k.partnerId,
        k.prefix,
        k.keySha256,
        k.label,
        k.createdBy,
      ]),
    )!;
  }

  async findApiKeyByHash(keySha256: string) {
    return first<PartnerApiKeyRow>(await this.sql.unsafe(`select ${KEY_COLS} from partner_api_keys where key_sha256 = $1`, [keySha256]));
  }

  async listApiKeys(partnerId: string) {
    return (await this.sql.unsafe(`select ${KEY_COLS} from partner_api_keys where partner_id = $1 order by created_at desc`, [partnerId])) as unknown as PartnerApiKeyRow[];
  }

  async revokeApiKey(partnerId: string, id: string, at: Date) {
    return first<PartnerApiKeyRow>(
      await this.sql.unsafe(`update partner_api_keys set revoked_at = $3 where id = $1 and partner_id = $2 and revoked_at is null returning ${KEY_COLS}`, [id, partnerId, at]),
    );
  }

  async touchApiKey(id: string, at: Date) {
    await this.sql`update partner_api_keys set last_used_at = ${at} where id = ${id}`;
  }

  async upsertMember(partnerId: string, externalId: string, f: PartnerMemberFields) {
    const rows = await this.sql.unsafe(
      `insert into partner_members (partner_id, external_id, name, email, phone, handle, language, active, extension_id)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       on conflict (partner_id, external_id) do update set name = excluded.name, email = excluded.email, phone = excluded.phone,
         handle = excluded.handle, language = excluded.language, active = excluded.active, extension_id = excluded.extension_id
       returning ${MEMBER_COLS}, (xmax = 0) as created`,
      [partnerId, externalId, f.name, f.email, f.phone, f.handle, f.language, f.active, f.extensionId],
    );
    const { created, ...member } = first<PartnerMemberRow & { created: boolean }>(rows)!;
    return { member, created };
  }

  async getMember(partnerId: string, externalId: string) {
    return first<PartnerMemberRow>(await this.sql.unsafe(`select ${MEMBER_COLS} from partner_members where partner_id = $1 and external_id = $2`, [partnerId, externalId]));
  }

  async getMemberById(id: string) {
    return first<PartnerMemberRow>(await this.sql.unsafe(`select ${MEMBER_COLS} from partner_members where id = $1`, [id]));
  }

  async getMemberByExtension(extensionId: string) {
    return first<PartnerMemberRow>(await this.sql.unsafe(`select ${MEMBER_COLS} from partner_members where extension_id = $1 limit 1`, [extensionId]));
  }

  async listMembers(partnerId: string) {
    return (await this.sql.unsafe(`select ${MEMBER_COLS} from partner_members where partner_id = $1 order by external_id collate "C"`, [partnerId])) as unknown as PartnerMemberRow[];
  }

  async upsertHuntGroup(h: { partnerId: string; key: string; ringGroupId: string }) {
    return first<PartnerHuntGroupRow>(
      await this.sql.unsafe(
        `insert into partner_hunt_groups (partner_id, key, ring_group_id) values ($1, $2, $3)
         on conflict (partner_id, key) do update set ring_group_id = excluded.ring_group_id returning ${HUNT_COLS}`,
        [h.partnerId, h.key, h.ringGroupId],
      ),
    )!;
  }

  async getHuntGroup(partnerId: string, key: string) {
    return first<PartnerHuntGroupRow>(await this.sql.unsafe(`select ${HUNT_COLS} from partner_hunt_groups where partner_id = $1 and key = $2`, [partnerId, key]));
  }

  async getHuntGroupByRingGroup(ringGroupId: string) {
    return first<PartnerHuntGroupRow>(await this.sql.unsafe(`select ${HUNT_COLS} from partner_hunt_groups where ring_group_id = $1`, [ringGroupId]));
  }

  async listHuntGroups(partnerId: string) {
    return (await this.sql.unsafe(`select ${HUNT_COLS} from partner_hunt_groups where partner_id = $1 order by key collate "C"`, [partnerId])) as unknown as PartnerHuntGroupRow[];
  }

  async applyCredit(input: PartnerCreditInput): Promise<PartnerCreditResult> {
    return await this.sql.begin((tx) => this.applyCreditInTransaction(tx, input)) as PartnerCreditResult;
  }

  private async applyCreditInTransaction(tx: postgres.TransactionSql<{}>, input: PartnerCreditInput): Promise<PartnerCreditResult> {
    // The lock serializes every move of this partner's credits: the key check and the balance below are exact.
    const locked = first<{ creditBalance: number }>(await tx`select credit_balance from partners where id = ${input.partnerId} for update`);
    if (!locked) throw new Error("unknown partner");
    const seen = first<PartnerLedgerRow>(await tx.unsafe(`select ${LEDGER_COLS} from partner_credit_ledger where idempotency_key = $1`, [input.idempotencyKey]));
    if (seen) return { status: "duplicate", row: seen, balance: locked.creditBalance };
    const balance = locked.creditBalance;
    let delta: number;
    if (input.reason === "topup") {
      if (!(input.credits > 0)) throw new Error("top-up must be positive");
      delta = input.credits;
    } else if (input.reason === "call") {
      if (input.credits < 0) throw new Error("call cost must be >= 0");
      delta = 0 - Math.min(input.credits, balance);
    } else {
      if (balance + input.credits < 0) return { status: "insufficient", balance };
      delta = input.credits;
    }
    const [updated] = await tx`update partners set credit_balance = credit_balance + ${delta} where id = ${input.partnerId} returning credit_balance`;
    const after = (updated as { creditBalance: number }).creditBalance;
    const row = first<PartnerLedgerRow>(
      await tx.unsafe(
        `insert into partner_credit_ledger (partner_id, delta, reason, reference, idempotency_key, balance_after, meta, created_by, created_at)
         values ($1, $2, $3, $4, $5, $6, $7, $8, $9) returning ${LEDGER_COLS}`,
        [input.partnerId, delta, input.reason, input.reference, input.idempotencyKey, after, tx.json((input.meta ?? {}) as Json) as never, input.createdBy ?? null, input.at],
      ),
    )!;
    return { status: "applied", row, balance: after };
  }

  async listLedger(partnerId: string, limit: number) {
    return (await this.sql.unsafe(`select ${LEDGER_COLS} from partner_credit_ledger where partner_id = $1 order by created_at desc, seq desc limit $2`, [
      partnerId,
      limit,
    ])) as unknown as PartnerLedgerRow[];
  }

  async createCallOnce(c: NewPartnerCall) {
    const rows = await this.sql.unsafe(
      `insert into partner_calls (partner_id, call_sid, direction, from_number, to_number, hunt_group_key, started_at, member_id, external_id, reference, link_id)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) on conflict (call_sid) do nothing returning id`,
      [c.partnerId, c.callSid, c.direction, c.fromNumber, c.toNumber, c.huntGroupKey, c.startedAt, c.memberId ?? null, c.externalId ?? null, c.reference ?? null, c.linkId ?? null],
    );
    return { call: (await this.getCallBySid(c.callSid))!, created: rows.length > 0 };
  }

  async createCall(c: NewPartnerCall) {
    await this.sql.unsafe(
      `insert into partner_calls (partner_id, call_sid, direction, from_number, to_number, hunt_group_key, started_at, member_id, external_id, reference, link_id)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) on conflict (call_sid) do nothing`,
      [c.partnerId, c.callSid, c.direction, c.fromNumber, c.toNumber, c.huntGroupKey, c.startedAt, c.memberId ?? null, c.externalId ?? null, c.reference ?? null, c.linkId ?? null],
    );
    return (await this.getCallBySid(c.callSid))!;
  }

  async getCallBySid(callSid: string) {
    return first<PartnerCallRow>(await this.sql.unsafe(`select ${CALL_COLS} from partner_calls where call_sid = $1`, [callSid]));
  }

  async getCallByRecording(partnerId: string, recordingId: string) {
    return first<PartnerCallRow>(
      await this.sql.unsafe(`select ${CALL_COLS} from partner_calls where partner_id = $1 and recording_id = $2 order by started_at desc limit 1`, [partnerId, recordingId]),
    );
  }

  async updateCall(id: string, patch: PartnerCallPatch) {
    const set = setClause(patch, CALL_PATCH);
    if (!set.values.length) return first<PartnerCallRow>(await this.sql.unsafe(`select ${CALL_COLS} from partner_calls where id = $1`, [id]));
    return first<PartnerCallRow>(await this.sql.unsafe(`update partner_calls set ${set.sql} where id = $1 returning ${CALL_COLS}`, [id, ...set.values] as never[]));
  }

  async markAnswered(id: string, a: { memberId: string; externalId: string; legSid: string; at: Date; linkId?: string | null }) {
    return first<PartnerCallRow>(
      await this.sql.unsafe(
        `update partner_calls set member_id = $2, external_id = $3, answered_leg_sid = $4, answered_at = $5,
           link_id = case when $6 then $7::uuid else link_id end
         where id = $1 and answered_at is null and finalized_at is null returning ${CALL_COLS}`,
        [id, a.memberId, a.externalId, a.legSid, a.at, a.linkId !== undefined, a.linkId ?? null],
      ),
    );
  }

  async recordLegDuration(id: string, legSid: string, durationS: number) {
    return (await this.sql`update partner_calls set talk_s = ${Math.max(0, Math.round(durationS))}
      where id = ${id} and answered_leg_sid = ${legSid} and finalized_at is null returning id`).length === 1;
  }

  async claimFinalize(id: string, at: Date) {
    return (await this.sql`update partner_calls set finalized_at = ${at} where id = ${id} and finalized_at is null returning id`).length === 1;
  }

  async finalizeCall(input: PartnerCallFinalizeInput): Promise<PartnerCallFinalizeResult | null> {
    return await this.sql.begin(async (tx) => {
      // Callback and reconciler instances serialize on this row. A crash rolls back the debit AND outbox.
      const call = first<PartnerCallRow>(await tx.unsafe(`select ${CALL_COLS} from partner_calls where call_sid = $1 for update`, [input.callSid]));
      if (!call || call.finalizedAt) return null;
      const partner = first<PartnerRow>(await tx.unsafe(`select ${PARTNER_COLS} from partners where id = $1 for update`, [call.partnerId]));
      if (!partner) throw new Error("unknown partner");
      const terms = callCompletionTerms(call, partner, input);
      let charged = 0;
      if (terms.cost > 0) {
        const debit = await this.applyCreditInTransaction(tx, { partnerId: partner.id, reason: "call", credits: terms.cost,
          idempotencyKey: `call:${call.callSid}`, reference: "call", meta: { callId: call.id, talkS: terms.talkS, cost: terms.cost }, at: terms.endedAt });
        if (debit.status !== "insufficient") charged = Math.abs(debit.row.delta);
      }
      const patch = callCompletionPatch(call, terms, charged);
      const completed = first<PartnerCallRow>(await tx.unsafe(`update partner_calls set ended_at=$2, talk_s=$3,
        credits_charged=$4, billing=$5, finalized_at=$6 where id=$1 returning ${CALL_COLS}`,
        [call.id, patch.endedAt, patch.talkS, charged, patch.billing, input.at]))!;
      // These methods use only the already pinned transaction connection (no nested transaction).
      const scoped = new PostgresPartnerRepository(tx as unknown as Sql);
      const link = call.linkId ? await scoped.getLink(call.linkId) : null;
      if (callCompletionAllowed(call, partner, link)) await scoped.enqueueEvent({ partnerId: partner.id, eventType: "call.completed",
        payload: callCompletionPayload(completed, terms.cost), at: input.at, linkId: call.linkId });
      return { call: completed, partner, cost: terms.cost, charged };
    }) as PartnerCallFinalizeResult | null;
  }

  async listCalls(partnerId: string, opts: { since?: Date; externalId?: string; limit: number }) {
    return (await this.sql.unsafe(
      `select ${CALL_COLS} from partner_calls
       where partner_id = $1 and ($2::timestamptz is null or started_at > $2) and ($3::text is null or external_id = $3)
       order by started_at, id limit $4`,
      [partnerId, opts.since ?? null, opts.externalId ?? null, opts.limit],
    )) as unknown as PartnerCallRow[];
  }

  async listRecentCalls(partnerId: string, limit: number) {
    return (await this.sql.unsafe(`select ${CALL_COLS} from partner_calls where partner_id = $1 order by started_at desc, id desc limit $2`, [
      partnerId,
      limit,
    ])) as unknown as PartnerCallRow[];
  }

  async countOpenOutboundCalls(memberId: string, since: Date) {
    const [row] = await this.sql`
      select count(*)::int as n from partner_calls
      where member_id = ${memberId} and direction = 'outbound' and finalized_at is null and started_at > ${since}`;
    return (row as { n: number }).n;
  }

  async listOpenCalls(startedBefore: Date, limit: number, after?: PartnerCallCursor) {
    return (await this.sql.unsafe(`select ${CALL_COLS} from partner_calls where finalized_at is null and started_at < $1
      and ($3::timestamptz is null or (started_at, id) > ($3::timestamptz, $4::uuid)) order by started_at, id limit $2`, [
      startedBefore, limit, after?.startedAt ?? null, after?.id ?? null,
    ])) as unknown as PartnerCallRow[];
  }

  async createLinkRequest(r: {
    partnerId: string;
    memberId: string;
    codeSha256: string;
    expiresAt: Date;
    at: Date;
    kind?: "link" | "upgrade";
    linkId?: string | null;
    scopes?: PartnerScopeRequestItem[];
  }) {
    return (await this.sql.begin(async (tx) => {
      await tx`update partner_link_requests set invalidated_at = ${r.at} where member_id = ${r.memberId} and used_at is null and invalidated_at is null`;
      return firstLinkRequest(
        await tx.unsafe(
          `insert into partner_link_requests (partner_id, member_id, code_sha256, expires_at, created_at, kind, link_id, scopes)
           values ($1, $2, $3, $4, $5, $6, $7, $8) returning ${LINK_REQUEST_COLS}`,
          [r.partnerId, r.memberId, r.codeSha256, r.expiresAt, r.at, r.kind ?? "link", r.linkId ?? null, tx.json((r.scopes ?? []) as unknown as Json) as never],
        ),
      )!;
    })) as PartnerLinkRequestRow;
  }

  async getLinkRequest(id: string) {
    return firstLinkRequest(await this.sql.unsafe(`select ${LINK_REQUEST_COLS} from partner_link_requests where id = $1`, [id]));
  }

  async findLinkRequestByHash(codeSha256: string) {
    return firstLinkRequest(await this.sql.unsafe(`select ${LINK_REQUEST_COLS} from partner_link_requests where code_sha256 = $1`, [codeSha256]));
  }

  async recordLinkRequestFailure(id: string, maxAttempts: number, at: Date) {
    return firstLinkRequest(
      await this.sql.unsafe(
        `update partner_link_requests set attempts = attempts + 1,
           invalidated_at = case when invalidated_at is null and attempts + 1 >= $2 then $3::timestamptz else invalidated_at end
         where id = $1 returning ${LINK_REQUEST_COLS}`,
        [id, maxAttempts, at],
      ),
    );
  }

  async consumeLinkRequest(id: string, at: Date) {
    return (
      await this.sql`update partner_link_requests set used_at = ${at}
        where id = ${id} and used_at is null and invalidated_at is null and expires_at > ${at} returning id`
    ).length === 1;
  }

  async createLink(l: { partnerId: string; memberId: string; userId: string; requestId: string | null; at: Date; grant: PartnerGrant }): Promise<PartnerLinkCreateResult> {
    try {
      const g = l.grant;
      const link = firstLink(
        await this.sql.unsafe(
          `insert into partner_member_links (partner_id, member_id, user_id, request_id, created_at, updated_at, consented_at,
             scopes, required_scopes, purposes, consent_version, scope_set_version)
           values ($1, $2, $3, $4, $5, $5, $5, $6::text[], $7::text[], $8, $9, $10) returning ${LINK_COLS}`,
          [l.partnerId, l.memberId, l.userId, l.requestId, l.at, g.scopes, g.requiredScopes, this.sql.json(g.purposes as Json) as never, g.consentVersion, g.scopeSetVersion] as never[],
        ),
      )!;
      return { status: "created", link };
    } catch (err) {
      // The partial unique indexes of 0027 are the source of truth (two approvals at once cannot both win).
      const e = err as { code?: string; constraint_name?: string };
      if (e.code === "23505" && e.constraint_name === "partner_member_links_member_active") return { status: "member_taken" };
      if (e.code === "23505" && e.constraint_name === "partner_member_links_user_active") return { status: "user_taken" };
      throw err;
    }
  }

  async getLink(id: string) {
    return firstLink(await this.sql.unsafe(`select ${LINK_COLS} from partner_member_links where id = $1`, [id]));
  }

  async getActiveLinkByMember(memberId: string) {
    return firstLink(await this.sql.unsafe(`select ${LINK_COLS} from partner_member_links where member_id = $1 and revoked_at is null`, [memberId]));
  }

  async getActiveLinkByUser(partnerId: string, userId: string) {
    return firstLink(
      await this.sql.unsafe(`select ${LINK_COLS} from partner_member_links where partner_id = $1 and user_id = $2 and revoked_at is null`, [partnerId, userId]),
    );
  }

  async listActiveLinksByUser(userId: string) {
    return ((await this.sql.unsafe(`select ${LINK_COLS} from partner_member_links where user_id = $1 and revoked_at is null order by created_at desc, id`, [
      userId,
    ])) as unknown as LinkRowText[]).map(linkRow);
  }

  async revokeLink(id: string, by: "user" | "partner" | "system", at: Date) {
    return firstLink(
      await this.sql.unsafe(`update partner_member_links set revoked_at = $2, revoked_by = $3 where id = $1 and revoked_at is null returning ${LINK_COLS}`, [id, at, by]),
    );
  }

  async setLinkNumber(id: string, numberId: string | null) {
    return firstLink(
      await this.sql.unsafe(`update partner_member_links set number_id = $2 where id = $1 and revoked_at is null returning ${LINK_COLS}`, [id, numberId]),
    );
  }

  async setLinkGrant(id: string, grant: PartnerGrant, at: Date) {
    return firstLink(
      await this.sql.unsafe(
        `update partner_member_links set scopes = $2::text[], required_scopes = $3::text[], purposes = $4, consent_version = $5, scope_set_version = $6,
           consented_at = $7 where id = $1 and revoked_at is null returning ${LINK_COLS}`,
        [id, grant.scopes, grant.requiredScopes, this.sql.json(grant.purposes as Json) as never, grant.consentVersion, grant.scopeSetVersion, at] as never[],
      ),
    );
  }

  async addTermsAcceptance(t: Omit<PartnerTermsAcceptanceRow, "id" | "createdAt"> & { at: Date }) {
    const r = first<TermsRowText>(
      await this.sql.unsafe(
        `insert into partner_terms_acceptances (partner_id, terms_version, accepted_at, signer_name, signer_title, legal_name, privacy_contact_email, purposes, recorded_by, created_at)
         values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) returning ${TERMS_COLS}`,
        [t.partnerId, t.termsVersion, t.acceptedAt, t.signerName, t.signerTitle, t.legalName, t.privacyContactEmail, this.sql.json(t.purposes as Json) as never, t.recordedBy, t.at] as never[],
      ),
    )!;
    return termsRow(r);
  }

  async latestTermsAcceptance(partnerId: string) {
    const r = first<TermsRowText>(
      await this.sql.unsafe(`select ${TERMS_COLS} from partner_terms_acceptances where partner_id = $1 order by created_at desc, id desc limit 1`, [partnerId]),
    );
    return r ? termsRow(r) : null;
  }

  async addConsentReceipt(r: Omit<PartnerConsentReceiptRow, "id" | "createdAt"> & { at: Date }) {
    const row = first<ReceiptRowText>(
      await this.sql.unsafe(
        `insert into partner_consent_receipts (link_id, partner_id, member_id, user_id, action, actor, scopes, changed, required_scopes, purposes,
           consent_version, scope_set_version, terms_version, device, network, created_at)
         values ($1, $2, $3, $4, $5, $6, $7::text[], $8::text[], $9::text[], $10, $11, $12, $13, $14, $15, $16) returning ${RECEIPT_COLS}`,
        [
          r.linkId,
          r.partnerId,
          r.memberId,
          r.userId,
          r.action,
          r.actor,
          r.scopes,
          r.changed,
          r.requiredScopes,
          this.sql.json(r.purposes as Json) as never,
          r.consentVersion,
          r.scopeSetVersion,
          r.termsVersion,
          r.device,
          r.network,
          r.at,
        ] as never[],
      ),
    )!;
    return receiptRow(row);
  }

  async listConsentReceipts(linkId: string, limit: number) {
    return ((await this.sql.unsafe(`select ${RECEIPT_COLS} from partner_consent_receipts where link_id = $1 order by created_at desc, id desc limit $2`, [
      linkId,
      limit,
    ])) as unknown as ReceiptRowText[]).map(receiptRow);
  }

  async createConsultation(c: Omit<PartnerConsultationRow, "id" | "createdAt"> & { at: Date }) {
    return first<PartnerConsultationRow>(
      await this.sql.unsafe(
        `insert into partner_consultations (partner_id, member_id, link_id, meeting_id, reference, created_at) values ($1, $2, $3, $4, $5, $6) returning ${CONSULTATION_COLS}`,
        [c.partnerId, c.memberId, c.linkId, c.meetingId, c.reference, c.at],
      ),
    )!;
  }

  async getConsultation(partnerId: string, id: string) {
    return first<PartnerConsultationRow>(await this.sql.unsafe(`select ${CONSULTATION_COLS} from partner_consultations where id = $1 and partner_id = $2`, [id, partnerId]));
  }

  async getConsultationByMeeting(meetingId: string) {
    return first<PartnerConsultationRow>(await this.sql.unsafe(`select ${CONSULTATION_COLS} from partner_consultations where meeting_id = $1`, [meetingId]));
  }

  async listConsultations(partnerId: string, opts: { memberId?: string; limit: number }) {
    return (await this.sql.unsafe(
      `select ${CONSULTATION_COLS} from partner_consultations where partner_id = $1 and ($2::uuid is null or member_id = $2) order by created_at desc, id desc limit $3`,
      [partnerId, opts.memberId ?? null, opts.limit],
    )) as unknown as PartnerConsultationRow[];
  }

  async logAccess(e: Omit<PartnerAccessLogRow, "id">) {
    await this.sql`insert into partner_access_log (partner_id, link_id, scope, route, outcome, at)
      values (${e.partnerId}, ${e.linkId}, ${e.scope}, ${e.route}, ${e.outcome}, ${e.at})`;
  }

  async listAccessLog(linkId: string, limit: number) {
    return (await this.sql.unsafe(`select ${ACCESS_COLS} from partner_access_log where link_id = $1 order by at desc, id desc limit $2`, [
      linkId,
      limit,
    ])) as unknown as PartnerAccessLogRow[];
  }

  async pruneAccessLog(before: Date) {
    return (await this.sql`delete from partner_access_log where at < ${before} returning id`).length;
  }

  async getAvailability(memberId: string) {
    const r = first<AvailabilityRowText>(await this.sql.unsafe(`select ${AVAILABILITY_COLS} from partner_member_availability where member_id = $1`, [memberId]));
    return r ? availabilityRow(r) : null;
  }

  async listAvailability(partnerId: string) {
    const rows = (await this.sql.unsafe(`select ${AVAILABILITY_COLS} from partner_member_availability where partner_id = $1 order by member_id`, [
      partnerId,
    ])) as unknown as AvailabilityRowText[];
    return rows.map(availabilityRow);
  }

  async upsertAvailability(partnerId: string, memberId: string, patch: PartnerAvailabilityPatch) {
    // One statement: insert with the defaults, or update only the fields the patch defines ($n is null-safe with the
    // `has` flags, so « clear to null » and « leave as is » stay distinct).
    const has = (k: keyof PartnerAvailabilityPatch) => patch[k] !== undefined;
    // The jsonb parameter is serialized by the driver: pass the object itself (a string would be stored as a JSON string).
    const weekly = patch.weekly ?? null;
    const r = first<AvailabilityRowText>(
      await this.sql.unsafe(
        `insert into partner_member_availability (member_id, partner_id, status, weekly, until, user_status)
         values ($1, $2, coalesce($3, 'available'), $5::jsonb, $7, $9)
         on conflict (member_id) do update set
           status = case when $4 then excluded.status else partner_member_availability.status end,
           weekly = case when $6 then excluded.weekly else partner_member_availability.weekly end,
           until = case when $8 then excluded.until else partner_member_availability.until end,
           user_status = case when $10 then excluded.user_status else partner_member_availability.user_status end
         returning ${AVAILABILITY_COLS}`,
        [memberId, partnerId, patch.status ?? null, has("status"), weekly, has("weekly"), patch.until ?? null, has("until"), patch.userStatus ?? null, has("userStatus")] as never[],
      ),
    )!;
    return availabilityRow(r);
  }

  async swapLinkSubscriptionState(linkId: string, state: string) {
    const rows = await this.sql`update partner_member_links set subscription_state = ${state}
      where id = ${linkId} and revoked_at is null and subscription_state is distinct from ${state} returning id`;
    return rows.length > 0;
  }

  async enqueueEvent(e: { partnerId: string; eventType: PartnerWebhookEventRow["eventType"]; payload: Record<string, unknown>; at: Date; linkId?: string | null }) {
    return firstEvent(
      await this.sql.unsafe(
        `insert into partner_webhook_events (partner_id, event_type, payload, next_attempt_at, created_at, link_id) values ($1, $2, $3, $4, $4, $5) returning ${EVENT_COLS}`,
        [e.partnerId, e.eventType, this.sql.json(e.payload as Json) as never, e.at, e.linkId ?? null],
      ),
    )!;
  }

  async listDueEvents(now: Date, limit: number) {
    return ((await this.sql.unsafe(
      `select ${EVENT_COLS} from partner_webhook_events
       where delivered_at is null and next_attempt_at is not null and next_attempt_at <= $1 order by created_at limit $2`,
      [now, limit],
    )) as unknown as EventRowText[]).map(eventRow);
  }

  async claimEventForDelivery(id: string, now: Date, leaseUntil: Date) {
    const rows = await this.sql.unsafe(
      `update partner_webhook_events set next_attempt_at = $3
       where id = $1 and delivered_at is null and next_attempt_at is not null and next_attempt_at <= $2 returning id`,
      [id, now, leaseUntil] as never[],
    );
    return rows.length > 0;
  }

  async markEventDelivered(id: string, at: Date) {
    await this.sql`update partner_webhook_events set delivered_at = ${at}, next_attempt_at = null, attempts = attempts + 1 where id = ${id}`;
  }

  async markEventFailed(id: string, error: string, nextAttemptAt: Date | null) {
    await this.sql`update partner_webhook_events set last_error = ${error.slice(0, 300)}, next_attempt_at = ${nextAttemptAt}, attempts = attempts + 1 where id = ${id}`;
  }

  async getEvent(id: string) {
    return firstEvent(await this.sql.unsafe(`select ${EVENT_COLS} from partner_webhook_events where id = $1`, [id]));
  }
}
