import type { AuthTokensResponse, BusinessesResponse } from "@mimt/shared";
import { beforeEach, describe, expect, it } from "vitest";
import { businessEndpoints } from "../../api/business";
import { createHttpClient, type HttpClient } from "../../api/http";
import { mockFetch, resetMockState } from "../../api/mock";
import { createTokenStore } from "../../api/tokens";

// Schedules library through the demo API and the real HTTP client (same routes as apps/api).
const day = [{ open: "09:00", close: "17:00" }];
const weekly = { mon: day, tue: day, wed: day, thu: day, fri: day, sat: [], sun: [] };
const body = (name: string) => ({ name, weekly, holidays: [], quebecHolidays: true });

describe("schedules library (demo API)", () => {
  beforeEach(() => resetMockState());

  it("creates, lists, updates and deletes schedules; names are unique", async () => {
    const http: HttpClient = createHttpClient({ baseUrl: "https://api.mimt.test", fetch: mockFetch, store: createTokenStore(null), appVersion: "web-test", onSignedOut: () => {} });
    http.setTokens(await http.request<AuthTokensResponse>("POST", "/v1/auth/takatak/exchange", { body: { code: "x", codeVerifier: "y", redirectUri: "z" }, auth: false }));
    const biz = (await http.request<BusinessesResponse>("GET", "/v1/business")).businesses[0]!.business.id;
    const api = businessEndpoints(http.request);

    expect((await api.schedules(biz)).schedules).toEqual([]);
    const a = await api.createSchedule(biz, body("Été"));
    expect(a).toMatchObject({ name: "Été", quebecHolidays: true });
    await expect(api.createSchedule(biz, body("Été"))).rejects.toMatchObject({ status: 409 });
    await api.createSchedule(biz, body("Hiver"));
    expect((await api.schedules(biz)).schedules.map((s) => s.name)).toEqual(["Été", "Hiver"]);
    expect(await api.updateSchedule(biz, a.id, { ...body("Été 2027"), quebecHolidays: false })).toMatchObject({ name: "Été 2027", quebecHolidays: false });
    await api.deleteSchedule(biz, a.id);
    expect((await api.schedules(biz)).schedules).toHaveLength(1);
  });

  it("a ring group carries its scheduleId through the demo API; unknown schedules are refused", async () => {
    const http: HttpClient = createHttpClient({ baseUrl: "https://api.mimt.test", fetch: mockFetch, store: createTokenStore(null), appVersion: "web-test", onSignedOut: () => {} });
    http.setTokens(await http.request<AuthTokensResponse>("POST", "/v1/auth/takatak/exchange", { body: { code: "x", codeVerifier: "y", redirectUri: "z" }, auth: false }));
    const biz = (await http.request<BusinessesResponse>("GET", "/v1/business")).businesses[0]!.business.id;
    const api = businessEndpoints(http.request);
    const sch = await api.createSchedule(biz, body("Soir"));
    const ext = (await api.extensions(biz)).extensions[0]!;
    const rg = { name: "Ventes", number: null, strategy: "sequential" as const, memberExtensionIds: [ext.id], timeoutS: 20, overflow: null };

    const g = await api.createRingGroup(biz, { ...rg, scheduleId: sch.id });
    expect(g.scheduleId).toBe(sch.id);
    expect((await api.updateRingGroup(biz, g.id, { ...rg, scheduleId: null })).scheduleId).toBeNull();
    await expect(api.updateRingGroup(biz, g.id, { ...rg, scheduleId: "00000000-0000-4000-8000-0000000000ff" })).rejects.toMatchObject({ status: 400 });
  });

  it("an IVR menu carries scheduleId and closedTarget through the demo API; unknown schedules are refused", async () => {
    const http: HttpClient = createHttpClient({ baseUrl: "https://api.mimt.test", fetch: mockFetch, store: createTokenStore(null), appVersion: "web-test", onSignedOut: () => {} });
    http.setTokens(await http.request<AuthTokensResponse>("POST", "/v1/auth/takatak/exchange", { body: { code: "x", codeVerifier: "y", redirectUri: "z" }, auth: false }));
    const biz = (await http.request<BusinessesResponse>("GET", "/v1/business")).businesses[0]!.business.id;
    const api = businessEndpoints(http.request);
    const sch = await api.createSchedule(biz, body("Jour"));
    const menu = { name: "Principal", greeting: { fr: "Bonjour", en: "Hello" }, options: [] };

    const m = await api.createIvrMenu(biz, { ...menu, scheduleId: sch.id, closedTarget: { type: "voicemail" } });
    expect(m).toMatchObject({ scheduleId: sch.id, closedTarget: { type: "voicemail" } });
    expect(await api.updateIvrMenu(biz, m.id, { ...menu, scheduleId: null, closedTarget: { type: "voicemail" } })).toMatchObject({ scheduleId: null, closedTarget: null });
    await expect(api.updateIvrMenu(biz, m.id, { ...menu, scheduleId: "00000000-0000-4000-8000-0000000000ff" })).rejects.toMatchObject({ status: 400 });
  });
});
