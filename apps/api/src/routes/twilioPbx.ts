import type { FastifyInstance, FastifyRequest } from "fastify";
import { summarizeBusinessCall } from "../ai/callSummary.js";
import { HELD_STATES } from "../services/accounts.js";
import { notifyNewVoicemail } from "../services/voicemailPush.js";
import { calendarVoicemailRecorded } from "../services/calendar.js";
import { z } from "zod";
import type { AppDeps } from "../deps.js";
import { addDays } from "../lib/time.js";
import { loadSnapshot } from "../pbx/engine.js";
import { queueWait } from "../pbx/queue.js";
import * as router from "../pbx/router.js";
import { NANP_E164 } from "@mimt/shared";
import { partnerOutboundAnswered } from "../services/partnerLinks.js";
import { partnerCallEnded, partnerLegAnswered, partnerLegCompleted, partnerRecordingReady, partnersOn, safeHook } from "../services/partners.js";
import { sendTwiml, twilioParams, VoiceResponse } from "./twiml.js";

const Q = z.object({
  b: z.uuid(),
  n: z.string().max(64).optional(),
  m: z.uuid().optional(),
  a: z.coerce.number().int().min(0).max(10).default(0),
  /** Menus the caller came through (comma-separated ids, written by us). */
  p: z
    .string()
    .regex(/^[0-9a-f-]{36}(,[0-9a-f-]{36}){0,4}$/i)
    .optional(),
  /** Keypad digits keyed for dial-by-name (written by us, covered by the signature). */
  d: z.string().regex(/^[2-9]{1,12}$/).optional(),
  k: z.enum(["ext", "rg"]).optional(),
  id: z.uuid().optional(),
  i: z.coerce.number().int().min(0).max(100).default(0),
  x: z.uuid().optional(),
  g: z.uuid().optional(),
  t: z.coerce.number().int().min(0).max(1800).optional(),
  s: z.enum(["all", "on_demand"]).optional(),
  type: z.enum(["extension", "ring_group", "voicemail", "ivr", "directory", "directory_name"]).optional(),
});

/** « MIMT Connect » click-to-call steps (router.clickToCall*): values we wrote into the URL, covered by the signature. */
const C2C = z.object({
  b: z.uuid(),
  to: z.string().regex(NANP_E164),
  cid: z.string().regex(NANP_E164),
  tl: z.coerce.number().int().min(60).max(4 * 3600),
  w: z.coerce.number().int().min(0).max(1).transform((v) => v as 0 | 1),
});
const TERMINAL = new Set(["completed", "busy", "failed", "no-answer", "canceled"]);

/**
 * PBX webhooks (/webhooks/twilio/pbx/*), registered inside twilioWebhooks so X-Twilio-Signature is checked
 * first. Query parameters were written by us into TwiML and are covered by the signature.
 */
export async function twilioPbxWebhooks(app: FastifyInstance, deps: AppDeps) {
  const { repo } = deps;
  const base = deps.config.PUBLIC_BASE_URL.replace(/\/$/, "");
  const P = router.PBX_PATH;

  const hangup = () => {
    const vr = new VoiceResponse();
    vr.hangup();
    return vr;
  };

  async function context(req: FastifyRequest) {
    const q = Q.safeParse(req.query);
    if (!q.success) return null;
    const business = await repo.pbx.getBusiness(q.data.b);
    if (!business) return null;
    const snap = await loadSnapshot(deps, business);
    const ctx: router.RouteContext = { snap, now: deps.now(), base, numberId: q.data.n ?? "", ...(q.data.p ? { ivrStack: q.data.p.split(",") } : {}) };
    return { q: q.data, ctx, business };
  }

  app.post(`${P}/ivr-input`, async (req, reply) => {
    const c = await context(req);
    const menu = c?.q.m ? c.ctx.snap.ivrMenus.find((m) => m.id === c.q.m) : undefined;
    if (!c || !menu) return sendTwiml(reply, hangup());
    return sendTwiml(reply, router.ivrInput(c.ctx, menu, twilioParams(req).Digits, c.q.a));
  });

  app.post(`${P}/dial-result`, async (req, reply) => {
    const c = await context(req);
    if (!c?.q.k || !c.q.id) return sendTwiml(reply, hangup());
    return sendTwiml(reply, router.dialResult(c.ctx, c.q.k, c.q.id, c.q.i, twilioParams(req).DialCallStatus));
  });

  // Twilio calls waitUrl repeatedly while the caller is enqueued. Each request gets a fresh
  // tenant-scoped capability URL so private hold music never depends on a stale signed link.
  app.post(`${P}/queue-wait`, async (req, reply) => {
    const c = await context(req);
    const group = c?.q.g ? c.ctx.snap.ringGroups.find((g) => g.id === c.q.g) : undefined;
    if (!c || !group || group.businessId !== c.business.id || !group.queue?.enabled) return sendTwiml(reply, hangup());
    const p = twilioParams(req);
    const elapsedS = Number(p.QueueTime ?? 0);
    let audioUrl: string | undefined;
    if (group.queue.audioAssetId) {
      const asset = await repo.audio.get(c.business.id, group.queue.audioAssetId);
      if (asset?.kind === "hold_music") {
        const signed = await deps.sessions.signMedia(`business-audio:${asset.id}`, 15 * 60);
        audioUrl = `${base}/v1/business-audio/${asset.id}?token=${encodeURIComponent(signed.token)}`;
      }
    }
    const inputUrl = router.pbxUrl(base, "queue-wait-input", { b: c.business.id, g: group.id, n: c.q.n, t: Number.isFinite(elapsedS) && elapsedS >= 0 ? Math.floor(elapsedS) : 0 });
    return sendTwiml(reply, queueWait({ elapsedS, maxWaitS: group.queue.maxWaitS, inputUrl, ...(audioUrl ? { audioUrl } : {}) }));
  });

  // The caller can interrupt hold music with 0. <Leave/> exits the queue and the Enqueue action
  // callback then applies the configured overflow destination.
  app.post(`${P}/queue-wait-input`, async (req, reply) => {
    const c = await context(req);
    const group = c?.q.g ? c.ctx.snap.ringGroups.find((g) => g.id === c.q.g) : undefined;
    if (!c || !group || group.businessId !== c.business.id || !group.queue?.enabled) return sendTwiml(reply, hangup());
    const p = twilioParams(req);
    if (p.Digits === "0") {
      const vr = new VoiceResponse();
      vr.leave();
      return sendTwiml(reply, vr);
    }
    const reported = Number(p.QueueTime);
    const elapsedS = Number.isFinite(reported) && reported >= 0 ? reported : (c.q.t ?? 0);
    let audioUrl: string | undefined;
    if (group.queue.audioAssetId) {
      const asset = await repo.audio.get(c.business.id, group.queue.audioAssetId);
      if (asset?.kind === "hold_music") {
        const signed = await deps.sessions.signMedia(`business-audio:${asset.id}`, 15 * 60);
        audioUrl = `${base}/v1/business-audio/${asset.id}?token=${encodeURIComponent(signed.token)}`;
      }
    }
    const inputUrl = router.pbxUrl(base, "queue-wait-input", { b: c.business.id, g: group.id, n: c.q.n, t: Math.floor(elapsedS) });
    return sendTwiml(reply, queueWait({ elapsedS, maxWaitS: group.queue.maxWaitS, inputUrl, ...(audioUrl ? { audioUrl } : {}) }));
  });

  // Twilio executes this on the waiting caller immediately before bridging to the authorized agent.
  // Queue URL callbacks only support Say/Play/Pause/Redirect, so keep this prompt intentionally simple.
  app.post(`${P}/queue-connecting`, async (req, reply) => {
    const c = await context(req);
    const group = c?.q.g ? c.ctx.snap.ringGroups.find((g) => g.id === c.q.g) : undefined;
    if (!c || !group || group.businessId !== c.business.id || !group.queue?.enabled) return sendTwiml(reply, hangup());
    const vr = new VoiceResponse();
    router.say(vr, { fr: "Nous vous mettons en relation avec un membre de notre équipe.", en: "We are connecting you with a member of our team." });
    vr.pause({ length: 1 });
    return sendTwiml(reply, vr);
  });

  // Queue action runs after a dequeue bridge disconnects or a caller leaves/fails to enqueue.
  app.post(`${P}/queue-action`, async (req, reply) => {
    const c = await context(req);
    const group = c?.q.g ? c.ctx.snap.ringGroups.find((g) => g.id === c.q.g) : undefined;
    if (!c || !group || group.businessId !== c.business.id || !group.queue?.enabled) return sendTwiml(reply, hangup());
    const result = twilioParams(req).QueueResult;
    if ([ "bridged", "bridging-in-process", "hangup", "redirected", "redirected-from-bridged" ].includes(result ?? "")) return sendTwiml(reply, hangup());
    // leave, queue-full, error and system-error all use the business-configured overflow (or its voicemail).
    return sendTwiml(reply, router.overflow(c.ctx, group));
  });

  app.post(`${P}/directory-input`, async (req, reply) => {
    const c = await context(req);
    if (!c) return sendTwiml(reply, hangup());
    return sendTwiml(reply, router.directoryInput(c.ctx, twilioParams(req).Digits));
  });

  app.post(`${P}/directory-name-input`, async (req, reply) => {
    const c = await context(req);
    if (!c) return sendTwiml(reply, hangup());
    return sendTwiml(reply, router.directoryNameInput(c.ctx, twilioParams(req).Digits, c.q.a));
  });

  app.post(`${P}/directory-name-pick`, async (req, reply) => {
    const c = await context(req);
    if (!c?.q.d) return sendTwiml(reply, hangup());
    return sendTwiml(reply, router.directoryNamePick(c.ctx, c.q.d, twilioParams(req).Digits));
  });

  /** Re-enter the PBX at a given object (used by the AI receptionist to transfer a caller). */
  app.post(`${P}/route`, async (req, reply) => {
    const c = await context(req);
    if (!c?.q.type) return sendTwiml(reply, hangup());
    const { type, id } = c.q;
    const target: Parameters<typeof router.route>[1] | null =
      type === "directory" || type === "directory_name"
        ? { type }
        : type === "voicemail"
          ? { type, ...(id ? { extensionId: id } : {}) }
          : !id
            ? null
            : type === "extension"
              ? { type, extensionId: id }
              : type === "ring_group"
                ? { type, ringGroupId: id }
                : { type, ivrMenuId: id };
    return sendTwiml(reply, target ? router.route(c.ctx, target) : hangup());
  });

  // Mobile leg of an extension: whisper + press 1.
  app.post(`${P}/whisper`, async (req, reply) => {
    const q = Q.safeParse(req.query);
    if (!q.success) return sendTwiml(reply, hangup());
    return sendTwiml(reply, router.whisper(base, q.data.b, q.data.x));
  });
  app.post(`${P}/whisper-input`, async (req, reply) => {
    const p = twilioParams(req);
    const q = Q.safeParse(req.query);
    // « MIMT Connect »: on a partner member's mobile, pressing 1 is the answer (x = the member's extension).
    if (p.Digits === "1" && q.success && q.data.x && p.CallSid && p.ParentCallSid) {
      const input = { parentCallSid: p.ParentCallSid, legSid: p.CallSid, extensionId: q.data.x };
      await safeHook(req.log, "whisper-answer", () => partnerLegAnswered(deps, input));
    }
    return sendTwiml(reply, router.whisperInput(p.Digits));
  });

  // « MIMT Connect »: status of a member leg of a partner business (router.ts legCallbacks). App leg answered →
  // call.answered; the answered leg completed → its talk time. Always 204: Twilio needs nothing back.
  app.post(`${P}/leg`, async (req, reply) => {
    const p = twilioParams(req);
    const q = Q.safeParse(req.query);
    if (!q.success || !q.data.x || !p.CallSid || !p.ParentCallSid) return reply.code(204).send();
    const leg = { parentCallSid: p.ParentCallSid, legSid: p.CallSid };
    if (p.CallStatus === "in-progress" || p.CallStatus === "answered") {
      await safeHook(req.log, "leg-answered", () => partnerLegAnswered(deps, { ...leg, extensionId: q.data.x! }));
    } else if (p.CallStatus === "completed") {
      await safeHook(req.log, "leg-completed", () => partnerLegCompleted(deps, { ...leg, durationS: Number(p.CallDuration ?? 0) || 0 }));
    }
    return reply.code(204).send();
  });

  // « MIMT Connect » click-to-call (services/partnerLinks.ts). PARTNERS=off: hang up / nothing, like the rest.
  app.post(`${P}/c2c-answer`, async (req, reply) => {
    const q = C2C.safeParse(req.query);
    if (!partnersOn(deps) || !q.success) return sendTwiml(reply, hangup());
    return sendTwiml(reply, router.clickToCallAnswer(base, q.data));
  });
  app.post(`${P}/c2c-connect`, async (req, reply) => {
    const q = C2C.safeParse(req.query);
    // Only the member pressing 1 places the call (a carrier voicemail never does).
    if (!partnersOn(deps) || !q.success || twilioParams(req).Digits !== "1") return sendTwiml(reply, hangup());
    return sendTwiml(reply, router.clickToCallConnect(base, q.data));
  });
  // Leg to the destination: answered → call.answered; completed → its duration is the talk time.
  app.post(`${P}/c2c-leg`, async (req, reply) => {
    const p = twilioParams(req);
    if (!partnersOn(deps) || !p.CallSid || !p.ParentCallSid) return reply.code(204).send();
    const leg = { parentCallSid: p.ParentCallSid, legSid: p.CallSid };
    if (p.CallStatus === "in-progress" || p.CallStatus === "answered") {
      await safeHook(req.log, "c2c-answered", () => partnerOutboundAnswered(deps, leg));
    } else if (p.CallStatus === "completed") {
      await safeHook(req.log, "c2c-completed", () => partnerLegCompleted(deps, { ...leg, durationS: Number(p.CallDuration ?? 0) || 0 }));
    }
    return reply.code(204).send();
  });
  // The whole click-to-call ended (or the member never picked up): debit once and call.completed.
  app.post(`${P}/c2c-status`, async (req, reply) => {
    const p = twilioParams(req);
    if (partnersOn(deps) && p.CallSid && TERMINAL.has(p.CallStatus ?? "")) {
      const callSid = p.CallSid;
      await safeHook(req.log, "c2c-ended", () => partnerCallEnded(deps, req.log, { callSid }));
    }
    return reply.code(204).send();
  });

  // Called party of a business outbound call: recording notice before they are connected.
  app.post(`${P}/consent`, async (req, reply) => {
    const q = Q.safeParse(req.query);
    const business = q.success ? await repo.pbx.getBusiness(q.data.b) : null;
    const vr = new VoiceResponse();
    if (business) router.say(vr, business.recordingPolicy.consentPrompt);
    return sendTwiml(reply, vr);
  });

  // Voicemail left on an extension, a ring group or the general box.
  app.post(`${P}/voicemail-recorded`, async (req, reply) => {
    const p = twilioParams(req);
    const q = Q.safeParse(req.query);
    if (!q.success || (p.RecordingStatus && p.RecordingStatus !== "completed") || !p.RecordingSid || !p.CallSid) return reply.code(204).send();
    const business = await repo.pbx.getBusiness(q.data.b);
    const number = q.data.n ? await repo.getNumber(q.data.n) : null;
    if (!business || !number) return reply.code(204).send();
    // Extension box: filed with the extension user's own account, so it shows in their app. Others: the business account.
    const ext = q.data.x ? await repo.pbx.getExtension(q.data.x) : null;
    const owner = ext?.businessId === business.id && ext.userId ? await repo.getAccountByOwner(ext.userId) : null;
    const call = await repo.getCallBySid(p.CallSid);
    const { voicemail: vm, created } = await repo.createVoicemailOnce({
      telecomAccountId: owner?.id ?? business.telecomAccountId,
      phoneNumberId: number.id,
      callSid: p.CallSid,
      recordingSid: p.RecordingSid,
      fromNumber: call?.fromNumber ?? p.From ?? null,
      audioUrl: p.RecordingUrl ?? null,
      durationS: p.RecordingDuration ? Number(p.RecordingDuration) : null,
    });
    if (created) {
      // Never redirect an extension alert to the general box if the extension disappeared.
      const sameBusiness = number.telecomAccountId === business.telecomAccountId
        && (!call || call.telecomAccountId === business.telecomAccountId);
      if (sameBusiness && HELD_STATES.has(number.state) && (!q.data.x || owner)) {
        void notifyNewVoicemail(deps, vm, req.log, q.data.x ? business.id : undefined);
      }
      await calendarVoicemailRecorded(deps, req.log, vm);
    }
    return reply.code(204).send();
  });

  // Call recording finished (policy "all" via <Dial record>, or on demand via the Calls API).
  app.post(`${P}/recording`, async (req, reply) => {
    const p = twilioParams(req);
    const q = Q.safeParse(req.query);
    if (!q.success || (p.RecordingStatus && p.RecordingStatus !== "completed") || !p.RecordingSid || !p.CallSid) return reply.code(204).send();
    const business = await repo.pbx.getBusiness(q.data.b);
    if (!business) return reply.code(204).send();
    const call = (await repo.getCallBySid(p.CallSid)) ?? (p.ParentCallSid ? await repo.getCallBySid(p.ParentCallSid) : null);
    const ext = q.data.x ? await repo.pbx.getExtension(q.data.x) : null;
    const now = deps.now();
    const retentionDays = business.recordingPolicy.retentionDays;
    const { recording, created } = await repo.pbx.createRecordingOnce({
      businessId: business.id,
      callSid: p.CallSid,
      recordingSid: p.RecordingSid,
      recordingUrl: p.RecordingUrl ?? null,
      extensionId: ext?.businessId === business.id ? ext.id : null,
      userId: call?.userId ?? (ext?.businessId === business.id ? ext.userId : null),
      source: q.data.s ?? "all",
      fromNumber: call?.fromNumber ?? null,
      toNumber: call?.toNumber ?? null,
      durationS: p.RecordingDuration ? Number(p.RecordingDuration) : null,
      retentionDays,
      deleteAfter: addDays(now, retentionDays),
    });
    const callSid = p.CallSid;
    // Twilio retries a callback until it gets a 2xx: only the delivery that stored the recording announces it.
    if (created) await safeHook(req.log, "recording", () => partnerRecordingReady(deps, { business, recording, callSid, ...(p.ParentCallSid ? { parentCallSid: p.ParentCallSid } : {}) }));
    // AI summary (Affaires Pro + owner's AI consent; checked inside). Transcription can take a minute or two.
    if (deps.ai?.gateway) deps.ai.background("call:summary", () => summarizeBusinessCall(deps, business, recording));
    return reply.code(204).send();
  });
}
