// « MIMT Connect »: video consultations booked by a partner for a linked member (scope video.host, migration 0030).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PARTNER_SCOPES, type PartnerScope } from "@mimt/shared";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { VideoGateway, VideoTokenRequest } from "../src/video/gateway.js";
import { makeUser, setup, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";
import { acceptTerms, approveBody, scopeItems } from "./partnerConsentFixtures.js";

function fakeVideo() {
  const tokens: VideoTokenRequest[] = [];
  const deleted: string[] = [];
  const gw: VideoGateway & { tokens: VideoTokenRequest[]; deleted: string[] } = {
    url: "wss://rtc.test.mimt.ca",
    tokens,
    deleted,
    async createToken(req) {
      tokens.push(req);
      return `tok.${req.identity}`;
    },
    async ensureRoom() {},
    async listParticipants() {
      return [];
    },
    async updateParticipant() {},
    async deleteRoom(room) {
      deleted.push(room);
    },
    async receiveWebhook() {
      throw new Error("not used");
    },
  };
  return gw;
}

let ctx: Ctx;
let now: Date;
let video: ReturnType<typeof fakeVideo>;
beforeEach(async () => {
  now = new Date("2026-12-02T15:00:00Z");
  ctx = await setup({ config: { PARTNERS: "on", PARTNER_CREDIT_PER_MINUTE: "2" }, now: () => now });
  video = fakeVideo();
  ctx.deps.video = video;
});
afterEach(() => ctx.app.close());

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (method: Method, url: string, headers: Record<string, string> = {}, payload?: unknown) =>
  ctx.app.inject({ method, url, headers, ...(payload !== undefined ? { payload: payload as object } : {}) });
const bearer = (key: string) => ({ authorization: `Bearer ${key}` });
const events = (type: string) => ctx.repo.partners.events.filter((e) => e.eventType === type);

/** BesoinAvocat on Affaires Pro, terms accepted, webhook set, one member avocat-42. */
async function makePartner(plan: "business" | "business_pro" = "business_pro") {
  const biz = await makeBusiness(ctx, { plan });
  const admin = await makeUser(ctx);
  ctx.deps.config.CATALOG_ADMIN_USER_IDS.push(admin.user.id);
  const created = await call("POST", "/v1/admin/partners", admin.auth, { businessId: biz.business.id, name: "BesoinAvocat", slug: "besoinavocat" });
  const partnerId = created.json().id as string;
  const k = await call("POST", `/v1/admin/partners/${partnerId}/keys`, admin.auth, { label: "portail" });
  await call("PUT", `/v1/admin/partners/${partnerId}/webhook`, admin.auth, { url: "https://portail.besoinavocat.ca/api/mimt/webhook" });
  await acceptTerms(ctx, admin.auth, partnerId);
  const h = bearer(k.json().key as string);
  expect((await call("PUT", "/v1/partner/members/avocat-42", h, { name: "Me Tremblay", phone: "+15145550142" })).statusCode).toBe(201);
  return { ...biz, admin, partnerId, h };
}
type P = Awaited<ReturnType<typeof makePartner>>;

/** A lawyer with their own MIMT account, linked to avocat-42 with exactly `scopes`. */
async function lawyerWith(p: P, scopes: readonly PartnerScope[]) {
  const lawyer = await makeUser(ctx);
  const r = await call("POST", "/v1/partner/members/avocat-42/link-requests", p.h, { scopes: scopeItems() });
  expect(r.statusCode, r.body).toBe(201);
  const res = await ctx.app.inject({ method: "POST", url: "/v1/me/partner-links/approve", headers: lawyer.auth, payload: approveBody(r.json(), scopes) });
  expect(res.statusCode, res.body).toBe(201);
  return { ...lawyer, linkId: res.json().id as string };
}

const book = (p: P, body: object = { title: "Consultation — dossier 881", scheduledStart: "2026-12-03T14:00:00Z", scheduledEnd: "2026-12-03T14:30:00Z", reference: "dossier-881" }) =>
  call("POST", "/v1/partner/members/avocat-42/consultations", p.h, body);

describe("partner consultations: consent", () => {
  it("video.host is a scope of its own: listed in the consent text, unchecked unless the person grants it", async () => {
    expect(PARTNER_SCOPES).toContain("video.host");
    const p = await makePartner();
    const text = (await call("GET", "/v1/partner/consent-text", p.h)).json();
    expect(text.scopes.map((s: { scope: string }) => s.scope)).toContain("video.host");
    await lawyerWith(p, ["calls.read"]);
    const res = await book(p);
    expect(res.statusCode).toBe(403);
    expect(res.json().error).toBe("scope_not_granted");
    expect(ctx.repo.partners.accessLog.at(-1)).toMatchObject({ scope: "video.host", outcome: "denied" });
  });

  it("refuses a member who has not linked a MIMT account", async () => {
    const p = await makePartner();
    const res = await book(p);
    expect(res.statusCode).toBe(409);
    expect(res.json().error).toBe("member_not_linked");
  });
});

describe("partner consultations: booking and joining", () => {
  it("books a MIMT meeting hosted by the lawyer, on the partner business, with a working guest link", async () => {
    const p = await makePartner();
    const lawyer = await lawyerWith(p, ["calls.read", "video.host"]);
    const res = await book(p);
    expect(res.statusCode, res.body).toBe(201);
    const c = res.json();
    expect(c).toMatchObject({ externalId: "avocat-42", reference: "dossier-881", title: "Consultation — dossier 881", status: "scheduled", scheduledStart: "2026-12-03T14:00:00.000Z" });
    expect(c.guestUrl).toMatch(/\/reunion\/[A-Za-z0-9_-]{32,}$/);
    expect(c.hostUrl).toMatch(/\/reunions\/[0-9a-f-]{36}$/);

    // The lawyer sees it in Réunions and can host it (lobby on: the client waits to be let in).
    const mine = (await call("GET", "/v1/meetings", lawyer.auth)).json().meetings as Array<{ id: string; canManage: boolean; businessId: string; lobbyEnabled: boolean }>;
    const meetingId = c.hostUrl.split("/").pop();
    expect(mine.find((m) => m.id === meetingId)).toMatchObject({ canManage: true, businessId: p.business.id, lobbyEnabled: true });
    const host = await call("POST", `/v1/meetings/${meetingId}/token`, lawyer.auth, {});
    expect(host.statusCode, host.body).toBe(200);

    // The client joins with the guest link and waits in the lobby.
    const token = c.guestUrl.split("/").pop();
    expect((await call("POST", "/v1/meetings/join/guest/info", {}, { guestToken: token })).json()).toMatchObject({ title: "Consultation — dossier 881" });
    const guest = await call("POST", "/v1/meetings/join/guest", {}, { guestToken: token, displayName: "Client" });
    expect(guest.statusCode, guest.body).toBe(200);
    expect(guest.json()).toMatchObject({ role: "guest", waiting: true });

    // Only the hash of the guest token is stored.
    expect(JSON.stringify(await ctx.repo.meetings.listInvites(meetingId))).not.toContain(token);
  });

  it("needs a plan with video meetings on the partner business", async () => {
    const p = await makePartner();
    await lawyerWith(p, ["video.host"]);
    // The partner business's subscription lapses.
    await ctx.repo.upsertSubscription({ telecomAccountId: p.business.telecomAccountId, kind: "plan", code: "business_pro", quantity: 5, stripeSubscriptionId: `sub_${p.business.telecomAccountId.slice(0, 8)}`, status: "canceled", source: "stripe", currentPeriodEnd: null });
    const res = await book(p);
    expect(res.statusCode).toBe(403);
    expect(res.json().error).toBe("plan_required");
  });

  it("validates the body and the schedule", async () => {
    const p = await makePartner();
    await lawyerWith(p, ["video.host"]);
    expect((await book(p, { title: "" })).statusCode).toBe(400);
    expect((await book(p, { title: "x", extra: true })).statusCode).toBe(400);
    const bad = await book(p, { title: "x", scheduledStart: "2026-12-03T15:00:00Z", scheduledEnd: "2026-12-03T14:00:00Z" });
    expect(bad.json().error).toBe("invalid_schedule");
  });

  it("answers 503 when the video service is not configured", async () => {
    const p = await makePartner();
    await lawyerWith(p, ["video.host"]);
    ctx.deps.video = null;
    expect((await book(p)).statusCode).toBe(503);
  });
});

describe("partner consultations: follow-up", () => {
  it("lists, reads, re-issues a guest link, ends, and sends consultation.ended once", async () => {
    const p = await makePartner();
    await lawyerWith(p, ["video.host"]);
    const c = (await book(p)).json();
    const list = (await call("GET", "/v1/partner/consultations?member=avocat-42", p.h)).json().consultations;
    expect(list).toHaveLength(1);
    expect((await call("GET", `/v1/partner/consultations/${c.id}`, p.h)).json()).toMatchObject({ id: c.id, status: "scheduled" });
    expect((await call("GET", "/v1/partner/consultations?member=nobody", p.h)).statusCode).toBe(404);

    const again = await call("POST", `/v1/partner/consultations/${c.id}/guest-link`, p.h);
    expect(again.statusCode).toBe(201);
    expect(again.json().guestUrl).not.toBe(c.guestUrl);

    const ended = await call("POST", `/v1/partner/consultations/${c.id}/end`, p.h);
    expect(ended.statusCode, ended.body).toBe(200);
    expect(ended.json().status).toBe("ended");
    expect(video.deleted).toHaveLength(1);
    expect((await call("POST", `/v1/partner/consultations/${c.id}/guest-link`, p.h)).json().error).toBe("consultation_ended");

    const ev = events("consultation.ended");
    expect(ev).toHaveLength(1);
    expect(ev[0]!.payload).toMatchObject({ consultation_id: c.id, member_external_id: "avocat-42", reference: "dossier-881", duration_s: 0 });
    // Ending again changes nothing and sends nothing more.
    await call("POST", `/v1/partner/consultations/${c.id}/end`, p.h);
    expect(events("consultation.ended")).toHaveLength(1);
  });

  it("the host ending the meeting also tells the partner", async () => {
    const p = await makePartner();
    const lawyer = await lawyerWith(p, ["video.host"]);
    const c = (await book(p)).json();
    const meetingId = c.hostUrl.split("/").pop();
    expect((await call("POST", `/v1/meetings/${meetingId}/end`, lawyer.auth, {})).statusCode).toBe(200);
    expect(events("consultation.ended")).toHaveLength(1);
  });

  it("once the lawyer withdraws video.host, the partner no longer sees the consultation or gets its event", async () => {
    const p = await makePartner();
    const lawyer = await lawyerWith(p, ["calls.read", "video.host"]);
    const c = (await book(p)).json();
    const revoke = await call("DELETE", `/v1/me/partner-links/${lawyer.linkId}/scopes/video.host`, lawyer.auth);
    expect(revoke.statusCode, revoke.body).toBe(200);
    expect((await call("GET", "/v1/partner/consultations", p.h)).json().consultations).toHaveLength(0);
    expect((await call("GET", `/v1/partner/consultations/${c.id}`, p.h)).statusCode).toBe(404);
    const meetingId = c.hostUrl.split("/").pop();
    await call("POST", `/v1/meetings/${meetingId}/end`, lawyer.auth, {});
    expect(events("consultation.ended")).toHaveLength(0);
  });

  it("another partner cannot see the consultation", async () => {
    const p = await makePartner();
    await lawyerWith(p, ["video.host"]);
    const c = (await book(p)).json();
    const other = await makeBusiness(ctx, { plan: "business_pro", did: "+15145550111" });
    const created = await call("POST", "/v1/admin/partners", p.admin.auth, { businessId: other.business.id, name: "Autre", slug: "autre" });
    const k = await call("POST", `/v1/admin/partners/${created.json().id}/keys`, p.admin.auth, { label: "x" });
    expect((await call("GET", `/v1/partner/consultations/${c.id}`, bearer(k.json().key))).statusCode).toBe(404);
  });
});

describe("migration 0030", () => {
  const sql = readFileSync(join(__dirname, "../../../supabase/migrations/0030_partner_consultations.sql"), "utf8");
  it("every scope check lists exactly the shared catalogue", () => {
    const checks = [...sql.matchAll(/check \((?:scopes|required_scopes) <@ array\[([^\]]+)\]::text\[\]\)/g)];
    expect(checks).toHaveLength(2);
    for (const c of checks) expect(c[1]!.split(",").map((s) => s.trim().replace(/'/g, ""))).toEqual([...PARTNER_SCOPES]);
    const log = /check \(scope in \(([^)]+)\)\)/.exec(sql)!;
    expect(log[1]!.split(",").map((s) => s.trim().replace(/'/g, ""))).toEqual([...PARTNER_SCOPES]);
  });
});
