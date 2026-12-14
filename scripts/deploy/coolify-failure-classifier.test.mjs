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
  };
}
