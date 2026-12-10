// The docs are the contract the owner and the BesoinAvocat portal read « letter by letter ». These tests make the
// docs and the code unable to drift apart silently. Nothing real is called; no secret.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { PARTNER_EVENTS, PARTNER_SIGNATURE_HEADER } from "@mimt/shared";
import { signWebhook } from "../src/lib/crypto.js";
import { setup, type Ctx } from "./helpers.js";

const root = join(__dirname, "..", "..", "..");
const read = (f: string) => readFileSync(join(root, f), "utf8");
const CONNECT = read("docs/MIMT-CONNECT.md");
const LIVE = read("docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md");

let ctx: Ctx;
beforeEach(async () => {
  ctx = await setup({});
});
afterEach(() => ctx.app.close());

describe("docs ↔ code: MIMT Connect webhook contract", () => {
  it("every event named in the docs exists, and every event the code can send is documented", () => {
    const named = new Set([...(CONNECT + LIVE).matchAll(/\b((?:call|member|consultation|recording)\.[a-z_]+)\b/g)].map((m) => m[1]!));
    const known = new Set<string>(PARTNER_EVENTS);
    // « call.recording » style words are prose, not events: only dotted names that look like events are compared.
    for (const n of named) if (/^(call|member|consultation)\./.test(n) || n === "recording.ready") expect(known.has(n), `${n} is documented but unknown to the code`).toBe(true);
    for (const e of PARTNER_EVENTS) expect(CONNECT.includes(e), `${e} is sent by the code but missing from docs/MIMT-CONNECT.md`).toBe(true);
  });

  it("the signature header and its format are the documented ones", () => {
    expect(CONNECT).toContain(`${PARTNER_SIGNATURE_HEADER}: t=<secondes unix>,v1=<HMAC-SHA256 hex de "<t>.<corps brut>">`);
    expect(CONNECT).toMatch(/abandon\s+après 10 essais/);
  });

  it("the Node verifier printed in the docs, run as written, accepts what signWebhook produces and rejects tampering", async () => {
    const block = /### Vérifier la signature \(Node\)\s+```js\n([\s\S]*?)```/.exec(CONNECT)?.[1];
    expect(block, "verifier block not found in docs/MIMT-CONNECT.md").toBeTruthy();
    const code = block!.replace(/^import .*$/m, "").replace("export function", "function");
    const { createHmac, timingSafeEqual } = await import("node:crypto");
    const verify = new Function("createHmac", "timingSafeEqual", `${code}\nreturn verifyMimtSignature;`)(createHmac, timingSafeEqual) as (b: string, h: string | undefined, s: string, tol?: number) => boolean;
    const secret = "whsec_docs_contract_test_only";
    const body = JSON.stringify({ id: "e1", type: "call.completed", data: { duration_s: 70 } });
    const nowS = Math.floor(Date.now() / 1000);
    expect(verify(body, signWebhook(secret, body, nowS), secret)).toBe(true);
    expect(verify(body + " ", signWebhook(secret, body, nowS), secret)).toBe(false);
    expect(verify(body, signWebhook("whsec_other", body, nowS), secret)).toBe(false);
    expect(verify(body, signWebhook(secret, body, nowS - 301), secret)).toBe(false);
    expect(verify(body, signWebhook(secret, body, nowS + 301), secret)).toBe(false);
    expect(verify(body, undefined, secret)).toBe(false);
  });
});

describe("docs ↔ code: the Twilio URLs the owner must paste in the console", () => {
  it("every /webhooks/twilio/... path of the docs is a real route (unsigned → 403, never 404)", async () => {
    const paths = new Set([...(CONNECT + LIVE).matchAll(/\/webhooks\/twilio\/((?:voice\/(?:inbound|status))|(?:sms\/inbound)|(?:pbx\/leg))\b/g)].map((m) => `/webhooks/twilio/${m[1]}`));
    expect(paths.has("/webhooks/twilio/voice/inbound")).toBe(true);
    expect(paths.has("/webhooks/twilio/voice/status")).toBe(true);
    for (const p of paths) {
      const r = await ctx.app.inject({ method: "POST", url: p, headers: { "content-type": "application/x-www-form-urlencoded" }, payload: "" });
      expect(r.statusCode, p).toBe(403);
    }
  });

  it("the documented number and the live-verification table match the diagnostics code", () => {
    expect(LIVE).toContain("+18553286228");
    for (const code of ["not_in_mimt", "not_routed_yet", "voice_url_differs", "voice_uses_twiml_app", "voice_method_not_post", "status_callback_differs", "status_callback_method_not_post", "sms_url_differs", "not_active", "partner_suspended"]) {
      expect(LIVE, code).toContain(code);
      expect(read("apps/api/src/routes/adminTwilio.ts"), code).toContain(code);
    }
  });
});
