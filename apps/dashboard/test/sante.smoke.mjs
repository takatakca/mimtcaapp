import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import test from "node:test";
import next from "next";

// Exercise the built server, including the cookie and redirect paths. Bind both
// servers to loopback and choose their ports atomically. No real admin session.
async function listen(t, handler) {
  const server = createServer(handler).listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise(resolve => server.close(resolve)));
  return "http://127.0.0.1:" + server.address().port;
}

test("staff pages and readiness use only the intended credentials and public messages", { timeout: 45000 }, async t => {
  const calls = [];
  const adminPath = "/v1/admin/fraud?limit=50";
  const marker = "fixture-private-message";
  const ready = { ok: true, db: "up", schema: "current" };
  let access = 200, status = 200, body;
  process.env.MIMT_API_URL = await listen(t, (req, res) => {
    calls.push([req.method, req.url, req.headers.authorization, req.headers.cookie]);
    res.setHeader("Content-Type", "application/json");
    if (req.url === adminPath) {
      res.statusCode = access;
      res.end(JSON.stringify(access === 200 ? { events: [], byRule: {}, byAction: {} } : { error: marker }));
    } else {
      res.statusCode = status;
      res.end(typeof body === "string" ? body : JSON.stringify(body));
    }
  });
  const app = next({ dev: false, hostname: "127.0.0.1" });
  await app.prepare();
  t.after(() => app.close());
  const origin = await listen(t, app.getRequestHandler());
  const visit = (path, staff = false) => fetch(origin + path, {
    headers: staff ? { cookie: "mimt_admin_token=local-fixture" } : {},
    redirect: "manual", signal: AbortSignal.timeout(5000),
  });
  for (const path of ["/", "/sante", "/utilisation", "/utilisateurs", "/soutien", "/revenus"]) {
    const response = await visit(path);
    assert.equal(response.status, 307, path);
    assert.equal(response.headers.get("location"), "/connexion");
    await response.text();
  }
  assert.deepEqual(calls, []);
  const admin = ["GET", adminPath, "Bearer local-fixture", undefined];
  for (access of [401, 403]) {
    const response = await visit("/sante", true);
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), "/connexion?expired=1");
    assert.ok(!(await response.text()).includes(marker));
    assert.deepEqual(calls.splice(0), [admin]);
  }
  access = 200;
  for (const [code, payload, label] of [
    [200, ready, "EN LIGNE"], [200, {}, "NON VÉRIFIÉ"], [200, marker, "NON VÉRIFIÉ"],
    [503, { ok: false, db: "down", error: marker }, "INDISPONIBLE"],
    [503, { ok: false, db: "up", schema: "outdated", missingMigrations: [marker] }, "INDISPONIBLE"],
    [503, ready, "NON VÉRIFIÉ"], [500, { error: marker }, "NON VÉRIFIÉ"],
  ]) {
    status = code;
    body = payload;
    const response = await visit("/sante", true);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes(label), label);
    assert.ok(!html.includes(marker));
    assert.ok(!html.includes("local-fixture"));
    assert.deepEqual(calls.splice(0), [admin, ["GET", "/readyz", undefined, undefined]]);
  }
});
