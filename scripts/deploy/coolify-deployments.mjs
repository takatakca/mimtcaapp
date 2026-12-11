/** Normalize Coolify /deployments responses across API versions. */
export function deploymentList(body) {
  if (Array.isArray(body)) return body;
  if (body && typeof body === "object") {
    for (const key of ["data", "deployments"]) {
      if (Array.isArray(body[key])) return body[key];
    }
    const keys = Object.keys(body);
    if (keys.length > 0 && keys.every((key) => /^\d+$/.test(key))) {
      return keys
        .sort((a, b) => Number(a) - Number(b))
        .map((key) => body[key]);
    }
  }
  return null;
}
