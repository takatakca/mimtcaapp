import { randomUUID } from "node:crypto";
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
import type { PartnerScopeRequestItem } from "@mimt/shared";

import { callCompletionAllowed, callCompletionPatch, callCompletionPayload, callCompletionTerms } from "./partnerCallFinalization.js";

const copy = <T>(v: T): T => structuredClone(v);

/** Same rules as 0023_partners.sql and PostgresPartnerRepository (single-threaded: every call is atomic). */
export class MemoryPartnerRepository implements PartnerRepository {
  readonly partners: PartnerRow[] = [];
  readonly keys: PartnerApiKeyRow[] = [];
  readonly members: PartnerMemberRow[] = [];
  readonly huntGroups: PartnerHuntGroupRow[] = [];
  readonly ledger: PartnerLedgerRow[] = [];
  readonly calls: PartnerCallRow[] = [];
  readonly events: PartnerWebhookEventRow[] = [];
  readonly linkRequests: PartnerLinkRequestRow[] = [];
  readonly links: PartnerMemberLinkRow[] = [];
  readonly availability: PartnerAvailabilityRow[] = [];
  readonly terms: PartnerTermsAcceptanceRow[] = [];
  readonly receipts: PartnerConsentReceiptRow[] = [];
  readonly accessLog: PartnerAccessLogRow[] = [];
  readonly consultations: PartnerConsultationRow[] = [];
  /** Last subscription view sent per link (0028 partner_member_links.subscription_state). */
  readonly subscriptionStates = new Map<string, string>();

  async createPartner(p: { businessId: string; name: string; slug?: string | null; creditPerMinute: number | null; createdBy: string | null }) {
    if (this.partners.some((x) => x.businessId === p.businessId)) throw new Error("partner exists for this business");
    if (p.slug && this.partners.some((x) => x.slug === p.slug)) throw new Error("partner slug taken");
    const now = new Date();
    const row: PartnerRow = {
      ...p,
      slug: p.slug ?? null,
      id: randomUUID(),
      status: "active",
      creditBalance: 0,
      webhookUrl: null,
      webhookSecretEncrypted: null,
      creditsExhaustedAt: null,
      createdAt: now,
      updatedAt: now,
    };
    this.partners.push(row);
    return copy(row);
  }

  async getPartner(id: string) {
    const p = this.partners.find((x) => x.id === id);
    return p ? copy(p) : null;
  }

  async getPartnerByBusiness(businessId: string) {
    const p = this.partners.find((x) => x.businessId === businessId);
    return p ? copy(p) : null;
  }

  async getPartnerBySlug(slug: string) {
    const p = this.partners.find((x) => x.slug === slug);
    return p ? copy(p) : null;
  }

  async listPartners() {
    return this.partners.slice().sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime()).map(copy);
  }

  async updatePartner(id: string, patch: PartnerPatch) {
    const p = this.partners.find((x) => x.id === id);
    if (!p) return null;
    if (patch.slug && this.partners.some((x) => x.id !== id && x.slug === patch.slug)) throw new Error("partner slug taken");
    Object.assign(p, Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== undefined)), { updatedAt: new Date() });
    return copy(p);
  }

  async markCreditsExhausted(id: string, at: Date) {
    const p = this.partners.find((x) => x.id === id);
    if (!p || p.creditsExhaustedAt) return false;
    p.creditsExhaustedAt = at;
    p.updatedAt = new Date();
    return true;
  }

  async createApiKey(k: Pick<PartnerApiKeyRow, "partnerId" | "prefix" | "keySha256" | "label" | "createdBy">) {
    if (this.keys.some((x) => x.keySha256 === k.keySha256)) throw new Error("duplicate key hash");
    const row: PartnerApiKeyRow = { ...k, id: randomUUID(), createdAt: new Date(), lastUsedAt: null, revokedAt: null };
    this.keys.push(row);
    return copy(row);
  }

  async findApiKeyByHash(keySha256: string) {
    const k = this.keys.find((x) => x.keySha256 === keySha256);
    return k ? copy(k) : null;
  }

  async listApiKeys(partnerId: string) {
    return this.keys
      .filter((k) => k.partnerId === partnerId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .map(copy);
  }

  async revokeApiKey(partnerId: string, id: string, at: Date) {
    const k = this.keys.find((x) => x.id === id && x.partnerId === partnerId && !x.revokedAt);
    if (!k) return null;
    k.revokedAt = at;
    return copy(k);
  }

  async touchApiKey(id: string, at: Date) {
    const k = this.keys.find((x) => x.id === id);
    if (k) k.lastUsedAt = at;
  }

  async upsertMember(partnerId: string, externalId: string, fields: PartnerMemberFields) {
    const now = new Date();
    const existing = this.members.find((m) => m.partnerId === partnerId && m.externalId === externalId);
    if (existing) {
      Object.assign(existing, fields, { updatedAt: now });
      return { member: copy(existing), created: false };
    }
    const row: PartnerMemberRow = { ...fields, id: randomUUID(), partnerId, externalId, createdAt: now, updatedAt: now };
    this.members.push(row);
    return { member: copy(row), created: true };
  }

  async getMember(partnerId: string, externalId: string) {
    const m = this.members.find((x) => x.partnerId === partnerId && x.externalId === externalId);
    return m ? copy(m) : null;
  }

  async getMemberById(id: string) {
    const m = this.members.find((x) => x.id === id);
    return m ? copy(m) : null;
  }

  async getMemberByExtension(extensionId: string) {
    const m = this.members.find((x) => x.extensionId === extensionId);
    return m ? copy(m) : null;
  }

  async listMembers(partnerId: string) {
    return this.members
      .filter((m) => m.partnerId === partnerId)
      .sort((a, b) => (a.externalId < b.externalId ? -1 : a.externalId > b.externalId ? 1 : 0))
      .map(copy);
  }

  async upsertHuntGroup(h: { partnerId: string; key: string; ringGroupId: string }) {
    const now = new Date();
    const existing = this.huntGroups.find((g) => g.partnerId === h.partnerId && g.key === h.key);
    if (existing) {
      Object.assign(existing, { ringGroupId: h.ringGroupId, updatedAt: now });
      return copy(existing);
    }
    const row: PartnerHuntGroupRow = { ...h, id: randomUUID(), createdAt: now, updatedAt: now };
    this.huntGroups.push(row);
    return copy(row);
  }

  async getHuntGroup(partnerId: string, key: string) {
    const g = this.huntGroups.find((x) => x.partnerId === partnerId && x.key === key);
    return g ? copy(g) : null;
  }

  async getHuntGroupByRingGroup(ringGroupId: string) {
    const g = this.huntGroups.find((x) => x.ringGroupId === ringGroupId);
    return g ? copy(g) : null;
  }

  async listHuntGroups(partnerId: string) {
    return this.huntGroups
      .filter((g) => g.partnerId === partnerId)
      .sort((a, b) => (a.key < b.key ? -1 : 1))
      .map(copy);
  }

  async applyCredit(input: PartnerCreditInput): Promise<PartnerCreditResult> {
    return this.applyCreditSync(input);
  }

  private applyCreditSync(input: PartnerCreditInput): PartnerCreditResult {
    const p = this.partners.find((x) => x.id === input.partnerId);
    if (!p) throw new Error("unknown partner");
    const seen = this.ledger.find((l) => l.idempotencyKey === input.idempotencyKey);
    if (seen) return { status: "duplicate", row: copy(seen), balance: p.creditBalance };
    if (input.idempotencyKey.length < 3 || input.idempotencyKey.length > 300) throw new Error("idempotency key length");
    let delta: number;
    if (input.reason === "topup") {
      if (!(input.credits > 0)) throw new Error("top-up must be positive");
      delta = input.credits;
    } else if (input.reason === "call") {
      if (input.credits < 0) throw new Error("call cost must be >= 0");
      delta = 0 - Math.min(input.credits, p.creditBalance);
    } else {
      if (p.creditBalance + input.credits < 0) return { status: "insufficient", balance: p.creditBalance };
      delta = input.credits;
    }
    const balance = p.creditBalance + delta;
    if (balance < 0) throw new Error("balance would be negative");
    p.creditBalance = balance;
    const row: PartnerLedgerRow = {
      id: randomUUID(),
      partnerId: p.id,
      delta,
      reason: input.reason,
      reference: input.reference,
      idempotencyKey: input.idempotencyKey,
      balanceAfter: balance,
      meta: { ...(input.meta ?? {}) },
      createdBy: input.createdBy ?? null,
      createdAt: input.at,
    };
    this.ledger.push(row);
    return { status: "applied", row: copy(row), balance };
  }

  async listLedger(partnerId: string, limit: number) {
    return this.ledger
      .filter((l) => l.partnerId === partnerId)
      .slice()
      .reverse()
      .slice(0, limit)
      .map(copy);
  }

  async createCallOnce(c: NewPartnerCall) {
    const created = !this.calls.some((x) => x.callSid === c.callSid);
    return { call: await this.createCall(c), created };
  }

  async createCall(c: NewPartnerCall) {
    const existing = this.calls.find((x) => x.callSid === c.callSid);
    if (existing) return copy(existing);
    const row: PartnerCallRow = {
      ...c,
      id: randomUUID(),
      memberId: c.memberId ?? null,
      externalId: c.externalId ?? null,
      reference: c.reference ?? null,
      linkId: c.linkId ?? null,
      answeredLegSid: null,
      answeredAt: null,
      endedAt: null,
      talkS: null,
      creditsCharged: 0,
      billing: "pending",
      recordingId: null,
      finalizedAt: null,
      createdAt: new Date(),
    };
    this.calls.push(row);
    return copy(row);
  }

  async getCallBySid(callSid: string) {
    const c = this.calls.find((x) => x.callSid === callSid);
    return c ? copy(c) : null;
  }

  async getCallByRecording(partnerId: string, recordingId: string) {
    const c = this.calls.find((x) => x.partnerId === partnerId && x.recordingId === recordingId);
    return c ? copy(c) : null;
  }

  async updateCall(id: string, patch: PartnerCallPatch) {
    const c = this.calls.find((x) => x.id === id);
    if (!c) return null;
    Object.assign(c, Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== undefined)));
    return copy(c);
  }

  async markAnswered(id: string, a: { memberId: string; externalId: string; legSid: string; at: Date; linkId?: string | null }) {
    const c = this.calls.find((x) => x.id === id);
    if (!c || c.answeredAt || c.finalizedAt) return null;
    Object.assign(c, { memberId: a.memberId, externalId: a.externalId, answeredLegSid: a.legSid, answeredAt: a.at });
    if (a.linkId !== undefined) c.linkId = a.linkId;
    return copy(c);
  }

  async recordLegDuration(id: string, legSid: string, durationS: number) {
    const call = this.calls.find((c) => c.id === id);
    if (!call || call.finalizedAt || call.answeredLegSid !== legSid) return false;
    call.talkS = Math.max(0, Math.round(durationS));
    return true;
  }

  async claimFinalize(id: string, at: Date) {
    const c = this.calls.find((x) => x.id === id);
    if (!c || c.finalizedAt) return false;
    c.finalizedAt = at;
    return true;
  }

  async finalizeCall(input: PartnerCallFinalizeInput): Promise<PartnerCallFinalizeResult | null> {
    // No await: other memory operations cannot observe/modify this transaction midway.
    const call = this.calls.find((c) => c.callSid === input.callSid);
    if (!call || call.finalizedAt) return null;
    const partner = this.partners.find((p) => p.id === call.partnerId);
    if (!partner) throw new Error("unknown partner");
    const beforeCall = copy(call), beforePartner = copy(partner);
    const ledgerLength = this.ledger.length, eventLength = this.events.length;
    try {
      const terms = callCompletionTerms(call, partner, input);
      let charged = 0;
      if (terms.cost > 0) {
        const debit = this.applyCreditSync({ partnerId: partner.id, reason: "call", credits: terms.cost,
          idempotencyKey: `call:${call.callSid}`, reference: "call", meta: { callId: call.id, talkS: terms.talkS, cost: terms.cost }, at: terms.endedAt });
        if (debit.status !== "insufficient") charged = Math.abs(debit.row.delta);
      }
      Object.assign(call, callCompletionPatch(call, terms, charged), { finalizedAt: input.at });
      const link = call.linkId ? this.links.find((l) => l.id === call.linkId) ?? null : null;
      if (callCompletionAllowed(call, partner, link)) this.enqueueEventSync({ partnerId: partner.id, eventType: "call.completed",
        payload: callCompletionPayload(call, terms.cost), at: input.at, linkId: call.linkId });
      return { call: copy(call), partner: copy(partner), cost: terms.cost, charged };
    } catch (err) {
      Object.assign(call, beforeCall);
      Object.assign(partner, beforePartner);
      this.ledger.length = ledgerLength;
      this.events.length = eventLength;
      throw err;
    }
  }

  async listCalls(partnerId: string, opts: { since?: Date; externalId?: string; limit: number }) {
    return this.calls
      .filter(
        (c) =>
          c.partnerId === partnerId &&
          (!opts.since || c.startedAt.getTime() > opts.since.getTime()) &&
          (!opts.externalId || c.externalId === opts.externalId),
      )
      .sort((a, b) => a.startedAt.getTime() - b.startedAt.getTime())
      .slice(0, opts.limit)
      .map(copy);
  }

  async listRecentCalls(partnerId: string, limit: number) {
    return this.calls
      .filter((c) => c.partnerId === partnerId)
      .sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime())
      .slice(0, limit)
      .map(copy);
  }

  async countOpenOutboundCalls(memberId: string, since: Date) {
    return this.calls.filter((c) => c.memberId === memberId && c.direction === "outbound" && !c.finalizedAt && c.startedAt.getTime() > since.getTime()).length;
  }

  async listOpenCalls(startedBefore: Date, limit: number, after?: PartnerCallCursor) {
    return this.calls
      .filter((c) => !c.finalizedAt && c.startedAt.getTime() < startedBefore.getTime() && (!after || c.startedAt > after.startedAt || (c.startedAt.getTime() === after.startedAt.getTime() && c.id > after.id)))
      .sort((a, b) => a.startedAt.getTime() - b.startedAt.getTime() || a.id.localeCompare(b.id))
      .slice(0, limit)
      .map(copy);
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
    if (this.linkRequests.some((x) => x.codeSha256 === r.codeSha256)) throw new Error("duplicate link code hash");
    for (const old of this.linkRequests) if (old.memberId === r.memberId && !old.usedAt && !old.invalidatedAt) old.invalidatedAt = r.at;
    const row: PartnerLinkRequestRow = {
      id: randomUUID(),
      partnerId: r.partnerId,
      memberId: r.memberId,
      codeSha256: r.codeSha256,
      expiresAt: r.expiresAt,
      attempts: 0,
      usedAt: null,
      invalidatedAt: null,
      kind: r.kind ?? "link",
      linkId: r.linkId ?? null,
      scopes: copy(r.scopes ?? []),
      createdAt: r.at,
    };
    if ((row.kind === "upgrade") !== Boolean(row.linkId)) throw new Error("an upgrade request needs its link, a link request has none");
    this.linkRequests.push(row);
    return copy(row);
  }

  async getLinkRequest(id: string) {
    const r = this.linkRequests.find((x) => x.id === id);
    return r ? copy(r) : null;
  }

  async findLinkRequestByHash(codeSha256: string) {
    const r = this.linkRequests.find((x) => x.codeSha256 === codeSha256);
    return r ? copy(r) : null;
  }

  async recordLinkRequestFailure(id: string, maxAttempts: number, at: Date) {
    const r = this.linkRequests.find((x) => x.id === id);
    if (!r) return null;
    r.attempts += 1;
    if (r.attempts >= maxAttempts && !r.invalidatedAt) r.invalidatedAt = at;
    return copy(r);
  }

  async consumeLinkRequest(id: string, at: Date) {
    const r = this.linkRequests.find((x) => x.id === id);
    if (!r || r.usedAt || r.invalidatedAt || r.expiresAt.getTime() <= at.getTime()) return false;
    r.usedAt = at;
    return true;
  }

  async createLink(l: { partnerId: string; memberId: string; userId: string; requestId: string | null; at: Date; grant: PartnerGrant }): Promise<PartnerLinkCreateResult> {
    const active = this.links.filter((x) => !x.revokedAt);
    if (active.some((x) => x.memberId === l.memberId)) return { status: "member_taken" };
    if (active.some((x) => x.partnerId === l.partnerId && x.userId === l.userId)) return { status: "user_taken" };
    const { at, grant, ...ids } = l;
    const row: PartnerMemberLinkRow = {
      ...ids,
      ...copy(grant),
      id: randomUUID(),
      numberId: null,
      createdAt: at,
      updatedAt: at,
      revokedAt: null,
      revokedBy: null,
      consentedAt: at,
    };
    this.links.push(row);
    return { status: "created", link: copy(row) };
  }

  async getLink(id: string) {
    const l = this.links.find((x) => x.id === id);
    return l ? copy(l) : null;
  }

  async getActiveLinkByMember(memberId: string) {
    const l = this.links.find((x) => x.memberId === memberId && !x.revokedAt);
    return l ? copy(l) : null;
  }

  async getActiveLinkByUser(partnerId: string, userId: string) {
    const l = this.links.find((x) => x.partnerId === partnerId && x.userId === userId && !x.revokedAt);
    return l ? copy(l) : null;
  }

  async listActiveLinksByUser(userId: string) {
    return this.links
      .filter((x) => x.userId === userId && !x.revokedAt)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .map(copy);
  }

  async revokeLink(id: string, by: "user" | "partner" | "system", at: Date) {
    const l = this.links.find((x) => x.id === id && !x.revokedAt);
    if (!l) return null;
    Object.assign(l, { revokedAt: at, revokedBy: by, updatedAt: at });
    return copy(l);
  }

  async setLinkNumber(id: string, numberId: string | null) {
    const l = this.links.find((x) => x.id === id && !x.revokedAt);
    if (!l) return null;
    Object.assign(l, { numberId, updatedAt: new Date() });
    return copy(l);
  }

  async setLinkGrant(id: string, grant: PartnerGrant, at: Date) {
    const l = this.links.find((x) => x.id === id && !x.revokedAt);
    if (!l) return null;
    Object.assign(l, copy(grant), { consentedAt: at, updatedAt: at });
    return copy(l);
  }

  async addTermsAcceptance(t: Omit<PartnerTermsAcceptanceRow, "id" | "createdAt"> & { at: Date }) {
    const { at, ...rest } = t;
    const row: PartnerTermsAcceptanceRow = { ...copy(rest), id: randomUUID(), createdAt: at };
    this.terms.push(row);
    return copy(row);
  }

  async latestTermsAcceptance(partnerId: string) {
    const rows = this.terms.filter((t) => t.partnerId === partnerId);
    return rows.length ? copy(rows[rows.length - 1]!) : null;
  }

  async addConsentReceipt(r: Omit<PartnerConsentReceiptRow, "id" | "createdAt"> & { at: Date }) {
    const { at, ...rest } = r;
    const row: PartnerConsentReceiptRow = { ...copy(rest), id: randomUUID(), createdAt: at };
    this.receipts.push(row);
    return copy(row);
  }

  async listConsentReceipts(linkId: string, limit: number) {
    return this.receipts.filter((r) => r.linkId === linkId).reverse().slice(0, limit).map(copy);
  }

  async createConsultation(c: Omit<PartnerConsultationRow, "id" | "createdAt"> & { at: Date }) {
    const { at, ...rest } = c;
    if (this.consultations.some((x) => x.meetingId === c.meetingId)) throw new Error("duplicate key value violates unique constraint partner_consultations_meeting_id_key");
    const row: PartnerConsultationRow = { ...rest, id: randomUUID(), createdAt: at };
    this.consultations.push(row);
    return copy(row);
  }

  async getConsultation(partnerId: string, id: string) {
    const r = this.consultations.find((c) => c.id === id && c.partnerId === partnerId);
    return r ? copy(r) : null;
  }

  async getConsultationByMeeting(meetingId: string) {
    const r = this.consultations.find((c) => c.meetingId === meetingId);
    return r ? copy(r) : null;
  }

  async listConsultations(partnerId: string, opts: { memberId?: string; limit: number }) {
    return this.consultations
      .filter((c) => c.partnerId === partnerId && (!opts.memberId || c.memberId === opts.memberId))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, opts.limit)
      .map(copy);
  }

  async logAccess(e: Omit<PartnerAccessLogRow, "id">) {
    this.accessLog.push({ ...e, id: randomUUID() });
  }

  async listAccessLog(linkId: string, limit: number) {
    return this.accessLog
      .filter((e) => e.linkId === linkId)
      .sort((a, b) => b.at.getTime() - a.at.getTime())
      .slice(0, limit)
      .map(copy);
  }

  async pruneAccessLog(before: Date) {
    const keep = this.accessLog.filter((e) => e.at.getTime() >= before.getTime());
    const deleted = this.accessLog.length - keep.length;
    this.accessLog.splice(0, this.accessLog.length, ...keep);
    return deleted;
  }

  async getAvailability(memberId: string) {
    const a = this.availability.find((x) => x.memberId === memberId);
    return a ? copy(a) : null;
  }

  async listAvailability(partnerId: string) {
    return this.availability.filter((x) => x.partnerId === partnerId).map(copy);
  }

  async upsertAvailability(partnerId: string, memberId: string, patch: PartnerAvailabilityPatch) {
    const now = new Date();
    let a = this.availability.find((x) => x.memberId === memberId);
    if (!a) {
      a = { memberId, partnerId, status: "available", weekly: null, until: null, userStatus: null, createdAt: now, updatedAt: now };
      this.availability.push(a);
    }
    Object.assign(a, copy(Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== undefined))), { updatedAt: now });
    return copy(a);
  }

  async swapLinkSubscriptionState(linkId: string, state: string) {
    const l = this.links.find((x) => x.id === linkId && !x.revokedAt);
    if (!l || this.subscriptionStates.get(linkId) === state) return false;
    this.subscriptionStates.set(linkId, state);
    return true;
  }

  async enqueueEvent(e: { partnerId: string; eventType: PartnerWebhookEventRow["eventType"]; payload: Record<string, unknown>; at: Date; linkId?: string | null }) {
    return this.enqueueEventSync(e);
  }

  private enqueueEventSync(e: { partnerId: string; eventType: PartnerWebhookEventRow["eventType"]; payload: Record<string, unknown>; at: Date; linkId?: string | null }) {
    const row: PartnerWebhookEventRow = {
      id: randomUUID(),
      partnerId: e.partnerId,
      eventType: e.eventType,
      payload: copy(e.payload),
      attempts: 0,
      nextAttemptAt: e.at,
      deliveredAt: null,
      lastError: null,
      linkId: e.linkId ?? null,
      createdAt: e.at,
    };
    this.events.push(row);
    return copy(row);
  }

  async listDueEvents(now: Date, limit: number) {
    return this.events
      .filter((e) => !e.deliveredAt && e.nextAttemptAt && e.nextAttemptAt.getTime() <= now.getTime())
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
      .slice(0, limit)
      .map(copy);
  }

  async claimEventForDelivery(id: string, now: Date, leaseUntil: Date) {
    const e = this.events.find((x) => x.id === id);
    if (!e || e.deliveredAt || !e.nextAttemptAt || e.nextAttemptAt.getTime() > now.getTime()) return false;
    e.nextAttemptAt = leaseUntil;
    return true;
  }

  async markEventDelivered(id: string, at: Date) {
    const e = this.events.find((x) => x.id === id);
    if (e) Object.assign(e, { deliveredAt: at, nextAttemptAt: null, attempts: e.attempts + 1 });
  }

  async markEventFailed(id: string, error: string, nextAttemptAt: Date | null) {
    const e = this.events.find((x) => x.id === id);
    if (e) Object.assign(e, { lastError: error.slice(0, 300), nextAttemptAt, attempts: e.attempts + 1 });
  }

  async getEvent(id: string) {
    const e = this.events.find((x) => x.id === id);
    return e ? copy(e) : null;
  }
}
