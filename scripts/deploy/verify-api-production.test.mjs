import test from "node:test";
import assert from "node:assert/strict";
import { verifyApiRelease } from "./verify-api-production.mjs";

const sha = "8ce99ad1bd7079757dc815c01cec5352e8ee745b";
function reply(status, data = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });
}
function fakeFetch(opts = {}) {
  const requests = [];
  const fetchImpl = async (url, options = {}) => {
    const path = new URL(url).pathname;
    requests.push({ url, path, method: options.method ?? "GET", body: options.body });
    if (opts.temporaryFailure && requests.length === 1) throw new Error("temporary network outage");
    if (path === "/healthz") return reply(opts.healthHttp ?? 200, { ok: true });
    if (path === "/readyz") return reply(opts.readyHttp ?? 200, {
      ok: true, db: "up", schema: opts.schema ?? "current", twilio: opts.twilio ?? true, stripe: true,
      build: { commit: opts.commit === undefined ? sha.slice(0, 12) : opts.commit },
    });
    if (path === "/webhooks/twilio/voice/inbound") return reply(opts.voiceStatus ?? 403, { error: "invalid_signature" });
    if (path === "/v1/partner/members") return reply(opts.partnerStatus ?? 401, { error: "invalid_api_key" });
    throw new Error("Unexpected request " + path);
  };
  return { fetchImpl, requests };
}
function check(mock, options = {}) {
  return verifyApiRelease({ expectedSha: sha, fetchImpl: mock.fetchImpl, attempts: options.attempts ?? 1, pollMs: 0 });
}

test("verifies exact deployed API commit, schema, Twilio signature and partner auth", async () => {
  const mock = fakeFetch();
  const proof = await check(mock);
  assert.equal(proof.commit, sha.slice(0, 12));
  assert.deepEqual(mock.requests.map((r) => r.path), ["/healthz", "/readyz", "/webhooks/twilio/voice/inbound", "/v1/partner/members"]);
  assert.equal(mock.requests[2].method, "POST");
  assert.equal(mock.requests[2].body, "");
  assert.ok(mock.requests.every((r) => r.url.startsWith("https://api.mimt.ca/")));
});

test("a healthy but stale API build must fail (no false deployment success)", async () => {
  await assert.rejects(check(fakeFetch({ commit: "c773cfc99999" })), /stale API build/);
});

test("a build missing SOURCE_COMMIT cannot prove a production release", async () => {
  await assert.rejects(check(fakeFetch({ commit: null })), /unknown, expected/);
});

test("migrations must be current even when readyz says ok", async () => {
  await assert.rejects(check(fakeFetch({ schema: "outdated" })), /database\/schema not ready/);
});

test("Twilio must be configured in production", async () => {
  await assert.rejects(check(fakeFetch({ twilio: false })), /Twilio or Stripe not configured/);
});

test("unsigned Twilio webhook must reject before reaching a call handler", async () => {
  await assert.rejects(check(fakeFetch({ voiceStatus: 200 })), /Unsigned Twilio voice webhook/);
});

test("a disabled partner switch cannot pass BesoinAvocat release verification", async () => {
  await assert.rejects(check(fakeFetch({ partnerStatus: 404 })), /Partner route authentication\/enablement failed/);
});

test("an unprotected partner route must fail release verification", async () => {
  await assert.rejects(check(fakeFetch({ partnerStatus: 200 })), /Partner route authentication\/enablement failed/);
});

test("temporary network failure may recover within the bounded window", async () => {
  const mock = fakeFetch({ temporaryFailure: true });
  const proof = await check(mock, { attempts: 2 });
  assert.equal(proof.commit, sha.slice(0, 12));
});

test("rejects any non-full SHA rather than accepting an arbitrary release label", async () => {
  await assert.rejects(verifyApiRelease({ expectedSha: "c773cfc", attempts: 1 }), /full Git commit SHA/);
});

test("non-200 success codes cannot certify health or readiness", async () => {
  for (const status of [201, 202, 206]) {
    for (const options of [{ healthHttp: status }, { readyHttp: status }]) {
      const mock = fakeFetch(options);
      await assert.rejects(check(mock), /API release not verified/);
      assert.ok(mock.requests.every(r => r.method === "GET"));
    }
  }
});

test("raw transport or JSON errors cannot leak into the release diagnostic", async () => {
  for (const fetchImpl of [
    async () => { throw Error("private-host"); },
    async () => new Response("private-body", { status: 200 }),
  ]) {
    await assert.rejects(check({ fetchImpl }), error => {
      assert.match(error.message, /network or invalid response/);
      assert.doesNotMatch(error.message, /private-/);
      return true;
    });
  }
});
