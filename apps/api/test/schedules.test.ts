import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

// Bibliothèque d'horaires (supabase/migrations/0031_business_schedules.sql): /v1/business/:id/schedules.
let ctx: Ctx;
beforeEach(async () => {
  ctx = await setup({ now: () => new Date("2026-10-14T14:00:00Z") }); // mercredi 10 h à Montréal
});
afterEach(() => ctx.app.close());

type Headers = Record<string, string>;
const req = (method: "GET" | "POST" | "PUT" | "DELETE", url: string, headers: Headers, payload?: unknown) =>
  ctx.app.inject({ method, url, headers, ...(payload !== undefined ? { payload: payload as object } : {}) });

const day = [{ open: "09:00", close: "17:00" }];
const BODY = {
  name: "Heures d'été",
  weekly: { mon: day, tue: day, wed: day, thu: day, fri: day, sat: [], sun: [] },
  holidays: [{ date: "2026-12-26", name: "Lendemain de Noël" }],
  quebecHolidays: true,
};
const CLOSED = { ...BODY, name: "Fermé", weekly: { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] } };

describe("business schedules library", () => {
  it("creates, lists, updates and deletes named schedules, with the open flag", async () => {
    const { business, owner } = await makeBusiness(ctx);
    const url = `/v1/business/${business.id}/schedules`;
    expect((await req("GET", url, owner.auth)).json()).toEqual({ schedules: [] });

    const created = await req("POST", url, owner.auth, BODY);
    expect(created.statusCode).toBe(201);
    const s = created.json();
    expect(s).toMatchObject({ name: "Heures d'été", open: true, quebecHolidays: true, businessId: business.id });
    expect((await req("POST", url, owner.auth, CLOSED)).json().open).toBe(false);
    expect((await req("GET", url, owner.auth)).json().schedules.map((x: { name: string }) => x.name)).toEqual(["Fermé", "Heures d'été"]);

    const updated = await req("PUT", `${url}/${s.id}`, owner.auth, { ...BODY, name: "Été 2027", holidays: [] });
    expect(updated.statusCode).toBe(200);
    expect(updated.json()).toMatchObject({ id: s.id, name: "Été 2027", holidays: [] });

    expect((await req("DELETE", `${url}/${s.id}`, owner.auth)).statusCode).toBe(204);
    expect((await req("DELETE", `${url}/${s.id}`, owner.auth)).statusCode).toBe(404);
    expect((await req("PUT", `${url}/${s.id}`, owner.auth, BODY)).statusCode).toBe(404);
  });

  it("refuses duplicate names (409), invalid bodies (400) and the per-business limit", async () => {
    const { business, owner } = await makeBusiness(ctx);
    const url = `/v1/business/${business.id}/schedules`;
    expect((await req("POST", url, owner.auth, BODY)).statusCode).toBe(201);
    const dup = await req("POST", url, owner.auth, BODY);
    expect(dup.statusCode).toBe(409);
    expect(dup.json().error).toBe("schedule_name_taken");
    expect((await req("POST", url, owner.auth, { ...BODY, name: "  " })).statusCode).toBe(400);
    expect((await req("POST", url, owner.auth, { ...BODY, name: "X", weekly: { mon: [] } })).statusCode).toBe(400);
    for (let i = 0; i < 19; i++) expect((await req("POST", url, owner.auth, { ...BODY, name: `H${i}` })).statusCode).toBe(201);
    const over = await req("POST", url, owner.auth, { ...BODY, name: "Trop" });
    expect(over.statusCode).toBe(400);
    expect(over.json().error).toBe("schedule_limit");
  });

  it("is member-readable, admin-writable, invisible to strangers and isolated per business", async () => {
    const { business, owner, staff } = await makeBusiness(ctx);
    const other = await makeBusiness(ctx, { did: "+15145550222" });
    const url = `/v1/business/${business.id}/schedules`;
    const created = (await req("POST", url, owner.auth, BODY)).json();

    expect((await req("GET", url, staff.auth)).statusCode).toBe(200);
    for (const [m, u, p] of [
      ["POST", url, BODY],
      ["PUT", `${url}/${created.id}`, BODY],
      ["DELETE", `${url}/${created.id}`, undefined],
    ] as Array<["POST" | "PUT" | "DELETE", string, unknown]>) {
      const res = await req(m, u, staff.auth, p);
      expect(res.statusCode, `${m} ${u}`).toBe(403);
      expect(res.json().error).toBe("business_role_required");
    }

    const stranger = await makeUser(ctx);
    expect((await req("GET", url, stranger.auth)).statusCode).toBe(404);
    expect((await req("POST", url, stranger.auth, BODY)).statusCode).toBe(404);
    // Another business's owner cannot touch this business's schedule through their own id.
    const cross = `/v1/business/${other.business.id}/schedules/${created.id}`;
    expect((await req("PUT", cross, other.owner.auth, BODY)).statusCode).toBe(404);
    expect((await req("DELETE", cross, other.owner.auth)).statusCode).toBe(404);
    expect((await req("GET", `/v1/business/${other.business.id}/schedules`, other.owner.auth)).json()).toEqual({ schedules: [] });
    expect((await ctx.app.inject({ method: "GET", url })).statusCode).toBe(401);
  });
});

describe("ring group schedule (scheduleId)", () => {
  it("sets, changes, clears and refuses unknown or cross-business schedules", async () => {
    const { business, owner, ext } = await makeBusiness(ctx);
    const other = await makeBusiness(ctx, { did: "+15145550222" });
    const sched = (await req("POST", `/v1/business/${business.id}/schedules`, owner.auth, BODY)).json();
    const foreign = (await req("POST", `/v1/business/${other.business.id}/schedules`, other.owner.auth, BODY)).json();
    const rg = `/v1/business/${business.id}/ring-groups`;
    const body = { name: "Ventes", number: "200", strategy: "sequential", memberExtensionIds: [ext.id], overflow: { type: "voicemail" } };

    const created = await req("POST", rg, owner.auth, { ...body, scheduleId: sched.id });
    expect(created.statusCode).toBe(201);
    expect(created.json().scheduleId).toBe(sched.id);

    // Without scheduleId on create: null (always on).
    const plain = await req("POST", rg, owner.auth, { ...body, name: "Support", number: "201" });
    expect(plain.json().scheduleId).toBeNull();

    // Unknown schedule and another business's schedule are refused.
    const unknown = await req("PUT", `${rg}/${created.json().id}`, owner.auth, { ...body, scheduleId: "00000000-0000-4000-8000-0000000000ff" });
    expect(unknown.statusCode).toBe(400);
    expect(unknown.json().error).toBe("invalid_schedule");
    expect((await req("PUT", `${rg}/${created.json().id}`, owner.auth, { ...body, scheduleId: foreign.id })).json().error).toBe("invalid_schedule");

    // Clearing with null works; the list reflects it.
    const cleared = await req("PUT", `${rg}/${created.json().id}`, owner.auth, { ...body, scheduleId: null });
    expect(cleared.statusCode).toBe(200);
    expect(cleared.json().scheduleId).toBeNull();
    const again = await req("PUT", `${rg}/${created.json().id}`, owner.auth, { ...body, scheduleId: sched.id });
    expect(again.json().scheduleId).toBe(sched.id);
    expect((await req("GET", rg, owner.auth)).json().ringGroups.find((g: { id: string }) => g.id === created.json().id).scheduleId).toBe(sched.id);
  });

  it("deleting a schedule leaves the group always on (fail-open)", async () => {
    const { business, owner, ext } = await makeBusiness(ctx);
    const sched = (await req("POST", `/v1/business/${business.id}/schedules`, owner.auth, BODY)).json();
    const rg = `/v1/business/${business.id}/ring-groups`;
    const g = (await req("POST", rg, owner.auth, { name: "Ventes", number: "200", strategy: "sequential", memberExtensionIds: [ext.id], overflow: { type: "voicemail" }, scheduleId: sched.id })).json();
    expect((await req("DELETE", `/v1/business/${business.id}/schedules/${sched.id}`, owner.auth)).statusCode).toBe(204);
    const after = (await req("GET", rg, owner.auth)).json().ringGroups.find((x: { id: string }) => x.id === g.id);
    // Memory repo keeps the dangling id (router treats unknown as always-on); Postgres nulls it via ON DELETE SET NULL.
    expect([null, sched.id]).toContain(after.scheduleId);
  });
});

describe("ivr menu schedule (scheduleId + closedTarget)", () => {
  it("sets, clears and validates the schedule and the closed target", async () => {
    const { business, owner, ext } = await makeBusiness(ctx);
    const other = await makeBusiness(ctx, { did: "+15145550222" });
    const sched = (await req("POST", `/v1/business/${business.id}/schedules`, owner.auth, BODY)).json();
    const foreign = (await req("POST", `/v1/business/${other.business.id}/schedules`, other.owner.auth, BODY)).json();
    const ivr = `/v1/business/${business.id}/ivr`;
    const menu = { name: "Principal", greeting: { fr: "Bonjour", en: "Hello" }, options: [{ digit: "1", target: { type: "extension", extensionId: ext.id } }] };

    const created = await req("POST", ivr, owner.auth, { ...menu, scheduleId: sched.id, closedTarget: { type: "voicemail" } });
    expect(created.statusCode).toBe(201);
    expect(created.json()).toMatchObject({ scheduleId: sched.id, closedTarget: { type: "voicemail" } });

    const plain = await req("POST", ivr, owner.auth, { ...menu, name: "Autre" });
    expect(plain.json()).toMatchObject({ scheduleId: null, closedTarget: null });
    // A closed target without a schedule is dropped (it can never run).
    const orphan = await req("POST", ivr, owner.auth, { ...menu, name: "Sans horaire", closedTarget: { type: "voicemail" } });
    expect(orphan.json().closedTarget).toBeNull();

    const bad = await req("PUT", `${ivr}/${created.json().id}`, owner.auth, { ...menu, scheduleId: foreign.id });
    expect(bad.statusCode).toBe(400);
    expect(bad.json().error).toBe("invalid_schedule");
    const badTarget = await req("PUT", `${ivr}/${created.json().id}`, owner.auth, { ...menu, scheduleId: sched.id, closedTarget: { type: "extension", extensionId: "00000000-0000-4000-8000-0000000000ff" } });
    expect(badTarget.statusCode).toBe(400);

    const cleared = await req("PUT", `${ivr}/${created.json().id}`, owner.auth, { ...menu, scheduleId: null });
    expect(cleared.json()).toMatchObject({ scheduleId: null, closedTarget: null });
  });
});

describe("multilevel IVR keys through the API", () => {
  it("stores sub-menu, repeat and back keys and round-trips them", async () => {
    const { business, owner } = await makeBusiness(ctx);
    const ivr = `/v1/business/${business.id}/ivr`;
    const sub = (await req("POST", ivr, owner.auth, { name: "Ventes", greeting: { fr: "a", en: "a" }, options: [] })).json();
    const body = {
      name: "Principal",
      greeting: { fr: "Bonjour", en: "Hello" },
      options: [
        { digit: "1", target: { type: "ivr", ivrMenuId: sub.id } },
        { digit: "8", target: { type: "ivr_repeat" } },
        { digit: "9", target: { type: "ivr_back" } },
      ],
    };
    const created = await req("POST", ivr, owner.auth, body);
    expect(created.statusCode).toBe(201);
    expect(created.json().options.map((o: { target: { type: string } }) => o.target.type)).toEqual(["ivr", "ivr_repeat", "ivr_back"]);
    const unknown = await req("POST", ivr, owner.auth, { ...body, name: "X", options: [{ digit: "1", target: { type: "ivr_up" } }] });
    expect(unknown.statusCode).toBe(400);
  });
});

describe("holiday target of the business hours", () => {
  it("stores, returns and clears a holiday destination, and rejects an unknown one", async () => {
    const { business, owner } = await makeBusiness(ctx);
    const url = `/v1/business/${business.id}/hours`;
    const base = { weekly: (await req("GET", url, owner.auth)).json().hours.weekly, holidays: [], quebecHolidays: true, openTarget: { type: "voicemail" }, closedTarget: { type: "voicemail" } };
    const set = await req("PUT", url, owner.auth, { ...base, holidayTarget: { type: "hangup" } });
    expect(set.statusCode).toBe(200);
    expect(set.json().hours.holidayTarget).toEqual({ type: "hangup" });
    expect((await req("GET", url, owner.auth)).json().hours.holidayTarget).toEqual({ type: "hangup" });
    const bad = await req("PUT", url, owner.auth, { ...base, holidayTarget: { type: "extension", extensionId: "00000000-0000-4000-8000-0000000000ff" } });
    expect(bad.statusCode).toBe(400);
    // Legacy clients omit the field; only explicit null clears it.
    const preserved = await req("PUT", url, owner.auth, base);
    expect(preserved.statusCode).toBe(200);
    expect(preserved.json().hours.holidayTarget).toEqual({ type: "hangup" });
    expect((await req("GET", url, owner.auth)).json().hours.holidayTarget).toEqual({ type: "hangup" });
    const cleared = await req("PUT", url, owner.auth, { ...base, holidayTarget: null });
    expect(cleared.statusCode).toBe(200);
    expect(cleared.json().hours.holidayTarget).toBeNull();
  });
});

describe("dial by name through the API and the webhooks", () => {
  it("stores the directory_name key, and the signed webhooks ring the matched extension", async () => {
    const { business, owner } = await makeBusiness(ctx);
    const ivr = `/v1/business/${business.id}/ivr`;
    const created = await req("POST", ivr, owner.auth, { name: "Principal", greeting: { fr: "Bonjour", en: "Hello" }, options: [{ digit: "5", target: { type: "directory_name" } }] });
    expect(created.statusCode).toBe(201);
    expect(created.json().options[0].target.type).toBe("directory_name");

    // « Réception » (extension 101) keyed as R-E-C = 732.
    const q = `b=${business.id}`;
    const input = await twilioPost(ctx, `/webhooks/twilio/pbx/directory-name-input?${q}&a=0`, { CallSid: "CAdn1", Digits: "732#" });
    expect(input.statusCode).toBe(200);
    expect(input.body).toContain("<Dial");
    const pick = await twilioPost(ctx, `/webhooks/twilio/pbx/directory-name-pick?${q}&d=732`, { CallSid: "CAdn1", Digits: "1" });
    expect(pick.body).toContain("<Dial");
    // a pick without the signed digits, or with non-keypad digits, hangs up instead of guessing
    expect((await twilioPost(ctx, `/webhooks/twilio/pbx/directory-name-pick?${q}`, { CallSid: "CAdn1", Digits: "1" })).body).toContain("<Hangup");
  });
});
