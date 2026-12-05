import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { setup, type Ctx } from "./helpers.js";
import { MIGRATION_ORDER } from "../src/jobs/migrateStandalone.js";
import { buildInfo } from "../src/routes/health.js";

let ctx: Ctx;
beforeEach(async () => {
  ctx = await setup();
});
afterEach(() => ctx.app.close());

describe("GET /", () => {
  it("describes the service instead of answering 404", async () => {
    const res = await ctx.app.inject({ url: "/" });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ ok: true, service: "API MIMT", health: "/healthz", readiness: "/readyz" });
  });

  it("still answers 404 for unknown routes", async () => {
    const res = await ctx.app.inject({ url: "/nope" });
    expect(res.statusCode).toBe(404);
    expect(res.json()).toMatchObject({ error: "not_found" });
  });
});

describe("build identity (proof of what is deployed)", () => {
  it("/ and /readyz show the build: commit, newest migration expected, process start", async () => {
    const root = (await ctx.app.inject({ url: "/" })).json();
    const ready = (await ctx.app.inject({ url: "/readyz" })).json();
    expect(root.build).toEqual(ready.build);
    expect(root.build.latestMigration).toBe(MIGRATION_ORDER[MIGRATION_ORDER.length - 1]);
    expect(Number.isNaN(Date.parse(root.build.startedAt))).toBe(false);
  });

  it("reads the commit baked by the Dockerfile, shortened; anything that is not a hex sha is ignored", () => {
    expect(buildInfo({ MIMT_BUILD_COMMIT: "C773CFCD0A1B2C3D4E5F60718293A4B5C6D7E8F9" }).commit).toBe("c773cfcd0a1b");
    expect(buildInfo({ MIMT_BUILD_COMMIT: "c773cfc" }).commit).toBe("c773cfc");
    expect(buildInfo({ MIMT_BUILD_COMMIT: "" }).commit).toBeNull();
    expect(buildInfo({ MIMT_BUILD_COMMIT: "<script>" }).commit).toBeNull();
    expect(buildInfo({}).commit).toBeNull();
  });
});
