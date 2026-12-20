import test from "node:test";
import assert from "node:assert/strict";
import { classifyFailure, inspectFailures } from "./coolify-failure-classifier.mjs";

const sha = "a".repeat(40);
const old = "b".repeat(40);

test("classifyFailure returns categories only and never raw log text", () => {
  const result = classifyFailure({
    logs: "ERROR: process build did not complete; No space left on device; token=SUPERSECRET https://private.invalid"
  });
  assert.equal(result.categories.build_command_failed > 0, true);
  assert.equal(result.categories.disk_full > 0, true);
  const serialized = JSON.stringify(result);
  assert.equal(serialized.includes("SUPERSECRET"), false);
  assert.equal(serialized.includes("private.invalid"), false);
  assert.equal(serialized.includes("ERROR:"), false);
});

test("inspectFailures is GET-only and emits no provider identifiers or raw logs", async () => {
  const ids = ["web-123", "app-123", "api-123"];
  const domains = ["mimt.ca", "app.mimt.ca", "api.mimt.ca"];
  const names = ["mimt-web", "mimt-app", "mimt-api"];
  const deploymentIds = ["dep-web-1", "dep-app-1", "dep-api-1"];
  const logs = [
    "failed to solve build; No space left on device; secret=WEBSECRET",
    "container is unhealthy and OOMKilled; secret=APPSECRET",
    "ECONNREFUSED during migration; secret=APISECRET",
  ];
  const calls = [];

  const request = async (url, options) => {
    calls.push({ url, method: options?.method, redirect: options?.redirect });
    assert.equal(options?.method, "GET");
    assert.equal(options?.redirect, "error");

    const path = new URL(url).pathname + new URL(url).search;
    for (let index = 0; index < ids.length; index++) {
      if (path === "/api/v1/applications/" + ids[index]) {
        return response({
          uuid: ids[index],
          name: names[index],
          git_repository: "takatakca/mimtcaapp",
          git_branch: "main",
          fqdn: "https://" + domains[index],
          status: index === 2 ? "exited:unhealthy" : "running:healthy",
        });
      }
      if (path === "/api/v1/deployments/applications/" + ids[index] + "?skip=0&take=3") {
        return response([{
          status: "failed",
          commit: old,
          is_webhook: index !== 2,
          is_api: index === 2,
          deployment_uuid: deploymentIds[index],
        }]);
      }
      if (path === "/api/v1/deployments/" + deploymentIds[index]) {
        return response({ logs: logs[index], deployment_uuid: deploymentIds[index] });
      }
    }
    throw Error("unexpected URL " + url);
  };

  const env = {
    GITHUB_REPOSITORY: "takatakca/mimtcaapp",
    GITHUB_EVENT_NAME: "push",
    GITHUB_REF: "refs/heads/diag/mimt-coolify-failure-classifier-20261214-gpt56",
    EXPECTED_MAIN_SHA: sha,
    COOLIFY_URL: "https://coolify.invalid",
    COOLIFY_TOKEN: "TOKEN_SENTINEL",
    COOLIFY_WEB_UUID: ids[0],
    COOLIFY_APP_UUID: ids[1],
    COOLIFY_API_UUID: ids[2],
  };

  const result = await inspectFailures(env, request);
  assert.equal(result.length, 3);
  assert.equal(result[0].deployments[0].revision, "other");
  assert.equal(result[0].deployments[0].failure.categories.disk_full > 0, true);
  assert.equal(result[1].deployments[0].failure.categories.memory_oom > 0, true);
  assert.equal(result[2].deployments[0].failure.categories.database_network > 0, true);

  const serialized = JSON.stringify(result);
  for (const forbidden of [
    "WEBSECRET", "APPSECRET", "APISECRET", "TOKEN_SENTINEL",
    "web-123", "app-123", "api-123", "dep-web-1", "dep-app-1", "dep-api-1",
  ]) assert.equal(serialized.includes(forbidden), false);

  assert.equal(calls.length, 9);
});

function response(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    async json() { return body; },
    async text() { return typeof body === "string" ? body : JSON.stringify(body); },
  };
}

test("audit correlation matches cancelled deployment UUIDs and compares token IDs without disclosure", async () => {
  const ids = ["web-123", "app-123", "api-123"];
  const domains = ["mimt.ca", "app.mimt.ca", "api.mimt.ca"];
  const deploymentId = "dep-web-cancelled";
  const calls = [];
  const request = async (url, options) => {
    calls.push({ url, method: options?.method, redirect: options?.redirect });
    assert.equal(options?.method, "GET");
    assert.equal(options?.redirect, "error");
    const parsed = new URL(url);
    const pathAndQuery = parsed.pathname + parsed.search;
    for (let index = 0; index < ids.length; index++) {
      if (parsed.pathname === "/api/v1/applications/" + ids[index]) {
        return response({
          uuid: ids[index],
          name: ["mimt-web", "mimt-app", "mimt-api"][index],
          git_repository: "takatakca/mimtcaapp",
          git_branch: "main",
          fqdn: "https://" + domains[index],
          status: "running:healthy",
        });
      }
      if (parsed.pathname === "/api/v1/deployments/applications/" + ids[index]) {
        return response(index === 0 ? [{
          status: "cancelled",
          is_api: true,
          deployment_uuid: deploymentId,
        }] : []);
      }
    }
    if (parsed.pathname === "/api/v1/deployments/" + deploymentId) {
      return response({
        status: "cancelled",
        is_api: true,
        deployment_uuid: deploymentId,
        created_at: "2026-12-14T17:03:09Z",
        updated_at: "2026-12-14T17:34:48Z",
        current_process_id: "",
        docker_registry_image_tag: "",
        logs: "",
      });
    }
    if (pathAndQuery === "/api/v1/deployments") return response([]);
    if (pathAndQuery === "/api/v1/servers") return response([]);
    if (pathAndQuery.includes("/api/v1/audit-events?")) {
      assert.equal(parsed.searchParams.get("per_page"), "100");
      assert.equal(parsed.searchParams.get("page"), "1");
      assert.equal(parsed.searchParams.get("action"), "cancelled");
      assert.equal(parsed.searchParams.get("source"), "all");
      return response({
        current_page: 1,
        total: 2,
        data: [
          {
            id: 991,
            event: "api.deployment.cancelled",
            source: "api",
            action: "cancelled",
            actor_type: "api_token",
            actor_id: 8,
            actor_name: "Private Operator Name",
            actor_email: "private@example.invalid",
            actor_token_id: 991,
            actor_token_name: "MIMT production token",
            resource_type: "deployment",
            resource_uuid: deploymentId,
            description: "Cancelled by private operator",
            metadata: { token: "DO-NOT-LEAK", ip: "192.0.2.10" },
            created_at: "2026-12-14T17:34:49Z",
          },
          {
            id: 992,
            event: "ui.deployment.cancelled",
            source: "ui",
            action: "cancelled",
            actor_type: "api_token",
            actor_token_id: 992,
            actor_token_name: "Another production token",
            resource_type: "deployment",
            resource_uuid: deploymentId,
            description: "Cancelled in UI",
            created_at: "2026-12-14T17:34:50Z",
          },
        ],
      });
    }
    throw Error("unexpected URL " + url);
  };
  const env = {
    GITHUB_REPOSITORY: "takatakca/mimtcaapp",
    GITHUB_EVENT_NAME: "push",
    GITHUB_REF: "refs/heads/diag/mimt-coolify-failure-classifier-20261214-gpt56",
    EXPECTED_MAIN_SHA: sha,
    COOLIFY_URL: "https://coolify.invalid",
    COOLIFY_TOKEN: "991|TOKEN_SENTINEL",
    COOLIFY_WEB_UUID: ids[0],
    COOLIFY_APP_UUID: ids[1],
    COOLIFY_API_UUID: ids[2],
  };

  const result = await inspectFailures(env, request);
  assert.equal(result[0].audit_events.status, "matched");
  assert.equal(result[0].audit_events.matched_events.length, 2);
  assert.deepEqual(result[0].audit_events.matched_events[0], {
    at: "2026-12-14T17:34:49.000Z",
    event: "api.deployment.cancelled",
    source: "api",
    action: "cancelled",
    actor_type: "api_token",
    actor_token_match: "current-token",
  });
  assert.deepEqual(result[0].audit_events.matched_events[1], {
    at: "2026-12-14T17:34:50.000Z",
    event: "ui.deployment.cancelled",
    source: "ui",
    action: "cancelled",
    actor_type: "api_token",
    actor_token_match: "different-token",
  });
  const serialized = JSON.stringify(result);
  for (const forbidden of [
    deploymentId, "Private Operator Name", "private@example.invalid",
    "MIMT production token", "Another production token", "DO-NOT-LEAK",
    "192.0.2.10", "TOKEN_SENTINEL", "991", "992",
  ]) assert.equal(serialized.includes(forbidden), false);
  assert.ok(calls.some(call => call.url.includes("/api/v1/audit-events?")));
});

function auditPaginationFixture(pages) {
  const ids = ["web-123", "app-123", "api-123"];
  const domains = ["mimt.ca", "app.mimt.ca", "api.mimt.ca"];
  const targets = ["deployment-first", "deployment-second"];
  const requested = [];
  const request = async (url, options) => {
    const parsed = new URL(url);
    assert.equal(parsed.origin, "https://coolify.invalid");
    assert.equal(options.method, "GET");
    assert.equal(options.redirect, "error");
    const app = ids.findIndex(id => parsed.pathname === "/api/v1/applications/" + id);
    if (app >= 0) return response({
      uuid: ids[app], git_repository: "takatakca/mimtcaapp", git_branch: "main",
      fqdn: "https://" + domains[app], status: "running:healthy",
    });
    const deployments = ids.findIndex(id => parsed.pathname === "/api/v1/deployments/applications/" + id);
    if (deployments >= 0) return response(deployments === 0 ? targets.map(id => ({
      status: "cancelled", is_api: true, deployment_uuid: id,
    })) : [{ status: "finished", commit: old }]);
    if (targets.some(id => parsed.pathname === "/api/v1/deployments/" + id)) return response({ logs: "" });
    if (["/api/v1/deployments", "/api/v1/servers"].includes(parsed.pathname)) return response([]);
    assert.equal(parsed.pathname, "/api/v1/audit-events");
    assert.equal(parsed.searchParams.get("per_page"), "100");
    assert.equal(parsed.searchParams.get("action"), "cancelled");
    assert.equal(parsed.searchParams.get("source"), "all");
    const page = Number(parsed.searchParams.get("page"));
    requested.push(page);
    const fixture = pages[page - 1];
    assert.ok(fixture, "audit requested an unexpected page");
    return response(fixture.body, fixture.status);
  };
  const env = {
    GITHUB_REPOSITORY: "takatakca/mimtcaapp",
    GITHUB_EVENT_NAME: "push",
    GITHUB_REF: "refs/heads/diag/mimt-coolify-failure-classifier-20261214-gpt56",
    EXPECTED_MAIN_SHA: sha,
    COOLIFY_URL: "https://coolify.invalid",
    COOLIFY_TOKEN: "991|PAGE_TOKEN_SENTINEL",
    COOLIFY_WEB_UUID: ids[0], COOLIFY_APP_UUID: ids[1], COOLIFY_API_UUID: ids[2],
  };
  return { env, request, requested };
}

function auditEvent(resource_uuid, second = false) {
  return {
    resource_uuid, actor_token_id: 991, actor_type: "api_token", action: "cancelled",
    event: second ? "ui.deployment.cancelled" : "api.deployment.cancelled",
    source: second ? "ui" : "api", created_at: "2026-12-14T17:34:49Z",
    actor_name: "PRIVATE-OPERATOR", metadata: { token: "PRIVATE-METADATA" },
  };
}

test("reads later cancellation pages after an earlier match and a short provider page", async () => {
  const pages = [
    { body: { current_page: 1, per_page: 2, last_page: 2, total: 3,
      next_page_url: "https://private-url.invalid/do-not-follow",
      data: [auditEvent("deployment-first"), auditEvent("unrelated-deployment")] } },
    { body: { current_page: 2, per_page: 2, last_page: 2, total: 3,
      next_page_url: null, data: [auditEvent("deployment-second", true)] } },
  ];
  const { env, request, requested } = auditPaginationFixture(pages);
  const [web] = await inspectFailures(env, request);
  assert.deepEqual(requested, [1, 2]);
  assert.equal(web.audit_events.scanned_events, 3);
  assert.equal(web.audit_events.scan_complete, true);
  assert.deepEqual(web.audit_events.matched_events.map(event => event.event),
    ["api.deployment.cancelled", "ui.deployment.cancelled"]);
  for (const forbidden of ["private-url.invalid", "deployment-first", "deployment-second",
    "PRIVATE-OPERATOR", "PRIVATE-METADATA", "PAGE_TOKEN_SENTINEL"]) {
    assert.equal(JSON.stringify(web).includes(forbidden), false);
  }
});

test("the three-page limit is explicit when more cancellation history exists", async () => {
  const pages = [1, 2, 3].map(page => ({ body: {
    current_page: page, per_page: 1, last_page: 4, total: 4, data: [auditEvent("unrelated-deployment")],
  } }));
  const { env, request, requested } = auditPaginationFixture(pages);
  const [web] = await inspectFailures(env, request);
  assert.deepEqual(requested, [1, 2, 3]);
  assert.equal(web.audit_events.status, "no-matching-event-in-scanned-pages");
  assert.equal(web.audit_events.scanned_events, 3);
  assert.equal(web.audit_events.scan_complete, false);
});

test("keeps earlier sanitized evidence if a later cancellation page is unavailable", async () => {
  const pages = [
    { body: { current_page: 1, per_page: 1, total: 3, data: [auditEvent("deployment-first")] } },
    { status: 403, body: { error: "PRIVATE-DENIAL-DETAIL" } },
  ];
  const { env, request, requested } = auditPaginationFixture(pages);
  const [web] = await inspectFailures(env, request);
  assert.deepEqual(requested, [1, 2]);
  assert.equal(web.audit_events.status, "HTTP 403");
  assert.equal(web.audit_events.scanned_events, 1);
  assert.equal(web.audit_events.scan_complete, false);
  assert.equal(web.audit_events.matched_events.length, 1);
  assert.equal(JSON.stringify(web).includes("PRIVATE-DENIAL-DETAIL"), false);
});

test("does not count a repeat of a previous cancellation page", async () => {
  const repeated = { body: {
    current_page: 1, per_page: 1, last_page: 2, total: 2, data: [auditEvent("deployment-first")],
  } };
  const { env, request, requested } = auditPaginationFixture([repeated, repeated]);
  const [web] = await inspectFailures(env, request);
  assert.deepEqual(requested, [1, 2]);
  assert.equal(web.audit_events.status, "invalid-response");
  assert.equal(web.audit_events.scanned_events, 1);
  assert.equal(web.audit_events.scan_complete, false);
  assert.equal(web.audit_events.matched_events.length, 1);
});

test("does not report a complete scan when the terminal page falls short of its total", async () => {
  const pages = [
    { body: { current_page: 1, per_page: 2, last_page: 2, total: 4,
      data: [auditEvent("deployment-first"), auditEvent("unrelated-deployment")] } },
    { body: { current_page: 2, per_page: 2, last_page: 2, total: 4,
      data: [auditEvent("deployment-second", true)] } },
  ];
  const { env, request, requested } = auditPaginationFixture(pages);
  const [web] = await inspectFailures(env, request);
  assert.deepEqual(requested, [1, 2]);
  assert.equal(web.audit_events.status, "invalid-response");
  assert.equal(web.audit_events.scan_complete, false);
  assert.equal(web.audit_events.scanned_events, 3);
  assert.equal(web.audit_events.total_events, 4);
  assert.deepEqual(web.audit_events.matched_events.map(event => event.event),
    ["api.deployment.cancelled", "ui.deployment.cancelled"]);
  assert.doesNotMatch(JSON.stringify(web),
    /PRIVATE-OPERATOR|PRIVATE-METADATA|PAGE_TOKEN_SENTINEL|deployment-first|deployment-second/);
});

test("does not report a complete scan after the last page moves behind the requested page", async () => {
  const pages = [
    { body: { current_page: 1, per_page: 2, last_page: 2, total: 3,
      data: [auditEvent("deployment-first"), auditEvent("unrelated-deployment")] } },
    { body: { current_page: 2, per_page: 2, last_page: 1, total: 2, data: [] } },
  ];
  const { env, request, requested } = auditPaginationFixture(pages);
  const [web] = await inspectFailures(env, request);
  assert.deepEqual(requested, [1, 2]);
  assert.equal(web.audit_events.status, "invalid-response");
  assert.equal(web.audit_events.scan_complete, false);
  assert.equal(web.audit_events.scanned_events, 2);
  assert.equal(web.audit_events.matched_events.length, 1);
});

test("audit correlation reports permission denial without leaking the response body", async () => {
  const ids = ["web-123", "app-123", "api-123"];
  const request = async (url, options) => {
    assert.equal(options?.method, "GET");
    assert.equal(options?.redirect, "error");
    const parsed = new URL(url);
    for (let index = 0; index < ids.length; index++) {
      if (parsed.pathname === "/api/v1/applications/" + ids[index]) {
        return response({
          uuid: ids[index],
          name: ["mimt-web", "mimt-app", "mimt-api"][index],
          git_repository: "takatakca/mimtcaapp",
          git_branch: "main",
          fqdn: "https://" + ["mimt.ca", "app.mimt.ca", "api.mimt.ca"][index],
          status: "running:healthy",
        });
      }
      if (parsed.pathname === "/api/v1/deployments/applications/" + ids[index]) {
        return response(index === 0 ? [{
          status: "cancelled",
          is_api: true,
          deployment_uuid: "dep-web-cancelled",
        }] : []);
      }
    }
    if (parsed.pathname === "/api/v1/deployments/dep-web-cancelled") {
      return response({ status: "cancelled", is_api: true, deployment_uuid: "dep-web-cancelled" });
    }
    if (parsed.pathname === "/api/v1/deployments" || parsed.pathname === "/api/v1/servers") return response([]);
    if (parsed.pathname === "/api/v1/audit-events") {
      return response({ message: "Only team admins and owners can view audit logs. PRIVATE-DENIAL-DETAIL" }, 403);
    }
    throw Error("unexpected URL " + url);
  };
  const env = {
    GITHUB_REPOSITORY: "takatakca/mimtcaapp",
    GITHUB_EVENT_NAME: "push",
    GITHUB_REF: "refs/heads/diag/mimt-coolify-failure-classifier-20261214-gpt56",
    EXPECTED_MAIN_SHA: sha,
    COOLIFY_URL: "https://coolify.invalid",
    COOLIFY_TOKEN: "TOKEN_SENTINEL",
    COOLIFY_WEB_UUID: ids[0],
    COOLIFY_APP_UUID: ids[1],
    COOLIFY_API_UUID: ids[2],
  };
  const result = await inspectFailures(env, request);
  assert.equal(result[0].audit_events.status, "HTTP 403");
  assert.equal(result[0].audit_events.matched_events.length, 0);
  const serialized = JSON.stringify(result);
  assert.equal(serialized.includes("PRIVATE-DENIAL-DETAIL"), false);
  assert.equal(serialized.includes("TOKEN_SENTINEL"), false);
});



test("current deployment detail, queue and server telemetry stay GET-only and sanitized", async () => {
  const ids = ["web-123", "app-123", "api-123"];
  const deploymentId = "dep-current-1";
  const serverUuid = "server-123";
  const calls = [];

  const request = async (url, options) => {
    calls.push({ url, method: options?.method, redirect: options?.redirect });
    assert.equal(options?.method, "GET");
    assert.equal(options?.redirect, "error");
    const path = new URL(url).pathname + new URL(url).search;

    for (const [index, id] of ids.entries()) {
      if (path === "/api/v1/applications/" + id) {
        return response({
          uuid: id,
          name: ["mimt-web", "mimt-app", "mimt-api"][index],
          git_repository: "https://github.com/takatakca/mimtcaapp",
          git_branch: "main",
          fqdn: "https://" + ["mimt.ca", "app.mimt.ca", "api.mimt.ca"][index],
          status: "running:healthy",
          settings: { is_force_https_enabled: true, traefik_certificate_resolver: "resolver-secret-name" },
        });
      }
      if (path === "/api/v1/deployments/applications/" + id + "?skip=0&take=3") {
        return response(index === 0 ? [{
          status: "in_progress:build",
          commit: sha,
          is_api: true,
          deployment_uuid: deploymentId,
        }] : [{
          status: "finished",
          commit: old,
          is_webhook: true,
          deployment_uuid: "dep-old-" + index,
        }]);
      }
    }

    if (path === "/api/v1/deployments/" + deploymentId) {
      return response({
        status: "in_progress:build",
        commit: sha,
        is_api: true,
        deployment_uuid: deploymentId,
        current_process_id: "private-process-id",
        docker_registry_image_tag: "registry.invalid/private/app@sha256:" + "c".repeat(64),
        logs: "failed to solve build; secret=SUPERPRIVATE; No space left on device",
        server_id: 77,
      });
    }
    if (path === "/api/v1/version") return response('"v4.7.1"');
    if (path === "/api/v1/deployments") return response([{ deployment_uuid: deploymentId }]);
    if (path === "/api/v1/servers") return response([{ id: 77, uuid: serverUuid, name: "SECRET-SERVER", ip: "10.0.0.1" }]);
    if (path === "/api/v1/servers/" + serverUuid) {
      return response({
        uuid: serverUuid,
        name: "SECRET-SERVER",
        ip: "10.0.0.1",
        proxy_type: "traefik",
        high_disk_usage_notification_sent: false,
        settings: {
          is_reachable: true,
          is_usable: true,
          is_metrics_enabled: true,
          is_sentinel_enabled: true,
          concurrent_builds: 2,
          deployment_queue_limit: 10,
          dynamic_timeout: 1299,
          server_role: "deployment",
          sentinel_token: "SENTINELSECRET",
        },
      });
    }
    if (path === "/api/v1/servers/" + serverUuid + "/metrics?minutes=10&types=cpu,memory,disk") {
      return response({
        cpu: [[1, 12.3], [2, 45.6]],
        memory: [{ timestamp: 1, percentage: 34.5 }],
        disk: [{ timestamp: 1, usage_percent: 67.8 }],
      });
    }
    throw Error("unexpected URL " + url);
  };

  const env = {
    GITHUB_REPOSITORY: "takatakca/mimtcaapp",
    GITHUB_EVENT_NAME: "push",
    GITHUB_REF: "refs/heads/diag/mimt-coolify-failure-classifier-20261214-gpt56",
    EXPECTED_MAIN_SHA: sha,
    COOLIFY_URL: "https://coolify.invalid",
    COOLIFY_TOKEN: "TOKEN_SENTINEL",
    COOLIFY_WEB_UUID: ids[0],
    COOLIFY_APP_UUID: ids[1],
    COOLIFY_API_UUID: ids[2],
  };

  const result = await inspectFailures(env, request);
  const current = result[0].deployments[0].current;
  assert.equal(result[0].deployments[0].status, "in_progress");
  assert.equal(current.status, "in_progress");
  assert.equal(current.revision, "current");
  assert.equal(current.source, "api");
  assert.equal(current.current_process, "present");
  assert.equal(current.image_reference, "digest-present");
  assert.equal(current.queue_state, "active");
  assert.equal(current.log.categories.disk_full > 0, true);
  assert.deepEqual(result[0].server.metrics_10m, {
    cpu: { samples: 2, latest_pct: 45.6 },
    memory: { samples: 1, latest_pct: 34.5 },
    disk: { samples: 1, latest_pct: 67.8 },
  });
  assert.equal(result[0].server.proxy_type, "traefik");
  assert.equal(result[0].server.reachable, true);
  assert.equal(result[0].server.usable, true);
  assert.equal(result[0].server.deployment_timeout_seconds, 1299);
  assert.equal(result[0].server.server_role, "deployment");
  assert.equal(result[0].server.coolify_version, "v4.7.1");

  const serialized = JSON.stringify(result);
  for (const forbidden of [
    deploymentId, serverUuid, "SECRET-SERVER", "10.0.0.1", "SUPERPRIVATE", "SENTINELSECRET",
    "private-process-id", "registry.invalid", "resolver-secret-name",
  ]) assert.equal(serialized.includes(forbidden), false);

  assert.ok(calls.length >= 10);
});


test("latest terminal API deployment exposes only sanitized timing and queue state", async () => {
  const ids = ["web-123", "app-123", "api-123"];
  const deploymentId = "dep-terminal-1";
  const calls = [];

  const request = async (url, options) => {
    calls.push({ url, method: options?.method, redirect: options?.redirect });
    assert.equal(options?.method, "GET");
    assert.equal(options?.redirect, "error");
    const path = new URL(url).pathname + new URL(url).search;

    for (const [index, id] of ids.entries()) {
      if (path === "/api/v1/applications/" + id) {
        return response({
          uuid: id,
          name: ["mimt-web", "mimt-app", "mimt-api"][index],
          git_repository: "takatakca/mimtcaapp",
          git_branch: "main",
          fqdn: "https://" + ["mimt.ca", "app.mimt.ca", "api.mimt.ca"][index],
          status: "running:healthy",
        });
      }
      if (path === "/api/v1/deployments/applications/" + id + "?skip=0&take=3") {
        return response(index === 0 ? [{
          status: "cancelled",
          is_api: true,
          deployment_uuid: deploymentId,
        }] : [{
          status: "finished",
          commit: old,
          is_webhook: true,
          deployment_uuid: "dep-old-" + index,
        }]);
      }
    }

    if (path === "/api/v1/deployments/" + deploymentId) {
      return response({
        status: "cancelled",
        is_api: true,
        deployment_uuid: deploymentId,
        commit: sha,
        created_at: "2026-12-14T17:03:00Z",
        updated_at: "2026-12-14T17:05:30Z",
        current_process_id: "",
        docker_registry_image_tag: "",
        logs: "secret=DO-NOT-LEAK",
      });
    }
    if (path === "/api/v1/deployments") return response([]);
    throw Error("unexpected URL " + url);
  };

  const env = {
    GITHUB_REPOSITORY: "takatakca/mimtcaapp",
    GITHUB_EVENT_NAME: "push",
    GITHUB_REF: "refs/heads/diag/mimt-coolify-failure-classifier-20261214-gpt56",
    EXPECTED_MAIN_SHA: sha,
    COOLIFY_URL: "https://coolify.invalid",
    COOLIFY_TOKEN: "TOKEN_SENTINEL",
    COOLIFY_WEB_UUID: ids[0],
    COOLIFY_APP_UUID: ids[1],
    COOLIFY_API_UUID: ids[2],
  };

  const result = await inspectFailures(env, request);
  const terminal = result[0].deployments[0].terminal;
  assert.equal(result[0].deployments[0].revision, "unspecified");
  assert.equal(terminal.status, "cancelled");
  assert.equal(terminal.revision, "current");
  assert.equal(terminal.source, "api");
  assert.equal(terminal.created_at, "2026-12-14T17:03:00.000Z");
  assert.equal(terminal.updated_at, "2026-12-14T17:05:30.000Z");
  assert.equal(terminal.elapsed_seconds, 150);
  assert.equal(terminal.current_process, "absent");
  assert.equal(terminal.image_reference, "absent");
  assert.equal(terminal.queue_state, "not-listed");

  const serialized = JSON.stringify(result);
  for (const forbidden of [deploymentId, "DO-NOT-LEAK", "TOKEN_SENTINEL"]) {
    assert.equal(serialized.includes(forbidden), false);
  }
});


test("server telemetry maps an application through server resources when deployment detail omits server_id", async () => {
  const ids = ["web-123", "app-123", "api-123"];
  const deploymentId = "dep-current-no-server-id";
  const serverUuid = "server-123";
  const calls = [];

  const request = async (url, options) => {
    calls.push({ url, method: options?.method, redirect: options?.redirect });
    assert.equal(options?.method, "GET");
    assert.equal(options?.redirect, "error");
    const path = new URL(url).pathname + new URL(url).search;

    for (const [index, id] of ids.entries()) {
      if (path === "/api/v1/applications/" + id) {
        return response({
          uuid: id,
          name: ["mimt-web", "mimt-app", "mimt-api"][index],
          git_repository: "https://github.com/takatakca/mimtcaapp",
          git_branch: "main",
          fqdn: "https://" + ["mimt.ca", "app.mimt.ca", "api.mimt.ca"][index],
          status: "running:healthy",
        });
      }
      if (path === "/api/v1/deployments/applications/" + id + "?skip=0&take=3") {
        return response(index === 0 ? [{
          status: "cancelled",
          is_api: true,
          deployment_uuid: deploymentId,
        }] : [{
          status: "finished",
          commit: old,
          is_webhook: true,
          deployment_uuid: "dep-old-" + index,
        }]);
      }
    }

    if (path === "/api/v1/deployments/" + deploymentId) {
      return response({
        status: "cancelled",
        commit: sha,
        is_api: true,
        deployment_uuid: deploymentId,
        created_at: "2026-12-14T17:03:09Z",
        updated_at: "2026-12-14T17:34:48Z",
        server_id: 999,
        current_process_id: "",
        docker_registry_image_tag: "",
        logs: "",
      });
    }
    if (path === "/api/v1/deployments") return response([]);
    if (path === "/api/v1/version") return response("Not Found", 404);
    if (path === "/api/v1/servers") return response([{ id: 77, uuid: serverUuid }]);
    if (path === "/api/v1/servers/" + serverUuid + "/resources") {
      return response([{ id: 11, uuid: ids[0], name: "mimt-web", type: "application", status: "running" }]);
    }
    if (path === "/api/v1/servers/" + serverUuid) {
      return response({
        uuid: serverUuid,
        proxy_type: "traefik",
        settings: {
          is_reachable: true,
          is_usable: true,
          is_metrics_enabled: true,
          is_sentinel_enabled: false,
          dynamic_timeout: 1299,
          concurrent_builds: 2,
          deployment_queue_limit: 25,
          server_role: "deployment",
        },
      });
    }
    if (path === "/api/v1/servers/" + serverUuid + "/metrics?minutes=10&types=cpu,memory,disk") {
      return response({
        cpu: [[1, 22.2]],
        memory: [[1, 48.5]],
        disk: [[1, 71.1]],
      });
    }
    throw Error("unexpected URL " + url);
  };

  const env = {
    GITHUB_REPOSITORY: "takatakca/mimtcaapp",
    GITHUB_EVENT_NAME: "push",
    GITHUB_REF: "refs/heads/diag/mimt-coolify-failure-classifier-20261214-gpt56",
    EXPECTED_MAIN_SHA: sha,
    COOLIFY_URL: "https://coolify.invalid",
    COOLIFY_TOKEN: "TOKEN_SENTINEL",
    COOLIFY_WEB_UUID: ids[0],
    COOLIFY_APP_UUID: ids[1],
    COOLIFY_API_UUID: ids[2],
  };

  const result = await inspectFailures(env, request);
  const terminal = result[0].deployments[0].terminal;
  assert.equal(terminal.status, "cancelled");
  assert.equal(terminal.elapsed_seconds, 1899);
  assert.equal(terminal.queue_state, "not-listed");
  assert.equal(result[0].server.deployment_timeout_seconds, 1299);
  assert.equal(result[0].server.server_role, "deployment");
  assert.equal(result[0].server.coolify_version, "HTTP 404");
  assert.equal(result[0].server.metrics_10m.cpu.latest_pct, 22.2);
  assert.equal(result[0].server.metrics_10m.memory.latest_pct, 48.5);
  assert.equal(result[0].server.metrics_10m.disk.latest_pct, 71.1);
  assert.ok(calls.some(call => call.url.endsWith("/servers/" + serverUuid + "/resources")));

  const serialized = JSON.stringify(result);
  for (const forbidden of [serverUuid, "TOKEN_SENTINEL", deploymentId]) {
    assert.equal(serialized.includes(forbidden), false);
  }
});
