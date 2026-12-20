import test from "node:test";
import assert from "node:assert/strict";
import { classifyActiveDeployments, queueRecoveryIfSafe, runRecovery } from "./recover-mimt-web.mjs";

const expectedSha = "a".repeat(40);
const previousSha = "b".repeat(40);
const application = {
  id: 42, uuid: "web-123", name: "mimt-web", fqdn: "https://mimt.ca",
  git_repository: "takatakca/mimtcaapp", git_branch: "main",
};
const deployment = { application_id: "42", commit: expectedSha, status: "in_progress:build", deployment_uuid: "job-123" };
const ack = { deployments: [{ resource_uuid: application.uuid, deployment_uuid: "job-456" }] };
const classify = body => classifyActiveDeployments(body, application, expectedSha);

async function decide(body, overrides = {}) {
  const calls = [];
  const result = await queueRecoveryIfSafe({
    application, expectedSha, body,
    stillCurrent: () => { calls.push("recheck"); return true; },
    enqueue: async opts => { calls.push(opts); return ack; },
    ...overrides,
  });
  return { result, calls };
}

async function refuse(body, overrides = {}, reason) {
  const { result, calls } = await decide(body, overrides);
  assert.deepEqual(calls, []);
  assert.equal(result.state, "UNVERIFIED");
  if (reason) assert.equal(result.reason, reason);
}

test("T01 only full current commits for this application count, including wrapped lists", () => {
  for (const body of [[deployment], { data: [deployment] }, { deployments: [deployment, deployment] }, { 0: deployment }]) {
    assert.deepEqual(classify(body), { state: "ALREADY_DEPLOYING_CURRENT_SHA" });
  }
});
test("T02 an old build is not the expected build", async () => {
  await refuse([{ ...deployment, commit: previousSha }], {}, "active_deployment_commit_mismatch");
});
test("T03 a missing commit cannot be inferred from another field", async () => {
  for (const commit of [undefined, null, "", [expectedSha], "z".repeat(40)]) {
    await refuse([{ ...deployment, commit, git_commit_sha: expectedSha }], {}, "active_deployment_commit_missing_or_invalid");
  }
});
test("T04 a short commit never suffices", async () => {
  for (const n of [7, 12, 39]) await refuse([{ ...deployment, commit: expectedSha.slice(0, n) }]);
});
test("T05 a matching row cannot mask another active revision", async () => {
  const old = { ...deployment, commit: previousSha };
  for (const rows of [[deployment, old], [old, deployment]]) await refuse(rows);
});
test("T06 other applications do not block a single rechecked request", async () => {
  const body = [{ application_id: 43 }];
  assert.deepEqual(classify(body), { state: "NO_ACTIVE_DEPLOYMENT" });
  const { calls, result } = await decide(body);
  assert.deepEqual(calls, ["recheck", { applicationUuid: application.uuid, force: false }]);
  assert.equal(result.state, "RECOVERY_QUEUED");
});
test("T07 malformed, incomplete or contradictory indexes fail closed", async () => {
  for (const body of [null, {}, { ok: true }, [null], [{}], [{ application_id: "" }], [{ application_id: {} }],
    { data: [], deployments: [deployment] }, { deployments: [], 0: deployment }, { data: [], total: 3 },
    { data: [], next_page_url: "next" }, [{ application_id: 43, application_name: "mimt-web" }],
    [{ application_id: 43, application_uuid: application.uuid }], [{ ...deployment, resource_uuid: "other" }]]) {
    await refuse(body);
  }
});
test("T08 the target and the expected revision are mandatory", async () => {
  for (const id of [undefined, null, 0, -1, 0.3, false, " ", "042", [42]]) {
    await refuse([], { application: { ...application, id } });
  }
  for (const sha of [undefined, expectedSha.slice(0, 12), "z".repeat(40), [expectedSha]]) {
    await refuse([], { expectedSha: sha });
  }
  await refuse([], { application: { ...application, uuid: "" } });
});
test("T09 a newer main cancels recovery immediately before the write", async () => {
  assert.deepEqual(await decide([], { stillCurrent: async () => false }), { result: { state: "SUPERSEDED" }, calls: [] });
});
test("T10 an insufficient acknowledgment never confirms a request", async () => {
  for (const item of [{}, { resource_uuid: "somewhere-else", deployment_uuid: "job" },
    ...[null, undefined, " ", "", 1].map(deployment_uuid => ({ resource_uuid: application.uuid, deployment_uuid }))]) {
    const { result } = await decide([], { enqueue: () => ({ deployments: [item] }) });
    assert.deepEqual(result, { state: "UNVERIFIED", reason: "coolify_queue_ack_missing" });
  }
});

const env = { RELEASE_SHA: expectedSha, COOLIFY_URL: "https://coolify.invalid/api/v1/", COOLIFY_TOKEN: "test-only", GITHUB_OUTPUT: "fake-output" };
const reply = (body, status = 200) => ({ status, json: async () => body });

// Exercise the production URL construction and GitHub output, with no network,
// Git subprocess or real filesystem access. Never include auth headers in the trace.
async function simulate(responses, options = {}) {
  const requests = [], logs = [], output = [];
  let reads = 0;
  const result = await runRecovery({ ...env, ...options.env }, {
    log: line => logs.push(line),
    append: (_, line) => output.push(line),
    readMain: () => ++reads === options.advance ? previousSha : expectedSha,
    request: async (url, init) => {
      const u = new URL(url);
      requests.push({ host: u.host, path: u.pathname + u.search, method: init.method, redirect: init.redirect,
        authenticated: Boolean(init.headers?.Authorization) });
      const response = responses[requests.length - 1];
      if (response instanceof Error) throw response;
      return response;
    },
  });
  assert.deepEqual(output, ["state=" + result.state + "\n"]);
  assert.ok(logs[0].startsWith("RECOVERY_STATE=" + result.state + "; reason="));
  assert.ok(requests.every(r => r.redirect === "error" && r.authenticated === (r.host === "coolify.invalid")));
  return { result, requests, reads, logs, output, posts: requests.filter(r => r.method === "POST") };
}
const stale = reply({ commit: previousSha });

test("T11 one explicit force=false POST after the final check is queued, never published", async () => {
  const trace = await simulate([stale, reply([application]), reply([]), reply(ack, 202)]);
  assert.equal(trace.result.state, "RECOVERY_QUEUED");
  assert.equal(trace.reads, 2);
  assert.deepEqual(trace.posts.map(r => r.path), ["/api/v1/deploy?uuid=web-123&force=false"]);
  const advanced = await simulate([stale, reply([application]), reply([])], { advance: 2 });
  assert.equal(advanced.result.state, "SUPERSEDED");
  assert.equal(advanced.posts.length, 0);
});
test("T12 exact public HTTP 200 short-circuits Coolify. An active current build also prevents POST", async () => {
  const live = await simulate([reply({ commit: expectedSha })], { env: { COOLIFY_TOKEN: undefined } });
  assert.equal(live.result.state, "ALREADY_PUBLISHED");
  assert.equal(live.requests.length, 1);
  assert.equal(live.requests[0].host, "mimt.ca");
  const active = await simulate([stale, reply([application]), reply([deployment])]);
  assert.equal(active.result.state, "ALREADY_DEPLOYING_CURRENT_SHA");
  assert.deepEqual(active.posts, []);
  for (const response of [reply({ commit: expectedSha.slice(0, 12) }), ...[201, 206, 302, 503].map(s => reply({ commit: expectedSha }, s))]) {
    const trace = await simulate([response]);
    assert.equal(trace.result.state, "UNVERIFIED");
    assert.equal(trace.requests.length, 1);
  }
});
test("T13 provider failures and untrusted fields never reach Actions output", async () => {
  const privateData = { logs: "private-log", configuration_snapshot: "secret-config", deployment_uuid: "private-job" };
  for (const response of [new Error("test-only private-log"), reply(privateData), ...[401, 403, 429, 500, 503].map(s => reply(privateData, s))]) {
    const trace = await simulate([stale, reply([application]), response]);
    assert.equal(trace.result.state, "UNVERIFIED");
    assert.deepEqual(trace.posts, []);
    assert.ok(trace.logs.some(line => line.startsWith("::warning::")));
    assert.doesNotMatch([...trace.logs, ...trace.output].join(" "), /test-only|private-|secret-config|web-123|configuration_snapshot|deployment_uuid|coolify\.invalid/);
  }
  const ambiguous = await simulate([stale, reply([application]), reply([]), new Error("private-log")]);
  assert.equal(ambiguous.result.state, "UNVERIFIED");
  assert.equal(ambiguous.posts.length, 1);
  assert.doesNotMatch(ambiguous.logs.join(" "), /private-log/);
});

test("pinned and fallback discovery must return the requested website and identity", async () => {
  const pin = { env: { COOLIFY_WEB_UUID: application.uuid } };
  const byPin = await simulate([stale, reply(application), reply([]), reply(ack)], pin);
  assert.equal(byPin.result.state, "RECOVERY_QUEUED");
  assert.equal(byPin.requests[1].path, "/api/v1/applications/web-123");
  const byIndex = await simulate([stale, reply({}, 500), reply([application]), reply(application), reply([]), reply(ack)]);
  assert.equal(byIndex.result.state, "RECOVERY_QUEUED");
  assert.equal(byIndex.requests[2].path, "/api/v1/resources");
  for (const patch of [{ uuid: "wrong-123" }, { git_branch: "feature" }, { git_repository: "takatakca/mimt" },
    { name: "mimt-app" }, { fqdn: "https://app.mimt.ca" }, { id: undefined }]) {
    const trace = await simulate([stale, reply({ ...application, ...patch }), reply([]), reply(ack)], pin);
    assert.equal(trace.result.state, "UNVERIFIED");
    assert.equal(trace.posts.length, 0);
  }
  const duplicate = await simulate([stale, reply([application, application])]);
  assert.equal(duplicate.result.state, "UNVERIFIED");
  assert.equal(duplicate.requests.length, 2);
});

test("invalid origins and superseded releases stop before any authenticated request", async () => {
  for (const origin of ["http://example.invalid", "https://a@b.invalid", "https://example.invalid/path", "https://example.invalid/?a=b"]) {
    const trace = await simulate([stale], { env: { COOLIFY_URL: origin } });
    assert.equal(trace.result.state, "UNVERIFIED");
    assert.equal(trace.requests.length, 1);
  }
  const advanced = await simulate([], { advance: 1 });
  assert.equal(advanced.result.state, "SUPERSEDED");
  assert.equal(advanced.requests.length, 0);
});

const withoutId = { ...application, id: undefined };
const resource = { ...application, type: "application" };
const history = { deployments: [{ application_name: application.name, application_id: "42", status: "finished", commit: previousSha }] };

test("a redacted application ID requires a unique resource confirmed by scoped history", async () => {
  const trace = await simulate([stale, reply([withoutId]), reply([resource]), reply(history), reply([]), reply(ack)]);
  assert.equal(trace.result.state, "RECOVERY_QUEUED");
  assert.equal(trace.posts.length, 1);
  assert.deepEqual(trace.requests.slice(1, 5).map(r => r.path), [
    "/api/v1/applications", "/api/v1/resources", "/api/v1/deployments/applications/web-123?skip=0&take=3", "/api/v1/deployments",
  ]);
  const pinned = await simulate([stale, reply(withoutId), reply([resource]), reply(history), reply([deployment])],
    { env: { COOLIFY_WEB_UUID: application.uuid } });
  assert.equal(pinned.result.state, "ALREADY_DEPLOYING_CURRENT_SHA");
  assert.deepEqual(pinned.posts, []);
  const fallback = await simulate([stale, reply({}, 500), reply([resource]), reply(withoutId), reply(history), reply([{ ...deployment, commit: previousSha }])]);
  assert.equal(fallback.result.reason, "active_deployment_commit_mismatch");
  assert.deepEqual(fallback.posts, []);
});
test("missing, duplicate or conflicting resource evidence never enables recovery", async () => {
  for (const records of [[], [resource, resource], ...[{ id: null }, { id: "x" }, { fqdn: "https://wrong.invalid" },
    { type: "database" }, { name: "other" }, { uuid: "different" }].map(p => [{ ...resource, ...p }])]) {
    const trace = await simulate([stale, reply([withoutId]), reply(records), reply(history), reply([]), reply(ack)]);
    assert.equal(trace.result.state, "UNVERIFIED");
    assert.equal(trace.requests.length, 3);
  }
  for (const rows of [[], null, [{}], [{ application_id: 42, application_name: "other" }],
    [...history.deployments, { application_name: application.name, application_id: "43" }]]) {
    const trace = await simulate([stale, reply([withoutId]), reply([resource]), reply(rows), reply([]), reply(ack)]);
    assert.equal(trace.result.state, "UNVERIFIED");
    assert.equal(trace.requests.length, 4);
  }
  await refuse([{ ...deployment, application_name: "other" }]);
  await refuse([{ ...deployment, status: "finished" }]);
});

test("empty data with errors or uncertain pagination cannot authorize a build", async () => {
  for (const extra of [{ error: "private" }, { ok: false }, { total: "unknown" }, { count: 1 }, { current_page: 2 },
    { last_page: 3 }, { prev_page_url: "previous" }, { meta: { has_more: true } }, { links: { next: "next" } }]) {
    await refuse({ data: [], ...extra });
  }
  assert.equal(classify({ data: [], total: 0, current_page: 1, last_page: 1, next_page_url: null }).state, "NO_ACTIVE_DEPLOYMENT");
});

test("extra deployment records do not confirm a single recovery acknowledgment", async () => {
  const result = await decide([], { enqueue: () => ({ deployments: [...ack.deployments, { resource_uuid: "other" }] }) });
  assert.equal(result.result.state, "UNVERIFIED");
});
