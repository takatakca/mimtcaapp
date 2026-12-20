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

function normalizeServers(body) {
  if (Array.isArray(body)) return body;
  if (body && typeof body === "object") {
    if (Array.isArray(body.data)) return body.data;
    if (Array.isArray(body.servers)) return body.servers;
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

function safeDeploymentStatus(value) {
  const text = String(value ?? "").toLowerCase();
  for (const status of knownStatuses) {
    if (text === status || text.startsWith(status + ":") || text.startsWith(status + "-") || text.startsWith(status + "_")) return status;
  }
  return "unknown";
}

function revisionShape(value, expected) {
  return value === expected ? "current" :
    typeof value === "string" && /^[0-9a-f]{40}$/.test(value) ? "other" : "unspecified";
}

function sourceShape(entry) {
  return entry?.is_webhook === true ? "push" : entry?.is_api === true ? "api" : entry?.is_mcp === true ? "mcp" : "unspecified";
}

function deploymentShape(entry, expected) {
  return {
    status: safeDeploymentStatus(entry?.status),
    revision: revisionShape(entry?.commit, expected),
    source: sourceShape(entry),
  };
}

function safeImageState(value) {
  if (typeof value !== "string" || !value.trim()) return "absent";
  return /(?:@|\b)sha256:[0-9a-f]{32,}/i.test(value) ? "digest-present" : "tag-present";
}

function safeTimestamp(value) {
  if (typeof value !== "string") return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function normalizeAuditEvents(body) {
  if (Array.isArray(body)) return body;
  if (body && typeof body === "object") {
    if (Array.isArray(body.data)) return body.data;
    if (Array.isArray(body.events)) return body.events;
  }
  return null;
}

function safeAuditEvent(event, currentTokenId) {
  const sources = new Set(["api", "ui", "mcp", "webhook", "system", "scheduler"]);
  const actors = new Set(["api_token", "user", "mcp", "webhook", "system", "scheduler"]);
  const knownEvents = new Set([
    "api.deployment.cancelled",
    "ui.deployment.cancelled",
    "mcp.deployment.cancelled",
    "webhook.deployment.cancelled",
    "system.deployment.cancelled",
  ]);
  return {
    at: safeTimestamp(event?.created_at),
    event: knownEvents.has(event?.event) ? event.event : "other",
    source: sources.has(event?.source) ? event.source : "other",
    action: event?.action === "cancelled" ? "cancelled" : "other",
    actor_type: actors.has(event?.actor_type) ? event.actor_type : "unknown",
    actor_token_match: typeof event?.actor_token_id === "number" || typeof event?.actor_token_id === "string"
      ? currentTokenId
        ? String(event.actor_token_id) === currentTokenId ? "current-token" : "different-token"
        : "token-id-unavailable"
      : "unavailable",
  };
}

async function auditCancellationEvidence(endpoint, token, deploymentIds, request) {
  const targets = new Set(deploymentIds.filter(validId));
  if (targets.size === 0) return { status: "not-needed", matched_events: [] };
  const tokenId = typeof token === "string" && token.includes("|") ? token.split("|", 1)[0] : null;
  const matches = [];
  let scanned = 0;
  let total = null;
  const pageSize = 100;
  const maxPages = 3;
  const finish = (
    status = matches.length ? "matched" : "no-matching-event-in-scanned-pages",
    complete = false,
  ) => ({
    status,
    scanned_events: scanned,
    total_events: total,
    scan_complete: complete,
    matched_events: matches.slice(0, 10),
  });

  for (let page = 1; page <= maxPages; page++) {
    let response;
    try {
      response = await request(
        endpoint.origin + "/api/v1/audit-events?per_page=" + pageSize + "&page=" + page + "&action=cancelled&source=all",
        {
          method: "GET",
          redirect: "error",
          signal: AbortSignal.timeout(18000),
          headers: { Accept: "application/json", Authorization: "Bearer " + token },
        },
      );
    } catch {
      return finish("unavailable");
    }
    if (!response.ok) {
      const status = [400, 401, 403, 404, 429, 500, 502, 503, 504].includes(response.status)
        ? "HTTP " + response.status
        : "unavailable";
      return finish(status);
    }
    let body;
    try {
      body = await response.json();
    } catch {
      return finish("invalid-response");
    }
    const rows = normalizeAuditEvents(body);
    const currentPage = body?.current_page;
    const lastPage = body?.last_page;
    if (!rows || rows.length > pageSize || (currentPage !== undefined && currentPage !== page) ||
        (lastPage !== undefined && (!Number.isSafeInteger(lastPage) || lastPage < page))) {
      return finish("invalid-response");
    }
    scanned += rows.length;
    if (Number.isInteger(body?.total) && body.total >= 0 && body.total <= 1000000) total = body.total;
    for (const row of rows) {
      if (targets.has(row?.resource_uuid)) matches.push(safeAuditEvent(row, tokenId));
    }
    // A match can precede other target events. Use the provider's page bounds
    // and construct the next GET on the configured origin.
    const atEnd = lastPage !== undefined ? page === lastPage
      : total !== null ? scanned >= total : rows.length < pageSize;
    if (total !== null && (scanned > total || atEnd !== (scanned === total))) {
      return finish("invalid-response");
    }
    if (atEnd) return finish(undefined, true);
    if (rows.length === 0) return finish("invalid-response");
  }
  return finish();
}


function safeCurrentDetail(detail, expected) {
  const created_at = safeTimestamp(detail?.created_at);
  const updated_at = safeTimestamp(detail?.updated_at);
  const elapsed_seconds = created_at && updated_at
    ? Math.max(0, Math.round((Date.parse(updated_at) - Date.parse(created_at)) / 1000))
    : null;
  return {
    status: safeDeploymentStatus(detail?.status),
    revision: revisionShape(detail?.commit, expected),
    source: sourceShape(detail),
    created_at,
    updated_at,
    elapsed_seconds,
    current_process: typeof detail?.current_process_id === "string" && detail.current_process_id.trim() ? "present" : "absent",
    image_reference: safeImageState(detail?.docker_registry_image_tag ?? detail?.docker_registry_image_name),
    restart_only: detail?.restart_only === true,
    rollback: detail?.rollback === true,
    log: classifyFailure(detail),
  };
}

function routingShape(app) {
  return {
    force_https: app?.settings?.is_force_https_enabled === true,
    certificate_resolver: typeof app?.settings?.traefik_certificate_resolver === "string" && app.settings.traefik_certificate_resolver.trim()
      ? "configured"
      : "not-configured",
  };
}

function safeBool(value) {
  return typeof value === "boolean" ? value : "unknown";
}

function safeSmallInt(value) {
  return Number.isInteger(value) && value >= 0 && value <= 10000 ? value : "unknown";
}

function safeProxyType(value) {
  const text = String(value ?? "").toLowerCase();
  return ["traefik", "caddy", "none"].includes(text) ? text : "unknown";
}

function findMetricSeries(body, key, depth = 0) {
  if (depth > 3 || body == null || typeof body !== "object") return null;
  if (Array.isArray(body[key])) return body[key];
  for (const value of Object.values(body)) {
    const found = findMetricSeries(value, key, depth + 1);
    if (found) return found;
  }
  return null;
}

function metricValue(point) {
  if (Array.isArray(point)) {
    for (let i = point.length - 1; i >= 0; i--) {
      if (typeof point[i] === "number" && Number.isFinite(point[i])) return point[i];
    }
  } else if (point && typeof point === "object") {
    for (const key of ["value", "percentage", "percent", "usage_percent", "usage"]) {
      if (typeof point[key] === "number" && Number.isFinite(point[key])) return point[key];
    }
  } else if (typeof point === "number" && Number.isFinite(point)) {
    return point;
  }
  return null;
}

function metricSummary(body) {
  const result = {};
  for (const key of ["cpu", "memory", "disk"]) {
    const series = findMetricSeries(body, key);
    const raw = Array.isArray(series) && series.length ? metricValue(series.at(-1)) : null;
    result[key] = {
      samples: Array.isArray(series) ? Math.min(series.length, 100000) : 0,
      latest_pct: typeof raw === "number" && raw >= 0 && raw <= 100 ? Math.round(raw * 10) / 10 : null,
    };
  }
  return result;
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
  let activeDeploymentIds;
  let servers;
  const results = [];
  const configuredIds = [env.COOLIFY_WEB_UUID, env.COOLIFY_APP_UUID, env.COOLIFY_API_UUID];
  const webCancelledDeploymentIds = [];

  const coolifyVersion = async () => {
    try {
      const response = await request(endpoint.origin + "/api/v1/version", {
        method: "GET",
        redirect: "error",
        signal: AbortSignal.timeout(18000),
        headers: { Accept: "text/plain, application/json", Authorization: "Bearer " + env.COOLIFY_TOKEN },
      });
      if (!response.ok) {
        return [400,401,403,404,429,500,502,503,504].includes(response.status)
          ? "HTTP " + response.status
          : "unavailable";
      }
      const raw = await response.text();
      const value = String(raw ?? "").trim().replace(/^["']|["']$/g, "");
      return /^v?\d+\.\d+\.\d+(?:[-+][A-Za-z0-9.-]+)?$/.test(value)
        ? value
        : "unrecognized";
    } catch {
      return "unavailable";
    }
  };
  let versionValue;
  const getCoolifyVersion = async () => versionValue ??= await coolifyVersion();

  const activeQueueState = async deploymentId => {
    if (activeDeploymentIds === undefined) {
      try {
        const rows = deploymentList(await get("deployments"));
        activeDeploymentIds = rows ? new Set(rows.map(row => row?.deployment_uuid ?? row?.uuid).filter(validId)) : null;
      } catch {
        activeDeploymentIds = null;
      }
    }
    if (!(activeDeploymentIds instanceof Set)) return "unavailable";
    return activeDeploymentIds.has(deploymentId) ? "active" : "not-listed";
  };

  const serverTelemetry = async (detail, applicationUuid) => {
    try {
      servers ??= normalizeServers(await get("servers"));
      let serverUuid;
      if (Number.isInteger(detail?.server_id)) {
        const matches = servers.filter(server => server?.id === detail.server_id && validId(server?.uuid));
        if (matches.length === 1) serverUuid = matches[0].uuid;
        else if (matches.length > 1) return { status: "server_id_ambiguous" };
      }
      if (!serverUuid && validId(applicationUuid)) {
        const candidates = servers.filter(server => validId(server?.uuid));
        if (candidates.length === 0 || candidates.length > 20) return { status: "server_resource_scan_unavailable" };
        const matches = [];
        for (const candidate of candidates) {
          const resources = normalizeResources(await get("servers/" + candidate.uuid + "/resources"));
          if (resources.some(resource => resource?.uuid === applicationUuid)) matches.push(candidate);
        }
        if (matches.length !== 1) return { status: matches.length > 1 ? "server_resource_match_ambiguous" : "server_resource_not_mapped" };
        serverUuid = matches[0].uuid;
      }
      if (!serverUuid) return { status: "server_mapping_unavailable" };

      const server = await get("servers/" + serverUuid);
      const settings = server?.settings ?? {};
      const role = String(settings.server_role ?? "").toLowerCase();
      const summary = {
        coolify_version: await getCoolifyVersion(),
        reachable: safeBool(settings.is_reachable),
        usable: safeBool(settings.is_usable),
        proxy_type: safeProxyType(server?.proxy_type),
        high_disk_warning: safeBool(server?.high_disk_usage_notification_sent),
        metrics_enabled: safeBool(settings.is_metrics_enabled),
        sentinel_enabled: safeBool(settings.is_sentinel_enabled),
        deployment_timeout_seconds: safeSmallInt(settings.dynamic_timeout),
        concurrent_builds: safeSmallInt(settings.concurrent_builds),
        deployment_queue_limit: safeSmallInt(settings.deployment_queue_limit),
        server_role: ["deployment", "build", "both"].includes(role) ? role : "unknown",
      };
      try {
        summary.metrics_10m = metricSummary(await get("servers/" + serverUuid + "/metrics?minutes=10&types=cpu,memory,disk"));
      } catch (error) {
        summary.metrics_10m = { status: [400,401,403,404,429,500,502,503,504].includes(error?.status) ? "HTTP " + error.status : "unavailable" };
      }
      return summary;
    } catch (error) {
      return { status: [400,401,403,404,429,500,502,503,504].includes(error?.status) ? "HTTP " + error.status : "unavailable" };
    }
  };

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
      let server;
      for (const entry of rows.slice(0, 3)) {
        const item = deploymentShape(entry, env.EXPECTED_MAIN_SHA);
        const deploymentId = entry?.deployment_uuid ?? entry?.uuid;
        if (index === 0 && item.status === "cancelled" && item.source === "api" && validId(deploymentId)) {
          webCancelledDeploymentIds.push(deploymentId);
        }
        if (item.revision === "current" && validId(deploymentId)) {
          try {
            const detail = await get("deployments/" + deploymentId);
            item.current = safeCurrentDetail(detail, env.EXPECTED_MAIN_SHA);
            item.current.queue_state = await activeQueueState(deploymentId);
            if (index === 0) server = await serverTelemetry(detail, app.uuid);
          } catch (error) {
            item.current = { status: [400,401,403,404,429,500,502,503,504].includes(error?.status) ? "HTTP " + error.status : "unavailable" };
          }
        } else if ((item.status === "failed" || item.status === "cancelled" || item.status === "canceled") && validId(deploymentId)) {
          try {
            const detail = await get("deployments/" + deploymentId);
            item.failure = classifyFailure(detail);
            if (index === 0 && item.source === "api") {
              item.terminal = safeCurrentDetail(detail, env.EXPECTED_MAIN_SHA);
              item.terminal.queue_state = await activeQueueState(deploymentId);
              server ??= await serverTelemetry(detail, app.uuid);
            }
          } catch (error) {
            item.failure = { status: [400,401,403,404,429,500,502,503,504].includes(error?.status) ? "HTTP " + error.status : "unavailable" };
          }
        }
        deployments.push(item);
      }

      const result = {
        domain,
        application_state: safeApplicationState(app.status),
        routing: routingShape(app),
        deployments,
      };
      if (index === 0 && server) result.server = server;
      results.push(result);
    } catch (error) {
      const status = [400,401,403,404,429,500,502,503,504].includes(error?.status)
        ? "HTTP " + error.status
        : "unavailable";
      results.push({ domain, status });
    }
  }

  if (webCancelledDeploymentIds.length > 0 && results[0]) {
    results[0].audit_events = await auditCancellationEvidence(
      endpoint,
      env.COOLIFY_TOKEN,
      webCancelledDeploymentIds,
      request,
    );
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
