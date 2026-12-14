// Read-only Coolify deployment failure classifier.
// Never print provider log lines, UUIDs, configuration values, URLs or secrets.
import { pathToFileURL } from "node:url";
import { deploymentList } from "./coolify-deployments.mjs";

const branch = "refs/heads/diag/mimt-coolify-failure-classifier-20261214-gpt56";
const sites = ["mimt.ca", "app.mimt.ca", "api.mimt.ca"];
const names = ["mimt-web", "mimt-app", "mimt-api"];
const validId = value => typeof value === "string" && /^[A-Za-z0-9-]{6,100}$/.test(value);
const knownStatuses = new Set([
  "finished", "in_progress", "queued", "failed", "cancelled", "canceled",
  "pending", "success", "running"
]);

const categories = [
  ["source_path_missing", /failed to compute cache key|failed to calculate checksum|copy failed|not found in build context/i],
  ["build_command_failed", /failed to solve|failed to build|error:\s*process .* did not complete|command .* exited with|build step .* failed/i],
  ["disk_full", /no space left on device|\benospc\b/i],
  ["memory_oom", /out of memory|oomkilled|killed process|cannot allocate memory/i],
  ["healthcheck_failed", /healthcheck failed|container is unhealthy|\bunhealthy\b/i],
  ["container_exit", /container .* exited|process exited|exit code [1-9][0-9]*/i],
  ["docker_network", /network .* not found|could not attach|failed to create endpoint|network .* unavailable/i],
  ["database_auth", /password authentication failed|authentication failed for user/i],
  ["database_network", /\benotfound\b|\beai_again\b|\beconnrefused\b|\betimedout\b|connect timeout/i],
  ["tls_certificate", /certificate verify failed|self-signed certificate|unable to verify.*certificate|err_tls_cert_altname_invalid/i],
  ["migration", /migration checksum changed|refusing to migrate|migration .* failed|migrate .* failed/i],
  ["proxy_upstream", /bad gateway|upstream connect|upstream prematurely closed|connection reset by peer/i],
];

function flattenLog(raw) {
  if (raw == null) return "";
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      try { return flattenLog(JSON.parse(raw)); } catch {}
    }
    return raw;
  }
  if (Array.isArray(raw)) return raw.map(flattenLog).join("\n");
  if (typeof raw === "object") {
    const preferred = ["output", "message", "log", "logs", "error"]
      .filter(key => key in raw)
      .map(key => flattenLog(raw[key]))
      .filter(Boolean);
    if (preferred.length) return preferred.join("\n");
    return Object.values(raw).map(flattenLog).join("\n");
  }
  return String(raw);
}

export function classifyFailure(detail) {
  const text = flattenLog(detail?.logs ?? detail?.deployment?.logs ?? "");
  const size = text.length === 0 ? "empty" : text.length < 1000 ? "short" : text.length < 10000 ? "medium" : "long";
  const counts = {};
  for (const [name, pattern] of categories) {
    const flags = pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g";
    counts[name] = [...text.matchAll(new RegExp(pattern.source, flags))].length;
  }
  return {
    log_size: size,
    matched_category_count: Object.values(counts).filter(value => value > 0).length,
    categories: counts,
  };
}

function normalizeResources(body) {
  if (Array.isArray(body)) return body;
  if (body && typeof body === "object") {
    if (Array.isArray(body.data)) return body.data;
    if (Array.isArray(body.resources)) return body.resources;
  }
  return [];
}

function appMatches(app, index, id) {
  if (!app || app.uuid !== id || app.git_branch !== "main") return false;
  const fqdn = String(app.fqdn ?? "").split(",").map(x => x.trim().replace(/\/$/, ""));
  if (!fqdn.includes("https://" + sites[index])) return false;
  return /^(?:https:\/\/github\.com\/|git@github\.com:)?takatakca\/mimtcaapp(?:\.git)?\/?$/.test(String(app.git_repository ?? ""));
}

function safeApplicationState(value) {
  const text = String(value ?? "").toLowerCase();
  if (text.startsWith("running")) return "running";
  if (text.startsWith("stopped")) return "stopped";
  if (text.includes("degraded")) return "degraded";
  if (text.includes("restarting")) return "restarting";
  if (text.includes("exited")) return "exited";
  return "unknown";
}

function deploymentShape(entry, expected) {
  return {
    status: knownStatuses.has(entry?.status) ? entry.status : "unknown",
    revision: entry?.commit === expected ? "current" :
      typeof entry?.commit === "string" && /^[0-9a-f]{40}$/.test(entry.commit) ? "other" : "unspecified",
    source: entry?.is_webhook === true ? "push" : entry?.is_api === true ? "api" : "unspecified",
  };
}

export async function inspectFailures(env, request = fetch) {
  if (
    env.GITHUB_REPOSITORY !== "takatakca/mimtcaapp" ||
    env.GITHUB_EVENT_NAME !== "push" ||
    env.GITHUB_REF !== branch ||
    !/^[0-9a-f]{40}$/.test(env.EXPECTED_MAIN_SHA ?? "") ||
    !env.COOLIFY_URL ||
    !env.COOLIFY_TOKEN
  ) throw Error("Configuration required");

  const endpoint = new URL(env.COOLIFY_URL);
  if (
    endpoint.protocol !== "https:" || endpoint.username || endpoint.password ||
    endpoint.search || endpoint.hash ||
    !["", "/", "/api/v1", "/api/v1/"].includes(endpoint.pathname)
  ) throw Error("Configuration required");

  const get = async path => {
    const response = await request(endpoint.origin + "/api/v1/" + path, {
      method: "GET",
      redirect: "error",
      signal: AbortSignal.timeout(18000),
      headers: { Accept: "application/json", Authorization: "Bearer " + env.COOLIFY_TOKEN },
    });
    if (!response.ok) throw Object.assign(Error("Provider unavailable"), { status: response.status });
    return response.json();
  };

  let resources;
  const results = [];
  const configuredIds = [env.COOLIFY_WEB_UUID, env.COOLIFY_APP_UUID, env.COOLIFY_API_UUID];

  for (const [index, configured] of configuredIds.entries()) {
    const domain = sites[index];
    try {
      let id = configured;
      if (!validId(id)) {
        resources ??= normalizeResources(await get("resources"));
        const matches = resources.filter(item => item?.name === names[index] && validId(item?.uuid));
        if (matches.length === 1) id = matches[0].uuid;
      }
      if (!validId(id)) {
        results.push({ domain, status: "no unique MIMT target" });
        continue;
      }

      const app = await get("applications/" + id);
      if (!appMatches(app, index, id)) {
        results.push({ domain, status: "target not confirmed" });
        continue;
      }

      const rows = deploymentList(await get("deployments/applications/" + id + "?skip=0&take=3"));
      if (!rows) {
        results.push({ domain, status: "unsupported deployment response" });
        continue;
      }

      const deployments = [];
      for (const entry of rows.slice(0, 3)) {
        const item = deploymentShape(entry, env.EXPECTED_MAIN_SHA);
        const deploymentId = entry?.deployment_uuid ?? entry?.uuid;
        if ((item.status === "failed" || item.status === "cancelled" || item.status === "canceled") && validId(deploymentId)) {
          try {
            item.failure = classifyFailure(await get("deployments/" + deploymentId));
          } catch (error) {
            item.failure = { status: [400,401,403,404,429,500,502,503,504].includes(error?.status) ? "HTTP " + error.status : "unavailable" };
          }
        }
        deployments.push(item);
      }

      results.push({
        domain,
        application_state: safeApplicationState(app.status),
        deployments,
      });
    } catch (error) {
      const status = [400,401,403,404,429,500,502,503,504].includes(error?.status)
        ? "HTTP " + error.status
        : "unavailable";
      results.push({ domain, status });
    }
  }

  return results;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    const results = await inspectFailures(process.env);
    for (const result of results) console.log(JSON.stringify(result));
    if (!results.every(result => result.deployments?.length)) process.exitCode = 1;
  } catch {
    console.error("MIMT Coolify failure classification unavailable.");
    process.exitCode = 1;
  }
}
