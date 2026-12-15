import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { deploymentList } from "./coolify-deployments.mjs";
import { matches } from "./host-status.mjs";

const repository = "takatakca/mimtcaapp";
const publicOrigin = "https://mimt.ca";
const sha40 = value => typeof value === "string" && /^[a-f0-9]{40}$/.test(value);
const validUuid = value => typeof value === "string" && /^[a-z0-9-]{6,80}$/i.test(value);
const validId = value => typeof value === "number"
  ? Number.isSafeInteger(value) && value > 0
  : typeof value === "string" && /^[1-9][0-9]*$/.test(value);
const unverified = reason => ({ state: "UNVERIFIED", reason });

// Only a complete page can authorize a request. Unknown wrappers, pagination
// markers and error payloads with an empty data array are ambiguous.
function completeQueue(body, rows) {
  if (!rows) return false;
  if (Array.isArray(body) || Object.keys(body).every(k => /^\d+$/.test(k))) return true;
  const key = Array.isArray(body.data) ? "data" : "deployments";
  const allowed = [key, "total", "count", "current_page", "last_page", "next_page_url", "prev_page_url"];
  return Object.keys(body).every(k => allowed.includes(k)) &&
    ["count", "total"].every(k => !(k in body) || body[k] === rows.length) &&
    ["current_page", "last_page"].every(k => !(k in body) || body[k] === 1) &&
    body.next_page_url == null && body.prev_page_url == null;
}

// GET /deployments lists current work. A name, a UUID alias or a short SHA cannot
// establish which revision is building. Ambiguity must never authorize another build.
export function classifyActiveDeployments(body, application, expectedSha) {
  if (!sha40(expectedSha) || !validId(application?.id)) {
    return unverified("missing_expected_sha_or_application_id");
  }
  const rows = deploymentList(body);
  if (!completeQueue(body, rows)) return unverified("unrecognized_deployments_response");

  const active = [];
  for (const row of rows) {
    if (!validId(row?.application_id)) return unverified("deployment_application_id_missing");
    const target = String(row.application_id) === String(application.id);
    const uuids = [row.application_uuid, row.application?.uuid, row.resource_uuid].filter(v => v != null);
    if (uuids.some(id => (id === application.uuid) !== target) ||
        (row.application_name != null && (row.application_name === application.name) !== target)) {
      return unverified("deployment_identity_conflict");
    }
    if (target) {
      if (row.status != null && !/^(?:queued|pending|running|in_progress(?::[a-z_]+)?)$/.test(row.status)) {
        return unverified("unexpected_active_status");
      }
      active.push(row);
    }
  }
  if (!active.length) return { state: "NO_ACTIVE_DEPLOYMENT" };
  if (active.some(row => !sha40(row.commit))) return unverified("active_deployment_commit_missing_or_invalid");
  if (active.some(row => row.commit !== expectedSha)) return unverified("active_deployment_commit_mismatch");
  return { state: "ALREADY_DEPLOYING_CURRENT_SHA" };
}

export async function queueRecoveryIfSafe({ body, application, expectedSha, stillCurrent, enqueue }) {
  const decision = classifyActiveDeployments(body, application, expectedSha);
  if (decision.state !== "NO_ACTIVE_DEPLOYMENT") return decision;
  if (!validUuid(application.uuid)) return unverified("invalid_target");
  if (await stillCurrent() !== true) return { state: "SUPERSEDED" };
  const response = await enqueue({ applicationUuid: application.uuid, force: false });
  const accepted = Array.isArray(response?.deployments) && response.deployments.length === 1 && response.deployments.every(item =>
    item?.resource_uuid === application.uuid &&
    typeof item.deployment_uuid === "string" && item.deployment_uuid.trim().length > 0);
  return accepted ? { state: "RECOVERY_QUEUED" } : unverified("coolify_queue_ack_missing");
}

function remoteMain() {
  const output = execFileSync("git", ["ls-remote", "--exit-code", "https://github.com/" + repository + ".git", "refs/heads/main"],
    { encoding: "utf8", timeout: 25_000, stdio: "pipe" });
  const sha = output.split("\t", 1)[0];
  if (!sha40(sha)) throw Error("Invalid remote revision");
  return sha;
}

async function findApplication(api, pinned) {
  let app, resources;
  if (!pinned) {
    try {
      const apps = await api("/applications");
      const candidates = apps.filter(item => item?.name === "mimt-web" && matches(item, 0));
      if (candidates.length !== 1) return null;
      app = candidates[0];
    } catch (error) {
      if (error.status !== 500) throw error;
      resources = await api("/resources");
      const candidates = resources.filter(r => r?.name === "mimt-web");
      if (candidates.length !== 1) return null;
      pinned = candidates[0].uuid;
    }
  }
  if (!app) {
    if (!validUuid(pinned)) return null;
    app = await api("/applications/" + pinned);
    if (app?.uuid !== pinned || app.name !== "mimt-web" || !matches(app, 0)) return null;
  }
  if (app.id != null) return app; // Invalid IDs are refused by classifyActiveDeployments.

  // Some versions omit id from both application endpoints. Never guess it by
  // name. Require the same UUID, type, name and domain in the resource list,
  // then independently corroborate its ID against that UUID's own history.
  resources ??= await api("/resources");
  const linked = resources.filter(r => r?.uuid === app.uuid);
  if (linked.length !== 1) return null;
  const resource = linked[0];
  if (resource.type !== "application" || resource.name !== app.name ||
      resource.fqdn !== app.fqdn || !validId(resource.id)) return null;
  const history = deploymentList(await api("/deployments/applications/" + app.uuid + "?skip=0&take=3"));
  if (!history?.length || !history.every(row =>
    row?.application_name === app.name && validId(row.application_id) &&
    String(row.application_id) === String(resource.id))) return null;
  return { ...app, id: resource.id };
}

async function recover(env, request, readMain) {
  const expectedSha = env.RELEASE_SHA;
  if (!sha40(expectedSha)) return unverified("invalid_release_sha");
  const stillCurrent = () => readMain() === expectedSha;
  if (!stillCurrent()) return { state: "SUPERSEDED" };

  const response = await request(publicOrigin + "/mimt-release.json?release=" + expectedSha, {
    method: "GET", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(10_000),
  });
  // An error page, redirect or partial response is not evidence of a stale build.
  if (response.status !== 200) return unverified("manifest_unavailable");
  const commit = (await response.json())?.commit;
  if (!sha40(commit)) return unverified("invalid_manifest");
  if (commit === expectedSha) return { state: "ALREADY_PUBLISHED" };

  if (!env.COOLIFY_URL || !env.COOLIFY_TOKEN) return unverified("configuration_missing");
  const url = new URL(env.COOLIFY_URL);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash ||
      !["/", "/api/v1", "/api/v1/"].includes(url.pathname)) return unverified("invalid_api_origin");
  const api = async (path, method = "GET") => {
    const result = await request(url.origin + "/api/v1" + path, {
      method, redirect: "error", signal: AbortSignal.timeout(18_000),
      headers: { Authorization: "Bearer " + env.COOLIFY_TOKEN, Accept: "application/json" },
    });
    if (result.status !== 200 && !(method === "POST" && [201, 202].includes(result.status))) {
      throw Object.assign(Error("Provider response unavailable"), { status: result.status });
    }
    return result.json();
  };
  const application = await findApplication(api, env.COOLIFY_WEB_UUID);
  if (!application) return unverified("target_not_confirmed");
  return queueRecoveryIfSafe({
    body: await api("/deployments"), application, expectedSha, stillCurrent,
    enqueue: ({ applicationUuid, force }) => api("/deploy?uuid=" + encodeURIComponent(applicationUuid) + "&force=" + force, "POST"),
  });
}

// Only controlled values cross the Actions boundary. Do not log provider response
// fields, malformed JSON, subprocess diagnostics, request URLs or error messages.
export async function runRecovery(env, { request = fetch, readMain = remoteMain, log = console.log, append = appendFileSync } = {}) {
  let result;
  try {
    result = await recover(env, request, readMain);
  } catch (error) {
    const status = error?.status;
    result = unverified([400, 401, 403, 404, 429, 500, 502, 503, 504].includes(status)
      ? "coolify_http_" + status : "request_or_response_error");
  }
  const { state, reason } = result;
  if (env.GITHUB_OUTPUT) append(env.GITHUB_OUTPUT, "state=" + state + "\n");
  log("RECOVERY_STATE=" + state + "; reason=" + (reason ?? "none"));
  if (state === "UNVERIFIED") log("::warning::Recovery unverified. Public confirmation is still required.");
  return result;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    const result = await runRecovery(process.env);
    if (result.state === "UNVERIFIED") process.exitCode = 1;
  } catch {
    console.error("::warning::RECOVERY_STATE=UNVERIFIED; reason=output_error");
    process.exitCode = 1;
  }
}
