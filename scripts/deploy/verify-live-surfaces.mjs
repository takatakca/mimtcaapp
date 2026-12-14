const TARGETS = [
  { name: "mimt.ca", url: "https://mimt.ca/mimt-release.json", type: "manifest" },
  { name: "app.mimt.ca", url: "https://app.mimt.ca/mimt-release.json", type: "manifest" },
  { name: "api.mimt.ca", url: "https://api.mimt.ca/readyz", type: "api" },
  { name: "api.mimt.ca/healthz", url: "https://api.mimt.ca/healthz", type: "liveness" },
];

function safeCommit(value, length) {
  return typeof value === "string" && new RegExp("^[a-f0-9]{" + length + "}$", "i").test(value) ? value.toLowerCase() : null;
}

// Keep 503 failures actionable without echoing raw headers, response bodies or exception messages.
async function apiUnavailableReason(response) {
  const mediaType = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (mediaType === "text/html") return "HTTP 503 (HTML, readiness unknown)";
  if (mediaType === "text/plain") return "HTTP 503 (plain text, readiness unknown)";
  if (mediaType !== "application/json") return "HTTP 503";
  try {
    const data = await response.json();
    if (data?.ok === false) {
      if (data.db === "down") return "HTTP 503 (JSON, db=down)";
      if (data.db === "up" && data.schema === "outdated") return "HTTP 503 (JSON, schema=outdated)";
      if (data.db === "up" && data.schema === "unknown") return "HTTP 503 (JSON, schema=unknown)";
    }
    return "HTTP 503 (unrecognized JSON)";
  } catch {
    return "HTTP 503 (unreadable JSON)";
  }
}

/** Read-only SHA proof. A healthy but old API or website is not a release. */
export async function verifyLiveSurfaces(expectedSha, fetchImpl = fetch) {
  const expected = safeCommit(expectedSha, 40);
  if (!expected) throw new Error("A complete 40-hex main SHA is required; release verification refused.");

  const results = await Promise.all(TARGETS.map(async ({ name, url, type }) => {
    let observedStatus = null;
    try {
      const response = await fetchImpl(url, {
        method: "GET", redirect: "error", cache: "no-store",
        headers: { Accept: "application/json", "Cache-Control": "no-cache" },
        signal: AbortSignal.timeout(12_000),
      });
      observedStatus = response.status;
      if (response.status !== 200) {
        const reason = type !== "manifest" && response.status === 503 ? await apiUnavailableReason(response) : "HTTP " + response.status;
        return { name, ok: false, status: response.status, reason };
      }
      const json = await response.json();
      if (type === "liveness") {
        return json?.ok === true
          ? { name, ok: true, status: response.status, actual: "ok" }
          : { name, ok: false, status: response.status, reason: "API liveness failed" };
      }
      // Check API readiness before comparing the build SHA. A stale build can still be
      // healthy or unhealthy; never let the stale-commit branch hide DB/schema/provider state.
      if (type === "api" && (json.ok !== true || json.db !== "up" || json.schema !== "current" || json.twilio !== true || json.stripe !== true)) {
        return { name, ok: false, status: response.status, reason: "API readiness or providers not healthy" };
      }
      const actual = type === "manifest" ? safeCommit(json?.commit, 40) : safeCommit(json?.build?.commit, 12);
      if (!actual) return { name, ok: false, status: response.status, reason: "Release commit unavailable or invalid" };
      const matching = type === "manifest" ? actual === expected : actual === expected.slice(0, 12);
      if (!matching) return { name, ok: false, status: response.status, actual, reason: "Stale deployment" };
      return { name, ok: true, status: response.status, actual };
    } catch (error) {
      // Never output provider credentials, full response bodies, phone numbers or secrets.
      return { name, ok: false, status: observedStatus, reason: error instanceof SyntaxError ? "Invalid JSON response" : observedStatus === null ? "Network or TLS request failed" : "Response read failed" };
    }
  }));
  return { expected, ok: results.every((r) => r.ok), results };
}

/** Render a bounded, sanitized probe evidence line without conflating unavailable measurements and HTTP failures. */
export function formatProbeEvidence(result) {
  const status = Number.isInteger(result.status) ? String(result.status) : "not-observed";
  const actual = result.actual === "ok" ? "ok" : safeCommit(result.actual, 40) ?? safeCommit(result.actual, 12) ?? "not-observed";
  const state = result.ok ? "PASS" : result.status === null ? "UNVERIFIED" : "FAIL";
  return `EVIDENCE ${result.name}: state=${state} http=${status} actual=${actual} reason=${result.reason ?? "none"}`;
}

if (process.argv[1] && import.meta.url === "file://" + process.argv[1]) {
  verifyLiveSurfaces(process.env.MIMT_EXPECTED_SHA).then((proof) => {
    console.log("EVIDENCE completed_at_utc=" + new Date().toISOString() + " expected_sha=" + proof.expected);
    for (const r of proof.results) {
      console.log(formatProbeEvidence(r));
      console.log((r.ok ? "PASS" : "FAIL") + " " + r.name + ": " + (r.actual ?? r.reason));
      if (!r.ok) console.error("::error::" + r.name + " has not proven the current main release: " + r.reason);
    }
    if (proof.ok) console.log("All three public surfaces serve the approved main commit " + proof.expected + ". No call was placed.");
    else process.exitCode = 1;
  }).catch((error) => { console.error("::error::" + error.message); process.exitCode = 1; });
}
