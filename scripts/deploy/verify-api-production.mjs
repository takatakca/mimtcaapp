import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Only locally generated diagnostics may enter Actions logs. Fetch errors and
// JSON parser errors can contain response bodies, credentials or request URLs.
class ProofError extends Error {}

const API_ORIGIN = "https://api.mimt.ca";
const DEFAULT_ATTEMPTS = 40;
const POLL_MS = 15_000;
const REQUEST_TIMEOUT_MS = 10_000;

/**
 * Read-only production release proof. No credentials, no calls to phone numbers and no
 * real partner records are sent. A mismatched version is never reported as deployed.
 */
export async function verifyApiRelease({
  expectedSha,
  fetchImpl = fetch,
  attempts = DEFAULT_ATTEMPTS,
  pollMs = POLL_MS,
  sleep = (ms) => new Promise((ok) => setTimeout(ok, ms)),
} = {}) {
  if (typeof expectedSha !== "string" || !/^[a-f0-9]{40}$/i.test(expectedSha)) throw new Error("RELEASE_SHA must be a full Git commit SHA.");
  if (!Number.isSafeInteger(attempts) || attempts < 1 || attempts > DEFAULT_ATTEMPTS) throw new Error("Invalid poll count.");

  const expected = expectedSha.slice(0, 12).toLowerCase();
  const get = (path, options = {}) => fetchImpl(API_ORIGIN + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    ...options,
  });
  let reason = "unknown";
  let ready = null;

  for (let i = 1; i <= attempts; i++) {
    try {
      const health = await get("/healthz");
      if (health.status !== 200 || (await health.json()).ok !== true) throw new ProofError("healthz not healthy");
      const response = await get("/readyz");
      if (response.status !== 200) throw new ProofError("readyz HTTP " + response.status);
      const data = await response.json();
      if (data.ok !== true || data.db !== "up" || data.schema !== "current") throw new ProofError("database/schema not ready");
      if (data.twilio !== true || data.stripe !== true) throw new ProofError("Twilio or Stripe not configured");
      if (data.build?.commit !== expected) {
        const served = typeof data.build?.commit === "string" && /^[a-f0-9]{7,12}$/i.test(data.build.commit) ? data.build.commit : "unknown";
        throw new ProofError("stale API build: serves " + served + ", expected " + expected);
      }
      ready = data;
      break;
    } catch (error) {
      reason = error instanceof ProofError ? error.message : "network or invalid response";
      if (i < attempts) {
        console.log("API release proof retry " + i + "/" + attempts + ": " + reason);
        if (pollMs > 0) await sleep(pollMs);
      }
    }
  }
  if (!ready) throw new ProofError("API release not verified after " + attempts + " attempts: " + reason);

  // Reject an UNSIGNED Twilio request before any voice handler can run.
  // No CallSid, To, From or phone number: this can never create a real call.
  const unsignedVoice = await get("/webhooks/twilio/voice/inbound", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: "",
  });
  if (unsignedVoice.status !== 403) {
    throw new ProofError("Unsigned Twilio voice webhook was not rejected (HTTP " + unsignedVoice.status + ").");
  }

  // Partner auth must be enabled, but a request with NO key must be rejected.
  // 404 means PARTNERS is off; 200 would expose partner data.
  const unauthenticatedPartner = await get("/v1/partner/members");
  if (unauthenticatedPartner.status !== 401) {
    throw new ProofError("Partner route authentication/enablement failed (HTTP " + unauthenticatedPartner.status + ").");
  }
  return { commit: expected, schema: ready.schema, twilio: ready.twilio, stripe: ready.stripe, webhookSignatureGuard: true, partnerAuthenticationGuard: true };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  verifyApiRelease({ expectedSha: process.env.RELEASE_SHA })
    .then((proof) => console.log("Production API verified (no live call was placed): " + JSON.stringify(proof)))
    .catch((error) => {
      console.error("::error::" + (error instanceof ProofError ? error.message : "API verification could not complete."));
      process.exitCode = 1;
    });
}
