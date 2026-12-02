// « MIMT Connect »: video consultations (issue #97 lot C point 6, docs/MIMT-CONNECT.md « Consultations vidéo »).
//
// A partner books, for a linked member who granted `video.host`, a MIMT meeting (routes/meetings.ts, LiveKit) on the
// partner's business, hosted by that member. The member joins from Réunions in the MIMT apps; the partner hands the
// guest link to its client. The partner never joins, never sees what is said, and MIMT records nothing: meetings have
// no recording or AI summary. The meeting uses the partner business's plan (video_meetings), not the member's.
import { createHash, randomBytes } from "node:crypto";
import { MEETING_GUEST_LINK_TTL_S, type PartnerConsultationDto, type PartnerConsultationCreated } from "@mimt/shared";
import type { AppDeps } from "../deps.js";
import { badRequest, conflict, forbidden, notConfigured, notFound } from "../lib/errors.js";
import type { MeetingRow } from "../repo/meetings.js";
import type { PartnerConsultationRow, PartnerMemberRow, PartnerRow } from "../repo/partners.js";
import type { BusinessRow } from "../repo/pbxTypes.js";
import { getFeatures } from "./accounts.js";
import { assertScope, hasScope, type AccessContext } from "./partnerConsent.js";
import { emitPartnerEvent } from "./partners.js";

/** Most consultations returned by one list call. */
export const CONSULTATIONS_LIST_MAX = 100;

const appBase = (deps: AppDeps) => deps.config.APP_BASE_URL.replace(/\/$/, "");
const iso = (d: Date | null) => (d ? d.toISOString() : null);
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

function dto(deps: AppDeps, c: PartnerConsultationRow, m: MeetingRow, externalId: string): PartnerConsultationDto {
  return {
    id: c.id,
    externalId,
    reference: c.reference,
    title: m.title,
    status: m.status,
    scheduledStart: iso(m.scheduledStart),
    scheduledEnd: iso(m.scheduledEnd),
    startedAt: iso(m.startedAt),
    endedAt: iso(m.endedAt),
    // The member's own page in the MIMT apps (sign-in required): the partner can show it as « Ouvrir dans MIMT ».
    hostUrl: `${appBase(deps)}/reunions/${m.id}`,
    createdAt: c.createdAt.toISOString(),
  };
}

/** A fresh single guest link (the token is shown once; only its SHA-256 is stored). */
async function newGuestLink(deps: AppDeps, meetingId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(deps.now().getTime() + MEETING_GUEST_LINK_TTL_S * 1000);
  await deps.repo.meetings.createInvite({ meetingId, email: null, userId: null, role: "guest", guestTokenHash: hashToken(token), expiresAt });
  return { guestUrl: `${appBase(deps)}/reunion/${token}`, guestUrlExpiresAt: expiresAt.toISOString() };
}

function videoOn(deps: AppDeps) {
  if (!deps.video) throw notConfigured("Video meetings");
}

export async function createConsultation(
  deps: AppDeps,
  ctx: { partner: PartnerRow; business: BusinessRow; keyId: string; ip: string } & AccessContext,
  m: PartnerMemberRow,
  body: { title: string; scheduledStart?: string | null | undefined; scheduledEnd?: string | null | undefined; reference?: string | null | undefined },
): Promise<PartnerConsultationCreated> {
  videoOn(deps);
  const { partner: p, business } = ctx;
  if (!m.active) throw conflict("member_inactive", "This member is deactivated");
  const link = await deps.repo.partners.getActiveLinkByMember(m.id);
  if (!link) throw conflict("member_not_linked", "This member has not linked a MIMT account yet (link request, then approval in MIMT).");
  await assertScope(deps, link, "video.host", ctx);
  const { features } = await getFeatures(deps.repo, business.telecomAccountId);
  if (!features.has("video_meetings")) throw forbidden("plan_required", "Video consultations need MIMT Affaires or Affaires Pro on the partner business");

  const scheduledStart = body.scheduledStart ? new Date(body.scheduledStart) : null;
  const scheduledEnd = body.scheduledEnd ? new Date(body.scheduledEnd) : null;
  if (scheduledStart && scheduledEnd && scheduledEnd <= scheduledStart) throw badRequest("invalid_schedule", "scheduledEnd must be after scheduledStart");

  const meeting = await deps.repo.meetings.create({
    businessId: business.id,
    hostUserId: link.userId,
    title: body.title,
    roomName: `mimt-${randomBytes(16).toString("hex")}`,
    scheduledStart,
    scheduledEnd,
    // The client waits until the member lets them in.
    lobbyEnabled: true,
  });
  const at = deps.now();
  const c = await deps.repo.partners.createConsultation({ partnerId: p.id, memberId: m.id, linkId: link.id, meetingId: meeting.id, reference: body.reference ?? null, at });
  const guest = await newGuestLink(deps, meeting.id);
  await deps.repo.audit({
    actorUserId: null,
    action: "partner.consultation_created",
    targetType: "meeting",
    targetId: meeting.id,
    ip: ctx.ip,
    meta: { partnerId: p.id, keyId: ctx.keyId, memberId: m.id, consultationId: c.id },
  });
  return { ...dto(deps, c, meeting, m.externalId), ...guest };
}

/** Consultations still under a link that grants video.host; the others are hidden (the person withdrew consent). */
export async function listConsultations(deps: AppDeps, p: PartnerRow, opts: { member?: PartnerMemberRow; limit: number }, access: AccessContext): Promise<PartnerConsultationDto[]> {
  videoOn(deps);
  const rows = await deps.repo.partners.listConsultations(p.id, { limit: opts.limit, ...(opts.member ? { memberId: opts.member.id } : {}) });
  const out: PartnerConsultationDto[] = [];
  const logged = new Set<string>();
  for (const c of rows) {
    const view = await visible(deps, c, access, logged);
    if (view) out.push(view);
  }
  return out;
}

async function visible(deps: AppDeps, c: PartnerConsultationRow, access: AccessContext, logged = new Set<string>()): Promise<PartnerConsultationDto | null> {
  const link = await deps.repo.partners.getLink(c.linkId);
  if (!link || link.revokedAt || !hasScope(link, "video.host")) return null;
  if (!logged.has(link.id)) {
    logged.add(link.id);
    await assertScope(deps, link, "video.host", access);
  }
  const [meeting, member] = await Promise.all([deps.repo.meetings.get(c.meetingId), deps.repo.partners.getMemberById(c.memberId)]);
  if (!meeting || !member) return null;
  return dto(deps, c, meeting, member.externalId);
}

async function ownConsultation(deps: AppDeps, p: PartnerRow, id: string, access: AccessContext) {
  videoOn(deps);
  const c = await deps.repo.partners.getConsultation(p.id, id);
  const view = c ? await visible(deps, c, access) : null;
  if (!c || !view) throw notFound("consultation_not_found", "Unknown consultation");
  return { c, view };
}

export async function getConsultation(deps: AppDeps, p: PartnerRow, id: string, access: AccessContext) {
  return (await ownConsultation(deps, p, id, access)).view;
}

/** A new guest link (the earlier ones stay valid until they expire): for a client who lost theirs. */
export async function newConsultationGuestLink(deps: AppDeps, p: PartnerRow, id: string, access: AccessContext) {
  const { c, view } = await ownConsultation(deps, p, id, access);
  if (view.status === "ended") throw conflict("consultation_ended", "This consultation has ended");
  return { ...view, ...(await newGuestLink(deps, c.meetingId)) };
}

/** Cancels a consultation that has not started, or ends a live one (everyone is disconnected). */
export async function endConsultation(
  deps: AppDeps,
  p: PartnerRow,
  id: string,
  access: AccessContext,
  end: (meeting: MeetingRow) => Promise<MeetingRow>,
): Promise<PartnerConsultationDto> {
  const { c } = await ownConsultation(deps, p, id, access);
  const meeting = await deps.repo.meetings.get(c.meetingId);
  if (!meeting) throw notFound("consultation_not_found", "Unknown consultation");
  await end(meeting);
  return (await ownConsultation(deps, p, id, access)).view;
}

/**
 * Called when any meeting ends (host, partner, LiveKit room_finished, 4-hour limit): a consultation sends
 * consultation.ended to its partner once, if the person still grants video.host. Never throws.
 */
export async function consultationMeetingEnded(deps: AppDeps, meeting: MeetingRow, log?: { warn: (o: object, m: string) => void }) {
  try {
    const c = await deps.repo.partners.getConsultationByMeeting(meeting.id);
    if (!c) return;
    const [p, member] = await Promise.all([deps.repo.partners.getPartner(c.partnerId), deps.repo.partners.getMemberById(c.memberId)]);
    if (!p || !member) return;
    const durationS = meeting.startedAt && meeting.endedAt ? Math.max(0, Math.round((meeting.endedAt.getTime() - meeting.startedAt.getTime()) / 1000)) : 0;
    await emitPartnerEvent(
      deps,
      p,
      "consultation.ended",
      {
        consultation_id: c.id,
        member_external_id: member.externalId,
        reference: c.reference,
        started_at: iso(meeting.startedAt),
        ended_at: iso(meeting.endedAt),
        duration_s: durationS,
      },
      { linkId: c.linkId },
    );
  } catch (err) {
    log?.warn({ err: err instanceof Error ? err.name : "error", meetingId: meeting.id }, "consultation.ended hook failed");
  }
}
