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
export function queueWait(input: { elapsedS: number; maxWaitS: number; audioUrl?: string; inputUrl?: string }) {
  const vr = new VoiceResponse();
  if (!Number.isFinite(input.elapsedS) || input.elapsedS < 0 || !Number.isFinite(input.maxWaitS) || input.maxWaitS <= 0 || input.elapsedS >= input.maxWaitS) {
    vr.leave();
    return vr;
  }
  const wait = input.inputUrl ? vr.gather({ numDigits: 1, timeout: 5, action: input.inputUrl, method: "POST" }) : vr;
  if (input.inputUrl) {
    wait.say({ language: "fr-CA" }, "Pour quitter la file et revenir au menu, faites le zéro.");
    wait.say({ language: "en-CA" }, "To leave the queue and return to the menu, press zero.");
  }
  if (input.audioUrl) wait.play(input.audioUrl);
  else {
    wait.say({ language: "fr-CA" }, "Veuillez patienter.");
    wait.say({ language: "en-CA" }, "Please hold.");
    if (!input.inputUrl) wait.pause({ length: Math.min(10, Math.max(1, Math.floor(input.maxWaitS - input.elapsedS))) });
  }
  return vr;
}
