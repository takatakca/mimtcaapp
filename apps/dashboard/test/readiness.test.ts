import assert from "node:assert/strict";
import test from "node:test";
import { readReadiness } from "../lib/readiness.ts";

const origin = "https://api.invalid";
const ready = { ok: true, db: "up", schema: "current" };
const read = (data: unknown, status = 200) => readReadiness(origin, async () => Response.json(data, { status }));

test("uses a bounded, uncached public GET with no credentials and no redirects", async () => {
  let call: [unknown, RequestInit | undefined] | undefined;
  const result = await readReadiness(origin, async (url, init) => {
    call = [url, init];
    return Response.json(ready);
  });
  assert.deepEqual(result, { kind: "ready" });
  assert.ok(call);
  assert.equal(call[0], origin + "/readyz");
  assert.equal(call[1]?.method, "GET");
  assert.equal(call[1]?.cache, "no-store");
  assert.equal(call[1]?.redirect, "error");
  assert.ok(call[1]?.signal instanceof AbortSignal);
  assert.equal(call[1]?.headers, undefined);
});

test("incomplete or contradictory data cannot turn the indicator green", async () => {
  for (const data of [null, {}, { ok: true }, { ...ready, ok: "true" }, { ...ready, db: "down" },
    { ...ready, schema: "unknown" }, { ...ready, missingMigrations: ["private"] }, { ...ready, error: "provider-private" }]) {
    assert.deepEqual(await read(data), { kind: "unknown" });
  }
});

test("only direct HTTP 200 JSON can confirm readiness", async () => {
  for (const status of [201, 206, 301, 403, 429, 500, 503]) {
    assert.deepEqual(await read(ready, status), { kind: "unknown" });
  }
  assert.deepEqual(await readReadiness(origin, async () => new Response(JSON.stringify(ready))), { kind: "unknown" });
});

test("recognized failures keep only the diagnostic category", async () => {
  assert.deepEqual(await read({ ok: false, db: "down", details: "private" }, 503), { kind: "unavailable", reason: "database" });
  for (const schema of ["outdated", "unknown"]) {
    assert.deepEqual(await read({ ok: false, db: "up", schema, missingMigrations: ["private"] }, 503),
      { kind: "unavailable", reason: "schema" });
  }
  assert.deepEqual(await read({ ok: false }), { kind: "unavailable", reason: "service" });
});

test("network failures and invalid JSON cannot expose raw messages", async () => {
  assert.deepEqual(await readReadiness(origin, async () => { throw Error("private"); }), { kind: "unknown" });
  assert.deepEqual(await readReadiness(origin, async () => new Response("private", {
    headers: { "Content-Type": "application/json" },
  })), { kind: "unknown" });
});
