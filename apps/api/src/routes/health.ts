import type { FastifyInstance } from "fastify";
import type { AppDeps } from "../deps.js";
import { pingHeartbeat } from "../monitoring/report.js";
import { MIGRATION_ORDER } from "../jobs/migrateStandalone.js";

const STARTED_AT = new Date().toISOString();

/**
 * Which build is served (no secret): the Git commit Coolify built (SOURCE_COMMIT build argument, baked into
 * MIMT_BUILD_COMMIT by apps/api/Dockerfile; null when not passed), the newest migration this code expects, and when this
 * process started. A redeploy is proven when `commit` (or at least `startedAt`) changes.
 */
export function buildInfo(env: NodeJS.ProcessEnv = process.env) {
  const raw = env.MIMT_BUILD_COMMIT?.trim();
  const commit = raw && /^[0-9a-f]{7,40}$/i.test(raw) ? raw.toLowerCase().slice(0, 12) : null;
  return { commit, latestMigration: MIGRATION_ORDER[MIGRATION_ORDER.length - 1] ?? null, startedAt: STARTED_AT };
}

export async function healthRoutes(app: FastifyInstance, deps: AppDeps) {
  // The bare address says what this service is instead of a 404: people and uptime monitors open it first.
  app.get("/", { config: { rateLimit: false } }, async () => ({
    ok: true,
    service: "API MIMT",
    fr: "API téléphonie de MIMT. Site : https://mimt.ca · application : https://app.mimt.ca",
    en: "MIMT telecom API. Website: https://mimt.ca · web app: https://app.mimt.ca",
    health: "/healthz",
    readiness: "/readyz",
    build: buildInfo(),
  }));
  app.get("/healthz", { config: { rateLimit: false } }, async () => ({ ok: true }));
  app.get("/readyz", { config: { rateLimit: false } }, async (_req, reply) => {
    try {
      await deps.repo.ping();
    } catch {
      return reply.code(503).send({ ok: false, db: "down" });
    }
    let applied: Set<string> | null = null;
    try {
      if (deps.repo.appliedMigrations) applied = new Set(await deps.repo.appliedMigrations());
    } catch {
      // The ping succeeded, but an unreadable ledger cannot prove any migration is missing.
      return reply.code(503).send({ ok: false, db: "up", schema: "unknown" });
    }
    const missing = applied ? MIGRATION_ORDER.filter((m) => !applied.has(m)) : [];
    const body = { ok: missing.length === 0, db: "up", schema: missing.length ? "outdated" : "current", ...(missing.length ? { missingMigrations: missing } : {}), twilio: Boolean(deps.twilio), stripe: Boolean(deps.billing), build: buildInfo() };
    if (missing.length) return reply.code(503).send(body);
    void pingHeartbeat(deps.config.BETTER_STACK_HEARTBEAT_URL).catch(() => undefined);
    return body;
  });
}
