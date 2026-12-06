import type { FastifyInstance } from "fastify";
import type { AppDeps } from "../deps.js";
import { TEST_CALL_HOLD_S } from "../services/partnerHuntCheck.js";
import { sayBilingual, sendTwiml, VoiceResponse } from "./twiml.js";

/**
 * Caller leg of POST /v1/admin/partners/:id/hunt-groups/:key/test-call. Registered inside twilioWebhooks (signature
 * checked). It only speaks, holds the line for a few seconds so the hunt group can ring, then hangs up.
 */
export async function twilioPartnerTestWebhooks(app: FastifyInstance, _deps: AppDeps) {
  app.post("/webhooks/twilio/voice/partner-test-leg", async (_req, reply) => {
    const vr = new VoiceResponse();
    sayBilingual(vr, "Ceci est un appel de test MIMT.", "This is a MIMT test call.");
    vr.pause({ length: TEST_CALL_HOLD_S });
    vr.hangup();
    return sendTwiml(reply, vr);
  });
}
