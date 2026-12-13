import { CANADIAN_AREA_CODES, NUMBER_HOLD_MINUTES, PLANS, type AvailableNumber } from "@mimt/shared";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { helpKnowledge } from "../src/ai/helpKnowledge.js";
import { AreaCode, numbersInArea } from "../src/services/numberAvailability.js";
import { makeUser, setup, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

const local = (e164: string): AvailableNumber => ({ e164, locality: null, region: null });
const inventory = [
  local("+15145550101"), local("+14385550102"), local("+15145550101"), local("+1514"),
  local("+15149760103"), local("+12125550104"), local("+15145550105"),
];
const publicUrl = "/v1/public/numbers/search";
const privateUrl = "/v1/numbers/available";

it("keeps help aligned with the area-only picker and separates search from a hold", () => {
  for (const locale of ["fr-CA", "en-CA"] as const) {
    const facts = helpKnowledge(PLANS, locale);
    expect(facts).toContain("three-digit Canadian area code");
    expect(facts).toContain(`${NUMBER_HOLD_MINUTES}-minute hold`);
    expect(facts).not.toMatch(/area code or a city|offers a neighbouring code/i);
  }
});

describe("exact Canadian area code inventory", () => {
  let ctx: Ctx;
  beforeEach(async () => { ctx = await setup(); });
  afterEach(() => ctx.app.close());

  it("aligns every advertised area with the destination rule used by both claim routes", () => {
    for (const code of Object.keys(CANADIAN_AREA_CODES)) {
      const candidate = local("+1" + code + "5550100");
      expect(AreaCode.safeParse(code).success).toBe(true);
      expect(numbersInArea([candidate], code)).toEqual([candidate]);
    }
  });

  it("rejects a city, unsupported or partial codes, mixed fields and repeated parameters before lookup", async () => {
    const { auth } = await makeUser(ctx);
    const invalid = ["", "51", "0514", "(514)", "514 ", "514\n", "Montréal", "212", "800", "600", "911", "５１４"];
    const queries = [...invalid.map((code) => "areaCode=" + encodeURIComponent(code)),
      "areaCode=514&areaCode=438", "city=Laval", "q=514&areaCode=514", "areaCode=450&city=Laval"];
    for (const query of queries) {
      for (const path of [publicUrl, privateUrl]) {
        const result = await ctx.app.inject({ url: path + "?" + query, headers: auth });
        expect(result.statusCode, query).toBe(400);
        expect(result.json().error).toBe("invalid_request");
      }
    }
    expect(ctx.deps.twilio!.searchLocalNumbers).not.toHaveBeenCalled();
  });

  it("keeps only exact claimable numbers, in order, on the public and authenticated paths", async () => {
    const { auth } = await makeUser(ctx);
    const search = vi.mocked(ctx.deps.twilio!.searchLocalNumbers).mockResolvedValue(inventory);
    const expected = [inventory[0], inventory[6]];
    const pub = await ctx.app.inject({ url: publicUrl + "?areaCode=514" });
    expect(pub.json()).toEqual({ label: { fr: "514", en: "514" }, areaCodes: ["514"], numbers: expected });
    const signed = await ctx.app.inject({ url: privateUrl + "?areaCode=514", headers: auth });
    expect(signed.json()).toEqual({ areaCode: "514", numbers: expected });
    expect(pub.headers["cache-control"]).toBe("no-store");
    expect(signed.headers["cache-control"]).toBe("no-store");
    expect(search).toHaveBeenCalledTimes(2);
    expect(search).toHaveBeenCalledWith({ areaCode: "514", limit: 20 });
    expect(ctx.deps.twilio!.purchaseNumber).not.toHaveBeenCalled();
    expect((await ctx.app.inject({ url: privateUrl + "?areaCode=514" })).statusCode).toBe(401);
  });

  it("never widens a sold-out search to a nearby area, even after a cached legacy fallback", async () => {
    const { auth } = await makeUser(ctx);
    const search = vi.mocked(ctx.deps.twilio!.searchLocalNumbers).mockResolvedValue([local("+14385550101")]);
    const legacy = await ctx.app.inject({ url: publicUrl + "?q=514" });
    expect(legacy.json().fallback).toMatchObject({ from: "514", to: "438" });
    expect(search).toHaveBeenCalledTimes(2);
    const exact = await ctx.app.inject({ url: publicUrl + "?areaCode=514" });
    expect(exact.json()).toEqual({ label: { fr: "514", en: "514" }, areaCodes: ["514"], numbers: [] });
    const signed = await ctx.app.inject({ url: privateUrl + "?areaCode=514", headers: auth });
    expect(signed.json()).toEqual({ areaCode: "514", numbers: [] });
    expect(search).toHaveBeenCalledTimes(3);
    expect(search).toHaveBeenLastCalledWith({ areaCode: "514", limit: 20 });
  });

  it("reports an outage separately from no inventory and never requests another area", async () => {
    const { auth } = await makeUser(ctx);
    const search = vi.mocked(ctx.deps.twilio!.searchLocalNumbers).mockRejectedValue(new Error("offline"));
    for (const path of [publicUrl, privateUrl]) {
      const result = await ctx.app.inject({ url: path + "?areaCode=819", headers: auth });
      expect(result.statusCode).toBe(503);
      expect(result.json().error).toBe("carrier_unavailable");
      expect(result.body).not.toContain("offline");
    }
    expect(search).toHaveBeenCalledTimes(2);
  });

  it("excludes a business DID and a live hold even on a cached inventory hit", async () => {
    const { owner } = await makeBusiness(ctx, { did: "+15145550101" });
    vi.mocked(ctx.deps.twilio!.searchLocalNumbers).mockResolvedValue(inventory);
    const pub = () => ctx.app.inject({ url: publicUrl + "?areaCode=514" });
    expect((await pub()).json().numbers).toEqual([inventory[6]]);
    const now = ctx.deps.now();
    await ctx.repo.numberHolds.create({
      e164: "+15145550105", ipHash: "test", tokenHash: "test", now, expiresAt: new Date(now.getTime() + 60_000),
    });
    expect((await pub()).json().numbers).toEqual([]);
    const signed = await ctx.app.inject({ url: privateUrl + "?areaCode=514", headers: owner.auth });
    expect(signed.json()).toEqual({ areaCode: "514", numbers: [] });
    expect(ctx.deps.twilio!.purchaseNumber).not.toHaveBeenCalled();
  });
});
