import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const MAX_AGE_MS = 20 * 60 * 1000;
const TARGETS = [
  ['website', 'mimt.ca'],
  ['webphone', 'app.mimt.ca'],
  ['api-readiness', 'api.mimt.ca'],
  ['api-liveness', 'api.mimt.ca/healthz'],
];
const COMPONENT_IDS = new Set(TARGETS.map(([id]) => id));
const COMPONENT_STATES = new Set(['verified', 'http_error', 'check_failed', 'unverified']);

function isoTime(value) {
  if (typeof value !== 'string') return null;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) && new Date(parsed).toISOString() === value ? parsed : null;
}

function safeSha(value) {
  return typeof value === 'string' && /^[a-f0-9]{40}$/i.test(value) ? value.toLowerCase() : null;
}

/** Require the operator's expected SHA to equal both the checked-out HEAD and remote main. */
export function assertCurrentMainSha(expectedSha, localHeadSha, remoteMainSha) {
  const expected = safeSha(expectedSha);
  if (!expected) throw new Error('A complete 40-hex expected main SHA is required; no status generated.');
  if (safeSha(localHeadSha) !== expected) throw new Error('Local HEAD does not match the expected main SHA; no status generated.');
  if (safeSha(remoteMainSha) !== expected) throw new Error('Remote main has moved; no status generated.');
  return expected;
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
  const resultNames = results.map(row => row?.name);
  const structurallyValid = safeSha(proof?.expected) !== null &&
    results.length === TARGETS.length &&
    resultNames.every(name => TARGETS.some(([, target]) => target === name)) &&
    new Set(resultNames).size === TARGETS.length;
  const components = TARGETS.map(([id, name]) => {
    const matching = results.filter(row => row?.name === name);
    let state = 'unverified';
    if (freshness === 'fresh' && structurallyValid && matching.length === 1) {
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

/** Re-evaluate freshness whenever a stored/cached public snapshot is read.
 * Serialized freshness is deliberately ignored: cache age must not extend proof validity.
 */
export function readPublicStatusSnapshot(snapshot, now = Date.now()) {
  const timestamp = isoTime(snapshot?.checkedAt);
  const age = Number.isFinite(now) && timestamp !== null ? now - timestamp : NaN;
  const freshness = !Number.isFinite(age) || age < 0 ? 'unknown' : age > MAX_AGE_MS ? 'stale' : 'fresh';
  const components = Array.isArray(snapshot?.components) ? snapshot.components : [];
  const ids = components.map(component => component?.id);
  const structurallyValid = snapshot?.scope === 'public-release-probes' &&
    snapshot?.telecom === 'not-verified' &&
    components.length === TARGETS.length &&
    ids.every(id => COMPONENT_IDS.has(id)) &&
    new Set(ids).size === TARGETS.length;
  return {
    scope: 'public-release-probes',
    checkedAt: timestamp === null ? null : snapshot.checkedAt,
    freshness,
    components: TARGETS.map(([id]) => {
      const component = components.find(candidate => candidate?.id === id);
      const state = freshness === 'fresh' && structurallyValid && COMPONENT_STATES.has(component?.state)
        ? component.state
        : 'unverified';
      return { id, state };
    }),
    telecom: 'not-verified',
  };
}

function commandOutput(command, args) {
  return execFileSync(command, args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();
}

// Explicit invocation only; no publication, credentials, calls or mutations.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const localHead = commandOutput('git', ['rev-parse', 'HEAD']);
    const remoteMainLine = commandOutput('git', [
      'ls-remote',
      '--exit-code',
      'https://github.com/takatakca/mimtcaapp.git',
      'refs/heads/main',
    ]);
    const remoteMain = remoteMainLine.split(/\s+/)[0];
    const expectedSha = assertCurrentMainSha(process.env.MIMT_EXPECTED_SHA, localHead, remoteMain);
    const { verifyLiveSurfaces } = await import('./verify-live-surfaces.mjs');
    const proof = await verifyLiveSurfaces(expectedSha);
    // Reject a main update that lands while the four public probes are running.
    const finalLocalHead = commandOutput('git', ['rev-parse', 'HEAD']);
    const finalRemoteLine = commandOutput('git', [
      'ls-remote',
      '--exit-code',
      'https://github.com/takatakca/mimtcaapp.git',
      'refs/heads/main',
    ]);
    assertCurrentMainSha(expectedSha, finalLocalHead, finalRemoteLine.split(/\\s+/)[0]);
    const now = Date.now();
    const generated = projectPublicStatus(proof, new Date(now).toISOString(), now);
    const snapshot = readPublicStatusSnapshot(generated, now);
    console.log(JSON.stringify(snapshot));
    if (snapshot.components.some(component => component.state !== 'verified')) process.exitCode = 1;
  } catch {
    console.error('Public status snapshot unavailable or main revision superseded; no status published.');
    process.exitCode = 1;
  }
}
