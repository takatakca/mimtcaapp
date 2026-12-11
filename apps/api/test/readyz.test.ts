import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MIGRATION_ORDER } from "../src/jobs/migrateStandalone.js";
import { PostgresRepository } from "../src/repo/postgres.js";
import { setup, type Ctx } from "./helpers.js";

let ctx: Ctx;
beforeEach(async () => {
  ctx = await setup();
});
afterEach(() => ctx.app.close());

describe("/readyz schema check", () => {
  // Exercise the real ledger reader without a connection or a live database.
  function failLedgerRead(code: string) {
    const sql = async () => { throw Object.assign(new Error("private SQL details"), { code }); };
    ctx.deps.repo.appliedMigrations = () => PostgresRepository.prototype.appliedMigrations.call({ sql });
  }

  it.each(["42501", "57014", "08006"])("reports unknown schema when the ledger read fails with %s after a successful ping", async (code) => {
    failLedgerRead(code);
    const res = await ctx.app.inject({ url: "/readyz" });
    expect(res.statusCode).toBe(503);
    expect(res.json()).toEqual({ ok: false, db: "up", schema: "unknown" });
  });

  it("still reports an outdated schema when the ledger table itself is missing", async () => {
    failLedgerRead("42P01");
    const res = await ctx.app.inject({ url: "/readyz" });
    expect(res.statusCode).toBe(503);
    expect(res.json()).toMatchObject({ ok: false, db: "up", schema: "outdated", missingMigrations: MIGRATION_ORDER });
  });

  it("keeps a failed ping separate from an unreadable ledger and from liveness", async () => {
    ctx.deps.repo.ping = async () => { throw new Error("private connection details"); };
    const res = await ctx.app.inject({ url: "/readyz" });
    expect(res.statusCode).toBe(503);
    expect(res.json()).toEqual({ ok: false, db: "down" });
    expect((await ctx.app.inject({ url: "/healthz" })).statusCode).toBe(200);
  });

  it("is ready when every migration is applied", async () => {
    (ctx.repo as { appliedMigrations?: () => Promise<string[]> }).appliedMigrations = async () => [...MIGRATION_ORDER];
    const res = await ctx.app.inject({ url: "/readyz" });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ ok: true, db: "up", schema: "current" });
  });

  it("answers 503 and names the missing migrations when the schema is behind", async () => {
    (ctx.repo as { appliedMigrations?: () => Promise<string[]> }).appliedMigrations = async () => MIGRATION_ORDER.slice(0, 10);
    const res = await ctx.app.inject({ url: "/readyz" });
    expect(res.statusCode).toBe(503);
    expect(res.json()).toMatchObject({ ok: false, schema: "outdated", missingMigrations: MIGRATION_ORDER.slice(10) });
  });
});
