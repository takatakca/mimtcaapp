import { VoiceResponse } from "../routes/twiml.js";

/** Provider queue identity: never use a display name shared by different tenants. */
export function queueName(businessId: string, groupId: string): string {
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuid.test(businessId) || !uuid.test(groupId)) throw new Error("Invalid queue identity");
  return (businessId + groupId).replace(/-/g, "").toLowerCase();
}

/** Pure TwiML building blocks; caller and agent admission must be authorized before use. */
export function enqueueCaller(input: { businessId: string; groupId: string; waitUrl: string; actionUrl: string }) {
  const vr = new VoiceResponse();
  vr.enqueue({ waitUrl: input.waitUrl, waitUrlMethod: "POST", action: input.actionUrl, method: "POST" }, queueName(input.businessId, input.groupId));
  return vr;
}

export function dequeueCaller(input: { businessId: string; groupId: string; connectUrl?: string }) {
  const vr = new VoiceResponse();
  const dial = vr.dial();
  if (input.connectUrl) dial.queue({ url: input.connectUrl, method: "POST" }, queueName(input.businessId, input.groupId));
  else dial.queue(queueName(input.businessId, input.groupId));
  return vr;
}

/** One bounded wait iteration. The signed wait callback must renew audio and check the deadline each time. */
export function queueWait(input: { elapsedS: number; maxWaitS: number; audioUrl?: string }) {
  const vr = new VoiceResponse();
  if (!Number.isFinite(input.elapsedS) || input.elapsedS < 0 || !Number.isFinite(input.maxWaitS) || input.maxWaitS <= 0 || input.elapsedS >= input.maxWaitS) {
    vr.leave();
    return vr;
  }
  if (input.audioUrl) vr.play(input.audioUrl);
  else {
    vr.say({ language: "fr-CA" }, "Veuillez patienter.");
    vr.say({ language: "en-CA" }, "Please hold.");
    vr.pause({ length: Math.min(10, Math.max(1, Math.floor(input.maxWaitS - input.elapsedS))) });
  }
  return vr;
}
