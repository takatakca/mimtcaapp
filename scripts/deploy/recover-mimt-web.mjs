import { execFileSync } from "node:child_process";

const repository = "takatakca/mimtcaapp";
const publicOrigin = "https://mimt.ca";
const expected = process.env.RELEASE_SHA;
const apiOrigin = process.env.COOLIFY_URL;
const token = process.env.COOLIFY_TOKEN;

function stillCurrent() {
  const remote = execFileSync("git", ["ls-remote", "--exit-code", "https://github.com/" + repository + ".git", "refs/heads/main"], { encoding: "utf8", timeout: 25_000 });
  return remote.split("\t", 1)[0] === expected;
}

async function api(base, path, method = "GET") {
  const response = await fetch(base + path, {
    method,
    headers: { Authorization: "Bearer " + token, Accept: "application/json" },
    redirect: "error",
    signal: AbortSignal.timeout(18_000),
  });
  if (!response.ok) {
    const error = new Error("Coolify returned HTTP " + response.status + " for " + method + " " + path.split("?")[0]);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

/** Coolify answers /deployments with a bare list, a { data | deployments: [...] } wrapper or a position-keyed object depending on version. */
function deploymentList(body) {
  if (Array.isArray(body)) return body;
  for (const key of ["data", "deployments"]) if (body && typeof body === "object" && Array.isArray(body[key])) return body[key];
  // Some Coolify versions answer with an object keyed by position ({"0": {...}, "1": {...}}); an empty object is an empty list.
  if (body && typeof body === "object") {
    const values = Object.values(body);
    if (values.every((value) => value && typeof value === "object" && !Array.isArray(value)) && Object.keys(body).every((key) => /^\d+$/.test(key))) return values;
  }
  console.log("Unexpected /deployments response shape: " + (body && typeof body === "object" ? "object with keys [" + Object.keys(body).slice(0, 8).join(", ") + "]" : typeof body));
  return null;
}

function validId(id) {
  return typeof id === "string" && /^[a-z0-9-]{6,80}$/i.test(id);
}

async function applications(base) {
  const pinned = process.env.COOLIFY_WEB_UUID;
  if (pinned) {
    if (!validId(pinned)) throw new Error("Invalid COOLIFY_WEB_UUID.");
    return [await api(base, "/applications/" + pinned)];
  }
  try {
    return await api(base, "/applications");
  } catch (error) {
    if (error.status !== 500) throw error;
    console.log("Coolify's application index returned HTTP 500. Trying the resource index.");
  }
  const resources = await api(base, "/resources");
  const matches = resources.filter((value) => value.name === "mimt-web" && validId(value.uuid));
  if (matches.length !== 1) throw new Error("Could not identify one mimt-web resource.");
  return [await api(base, "/applications/" + matches[0].uuid)];
}

async function main() {
  if (!/^[a-f0-9]{40}$/.test(expected ?? "")) throw new Error("Expected a CI-verified commit.");
  if (!stillCurrent()) return console.log("Main advanced. Coolify recovery skipped.");

  const publicResponse = await fetch(publicOrigin + "/mimt-release.json?release=" + expected, { signal: AbortSignal.timeout(10_000) });
  if (publicResponse.ok && (await publicResponse.json()).commit === expected) {
    return console.log("MIMT.CA already serves the expected commit.");
  }

  if (!token || !apiOrigin) throw new Error("COOLIFY_URL and COOLIFY_TOKEN are required for recovery.");
  const url = new URL(apiOrigin);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
    throw new Error("The Coolify API requires a trusted HTTPS URL without embedded credentials.");
  }
  const base = url.href.replace(/\/$/, "").replace(/\/api\/v1$/, "") + "/api/v1";
  const apps = await applications(base);
  const candidates = apps.filter((app) => {
    const domain = String(app.fqdn).split(",").map((item) => item.trim().replace(/\/$/, ""));
    const source = String(app.git_repository).replace(/\.git$/, "").replace(/\/$/, "");
    return app.name === "mimt-web" && domain.includes(publicOrigin) &&
      (source === repository || source === "https://github.com/" + repository || source === "git@github.com:" + repository) &&
      app.git_branch === "main";
  });
  if (candidates.length !== 1) throw new Error("Could not identify exactly one Coolify mimt-web application for the expected domain, repository and branch.");
  const id = candidates[0].uuid;
  if (!validId(id)) throw new Error("Invalid Coolify application identifier.");

  const running = deploymentList(await api(base, "/deployments"));
  if (!running) throw new Error("Cannot check Coolify's running deployment list.");
  if (running.some((entry) => String(entry.application_id) === String(candidates[0].id) || entry.application_name === candidates[0].name ||
    entry.application?.uuid === id || entry.application_uuid === id || entry.resource_uuid === id)) {
    return console.log("mimt-web is already deploying.");
  }
  if (!stillCurrent()) return console.log("Main advanced. Coolify recovery skipped.");
  const result = await api(base, "/deploy?uuid=" + encodeURIComponent(id) + "&force=false", "POST");
  if (!result.deployments?.some((item) => item.resource_uuid === id && item.deployment_uuid)) {
    throw new Error("Coolify did not confirm a deployment for mimt-web.");
  }
  console.log("Coolify accepted a deployment for mimt-web. Public verification is still required.");
}

main().catch((error) => {
  console.error(error.message);
  if (error.status === 401 || error.status === 403) {
    // GitHub annotation: visible on the run page even when the website is published by Coolify's own push build.
    console.log("::error title=COOLIFY_TOKEN rejected::Coolify answered HTTP " + error.status +
      ". The GitHub secret COOLIFY_TOKEN is revoked, expired or lacks read and deploy permission. " +
      "Owner: create a new Coolify API token (read + deploy) and replace the COOLIFY_TOKEN repository secret.");
  }
  process.exitCode = 1;
});
