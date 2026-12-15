// Read-only. Never send raw provider text, application identifiers, snapshots or logs to Actions.
import { pathToFileURL } from "node:url";
import { deploymentList } from "./coolify-deployments.mjs";

const validId = s => typeof s === "string" && /^[a-zA-Z0-9-]{6,80}$/.test(s);
const states = new Set(["finished","in_progress","queued","failed","cancelled","canceled","pending","success","running"]);
const sites = ["mimt.ca", "app.mimt.ca", "api.mimt.ca"];
const names = ["mimt-web", "mimt-app", "mimt-api"];

export function summary(body, expected) {
  if (!/^[0-9a-f]{40}$/.test(expected ?? "")) throw Error("Invalid revision");
  const list = deploymentList(body);
  if (!list) throw Error("Unsupported response");
  return list.slice(0, 3).map(d => ({
    status: states.has(d?.status) ? d.status : "unknown",
    revision: d?.commit === expected ? "current" :
      typeof d?.commit === "string" && /^[a-f0-9]{40}$/.test(d.commit) ? "other" : "unspecified",
    source: d?.is_webhook === true ? "push" : d?.is_api === true ? "api" : "unspecified",
  }));
}

function hasDomain(app, index) {
  return sites[index] !== undefined && typeof app?.fqdn === "string" &&
    app.fqdn.split(",").some(d => d.trim().replace(/\/$/, "") === "https://" + sites[index]);
}

// Only an exact match of the MIMT domain, repository and main branch is eligible.
export function matches(app, index) {
  return hasDomain(app, index) && validId(app.uuid) && app.git_branch === "main" &&
    typeof app.git_repository === "string" &&
    /^(?:https:\/\/github\.com\/|git@github\.com:)?takatakca\/mimtcaapp(?:\.git)?\/?$/.test(app.git_repository);
}

export async function inspect(env, request = fetch) {
  if (env.GITHUB_REPOSITORY !== "takatakca/mimtcaapp" || env.GITHUB_REF !== "refs/heads/main" ||
      env.GITHUB_EVENT_NAME !== "workflow_dispatch" || !/^[a-f0-9]{40}$/.test(env.GITHUB_SHA ?? "") ||
      !env.COOLIFY_TOKEN || !env.COOLIFY_URL) throw Error("Configuration required");
  const url = new URL(env.COOLIFY_URL);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash ||
      !["", "/", "/api/v1", "/api/v1/"].includes(url.pathname)) throw Error("Configuration required");
  const get = async path => {
    const r = await request(url.origin + "/api/v1/" + path, {
      method: "GET", redirect: "error", signal: AbortSignal.timeout(18000),
      headers: { Accept: "application/json", Authorization: "Bearer " + env.COOLIFY_TOKEN },
    });
    if (r.status !== 200) throw Object.assign(Error("Provider unavailable"), { status: r.status });
    return r.json();
  };
  let resources;
  const result = [];
  for (const [index, configured] of [env.COOLIFY_WEB_UUID, env.COOLIFY_APP_UUID, env.COOLIFY_API_UUID].entries()) {
    const domain = sites[index];
    try {
      let id = configured;
      if (!id) {
        resources ??= await get("resources");
        // The API display name can differ from "mimt-api". This discovery is
        // read-only. Require one candidate, then validate the exact UUID,
        // production domain, repository and branch on its application detail.
        const rows = resources.filter(r => r?.name === names[index] ||
          (r?.type === "application" && hasDomain(r, index)));
        if (rows.length === 1) id = rows[0].uuid;
      }
      if (!validId(id)) { result.push({ domain, status: "no unique MIMT target" }); continue; }
      const app = await get("applications/" + id);
      if (app.uuid !== id || !matches(app, index)) { result.push({ domain, status: "target not confirmed" }); continue; }
      const deployments = summary(await get("deployments/applications/" + id + "?skip=0&take=3"), env.GITHUB_SHA);
      result.push({ domain, deployments });
    } catch (e) {
      const status = [400,401,403,404,429,500,502,503,504].includes(e?.status) ? "HTTP " + e.status : "unavailable";
      result.push({ domain, status });
    }
  }
  return result;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    const results = await inspect(process.env);
    for (const r of results) console.log(JSON.stringify(r));
    if (!results.every(r => r.deployments?.length)) process.exitCode = 1;
  } catch {
    console.error("MIMT hosting status unavailable. Check the workflow configuration.");
    process.exitCode = 1;
  }
}
