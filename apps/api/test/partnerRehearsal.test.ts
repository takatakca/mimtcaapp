// Rehearsal of the six proofs of docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md, entirely in process: valid Twilio
// signatures, one CallSid, a fake HTTPS receiver standing in for BesoinAvocat. Nothing real is called: no Twilio, no
// BesoinAvocat, no secret. It does NOT replace the one real authorized call; it proves that everything which does not
// need the owner already behaves before the (855) 328-6228 line arrives.
import { createHmac, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { deliverPartnerWebhooks } from "../src/services/partners.js";
import { BASE_URL, fakeTwilio, makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

const DID = "+18553286228";
const CALLER = "+14385550199";
const silentLog = { warn: () => undefined, error: () => undefined };

let ctx: Ctx;
let now: Date;
beforeEach(async () => {
  now = new Date("2026-12-10T15:00:00Z");
  ctx = await setup({ twilio: fakeTwilio(), config: { PARTNERS: "on", PARTNER_CREDIT_PER_MINUTE: "2" }, now: () => now });
});
afterEach(() => ctx.app.close());

type Method = "GET" | "POST" | "PUT" | "PATCH";
const api = (method: Method, url: string, headers: Record<string, string> = {}, payload?: unknown) =>
  ctx.app.inject({ method, url, headers, ...(payload !== undefined ? { payload: payload as object } : {}) });
const bearer = (key: string) => ({ authorization: `Bearer ${key}` });
const advance = (s: number) => (now = new Date(now.getTime() + s * 1000));

/** besoinavocat: a business-pro partner with an https webhook, two lawyers on a simultaneous hunt group routed on the DID. */
async function besoinavocat(opts: { did?: string; credits?: number } = {}) {
  const biz = await makeBusiness(ctx, { plan: "business_pro", did: opts.did ?? DID });
  const admin = await makeUser(ctx);
  ctx.deps.config.CATALOG_ADMIN_USER_IDS.push(admin.user.id);
  const created = await api("POST", "/v1/admin/partners", admin.auth, { businessId: biz.business.id, slug: "besoinavocat" });
  expect(created.statusCode).toBe(201);
  const partnerId = created.json().id as string;
  const key = (await api("POST", `/v1/admin/partners/${partnerId}/keys`, admin.auth, { label: "rehearsal" })).json().key as string;
  const hook = await api("PUT", `/v1/admin/partners/${partnerId}/webhook`, admin.auth, { url: "https://portail.besoinavocat.test/api/mimt/webhook" });
  const secret = hook.json().secret as string;
  const h = bearer(key);
  expect((await api("PUT", "/v1/partner/members/avocat-42", h, { name: "Me Tremblay", phone: "+15145550142", language: "fr" })).statusCode).toBe(201);
  expect((await api("PUT", "/v1/partner/members/avocat-7", h, { name: "Me Roy", phone: "+15145550107" })).statusCode).toBe(201);
  const hunt = await api("PUT", "/v1/partner/hunt-groups/trouver-un-avocat", h, {
    name: "Trouver un avocat",
    members: ["avocat-42", "avocat-7"],
    strategy: "simultaneous",
    ringTimeoutS: 25,
    did: biz.didNumber.e164,
  });
  expect(hunt.statusCode).toBe(201);
  const credits = opts.credits ?? 100;
  if (credits > 0) expect((await api("POST", `/v1/admin/partners/${partnerId}/credits`, admin.auth, { credits, idempotencyKey: "rehearsal-topup-0001" })).statusCode).toBeLessThan(300);
  return { ...biz, admin, partnerId, h, secret };
}
type Partner = Awaited<ReturnType<typeof besoinavocat>>;

const INBOUND = "/webhooks/twilio/voice/inbound";
const STATUS = "/webhooks/twilio/voice/status";
const inbound = (sid: string, to = DID) => twilioPost(ctx, INBOUND, { CallSid: sid, From: CALLER, To: to });
const status = (sid: string, callStatus: string, duration?: number, extra: Record<string, string> = {}) =>
  twilioPost(ctx, STATUS, { CallSid: sid, CallStatus: callStatus, ...(duration === undefined ? {} : { CallDuration: String(duration) }), ...extra });
const extOf = async (p: Partner, externalId: string) => (await ctx.repo.partners.getMember(p.partnerId, externalId))!.extensionId;
const legPath = async (p: Partner, kind: "leg" | "whisper-input", externalId: string) =>
  `/webhooks/twilio/pbx/${kind}?b=${p.business.id}&x=${await extOf(p, externalId)}`;
const pressOne = async (p: Partner, parent: string, externalId: string, leg: string, digits = "1") =>
  twilioPost(ctx, await legPath(p, "whisper-input", externalId), { CallSid: leg, ParentCallSid: parent, Digits: digits });
const legDone = async (p: Partner, parent: string, externalId: string, leg: string, duration: number) =>
  twilioPost(ctx, await legPath(p, "leg", externalId), { CallSid: leg, ParentCallSid: parent, CallStatus: "completed", CallDuration: String(duration) });

const events = (type?: string) => ctx.repo.partners.events.filter((e) => !type || e.eventType === type);
const snapshot = () => ({
  calls: ctx.repo.partners.calls.length,
  events: ctx.repo.partners.events.length,
  ledger: ctx.repo.partners.ledger.length,
  balances: ctx.repo.partners.partners.map((x) => x.creditBalance),
  audit: ctx.repo.auditLog.length,
});

// ------------------------------------------------------------------------------------------------------------------
// The portal side, written independently from docs/MIMT-CONNECT.md « Vérifier la signature (Node) » and the BesoinAvocat
// description (HMAC-SHA256 of "<t>.<raw body>", header t=<s>,v1=<hex>, 300 s tolerance, dedup on X-MIMT-Delivery / id).
// It deliberately imports nothing from src/: if signWebhook drifted, this verifier would reject.
// ------------------------------------------------------------------------------------------------------------------
function portalVerify(rawBody: string, header: string | undefined, secret: string, nowS: number, toleranceS = 300): boolean {
  const m = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(header ?? "");
  if (!m) return false;
  const [, t, v1] = m;
  if (Math.abs(nowS - Number(t)) > toleranceS) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${rawBody}`).digest();
  const given = Buffer.from(v1!, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** A fake https receiver: verifies like the portal, answers 2xx only after « processing », dedups on the event id. */
function portal(secret: string, opts: { statuses?: number[] } = {}) {
  const received: Array<{ id: string; type: string; delivery: string; header: string; t: number; verified: boolean; data: Record<string, unknown> }> = [];
  const stored = new Map<string, { type: string; data: Record<string, unknown> }>();
  const statuses = [...(opts.statuses ?? [])];
  const impl = (async (_url: string, init: RequestInit) => {
    const headers = init.headers as Record<string, string>;
    const body = init.body as string;
    const header = headers["x-mimt-signature"]!;
    const verified = portalVerify(body, header, secret, Math.floor(now.getTime() / 1000));
    const ev = JSON.parse(body) as { id: string; type: string; data: Record<string, unknown> };
    received.push({ id: ev.id, type: ev.type, delivery: headers["x-mimt-delivery"]!, header, t: Number(/^t=(\d+)/.exec(header)![1]), verified, data: ev.data });
    const forced = statuses.shift();
    if (forced !== undefined) return new Response(null, { status: forced });
    if (!verified) return new Response(null, { status: 401 });
    if (!stored.has(ev.id)) stored.set(ev.id, { type: ev.type, data: ev.data });
    return new Response(null, { status: 204 });
  }) as unknown as typeof fetch;
  return { received, stored, impl };
}
const drain = (fetchImpl: typeof fetch) => deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl });

// ------------------------------------------------------------------------------------------------- the six proofs

describe("rehearsal: the six proofs on one CallSid", () => {
  it("1-6: signed inbound → conforming ring group → ringing delivered → answered → completed once, whatever the callbacks do", async () => {
    const p = await besoinavocat();
    const rx = portal(p.secret);
    const SID = "CArehearsal0000000000000000000001";

    // Proof 2 (negative half): an unsigned or wrongly signed request is refused and leaves no trace at all.
    const before = snapshot();
    const callsBefore = ctx.repo.calls.size;
    expect((await twilioPost(ctx, INBOUND, { CallSid: SID, From: CALLER, To: DID }, "forged")).statusCode).toBe(403);
    expect((await ctx.app.inject({ method: "POST", url: INBOUND, headers: { "content-type": "application/x-www-form-urlencoded" }, payload: `CallSid=${SID}&From=${encodeURIComponent(CALLER)}&To=${encodeURIComponent(DID)}` })).statusCode).toBe(403);
    expect(snapshot()).toEqual(before);
    expect(ctx.repo.calls.size).toBe(callsBefore);

    // Proof 2: valid signature → conforming ring-group TwiML (DID of the hunt group, both lawyers, 25 s, press-1 whisper).
    const res = await inbound(SID);
    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toMatch(/xml/);
    const twiml = res.body;
    expect(twiml).toMatch(/^<\?xml[^>]*\?><Response>/);
    expect(twiml.match(/<Dial\b/g)).toHaveLength(1);
    expect(twiml).toContain('timeout="25"');
    for (const phone of ["+15145550142", "+15145550107"]) expect(twiml).toMatch(new RegExp(`<Number\\b[^>]*>${phone.replace("+", "\\+")}</Number>`));
    expect(twiml.match(/<Number\b/g)).toHaveLength(2);
    expect(twiml.match(new RegExp(`${BASE_URL}/webhooks/twilio/pbx/leg\\?b=${p.business.id}`, "g"))!.length).toBeGreaterThanOrEqual(2);
    expect(twiml.match(/whisper\?b=/g)).toHaveLength(2);
    expect(twiml).not.toMatch(/whsec_|mimt_pk_|AuthToken|test-twilio-auth-token/);
    const row = (await ctx.repo.getCallBySid(SID))!;
    expect(row).toMatchObject({ direction: "inbound", kind: "pstn", fromNumber: CALLER, toNumber: DID });

    // Proof 3: call.ringing delivered to the portal and acknowledged 2xx; a Twilio retry of the inbound adds nothing.
    await inbound(SID);
    expect(await drain(rx.impl)).toEqual({ delivered: 1, failed: 0 });
    expect(rx.received).toHaveLength(1);
    expect(rx.received[0]).toMatchObject({ type: "call.ringing", verified: true });
    expect(rx.received[0]!.delivery).toBe(rx.received[0]!.id);
    expect(rx.received[0]!.data).toMatchObject({ hunt_group: "trouver-un-avocat", direction: "inbound", from: CALLER, to: DID });
    const ringingId = rx.received[0]!.id;

    // Proof 4: only a press on 1 answers; the first answer wins and carries the right externalId.
    advance(4);
    await pressOne(p, SID, "avocat-42", "CAleg42", "2"); // carrier voicemail / wrong key: not an answer
    expect(events("call.answered")).toHaveLength(0);
    await pressOne(p, SID, "avocat-7", "CAleg7");
    await pressOne(p, SID, "avocat-42", "CAleg42"); // too late
    await pressOne(p, SID, "avocat-7", "CAleg7"); // Twilio retry of the answer
    expect(events("call.answered")).toHaveLength(1);
    expect(await drain(rx.impl)).toEqual({ delivered: 1, failed: 0 });
    expect(rx.received[1]).toMatchObject({ type: "call.answered", verified: true });
    expect(rx.received[1]!.data).toMatchObject({ member_external_id: "avocat-7", hunt_group: "trouver-un-avocat" });

    // Proof 5: the status callbacks arrive duplicated, late and out of order. One call.completed, one debit.
    advance(66);
    await status(SID, "in-progress");
    await legDone(p, SID, "avocat-42", "CAleg42", 0); // the leg that never answered
    await status(SID, "completed", 70);
    await status(SID, "completed", 70); // duplicate
    await status(SID, "in-progress"); // late, out of order
    await status(SID, "ringing"); // late, out of order
    // A late non-terminal callback must not reopen a finished call (it would count as active and never end again).
    expect((await ctx.repo.getCallBySid(SID))!.status).toBe("completed");
    expect((await ctx.repo.getCallBySid(SID))!.durationS).toBe(70);
    await legDone(p, SID, "avocat-7", "CAleg7", 66); // leg report after the parent was closed: must not change the bill
    await status(SID, "completed", 70, { Price: "-0.50", PriceUnit: "USD" }); // replay
    const closed = await ctx.repo.partners.getCallBySid(SID);
    expect(closed).toMatchObject({ externalId: "avocat-7", billing: "billed" });
    expect(events("call.completed")).toHaveLength(1);
    const completed = events("call.completed")[0]!;
    expect(completed.payload).toMatchObject({ member_external_id: "avocat-7", billing: "billed", unbilled_credits: 0 });
    // 2 credits per started minute: whatever the parent/leg duration race, it is a whole number of minutes.
    const minutes = (completed.payload.credits as number) / 2;
    expect(Number.isInteger(minutes) && minutes >= 1).toBe(true);
    expect(minutes).toBe(Math.ceil((completed.payload.duration_s as number) / 60));
    expect(ctx.repo.partners.ledger.filter((l) => l.reason === "call")).toHaveLength(1);
    const partner = (await ctx.repo.partners.getPartner(p.partnerId))!;
    expect(partner.creditBalance).toBe(100 - (completed.payload.credits as number));
    expect(ctx.repo.partners.ledger.every((l) => l.balanceAfter >= 0)).toBe(true);
    expect((await ctx.repo.getCallBySid(SID))!.status).toBe("completed");

    // Proof 5/6: the portal gets exactly one call.completed, with a stable id across redeliveries.
    expect(await drain(rx.impl)).toEqual({ delivered: 1, failed: 0 });
    const completedRx = rx.received.filter((r) => r.type === "call.completed");
    expect(completedRx).toHaveLength(1);
    expect(completedRx[0]).toMatchObject({ id: completed.id, verified: true });
    expect(await drain(rx.impl)).toEqual({ delivered: 0, failed: 0 }); // nothing left to send
    expect([...rx.stored.keys()]).toEqual([ringingId, rx.received[1]!.id, completed.id]);
    // Portal-side dedup: replaying the same delivery (at-least-once) stores nothing new.
    const replayed = rx.received.length;
    await rx.impl("https://portail.besoinavocat.test/api/mimt/webhook", {
      method: "POST",
      headers: { "x-mimt-signature": rx.received[2]!.header, "x-mimt-delivery": completed.id } as Record<string, string>,
      body: JSON.stringify({ id: completed.id, type: "call.completed", created_at: completed.createdAt.toISOString(), data: completed.payload }),
    });
    expect(rx.received.length).toBe(replayed + 1);
    expect(rx.stored.size).toBe(3);

    // Proof 6 (metadata only): no audio, transcript, Twilio SID or token anywhere in what the portal receives.
    for (const r of rx.received) expect(JSON.stringify(r.data)).not.toMatch(/audio|transcript|CA[0-9a-f]{20}|rehearsal0000|auth/i);
  });

  it("credits: 2 per started minute, boundaries exact, never below zero, ledger idempotent", async () => {
    const p = await besoinavocat({ credits: 5 });
    const run = async (sid: string, talk: number) => {
      await inbound(sid);
      await pressOne(p, sid, "avocat-42", `${sid}-leg`);
      advance(talk);
      await legDone(p, sid, "avocat-42", `${sid}-leg`, talk);
      await status(sid, "completed", talk + 4);
      await status(sid, "completed", talk + 4);
      return (await ctx.repo.partners.getCallBySid(sid))!;
    };
    expect(await run("CAb1", 60)).toMatchObject({ creditsCharged: 2, billing: "billed" }); // exactly one minute
    expect(await run("CAb2", 61)).toMatchObject({ creditsCharged: 3, billing: "partial" }); // 2 minutes = 4, only 3 left
    expect(await run("CAb3", 1)).toMatchObject({ creditsCharged: 0, billing: "unbilled" }); // balance is 0: the caller was still served
    expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(0);
    expect(ctx.repo.partners.ledger.every((l) => l.balanceAfter >= 0)).toBe(true);
    expect(ctx.repo.partners.ledger.filter((l) => l.reason === "call").map((l) => l.delta).filter((d) => d !== 0).sort((a, b) => a - b)).toEqual([-3, -2]);
    // The same top-up key credits once.
    const again = await api("POST", `/v1/admin/partners/${p.partnerId}/credits`, p.admin.auth, { credits: 5, idempotencyKey: "rehearsal-topup-0001" });
    expect(again.json()).toMatchObject({ duplicate: true });
    expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(0);
  });

  it("an unanswered call is free, and its call.completed is still sent exactly once", async () => {
    const p = await besoinavocat();
    await inbound("CAfree");
    await status("CAfree", "no-answer", 0);
    await status("CAfree", "completed", 25);
    expect(events("call.completed")).toHaveLength(1);
    expect(events("call.completed")[0]!.payload).toMatchObject({ credits: 0, billing: "free" });
    expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(100);
  });
});

// ------------------------------------------------------------------------------- invalid signature: no side effects

describe("rehearsal: an invalid or missing Twilio signature is a 403 with no side effects on every call webhook", () => {
  it("inbound, status, leg, whisper-input: nothing is created, answered, debited or queued", async () => {
    const p = await besoinavocat();
    await inbound("CAsig");
    const baseline = snapshot();
    const statusBefore = (await ctx.repo.getCallBySid("CAsig"))!.status;
    const leg = await legPath(p, "leg", "avocat-42");
    const whisper = await legPath(p, "whisper-input", "avocat-42");
    const attempts: Array<[string, Record<string, string>]> = [
      [INBOUND, { CallSid: "CAnew", From: CALLER, To: DID }],
      [STATUS, { CallSid: "CAsig", CallStatus: "completed", CallDuration: "600" }],
      [whisper, { CallSid: "CAx", ParentCallSid: "CAsig", Digits: "1" }],
      [leg, { CallSid: "CAx", ParentCallSid: "CAsig", CallStatus: "completed", CallDuration: "600" }],
    ];
    for (const [path, params] of attempts) {
      expect((await twilioPost(ctx, path, params, "bad-signature")).statusCode, path).toBe(403);
      expect((await ctx.app.inject({ method: "POST", url: path, headers: { "content-type": "application/x-www-form-urlencoded" }, payload: new URLSearchParams(params).toString() })).statusCode, path).toBe(403);
    }
    // A genuine signature computed for other parameters (tampered body) does not validate either.
    const { expectedTwilioSignature } = await import("../src/gateways/twilio.js");
    const other = expectedTwilioSignature("test-twilio-auth-token", BASE_URL + STATUS, { CallSid: "CAsig", CallStatus: "completed", CallDuration: "1" });
    expect((await twilioPost(ctx, STATUS, { CallSid: "CAsig", CallStatus: "completed", CallDuration: "600" }, other)).statusCode).toBe(403);
    // A signature for another path does not validate.
    const wrongPath = expectedTwilioSignature("test-twilio-auth-token", BASE_URL + INBOUND, { CallSid: "CAsig", CallStatus: "completed", CallDuration: "600" });
    expect((await twilioPost(ctx, STATUS, { CallSid: "CAsig", CallStatus: "completed", CallDuration: "600" }, wrongPath)).statusCode).toBe(403);

    expect(snapshot()).toEqual(baseline);
    expect(ctx.repo.partners.getCallBySid && (await ctx.repo.partners.getCallBySid("CAnew"))).toBeFalsy();
    expect((await ctx.repo.getCallBySid("CAsig"))!.status).toBe(statusBefore);
    expect(events("call.answered")).toHaveLength(0);
    expect(events("call.completed")).toHaveLength(0);
  });
});

// -------------------------------------------------------------------------- partner webhook contract (BesoinAvocat)

describe("rehearsal: partner webhook contract against an independent BesoinAvocat verifier", () => {
  it("accepts a fresh delivery; rejects a tampered body, a wrong secret, a malformed header, and anything outside 300 s", async () => {
    const p = await besoinavocat();
    await inbound("CAh1");
    const seen: Array<{ body: string; header: string }> = [];
    const impl = (async (_u: string, init: RequestInit) => {
      seen.push({ body: init.body as string, header: (init.headers as Record<string, string>)["x-mimt-signature"]! });
      return new Response(null, { status: 204 });
    }) as unknown as typeof fetch;
    await drain(impl);
    const { body, header } = seen[0]!;
    const t = Number(/^t=(\d+),/.exec(header)![1]);
    const nowS = Math.floor(now.getTime() / 1000);
    expect(t).toBe(nowS);
    expect(portalVerify(body, header, p.secret, nowS)).toBe(true);
    expect(portalVerify(body, header, p.secret, nowS + 299)).toBe(true);
    expect(portalVerify(body, header, p.secret, nowS - 299)).toBe(true);
    expect(portalVerify(body, header, p.secret, nowS + 301)).toBe(false);
    expect(portalVerify(body, header, p.secret, nowS - 301)).toBe(false);
    expect(portalVerify(body + " ", header, p.secret, nowS)).toBe(false);
    expect(portalVerify(body.replace("call.ringing", "call.completed"), header, p.secret, nowS)).toBe(false);
    expect(portalVerify(body, header, `${p.secret}x`, nowS)).toBe(false);
    expect(portalVerify(body, header.replace("v1=", "v2="), p.secret, nowS)).toBe(false);
    expect(portalVerify(body, header.toUpperCase(), p.secret, nowS)).toBe(false);
    expect(portalVerify(body, undefined, p.secret, nowS)).toBe(false);
    // The signed timestamp is part of the MAC: changing t invalidates v1.
    expect(portalVerify(body, header.replace(`t=${t}`, `t=${t + 1}`), p.secret, nowS)).toBe(false);
    // The body is compact JSON with the documented envelope.
    expect(Object.keys(JSON.parse(body))).toEqual(["id", "type", "created_at", "data"]);
  });

  it("retries re-sign on every attempt: same id and X-MIMT-Delivery, fresh t, valid at each reception, even past 300 s of backoff", async () => {
    const p = await besoinavocat();
    await inbound("CAh2");
    const rx = portal(p.secret, { statuses: [500, 503, 429, 500, 502] }); // five failed attempts, then the portal recovers
    let attempts = 0;
    for (let i = 0; i < 12 && rx.stored.size === 0; i++) {
      await drain(rx.impl);
      attempts++;
      advance(i === 0 ? 30 : 30 * 2 ** i); // always at least the backoff: 30 s, 60 s, 120 s, 240 s, 480 s…
    }
    expect(rx.received.length).toBe(6);
    expect(new Set(rx.received.map((r) => r.id)).size).toBe(1);
    expect(rx.received.every((r) => r.delivery === r.id)).toBe(true);
    expect(rx.received.every((r) => r.verified)).toBe(true);
    const ts = rx.received.map((r) => r.t);
    expect(new Set(ts).size).toBe(ts.length); // a different signature timestamp each time
    expect(ts[5]! - ts[0]!).toBeGreaterThan(300); // a replay of the first signature would be refused by the portal
    expect(rx.stored.size).toBe(1);
    expect(attempts).toBeGreaterThanOrEqual(6);
    expect(ctx.repo.partners.events[0]!.deliveredAt).not.toBeNull();
  });

  it("a non-2xx — and a redirect — is never treated as delivered, and a late event keeps its original creation time", async () => {
    const p = await besoinavocat();
    await inbound("CAh3");
    const created = ctx.repo.partners.events[0]!.createdAt.toISOString();
    const rx = portal(p.secret, { statuses: [301] });
    expect(await drain(rx.impl)).toEqual({ delivered: 0, failed: 1 });
    advance(3600);
    const bodies: string[] = [];
    await deliverPartnerWebhooks(ctx.deps, silentLog, { fetchImpl: (async (_u: string, init: RequestInit) => (bodies.push(init.body as string), new Response(null, { status: 200 }))) as unknown as typeof fetch });
    expect(JSON.parse(bodies[0]!).created_at).toBe(created);
  });
});

// ------------------------------------------------------------- safe TwiML on unknown / suspended partner or number

describe("rehearsal: unknown or suspended partner, number or business answers safe TwiML and records nothing", () => {
  const notInService = (body: string) => {
    expect(body).toContain("<Say");
    expect(body).toContain("<Hangup/>");
    expect(body).not.toContain("<Dial");
  };

  it("an unknown number, a number without owner and a released DID", async () => {
    const p = await besoinavocat();
    const before = snapshot();
    notInService((await inbound("CAu1", "+18005550000")).body);
    notInService((await inbound("CAu2", "")).body);
    const row = (await ctx.repo.getNumberByE164(DID))!;
    await ctx.repo.updateNumber(row.id, { state: "released" });
    notInService((await inbound("CAu3")).body);
    expect(snapshot()).toEqual(before);
    expect(events()).toHaveLength(0);
    void p;
  });

  it("a suspended or closed business account", async () => {
    const p = await besoinavocat();
    for (const accountStatus of ["SUSPENDED", "CLOSED"] as const) {
      await ctx.repo.updateAccount(p.owner.account.id, { status: accountStatus });
      const before = snapshot();
      notInService((await inbound(`CAs-${accountStatus}`)).body);
      expect(snapshot()).toEqual(before);
    }
  });

  it("a suspended partner: callers are still routed to the lawyers, but nothing is recorded, sent or debited", async () => {
    const p = await besoinavocat();
    expect((await api("PATCH", `/v1/admin/partners/${p.partnerId}`, p.admin.auth, { status: "suspended" })).statusCode).toBe(200);
    const before = snapshot();
    const res = await inbound("CAsusp");
    expect(res.body).toContain("<Dial");
    expect(res.body).not.toContain("/pbx/leg?"); // no partner leg callbacks
    await status("CAsusp", "completed", 120);
    await status("CAsusp", "completed", 120);
    expect(snapshot()).toEqual(before);
    expect(events()).toHaveLength(0);
    expect((await ctx.repo.partners.getPartner(p.partnerId))!.creditBalance).toBe(100);
    // The partner API refuses its own key while suspended.
    expect((await api("GET", "/v1/partner/credits", p.h)).statusCode).toBe(403);
  });

  it("a status callback for an unknown CallSid answers 204 and changes nothing", async () => {
    const p = await besoinavocat();
    const before = snapshot();
    expect((await status("CAghost", "completed", 60)).statusCode).toBe(204);
    expect((await pressOne(p, "CAghost", "avocat-7", "CAlegx")).statusCode).toBeLessThan(500);
    expect((await legDone(p, "CAghost", "avocat-7", "CAlegx", 60)).statusCode).toBeLessThan(500);
    expect(snapshot()).toEqual(before);
    expect(ctx.repo.partners.ledger.filter((l) => l.reason === "call")).toHaveLength(0);
  });
});
// -------------------------------------------------------------------------------------------- 9-1-1 is never blocked

describe("rehearsal: 9-1-1 is never blocked by partner, credits, availability, DND or block paths", () => {
  const OUT = "/webhooks/twilio/voice/outbound";
  it("a partner lawyer's app dials 9-1-1 with the partner suspended, credits at zero, the business suspended and DND on", async () => {
    const p = await besoinavocat({ credits: 0 });
    const lawyer = await makeUser(ctx, { e911: true, ack: true, number: "+15145550188" });
    await ctx.repo.handles.create({ handle: "@metremblay", userId: lawyer.user.id, telecomAccountId: lawyer.account.id });
    await api("PUT", "/v1/partner/members/avocat-99", p.h, { name: "Me Gagnon", handle: "@metremblay" });
    await api("PATCH", `/v1/admin/partners/${p.partnerId}`, p.admin.auth, { status: "suspended" });
    await ctx.repo.updateAccount(p.owner.account.id, { status: "SUSPENDED" });
    await ctx.repo.updateAccount(lawyer.account.id, { status: "SUSPENDED" });
    await api("PATCH", "/v1/me", lawyer.auth, { dnd: { enabled: true } });
    await ctx.repo.callControls.addBlock({ telecomAccountId: lawyer.account.id, e164: "+1911", label: null });
    await ctx.repo.callControls.addBlock({ telecomAccountId: lawyer.account.id, e164: CALLER, label: null });
    for (const dialed of ["911", "9-1-1", "+1911"]) {
      const res = await twilioPost(ctx, OUT, { CallSid: `CA911-${dialed}`, From: `client:${lawyer.user.id}`, To: dialed });
      expect(res.statusCode).toBe(200);
      expect(res.body).toContain("<Number>911</Number>");
      expect(res.body).not.toContain("<Say");
      expect(res.body).not.toContain("<Hangup");
    }
    // 9-1-1 is never billed to or queued by the partner: no partner call, no event, no debit.
    expect(ctx.repo.partners.calls).toHaveLength(0);
    expect(events()).toHaveLength(0);
    expect(ctx.repo.partners.ledger.filter((l) => l.reason === "call")).toHaveLength(0);
  });

  it("an extension of the partner business cannot be, or shadow, an emergency number", async () => {
    const p = await besoinavocat();
    for (const number of ["911", "411", "611"]) {
      const res = await api("POST", `/v1/business/${p.business.id}/extensions`, p.owner.auth, { number, displayName: "X", userId: p.staff.user.id });
      expect(res.statusCode, number).toBeGreaterThanOrEqual(400);
      expect(res.statusCode, number).toBeLessThan(500);
    }
  });
});

// ------------------------------------------------------------------------- diagnostics `issues` table ↔ code ↔ docs

describe("rehearsal: every diagnostics issue of the live-verification table is produced by the code", () => {
  const want = {
    voiceUrl: `${BASE_URL}/webhooks/twilio/voice/inbound`,
    smsUrl: `${BASE_URL}/webhooks/twilio/sms/inbound`,
    statusCallback: `${BASE_URL}/webhooks/twilio/voice/status`,
  };
  const twilioNumber = (over: Record<string, unknown> = {}) => ({
    e164: DID,
    voiceUrl: want.voiceUrl,
    smsUrl: want.smsUrl,
    voiceMethod: "POST",
    statusCallback: want.statusCallback,
    statusCallbackMethod: "POST",
    voiceApplicationSid: null,
    ...over,
  });
  const diagnose = async (admin: Record<string, string>, numbers: object[]) => {
    ctx.deps.twilio!.diagnostics = vi.fn(async () => ({
      accountSidEnd: "6228",
      accountName: "MIMT",
      accountStatus: "active",
      accountType: "Full",
      balance: null,
      twimlApp: { configured: false, voiceUrl: null },
      voiceCountries: ["CA"],
      usageTriggers: [],
      numbers: numbers as never,
    }));
    const res = await api("GET", "/v1/admin/twilio/diagnostics", admin);
    expect(res.statusCode).toBe(200);
    return (res.json().numbers as Array<{ issues: string[] }>)[0]!.issues;
  };

  it("the ready state has no issue, and each documented issue fires exactly alone", async () => {
    const p = await besoinavocat();
    const row = (await ctx.repo.getNumberByE164(DID))!;
    const a = p.admin.auth;
    const produced = new Set<string>();
    const expectOnly = async (issue: string, numbers: object[]) => {
      const issues = await diagnose(a, numbers);
      expect(issues, issue).toEqual([issue]);
      produced.add(issue);
    };

    expect(await diagnose(a, [twilioNumber()])).toEqual([]);
    await expectOnly("voice_uses_twiml_app", [twilioNumber({ voiceApplicationSid: "AP123" })]);
    await expectOnly("voice_url_differs", [twilioNumber({ voiceUrl: "https://demo.twilio.com/welcome/voice/" })]);
    await expectOnly("voice_method_not_post", [twilioNumber({ voiceMethod: "GET" })]);
    await expectOnly("sms_url_differs", [twilioNumber({ smsUrl: "https://example.test/sms" })]);
    await expectOnly("status_callback_differs", [twilioNumber({ statusCallback: null })]);
    await expectOnly("status_callback_method_not_post", [twilioNumber({ statusCallbackMethod: "GET" })]);
    await expectOnly("not_in_mimt", [twilioNumber({ e164: "+18005550000" })]);

    await ctx.repo.updateNumber(row.id, { state: "quarantine" });
    await expectOnly("not_active", [twilioNumber()]);
    await ctx.repo.updateNumber(row.id, { state: "active" });

    await api("PATCH", `/v1/admin/partners/${p.partnerId}`, a, { status: "suspended" });
    await expectOnly("partner_suspended", [twilioNumber()]);
    await api("PATCH", `/v1/admin/partners/${p.partnerId}`, a, { status: "active" });

    const route = (await ctx.repo.pbx.getDidRouteByE164(DID))!;
    await ctx.repo.pbx.deleteDidRoute?.(route.id);
    if ((await ctx.repo.pbx.getDidRouteByE164(DID)) === null) await expectOnly("not_routed_yet", [twilioNumber()]);

    // Drift guard: the table of docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md, the code and this test list the same codes.
    const root = new URL("../../../", import.meta.url);
    const doc = readFileSync(new URL("docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md", root), "utf8");
    const table = doc.slice(doc.indexOf("| `issues`"), doc.indexOf("**Contrat du webhook partenaire"));
    const documented = new Set([...table.matchAll(/`([a-z0-9_]+)`/g)].map((m) => m[1]!).filter((c) => c !== "issues" && /_/.test(c) && !/^(sms|voice|status)$/.test(c) && /differs|uses|not_|partner_suspended|method/.test(c)));
    const src = readFileSync(new URL("apps/api/src/routes/adminTwilio.ts", root), "utf8");
    const inCode = new Set([...src.matchAll(/issues\.push\("([a-z0-9_]+)"\)/g)].map((m) => m[1]!));
    expect([...documented].sort()).toEqual([...inCode].sort());
    expect([...produced].sort()).toEqual([...inCode].sort());
  });
});
