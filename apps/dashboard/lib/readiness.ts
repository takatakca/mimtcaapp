// The dashboard reports API/database readiness only. A provider flag, release
// hash or successful transport alone cannot prove the service is ready.
export type Readiness =
  | { kind: "ready" }
  | { kind: "unavailable"; reason: "database" | "schema" | "service" }
  | { kind: "unknown" };

export async function readReadiness(origin: string, request: typeof fetch = fetch): Promise<Readiness> {
  try {
    const response = await request(origin + "/readyz", {
      method: "GET", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000),
    });
    if (response.status !== 200 && response.status !== 503) return { kind: "unknown" };
    const media = response.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
    if (media !== "application/json") return { kind: "unknown" };
    const data = await response.json();
    if (data?.ok === false) {
      if (data.db === "down") return { kind: "unavailable", reason: "database" };
      if (data.db === "up" && (data.schema === "outdated" || data.schema === "unknown")) {
        return { kind: "unavailable", reason: "schema" };
      }
      return { kind: "unavailable", reason: "service" };
    }
    if (response.status === 200 && data?.ok === true && data.db === "up" && data.schema === "current" &&
        data.error === undefined && data.missingMigrations === undefined) {
      return { kind: "ready" };
    }
  } catch {
    // Neither transport messages nor JSON parser excerpts belong in rendered HTML.
  }
  return { kind: "unknown" };
}
