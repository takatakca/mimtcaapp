import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { monthPeriod } from "../src/lib/time.js";
import { makeUser, NOTICE, setup, twilioPost, type Ctx } from "./helpers.js";

let ctx: Ctx;
beforeEach(async () => {
  ctx = await setup();
});
afterEach(() => ctx.app.close());

describe("/v1/me", () => {
  it("returns the MeResponse shape", async () => {
    const u = await makeUser(ctx, { number: "+15145550100", e911: true, ack: true, globalUserId: "gu_1" });
    const res = await ctx.app.inject({ url: "/v1/me", headers: u.auth });
    expect(res.json()).toMatchObject({
      user: { id: u.user.id, globalUserId: "gu_1", locale: "fr-CA" },
      account: { id: u.account.id, kind: "consumer", plan: "free" },
      numbers: [{ e164: "+15145550100", state: "active" }],
      e911: { addressRegistered: true, noticeAccepted: true, noticeVersion: NOTICE },
      usage: { outboundMinutes: 0, inboundMinutes: 0, messages: 0 },
    });
  });

  it("returns the signed-in account’s effective pools with both directions and bonuses counted once", async () => {
    const { auth, account } = await makeUser(ctx, { ageDays: 1 });
    const other = await makeUser(ctx);
    await ctx.repo.upsertSubscription({
      telecomAccountId: account.id, kind: "plan", code: "premium", quantity: 1,
      stripeSubscriptionId: "sub_preview", status: "active", source: "stripe", currentPeriodEnd: null,
    });
    await ctx.repo.addUsage(account.id, [monthPeriod(ctx.deps.now())], {
      smsIn: 5, smsOut: 9, mmsOut: 2, bonusMessages: 7, bonusMinutesOut: 30,
    });
    const res = await ctx.app.inject({ url: "/v1/me", headers: auth });
    expect(res.json().usage).toMatchObject({
      messages: 14, mmsOut: 2,
      limits: { messages: 207, mmsOut: 25, outboundMinutes: 130, inboundMinutes: 300, onNetMinutes: null },
    });
    expect(res.json().account).not.toHaveProperty("riskTier");
    const free = await ctx.app.inject({ url: "/v1/me", headers: other.auth });
    expect(free.json().usage).toMatchObject({ messages: 0, mmsOut: 0, limits: { onNetMinutes: 120, messages: 0, mmsOut: 0 } });
    expect((await ctx.app.inject({ url: "/v1/me" })).statusCode).toBe(401);
  });

  it("shows trial allowances instead of the paid plan defaults", async () => {
    const { auth, account } = await makeUser(ctx);
    await ctx.repo.upsertSubscription({
      telecomAccountId: account.id, kind: "plan", code: "premium", quantity: 1,
      stripeSubscriptionId: "sub_trial", status: "trialing", source: "stripe", currentPeriodEnd: null,
    });
    const res = await ctx.app.inject({ url: "/v1/me", headers: auth });
    expect(res.json().usage.limits).toEqual({ messages: 20, mmsOut: 0, outboundMinutes: 20, inboundMinutes: 20, onNetMinutes: null });
  });

  it("updates locale and display name, records consents", async () => {
    const u = await makeUser(ctx);
    const patch = await ctx.app.inject({ method: "PATCH", url: "/v1/me", headers: u.auth, payload: { locale: "en-CA", displayName: "Jo" } });
    expect(patch.json()).toMatchObject({ locale: "en-CA", displayName: "Jo" });
    const consent = await ctx.app.inject({
      method: "POST", url: "/v1/consents", headers: u.auth, payload: { kind: "ads_personalised", granted: false, version: "2026-10" },
    });
    expect(consent.statusCode).toBe(201);
    expect(await ctx.repo.listConsents(u.user.id)).toHaveLength(1);
  });

  it("reads only the current user's latest consents, supports withdrawals and never leaks IP", async () => {
    const a = await makeUser(ctx);
    const b = await makeUser(ctx);
    expect((await ctx.app.inject({ url: "/v1/consents" })).statusCode).toBe(401);
    const empty = await ctx.app.inject({ url: "/v1/consents", headers: a.auth });
    expect(empty.json()).toEqual({ consents: [] });

    const put = (headers: typeof a.auth, kind: string, granted: boolean) =>
      ctx.app.inject({ method: "POST", url: "/v1/consents", headers, payload: { kind, granted, version: "2026-10", source: "test" } });
    expect((await put(a.auth, "ads_personalised", true)).statusCode).toBe(201);
    expect((await put(a.auth, "ads_personalised", false)).statusCode).toBe(201);
    expect((await put(a.auth, "casl_marketing", true)).statusCode).toBe(201);
    await put(b.auth, "casl_marketing", false);

    const res = await ctx.app.inject({ url: "/v1/consents", headers: a.auth });
    expect(res.statusCode).toBe(200);
    expect(res.json().consents).toMatchObject([
      { kind: "casl_marketing", granted: true },
      { kind: "ads_personalised", granted: false },
    ]);
    expect(res.json().consents).toHaveLength(2);
    expect(JSON.stringify(res.json())).not.toContain('"ip"');
    expect((await ctx.app.inject({ url: "/v1/consents", headers: b.auth })).json().consents)
      .toMatchObject([{ kind: "casl_marketing", granted: false }]);
  });

  it("exports the user's data with decrypted messages (Law 25 portability)", async () => {
    const u = await makeUser(ctx, { number: "+15145550100" });
    await twilioPost(ctx, "/webhooks/twilio/sms/inbound", { MessageSid: "SM1", From: "+15145550199", To: "+15145550100", Body: "coucou" });
    const res = await ctx.app.inject({ url: "/v1/me/export", headers: u.auth });
    expect(res.statusCode).toBe(200);
    const data = res.json();
    expect(data.format).toBe("mimt-export-v1");
    expect(data.messages[0].body).toBe("coucou");
    expect(JSON.stringify(data)).not.toContain("bodyEncrypted");
  });

  it("schedules deletion, quarantines numbers and closes the account", async () => {
    const u = await makeUser(ctx, { number: "+15145550100" });
    const res = await ctx.app.inject({ method: "DELETE", url: "/v1/me", headers: u.auth });
    expect(res.statusCode).toBe(202);
    expect((await ctx.repo.getUser(u.user.id))!.status).toBe("pending_deletion");
    const n = (await ctx.repo.getNumber(u.number!.id))!;
    expect(n.state).toBe("quarantine");
    expect(n.quarantineUntil!.getTime()).toBeGreaterThan(Date.now() + 89 * 86_400_000);
    expect((await ctx.repo.getAccount(u.account.id))!.status).toBe("CLOSED");
  });
});

describe("health and plumbing", () => {
  it("serves healthz/readyz and CORS for allowed origins only", async () => {
    expect((await ctx.app.inject({ url: "/healthz" })).json()).toEqual({ ok: true });
    expect((await ctx.app.inject({ url: "/readyz" })).json()).toMatchObject({ ok: true, db: "up" });
    const allowed = await ctx.app.inject({ url: "/healthz", headers: { origin: "https://app.mimt.ca" } });
    expect(allowed.headers["access-control-allow-origin"]).toBe("https://app.mimt.ca");
    const denied = await ctx.app.inject({ url: "/healthz", headers: { origin: "https://evil.example" } });
    expect(denied.headers["access-control-allow-origin"]).toBeUndefined();
  });

  it("rejects an empty in-app receipt and stays unconfigured without store credentials", async () => {
    const u = await makeUser(ctx);
    expect((await ctx.app.inject({ method: "POST", url: "/v1/billing/iap/verify", headers: u.auth, payload: {} })).statusCode).toBe(400);
    const missing = await ctx.app.inject({
      method: "POST",
      url: "/v1/billing/iap/verify",
      headers: u.auth,
      payload: { platform: "ios", productId: "ca.mimt.app.premium.monthly", transaction: "x".repeat(40) },
    });
    expect(missing.statusCode).toBe(503);
    expect(missing.json().error).toBe("not_configured");
  });

  it("answers 503 for billing without Stripe", async () => {
    const u = await makeUser(ctx);
    const res = await ctx.app.inject({ method: "POST", url: "/v1/billing/checkout", headers: u.auth, payload: { plan: "premium" } });
    expect(res.statusCode).toBe(503);
  });
});
