import test from "node:test";
import assert from "node:assert/strict";
import { verifyLiveSurfaces } from "./verify-live-surfaces.mjs";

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
  assert.equal(result.results.length, 3);
  assert.deepEqual(fake.requests.map((r) => new URL(r.url).hostname), ["mimt.ca", "app.mimt.ca", "api.mimt.ca"]);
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
test("network errors fail closed without leaking source exception messages", async () => {
  const result = await verifyLiveSurfaces(fullSha, async () => { throw new Error("Token secret cannot be disclosed"); });
  assert.equal(result.ok, false);
  assert.equal(JSON.stringify(result).includes("Token secret"), false);
});
