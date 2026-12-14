import { pathToFileURL } from 'node:url';

export const MAX_AGE_MS = 20 * 60 * 1000;
const TARGETS = [
  ['website', 'mimt.ca'],
  ['webphone', 'app.mimt.ca'],
  ['api-readiness', 'api.mimt.ca'],
  ['api-liveness', 'api.mimt.ca/healthz'],
];

// Only accept timestamps produced by toISOString(); never expose arbitrary input.
function isoTime(value) {
  if (typeof value !== 'string') return null;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) && new Date(parsed).toISOString() === value ? parsed : null;
}

/** Project trusted release-verifier evidence into a bounded, public-safe summary.
 * 'verified' means only that this particular release probe passed, not that
 * calls, SMS, billing, emergency services, or customer journeys work.
 */
export function projectPublicStatus(proof, checkedAt, now = Date.now()) {
  const timestamp = isoTime(checkedAt);
  const age = Number.isFinite(now) && timestamp !== null ? now - timestamp : NaN;
  const freshness = !Number.isFinite(age) || age < 0 ? 'unknown' : age > MAX_AGE_MS ? 'stale' : 'fresh';
  const results = Array.isArray(proof?.results) ? proof.results : [];
  const components = TARGETS.map(([id, name]) => {
    const matching = results.filter(row => row?.name === name);
    let state = 'unverified';
    if (freshness === 'fresh' && matching.length === 1) {
      const { status, ok } = matching[0];
      if (Number.isInteger(status) && status >= 100 && status <= 599) {
        if (status !== 200) state = 'http_error';
        else if (ok === true) state = 'verified';
        else if (ok === false) state = 'check_failed';
      }
    }
    return { id, state };
  });
  return {
    scope: 'public-release-probes',
    checkedAt: timestamp === null ? null : checkedAt,
    freshness,
    components,
    telecom: 'not-verified',
  };
}

// Explicit invocation only; no publication, credentials, calls or mutations.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { verifyLiveSurfaces } = await import('./verify-live-surfaces.mjs');
    const proof = await verifyLiveSurfaces(process.env.MIMT_EXPECTED_SHA);
    const now = Date.now();
    const snapshot = projectPublicStatus(proof, new Date(now).toISOString(), now);
    console.log(JSON.stringify(snapshot));
    if (snapshot.components.some(component => component.state !== 'verified')) process.exitCode = 1;
  } catch {
    console.error('Public status snapshot unavailable; no status published.');
    process.exitCode = 1;
  }
}
