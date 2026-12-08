// Model A (one Twilio subaccount per client): webhook signature per owning account + admin tools (routes/adminTwilio.ts).
import { afterEach, describe, expect, it, vi } from "vitest";
import { expectedTwilioSignature, twilioAuthTokenFor } from "../src/gateways/twilio.js";
import type { TwilioIncomingNumber } from "../src/gateways/twilio.js";
import { AUTH_TOKEN, BASE_URL, fakeTwilio, makeUser, setup, type Ctx } from "./helpers.js";

const MAIN = "AC" + "a".repeat(32);
const SUB = "AC" + "b".repeat(32);
const OTHER = "AC" + "c".repeat(32);
const SUB_TOKEN = "subaccount-auth-token";
const E164 = "+18198033772";

const signed = (token: string, path: string, params: Record<string, string>) => expectedTwilioSignature(token, BASE_URL + path, params);
const post = (ctx: Ctx, path: string, params: Record<string, string>, token: string) =>
  ctx.app.inject({
    method: "POST",
    url: path,
    headers: { "content-type": "application/x-www-form-urlencoded", "x-twilio-signature": signed(token, path, params) },
    payload: new URLSearchParams(params).toString(),
  });

describe("twilioAuthTokenFor", () => {
  const cfg = { TWILIO_ACCOUNT_SID: MAIN, TWILIO_AUTH_TOKEN: "main", TWILIO_SUBACCOUNT_TOKENS: JSON.stringify({ [SUB]: SUB_TOKEN }) };
  it("main account, no AccountSid → main token; registered subaccount → its token; anything else → null", () => {
    expect(twilioAuthTokenFor(cfg, undefined)).toBe("main");
    expect(twilioAuthTokenFor(cfg, MAIN)).toBe("main");
    expect(twilioAuthTokenFor(cfg, SUB)).toBe(SUB_TOKEN);
    expect(twilioAuthTokenFor(cfg, OTHER)).toBeNull();
    expect(twilioAuthTokenFor(cfg, "not-a-sid")).toBeNull();
    expect(twilioAuthTokenFor({ ...cfg, TWILIO_SUBACCOUNT_TOKENS: "{broken" }, SUB)).toBeNull();
    expect(twilioAuthTokenFor({ ...cfg, TWILIO_SUBACCOUNT_TOKENS: undefined }, SUB)).toBeNull();
  });
});

let ctx: Ctx;
afterEach(async () => {
  await ctx?.app.close();
  ctx = undefined as unknown as Ctx;
});

describe("webhook signature with subaccounts", () => {
  it("accepts a call signed by a registered subaccount, refuses a wrong token and an unknown account", async () => {
    ctx = await setup({ config: { TWILIO_ACCOUNT_SID: MAIN, TWILIO_SUBACCOUNT_TOKENS: JSON.stringify({ [SUB]: SUB_TOKEN }) } });
    const path = "/webhooks/twilio/voice/status";
    const params = { CallSid: "CAx1", CallStatus: "completed", AccountSid: SUB };
    expect((await post(ctx, path, params, SUB_TOKEN)).statusCode).not.toBe(403);
    // the main token cannot vouch for a subaccount, nor the subaccount's token for the main account
    expect((await post(ctx, path, params, AUTH_TOKEN)).statusCode).toBe(403);
    expect((await post(ctx, path, { ...params, AccountSid: MAIN }, SUB_TOKEN)).statusCode).toBe(403);
    // an account that is not registered is refused even with a self-consistent signature
    expect((await post(ctx, path, { ...params, AccountSid: OTHER }, "whatever")).statusCode).toBe(403);
    // the main account still works
    expect((await post(ctx, path, { ...params, AccountSid: MAIN }, AUTH_TOKEN)).statusCode).not.toBe(403);
  });
});

describe("admin subaccount tools", () => {
  const line: TwilioIncomingNumber = { sid: "PNline", e164: E164, dateCreated: new Date("2026-12-01T00:00:00Z"), voiceUrl: null, smsUrl: null, statusCallback: null, voiceApplicationSid: null };
  const twilio = () => ({
    ...fakeTwilio(),
    findIncomingNumber: vi.fn(async (e: string) => (e === E164 ? line : null)),
    createSubaccount: vi.fn(async (name: string) => ({ sid: SUB, friendlyName: name, status: "active" })),
    transferNumberToSubaccount: vi.fn(async (sid: string, to: string) => ({ sid, accountSid: to })),
    subaccountUsage: vi.fn(async (sid: string, start: Date, end: Date) => ({
      subaccountSid: sid, start: start.toISOString(), end: end.toISOString(), currency: "USD", totalPriceUsd: 10,
      byCategory: [{ category: "calls-inbound", usage: "120", priceUsd: 4 }],
    })),
  });
  const staff = async () => {
    const s = await makeUser(ctx);
    ctx.deps.config.CATALOG_ADMIN_USER_IDS.push(s.user.id);
    return s;
  };
  const call = (s: { auth: Record<string, string> }, method: "POST" | "GET", url: string, payload?: object) =>
    ctx.app.inject({ method, url, headers: s.auth, ...(payload ? { payload } : {}) });

  it("creates a subaccount without returning any token and says the token must be registered", async () => {
    ctx = await setup({ twilio: twilio(), config: { TWILIO_ACCOUNT_SID: MAIN } });
    const s = await staff();
    const res = await call(s, "POST", "/v1/admin/twilio/subaccounts", { name: "Ocarina" });
    expect(res.statusCode).toBe(201);
    expect(res.json()).toMatchObject({ sid: SUB, friendlyName: "Ocarina", tokenRegistered: false, nextStep: "register_auth_token_in_TWILIO_SUBACCOUNT_TOKENS" });
    expect(JSON.stringify(res.json())).not.toMatch(/token":"/i);
    expect((await call(await makeUser(ctx), "POST", "/v1/admin/twilio/subaccounts", { name: "Ocarina" })).statusCode).toBe(403);
  });

  it("refuses to move a number while the subaccount token is not registered (calls would fail the signature)", async () => {
    const t = twilio();
    ctx = await setup({ twilio: t, config: { TWILIO_ACCOUNT_SID: MAIN } });
    const s = await staff();
    await ctx.repo.createNumber({ e164: E164, twilioSid: "PNline", telecomAccountId: s.account.id, kind: "local", state: "active", lastActivityAt: new Date(), stateChangedAt: new Date(), quarantineUntil: null, warningsSent: [] });
    const res = await call(s, "POST", "/v1/admin/numbers/transfer-to-subaccount", { e164: E164, subaccountSid: SUB });
    expect(res.statusCode).toBe(409);
    expect(res.json().error).toBe("subaccount_token_missing");
    expect(t.transferNumberToSubaccount).not.toHaveBeenCalled();
  });

  it("moves an imported number once the token is registered, and audits it", async () => {
    const t = twilio();
    ctx = await setup({ twilio: t, config: { TWILIO_ACCOUNT_SID: MAIN, TWILIO_SUBACCOUNT_TOKENS: JSON.stringify({ [SUB]: SUB_TOKEN }) } });
    const s = await staff();
    const unknown = await call(s, "POST", "/v1/admin/numbers/transfer-to-subaccount", { e164: E164, subaccountSid: SUB });
    expect(unknown.statusCode).toBe(404);
    await ctx.repo.createNumber({ e164: E164, twilioSid: "PNline", telecomAccountId: s.account.id, kind: "local", state: "active", lastActivityAt: new Date(), stateChangedAt: new Date(), quarantineUntil: null, warningsSent: [] });
    const res = await call(s, "POST", "/v1/admin/numbers/transfer-to-subaccount", { e164: E164, subaccountSid: SUB });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ e164: E164, twilioSid: "PNline", subaccountSid: SUB });
    expect(t.transferNumberToSubaccount).toHaveBeenCalledWith("PNline", SUB);
  });

  it("reads a subaccount's usage in USD and CAD (base of the client's MIMT invoice)", async () => {
    ctx = await setup({ twilio: twilio(), config: { TWILIO_ACCOUNT_SID: MAIN, USD_TO_CAD: "1.4" } });
    const s = await staff();
    const ok = await call(s, "GET", `/v1/admin/twilio/subaccounts/${SUB}/usage?from=2026-12-01&to=2026-12-08`);
    expect(ok.statusCode).toBe(200);
    expect(ok.json()).toMatchObject({ subaccountSid: SUB, totalPriceUsd: 10, totalPriceCad: 14, byCategory: [{ category: "calls-inbound" }] });
    expect((await call(s, "GET", `/v1/admin/twilio/subaccounts/${SUB}/usage?from=2026-12-08&to=2026-12-01`)).statusCode).toBe(400);
    expect((await call(s, "GET", "/v1/admin/twilio/subaccounts/nope/usage?from=2026-12-01&to=2026-12-08")).statusCode).toBe(400);
  });
});

describe("model A billing: link a subaccount to a client account and rebill its usage on the MIMT invoice", () => {
  const twilio = () => ({
    ...fakeTwilio(),
    subaccountUsage: vi.fn(async (sid: string, start: Date, end: Date) => ({
      subaccountSid: sid, start: start.toISOString(), end: end.toISOString(), currency: "USD", totalPriceUsd: 10,
      byCategory: [{ category: "calls-inbound", usage: "120", priceUsd: 4 }],
    })),
  });
  const billing = () => ({ addInvoiceItem: vi.fn(async () => ({ id: "ii_1" })) });
  const staff = async () => {
    const s = await makeUser(ctx);
    ctx.deps.config.CATALOG_ADMIN_USER_IDS.push(s.user.id);
    return s;
  };
  const call = (s: { auth: Record<string, string> }, method: "POST" | "GET", url: string, payload?: object) =>
    ctx.app.inject({ method, url, headers: s.auth, ...(payload ? { payload } : {}) });

  it("links a subaccount to a client account once, lists it, and refuses double links", async () => {
    ctx = await setup({ twilio: twilio(), config: { TWILIO_ACCOUNT_SID: MAIN } });
    const s = await staff();
    const client = await makeUser(ctx);
    // admin only
    expect((await call(client, "POST", `/v1/admin/twilio/subaccounts/${SUB}/link`, { accountId: client.account.id })).statusCode).toBe(403);
    // unknown account
    expect((await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/link`, { accountId: "00000000-0000-4000-8000-000000000000" })).statusCode).toBe(404);
    // the main account is not a client subaccount
    expect((await call(s, "POST", `/v1/admin/twilio/subaccounts/${MAIN}/link`, { accountId: client.account.id })).statusCode).toBe(400);
    const ok = await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/link`, { accountId: client.account.id });
    expect(ok.statusCode).toBe(200);
    expect(ok.json()).toMatchObject({ accountId: client.account.id, subaccountSid: SUB });
    expect(ctx.repo.auditLog.some((a) => a.action === "twilio.subaccount_linked" && a.targetId === client.account.id)).toBe(true);
    // linking again to the same account is idempotent; to another account it is refused
    expect((await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/link`, { accountId: client.account.id })).statusCode).toBe(200);
    const other = await makeUser(ctx);
    const refused = await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/link`, { accountId: other.account.id });
    expect(refused.statusCode).toBe(409);
    expect(refused.json().error).toBe("subaccount_already_linked");
    // and the account cannot be linked to a second subaccount
    const refused2 = await call(s, "POST", `/v1/admin/twilio/subaccounts/${OTHER}/link`, { accountId: client.account.id });
    expect(refused2.statusCode).toBe(409);
    expect(refused2.json().error).toBe("account_already_linked");
    const list = await call(s, "GET", "/v1/admin/twilio/subaccounts");
    expect(list.statusCode).toBe(200);
    expect(list.json().subaccounts).toMatchObject([{ subaccountSid: SUB, accountId: client.account.id, stripeCustomer: false }]);
  });

  it("rebills the subaccount's usage in CAD with the MIMT margin on the client's Stripe invoice, idempotently per period", async () => {
    const b = billing();
    ctx = await setup({ twilio: twilio(), config: { TWILIO_ACCOUNT_SID: MAIN, USD_TO_CAD: "1.4" } });
    ctx.deps.billing = b as unknown as NonNullable<typeof ctx.deps.billing>;
    const s = await staff();
    const client = await makeUser(ctx);
    // not linked yet
    expect((await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/rebill`, { from: "2026-12-01", to: "2026-12-08" })).statusCode).toBe(404);
    await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/link`, { accountId: client.account.id });
    // linked but no Stripe customer
    const noCustomer = await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/rebill`, { from: "2026-12-01", to: "2026-12-08" });
    expect(noCustomer.statusCode).toBe(409);
    expect(noCustomer.json().error).toBe("no_stripe_customer");
    await ctx.repo.updateAccount(client.account.id, { stripeCustomerId: "cus_ocarina" });
    // invalid period
    expect((await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/rebill`, { from: "2026-12-08", to: "2026-12-01" })).statusCode).toBe(400);
    const res = await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/rebill`, { from: "2026-12-01", to: "2026-12-08", marginPercent: 25 });
    expect(res.statusCode).toBe(200);
    // 10 USD * 1.4 = 14 CAD = 1400 cents, +25 % margin = 1750 cents
    expect(res.json()).toMatchObject({ subaccountSid: SUB, accountId: client.account.id, costCadCents: 1400, amountCents: 1750, invoiceItemId: "ii_1" });
    expect(b.addInvoiceItem).toHaveBeenCalledTimes(1);
    expect((b.addInvoiceItem.mock.calls as unknown as [[Record<string, unknown>]])[0][0]).toMatchObject({
      customerId: "cus_ocarina",
      amountCents: 1750,
      idempotencyKey: `subaccount-rebill:${SUB}:2026-12-01:2026-12-08`,
    });
    expect(ctx.repo.auditLog.some((a) => a.action === "twilio.subaccount_rebilled" && a.targetId === client.account.id)).toBe(true);
  });

  it("skips the invoice line when the period has no usage", async () => {
    const t = { ...twilio(), subaccountUsage: vi.fn(async (sid: string, start: Date, end: Date) => ({ subaccountSid: sid, start: start.toISOString(), end: end.toISOString(), currency: "USD", totalPriceUsd: 0, byCategory: [] })) };
    const b = billing();
    ctx = await setup({ twilio: t, config: { TWILIO_ACCOUNT_SID: MAIN } });
    ctx.deps.billing = b as unknown as NonNullable<typeof ctx.deps.billing>;
    const s = await staff();
    const client = await makeUser(ctx);
    await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/link`, { accountId: client.account.id });
    await ctx.repo.updateAccount(client.account.id, { stripeCustomerId: "cus_ocarina" });
    const res = await call(s, "POST", `/v1/admin/twilio/subaccounts/${SUB}/rebill`, { from: "2026-12-01", to: "2026-12-08" });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ amountCents: 0, skipped: "no_usage" });
    expect(b.addInvoiceItem).not.toHaveBeenCalled();
  });
});
