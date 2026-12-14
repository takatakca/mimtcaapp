import test from "node:test";
import assert from "node:assert/strict";
import { verifyLiveSurfaces, formatProbeEvidence } from "./verify-live-surfaces.mjs";

const fullSha = "8481cacc2773f5833d19b232280d5d4c5addf1a4";
const manifest = { commit: fullSha };
const ready = { ok: true, db: "up", schema: "current", twilio: true, stripe: true, build: { commit: fullSha.slice(0, 12) } };
function mock({ site = manifest, app = manifest, api = ready, status = {} } = {}) {
  const requests = [];
  const fetchImpl = async (url, opts) => {
    requests.push({ url, opts });
    const hostname = new URL(url).hostname;
    const body = hostname === "mimt.ca" ? site : hostname === "app.mimt.ca" ? app : api;
    return new Response(JSON.stringify(body), { status: status[hostname] ?? 200, headers: { "content-type": "application/json" } });
  };
  return { fetchImpl, requests };
}

test("passes only when three public surfaces serve the exact main release", async () => {
  const fake = mock();
  const result = await verifyLiveSurfaces(fullSha, fake.fetchImpl);
  assert.equal(result.ok, true);
  assert.equal(result.results.length, 4);
  assert.deepEqual(fake.requests.map((r) => r.url), ["https://mimt.ca/mimt-release.json", "https://app.mimt.ca/mimt-release.json", "https://api.mimt.ca/readyz", "https://api.mimt.ca/healthz"]);
  assert.ok(fake.requests.every((r) => r.opts.method === "GET"));
});
test("a stale site manifest fails despite HTTP 200", async () => {
  const result = await verifyLiveSurfaces(fullSha, mock({ site: { commit: "6aa4cc758591627e54deb42244b792a7663bc0ac" } }).fetchImpl);
  assert.equal(result.ok, false);
  assert.equal(result.results[0].reason, "Stale deployment");
});
test("a stale webphone manifest fails despite HTTP 200", async () => {
  const result = await verifyLiveSurfaces(fullSha, mock({ app: { commit: "6aa4cc758591627e54deb42244b792a7663bc0ac" } }).fetchImpl);
  assert.equal(result.results[1].ok, false);
});
test("a healthy API serving old code is still not deployed", async () => {
  const result = await verifyLiveSurfaces(fullSha, mock({ api: { ...ready, build: { commit: "6aa4cc758591" } } }).fetchImpl);
  assert.equal(result.results[2].reason, "Stale deployment");
});

test("an unready API is diagnosed before a stale release SHA", async () => {
  const result = await verifyLiveSurfaces(fullSha, mock({
    api: { ...ready, db: "down", build: { commit: "6aa4cc758591" } },
  }).fetchImpl);
  assert.equal(result.results[2].reason, "API readiness or providers not healthy");
  assert.equal(result.results[2].status, 200);
});

test("an API with an outdated schema is diagnosed before a stale release SHA", async () => {
  const result = await verifyLiveSurfaces(fullSha, mock({
    api: { ...ready, schema: "outdated", build: { commit: "6aa4cc758591" } },
  }).fetchImpl);
  assert.equal(result.results[2].reason, "API readiness or providers not healthy");
  assert.equal(result.results[2].status, 200);
});
test("the API needs a current schema and active configured providers", async () => {
  const result = await verifyLiveSurfaces(fullSha, mock({ api: { ...ready, schema: "outdated", twilio: false } }).fetchImpl);
  assert.equal(result.results[2].reason, "API readiness or providers not healthy");
});
test("missing API build commit and 401 failures are not mistaken for success", async () => {
  assert.equal((await verifyLiveSurfaces(fullSha, mock({ api: { ...ready, build: { commit: null } } }).fetchImpl)).ok, false);
  const result = await verifyLiveSurfaces(fullSha, mock({ status: { "api.mimt.ca": 401 } }).fetchImpl);
  assert.equal(result.results[2].reason, "HTTP 401");
});
test("a malformed SHA is rejected and no network requests are made", async () => {
  const fake = mock();
  await assert.rejects(verifyLiveSurfaces("8481cacc", fake.fetchImpl), /40-hex/);
  assert.equal(fake.requests.length, 0);
});

for (const [kind, type, body, expected] of [
  ["HTML", "Text/HTML; charset=utf-8", "<html>private details</html>", "HTTP 503 (HTML, readiness unknown)"],
  ["ping failure", "application/json", { ok: false, db: "down" }, "HTTP 503 (JSON, db=down)"],
  ["missing migrations", "application/json", { ok: false, db: "up", schema: "outdated" }, "HTTP 503 (JSON, schema=outdated)"],
  ["unreadable ledger", "application/json; charset=utf-8", { ok: false, db: "up", schema: "unknown" }, "HTTP 503 (JSON, schema=unknown)"],
  ["unrecognized JSON", "application/json", { ...ready }, "HTTP 503 (unrecognized JSON)"],
  ["malformed JSON", "application/json", "{private details", "HTTP 503 (unreadable JSON)"],
  ["plain text", "text/plain", "private details", "HTTP 503 (plain text, readiness unknown)"],
  ["other content", "application/octet-stream", "private details", "HTTP 503"],
]) {
  test("API 503 stays failed and sanitized for " + kind, async () => {
    const { fetchImpl } = mock();
    const payload = typeof body === "string" ? body : JSON.stringify({ ...body, error: "private details" });
    const proof = await verifyLiveSurfaces(fullSha, (url, opts) => new URL(url).hostname === "api.mimt.ca"
      ? new Response(payload, { status: 503, headers: { "content-type": type } })
      : fetchImpl(url, opts));
    assert.equal(proof.ok, false);
    assert.deepEqual(proof.results[2], { name: "api.mimt.ca", ok: false, status: 503, reason: expected });
    assert.equal(JSON.stringify(proof).includes("private details"), false);
  });
}
test("readyz success cannot conceal an independent healthz failure", async () => {
  const { fetchImpl } = mock();
  for (const response of [new Response("private details", { status: 503 }), Response.json({ ok: false })]) {
    const result = await verifyLiveSurfaces(fullSha, (url, opts) => url.endsWith("/healthz") ? response : fetchImpl(url, opts));
    assert.equal(result.results[2].ok, true);
    assert.equal(result.results[3].ok, false);
    assert.equal(result.ok, false);
    assert.equal(JSON.stringify(result).includes("private details"), false);
  }
});
test("network errors fail closed without leaking source exception messages", async () => {
  const result = await verifyLiveSurfaces(fullSha, async () => { throw new Error("Token secret cannot be disclosed"); });
  assert.equal(result.ok, false);
  assert.equal(JSON.stringify(result).includes("Token secret"), false);
});

test("probe evidence distinguishes stale HTTP 200 from an unobserved network failure", async () => {
  const stale = await verifyLiveSurfaces(fullSha, mock({ site: { commit: "6aa4cc758591627e54deb42244b792a7663bc0ac" } }).fetchImpl);
  assert.match(formatProbeEvidence(stale.results[0]), /state=FAIL http=200 actual=6aa4cc758591627e54deb42244b792a7663bc0ac reason=Stale deployment/);
  const unavailable = await verifyLiveSurfaces(fullSha, async () => { throw new Error("private details"); });
  assert.match(formatProbeEvidence(unavailable.results[0]), /state=UNVERIFIED http=not-observed actual=not-observed reason=Network or TLS request failed/);
  assert.doesNotMatch(formatProbeEvidence(unavailable.results[0]), /private details/);
});
test("probe evidence records HTTP 503 and a sanitized reason", async () => {
  const proof = await verifyLiveSurfaces(fullSha, async () => new Response("<html>private details</html>", { status: 503, headers: { "content-type": "text/html" } }));
  assert.match(formatProbeEvidence(proof.results[2]), /state=FAIL http=503 actual=not-observed reason=HTTP 503 \(HTML, readiness unknown\)/);
  assert.doesNotMatch(formatProbeEvidence(proof.results[2]), /private details/);
});
test("probe evidence preserves exact observed SHA and liveness on success", async () => {
  const proof = await verifyLiveSurfaces(fullSha, mock().fetchImpl);
  assert.match(formatProbeEvidence(proof.results[0]), new RegExp("state=PASS http=200 actual=" + fullSha + " reason=none"));
  assert.match(formatProbeEvidence(proof.results[3]), /state=PASS http=200 actual=ok reason=none/);
});

test("malformed JSON does not erase an already observed HTTP response", async () => {
  const proof = await verifyLiveSurfaces(fullSha, async () => new Response("{private details", { status: 200, headers: { "content-type": "application/json" } }));
  assert.equal(proof.results[0].status, 200);
  assert.match(formatProbeEvidence(proof.results[0]), /state=FAIL http=200 actual=not-observed reason=Invalid JSON response/);
  assert.doesNotMatch(formatProbeEvidence(proof.results[0]), /private details/);
});

const strictTargets = ["https://mimt.ca/mimt-release.json", "https://app.mimt.ca/mimt-release.json", "https://api.mimt.ca/readyz", "https://api.mimt.ca/healthz"];
function strictFake(failedTarget = null, status = 200) {
  return async (url, opts) => {
    assert.equal(opts.method, "GET");
    assert.equal(opts.redirect, "error");
    const body = url.endsWith("mimt-release.json") ? { commit: fullSha } : { ok: true, db: "up", schema: "current", twilio: true, stripe: true, build: { commit: fullSha.slice(0, 12) } };
    const responseStatus = url === failedTarget ? status : 200;
    const headers = { "content-type": "application/json" };
    if ([300, 301, 302].includes(responseStatus)) headers.location = "https://attacker.example/redirect";
    if ([204, 205, 304].includes(responseStatus)) return new Response(null, { status: responseStatus, headers });
    return new Response(JSON.stringify(body), { status: responseStatus, headers });
  };
}
test("valid HTTP 200 with expected proof succeeds on all four probes", async () => {
  assert.equal((await verifyLiveSurfaces(fullSha, strictFake())).ok, true);
});
for (const [index, target] of strictTargets.entries()) {
  for (const status of [201, 202, 206]) {
    test(`rejects HTTP ${status} for ${target} even with matching proof`, async () => {
      const proof = await verifyLiveSurfaces(fullSha, strictFake(target, status));
      assert.equal(proof.ok, false);
      assert.equal(proof.results[index].ok, false);
      assert.equal(proof.results[index].status, status);
      assert.equal(proof.results[index].reason, `HTTP ${status}`);
      assert.match(formatProbeEvidence(proof.results[index]), new RegExp(`state=FAIL http=${status}`));
      assert.equal(proof.results.filter((row) => row.ok).length, 3);
    });
  }
}


const additionalNon200Statuses = [204, 205, 299, 300, 301, 302, 304, 400, 418, 429, 500, 599];
for (const [index, target] of strictTargets.entries()) {
  for (const status of additionalNon200Statuses) {
    test(`rejects non-200 HTTP ${status} for ${target} even when a body resembles current release evidence`, async () => {
      const proof = await verifyLiveSurfaces(fullSha, strictFake(target, status));
      assert.equal(proof.ok, false);
      assert.equal(proof.results[index].ok, false);
      assert.equal(proof.results[index].status, status);
      assert.equal(proof.results[index].reason, `HTTP ${status}`);
      assert.match(formatProbeEvidence(proof.results[index]), new RegExp(`state=FAIL http=${status}`));
      assert.equal(proof.results.filter((row) => row.ok).length, 3);
    });
  }
}
