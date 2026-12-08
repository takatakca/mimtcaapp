import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

// Identité d'appel (migration 0037): routes /caller-identity et branchement de la voie sortante (pickBusinessLine).
let ctx: Ctx;
let now = new Date("2026-10-14T14:00:00Z"); // mercredi 10 h à Montréal
beforeEach(async () => {
  now = new Date("2026-10-14T14:00:00Z");
  ctx = await setup({ now: () => now });
});
afterEach(() => ctx.app.close());

type Headers = Record<string, string>;
const req = (method: "GET" | "POST" | "PUT" | "DELETE", url: string, headers: Headers, payload?: unknown) =>
  ctx.app.inject({ method, url, headers, ...(payload !== undefined ? { payload: payload as object } : {}) });

const SECOND = "+14185550122";
const day = [{ open: "09:00", close: "17:00" }];
const OFFICE = { name: "Bureau", weekly: { mon: day, tue: day, wed: day, thu: day, fri: day, sat: [], sun: [] }, holidays: [], quebecHolidays: true };

/** Business with a main number, a second held number, a staff extension with its own direct number and an office schedule. */
async function fixture() {
  const b = await makeBusiness(ctx);
  await ctx.repo.createNumber({
    e164: SECOND, twilioSid: "PN-second", telecomAccountId: b.business.telecomAccountId, kind: "local", state: "active",
    lastActivityAt: new Date(), stateChangedAt: new Date(),
  });
  await ctx.repo.createNumber({
    e164: "+15145550111", twilioSid: "PN-direct", telecomAccountId: b.business.telecomAccountId, kind: "local", state: "active",
    lastActivityAt: new Date(), stateChangedAt: new Date(),
  });
  await ctx.repo.pbx.updateExtension(b.ext.id, { did: "+15145550111" });
  const sched = (await req("POST", `/v1/business/${b.business.id}/schedules`, b.owner.auth, OFFICE)).json();
  const me = `/v1/business/${b.business.id}/caller-identity/me`;
  const out = (sid: string, to = "+14185550199", callerId?: string) =>
    twilioPost(ctx, "/webhooks/twilio/voice/outbound", { CallSid: sid, From: `client:${b.staff.user.id}`, To: to, ...(callerId ? { CallerId: callerId } : {}) });
  return { ...b, sched, me, out };
}

describe("caller identity routes", () => {
  it("defaults to the extension number; a member saves, reads and resets their own choice", async () => {
    const f = await fixture();
    const first = (await req("GET", f.me, f.staff.auth)).json();
    expect(first).toMatchObject({ identity: null, effective: "+15145550111", mainNumber: "+15145550100", extensionDid: "+15145550111" });
    expect(first.numbers).toEqual(["+14185550122", "+15145550100", "+15145550111"]);

    const put = await req("PUT", f.me, f.staff.auth, { primary: { kind: "number", e164: SECOND } });
    expect(put.statusCode).toBe(200);
    expect(put.json()).toMatchObject({ effective: SECOND, identity: { primary: { kind: "number", e164: SECOND }, secondary: null } });

    expect((await req("DELETE", f.me, f.staff.auth)).statusCode).toBe(204);
    expect((await req("GET", f.me, f.staff.auth)).json()).toMatchObject({ identity: null, effective: "+15145550111" });
    expect(ctx.repo.auditLog.map((a) => a.action)).toEqual(expect.arrayContaining(["business.caller_identity_set", "business.caller_identity_reset"]));
  });

  it("dual identity with a schedule: effective follows the clock", async () => {
    const f = await fixture();
    const body = { primary: { kind: "extension" }, secondary: { choice: { kind: "business" }, scheduleId: f.sched.id, when: "closed" } };
    expect((await req("PUT", f.me, f.staff.auth, body)).json().effective).toBe("+15145550111");
    now = new Date("2026-10-14T23:00:00Z"); // 19 h
    expect((await req("GET", f.me, f.staff.auth)).json().effective).toBe("+15145550100");
  });

  it("refuses numbers the business does not hold, unknown schedules and malformed bodies (French first)", async () => {
    const f = await fixture();
    const foreign = await req("PUT", f.me, f.staff.auth, { primary: { kind: "number", e164: "+14165559999" } });
    expect(foreign.statusCode).toBe(400);
    expect(foreign.json()).toMatchObject({ error: "number_not_held", message: expect.stringContaining("n'appartient pas à l'entreprise") });
    // A number held by another business account is not held by this one.
    const other = await makeUser(ctx, { number: "+15145550777" });
    expect((await req("PUT", f.me, f.staff.auth, { primary: { kind: "number", e164: other.number!.e164 } })).json().error).toBe("number_not_held");
    const sec = (scheduleId: string) => ({ primary: { kind: "business" }, secondary: { choice: { kind: "business" }, scheduleId, when: "open" } });
    const bad = await req("PUT", f.me, f.staff.auth, sec("00000000-0000-4000-8000-000000000000"));
    expect(bad.statusCode).toBe(400);
    expect(bad.json()).toMatchObject({ error: "invalid_schedule", message: expect.stringContaining("Horaire inconnu") });
    expect((await req("PUT", f.me, f.staff.auth, { primary: { kind: "bogus" } })).statusCode).toBe(400);
    expect((await req("PUT", f.me, f.staff.auth, { primary: { kind: "number", e164: "911" } })).statusCode).toBe(400);
    expect((await req("PUT", f.me, f.staff.auth, { primary: { kind: "business" }, secondary: { choice: { kind: "business" }, when: "open" } })).statusCode).toBe(400);
    expect((await f.out("CA-x")).body).toContain('callerId="+15145550111"'); // nothing was stored by the refused requests
  });

  it("a schedule of another business is refused", async () => {
    const f = await fixture();
    const other = await makeBusiness(ctx, { did: "+15145550200" });
    const foreignSched = (await req("POST", `/v1/business/${other.business.id}/schedules`, other.owner.auth, OFFICE)).json();
    const r = await req("PUT", f.me, f.staff.auth, { primary: { kind: "business" }, secondary: { choice: { kind: "business" }, scheduleId: foreignSched.id, when: "open" } });
    expect(r.json().error).toBe("invalid_schedule");
  });

  it("role checks: non-members get 404, members cannot touch others, admins can", async () => {
    const f = await fixture();
    const stranger = await makeUser(ctx, {});
    expect((await req("GET", f.me, stranger.auth)).statusCode).toBe(404);
    expect((await req("PUT", f.me, stranger.auth, { primary: { kind: "business" } })).statusCode).toBe(404);
    const staffMember = (await ctx.repo.pbx.getMembership(f.business.id, f.staff.user.id))!;
    const other = `/v1/business/${f.business.id}/members/${staffMember.id}/caller-identity`;
    for (const m of ["GET", "PUT", "DELETE"] as const) {
      const r = await req(m, other, f.staff.auth, m === "PUT" ? { primary: { kind: "business" } } : undefined);
      expect(r.statusCode).toBe(403);
      expect(r.json().error).toBe("business_role_required");
    }
    expect((await req("PUT", other, f.owner.auth, { primary: { kind: "business" } })).json()).toMatchObject({ effective: "+15145550100" });
    expect((await req("GET", f.me, f.staff.auth)).json().identity.primary).toEqual({ kind: "business" });
    expect((await req("DELETE", other, f.owner.auth)).statusCode).toBe(204);
    // A member id from another business is not found.
    const o = await makeBusiness(ctx, { did: "+15145550200" });
    const foreignMember = (await ctx.repo.pbx.getMembership(o.business.id, o.staff.user.id))!;
    expect((await req("GET", `/v1/business/${f.business.id}/members/${foreignMember.id}/caller-identity`, f.owner.auth)).statusCode).toBe(404);
  });
});

describe("outbound calls use the identity", () => {
  it("without preferences nothing changes: extension number, or the requested held number", async () => {
    const f = await fixture();
    expect((await f.out("CA-1")).body).toContain('callerId="+15145550111"');
    expect((await f.out("CA-2", "+14185550199", "+15145550100")).body).toContain('callerId="+15145550100"');
  });

  it("the mobile app's own line sent as CallerId is still honoured while no preference is stored", async () => {
    const f = await fixture();
    expect((await f.out("CA-3", "+14185550199", "+15145550111")).body).toContain('callerId="+15145550111"');
    // A number the business does not hold is not a business line: consumer rules (no personal number: refused as before).
    expect((await f.out("CA-3b", "+14185550199", "+14165559999")).body).not.toContain("+14165559999");
  });

  it("accepts any additional held business DID as the requested line, then applies member preferences", async () => {
    const f = await fixture();
    // SECOND is held by the business but is neither its main number nor the member's extension DID.
    expect((await f.out("CA-3c", "+14185550199", SECOND)).body).toContain(`callerId="${SECOND}"`);
    await req("PUT", f.me, f.staff.auth, { primary: { kind: "number", e164: "+15145550100" } });
    const preferred = await f.out("CA-3d", "+14185550199", SECOND);
    expect(preferred.body).toContain('callerId="+15145550100"');
    expect(preferred.body).toContain("<Number>+14185550199</Number>");
  });

  it("a stored preference governs the displayed number, even when the app sends another business line", async () => {
    const f = await fixture();
    await req("PUT", f.me, f.staff.auth, { primary: { kind: "number", e164: SECOND } });
    const r = await f.out("CA-4", "+14185550199", "+15145550111");
    expect(r.body).toContain(`callerId="${SECOND}"`);
    expect(r.body).toContain("<Number>+14185550199</Number>");
  });

  it("dual identity switches with the schedule (open: extension, closed: main number)", async () => {
    const f = await fixture();
    await req("PUT", f.me, f.staff.auth, { primary: { kind: "extension" }, secondary: { choice: { kind: "business" }, scheduleId: f.sched.id, when: "closed" } });
    expect((await f.out("CA-5")).body).toContain('callerId="+15145550111"');
    now = new Date("2026-10-14T23:00:00Z");
    expect((await f.out("CA-6")).body).toContain('callerId="+15145550100"');
    // Schedule deleted: the secondary becomes inactive, the call still goes out with the primary.
    await req("DELETE", `/v1/business/${f.business.id}/schedules/${f.sched.id}`, f.owner.auth);
    expect((await f.out("CA-7")).body).toContain('callerId="+15145550111"');
  });

  it("a released number falls back to the main number; never a number the business does not hold", async () => {
    const f = await fixture();
    await req("PUT", f.me, f.staff.auth, { primary: { kind: "number", e164: SECOND } });
    const n = (await ctx.repo.getNumberByE164(SECOND))!;
    ctx.repo.numbers.get(n.id)!.state = "released";
    const r = await f.out("CA-8");
    expect(r.body).toContain('callerId="+15145550100"');
    expect(r.body).not.toContain(SECOND);
    // Even a hand-written row (bypassing the route) cannot display a foreign number.
    const m = (await ctx.repo.pbx.getMembership(f.business.id, f.staff.user.id))!;
    await ctx.repo.callerIdentities.put(m.id, { primary: { kind: "number", e164: "+14165559999" }, secondary: null });
    const r2 = await f.out("CA-9");
    expect(r2.body).toContain('callerId="+15145550100"');
    expect(r2.body).not.toContain("+14165559999");
  });

  it("keeps the existing checks: 9-1-1 is never blocked, and an unreadable preference does not block calls", async () => {
    const f = await fixture();
    const m = (await ctx.repo.pbx.getMembership(f.business.id, f.staff.user.id))!;
    await ctx.repo.callerIdentities.put(m.id, { primary: { kind: "number", e164: SECOND }, secondary: null });
    const e = await f.out("CA-911", "911");
    expect(e.body).toContain("<Number>911</Number>");
    expect(e.body).not.toContain("<Say");
    ctx.repo.callerIdentities.get = async () => {
      throw new Error("db down");
    };
    expect((await f.out("CA-10")).body).toContain('callerId="+15145550111"');
    const e2 = await f.out("CA-911b", "911");
    expect(e2.body).toContain("<Number>911</Number>");
  });

  it("still refuses without a displayable number (no_number)", async () => {
    const f = await fixture();
    for (const e of ["+15145550111", "+15145550100", SECOND]) ctx.repo.numbers.get((await ctx.repo.getNumberByE164(e))!.id)!.state = "released";
    const r = await f.out("CA-11");
    expect(r.body).not.toContain("<Dial");
  });
});
