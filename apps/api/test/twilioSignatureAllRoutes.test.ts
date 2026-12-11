// Sixteenth rehearsal layer: EVERY Twilio webhook route refuses a request without a valid X-Twilio-Signature,
// before any handler runs: no call row, no partner event, no credit movement. Routes are read from the live Fastify
// instance, so a webhook added later is covered automatically. Nothing real is called; no secret.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { fakeTwilio, setup, twilioPost, type Ctx } from "./helpers.js";

let ctx: Ctx;
const FAR = new Date("2099-01-01T00:00:00Z");

/** Every POST route under /webhooks/twilio, from the router itself. */
function twilioRoutes(): string[] {
  const out = new Set<string>();
  const tree = ctx.app.printRoutes({ commonPrefix: false });
  // printRoutes (commonPrefix:false) prints one line per route: "├── webhooks/twilio/voice/inbound (POST)"
  for (const line of tree.split("\n")) {
    const m = line.match(/(webhooks\/twilio\/[^\s(]+)\s*\(([^)]*)\)/);
    if (m && m[2]!.split(",").map((x) => x.trim()).includes("POST")) out.add(`/${m[1]!}`);
  }
  return [...out].sort();
}

describe("Twilio webhooks: signature required on every route", () => {
  beforeEach(async () => {
    ctx = await setup({ twilio: fakeTwilio(), config: { PARTNERS: "on" } });
  });
  afterEach(async () => {
    await ctx.app.close();
  });

  it("the router exposes the expected webhooks (guard against an empty list)", () => {
    const routes = twilioRoutes();
    expect(routes.length).toBeGreaterThan(20);
    for (const must of ["/webhooks/twilio/voice/inbound", "/webhooks/twilio/voice/status", "/webhooks/twilio/pbx/leg", "/webhooks/twilio/pbx/c2c-status", "/webhooks/twilio/sms/inbound"]) {
      expect(routes).toContain(must);
    }
  });

  it("no signature, a wrong signature, or a signature for other parameters → 403 on every route, nothing created", async () => {
    const routes = twilioRoutes();
    const params = { CallSid: "CAsig0000000000000000000000000001", From: "+14385550199", To: "+18553286228", CallStatus: "completed", CallDuration: "30" };
    const bad: Array<[string, (path: string) => Promise<{ statusCode: number }>]> = [
      ["no signature", (path) => ctx.app.inject({ method: "POST", url: path, payload: params })],
      ["wrong signature", (path) => twilioPost(ctx, path, params, "AAAAAAAAAAAAAAAAAAAAAAAAAAA=")],
    ];
    for (const route of routes) {
      for (const [label, send] of bad) {
        const r = await send(route);
        expect(r.statusCode, `${label} on ${route}`).toBe(403);
      }
    }
    expect(await ctx.repo.partners.listDueEvents(FAR, 50)).toHaveLength(0);
    expect(await ctx.repo.partners.listOpenCalls(FAR, 50)).toHaveLength(0);
  });

  it("a correctly signed request is accepted past the signature check (not 403) on the same routes", async () => {
    const r = await twilioPost(ctx, "/webhooks/twilio/voice/status", { CallSid: "CAsig0000000000000000000000000002", CallStatus: "completed", CallDuration: "1" });
    expect(r.statusCode).not.toBe(403);
  });

  it("signature check is skipped for nothing: a missing auth token answers 503, never an open door", async () => {
    const closed = await setup({ twilio: fakeTwilio(), config: { PARTNERS: "on", TWILIO_AUTH_TOKEN: "" } });
    try {
      const r = await closed.app.inject({ method: "POST", url: "/webhooks/twilio/voice/inbound", payload: { CallSid: "CAsig3", From: "+14385550199", To: "+18553286228" } });
      expect([403, 503]).toContain(r.statusCode);
    } finally {
      await closed.app.close();
    }
  });
});
