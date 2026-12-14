import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  projectPublicStatus,
  readPublicStatusSnapshot,
  assertCurrentMainSha,
  MAX_AGE_MS,
} from './public-status-snapshot.mjs';

const checkedAt = '2026-12-14T06:00:00.000Z';
const now = Date.parse(checkedAt);
const fullSha = '8481cacc2773f5833d19b232280d5d4c5addf1a4';
const names = ['mimt.ca', 'app.mimt.ca', 'api.mimt.ca', 'api.mimt.ca/healthz'];
const proof = () => ({ ok: true, expected: fullSha, results: names.map(name => ({ name, status: 200, ok: true })) });
const states = (p, at = checkedAt, clock = now) => projectPublicStatus(p, at, clock).components.map(c => c.state);

test('four independent verified checks never certify telecom', () => {
  const result = projectPublicStatus(proof(), checkedAt, now);
  assert.deepEqual(result.components.map(c => c.id), ['website', 'webphone', 'api-readiness', 'api-liveness']);
  assert.deepEqual(states(proof()), Array(4).fill('verified'));
  assert.equal(result.telecom, 'not-verified');
});
test('HTTP 503 readiness does not hide healthy liveness', () => {
  const p = proof(); p.results[2] = { name: names[2], status: 503, ok: false };
  assert.deepEqual(states(p), ['verified', 'verified', 'http_error', 'verified']);
});
test('HTTP 200 stale deployment or invalid payload is not verified', () => {
  const p = proof(); p.results[0].ok = false; p.results[1].ok = 'true';
  assert.deepEqual(states(p), ['check_failed', 'unverified', 'verified', 'verified']);
});
test('DNS/TLS failure and missing response are not an observed HTTP outage', () => {
  const p = proof(); p.results[2].status = null; p.results[3].status = 0;
  assert.deepEqual(states(p), ['verified', 'verified', 'unverified', 'unverified']);
});
test('missing and duplicate evidence fails closed', () => {
  const p = proof(); p.results.pop(); p.results.push({ ...p.results[0] });
  assert.deepEqual(states(p), ['unverified', 'verified', 'verified', 'unverified']);
  assert.deepEqual(states(null), Array(4).fill('unverified'));
});
test('stale and future proofs cannot report verified components', () => {
  assert.deepEqual(states(proof(), checkedAt, now + MAX_AGE_MS + 1), Array(4).fill('unverified'));
  assert.equal(projectPublicStatus(proof(), checkedAt, now + MAX_AGE_MS + 1).freshness, 'stale');
  assert.deepEqual(states(proof(), checkedAt, now - 1), Array(4).fill('unverified'));
  assert.deepEqual(states(proof(), 'not a timestamp'), Array(4).fill('unverified'));
  assert.equal(projectPublicStatus(proof(), 'not a timestamp', now).checkedAt, null);
});
test('public projection contains no raw bodies, internal SHA, provider or incident details', () => {
  const p = proof(); p.results[0].reason = 'private-reason'; p.results[0].actual = 'private-build'; p.results[0].body = 'private-body';
  p.results.push({ name: 'private-host', ok: true, status: 200 });
  const out = JSON.stringify(projectPublicStatus(p, checkedAt, now));
  assert.doesNotMatch(out, /private-|8481cacc/);
  assert.deepEqual(Object.keys(JSON.parse(out)), ['scope', 'checkedAt', 'freshness', 'components', 'telecom']);
});
test('only integer HTTP 200 can produce verified state', () => {
  const p = proof(); p.results[0].status = 201; p.results[1].status = '200'; p.results[2].status = 600;
  assert.deepEqual(states(p), ['http_error', 'unverified', 'unverified', 'verified']);
});
test('the main SHA must match the supplied, local, and remote revisions', () => {
  assert.equal(assertCurrentMainSha(fullSha, fullSha.toUpperCase(), fullSha), fullSha);
  assert.throws(() => assertCurrentMainSha('8481cacc', fullSha, fullSha), /complete 40-hex/);
  assert.throws(() => assertCurrentMainSha(fullSha, '6aa4cc758591627e54deb42244b792a7663bc0ac', fullSha), /Local HEAD/);
  assert.throws(() => assertCurrentMainSha(fullSha, fullSha, '6aa4cc758591627e54deb42244b792a7663bc0ac'), /Remote main has moved/);
});
test('a cached fresh snapshot becomes stale when read after its 20-minute window', () => {
  const generated = projectPublicStatus(proof(), checkedAt, now);
  assert.equal(generated.freshness, 'fresh');
  const cached = JSON.parse(JSON.stringify(generated));
  const reread = readPublicStatusSnapshot(cached, now + MAX_AGE_MS + 1);
  assert.equal(reread.freshness, 'stale');
  assert.deepEqual(reread.components.map(c => c.state), Array(4).fill('unverified'));
});
test('read-time freshness ignores a forged serialized fresh label', () => {
  const cached = { ...projectPublicStatus(proof(), checkedAt, now), freshness: 'fresh' };
  const reread = readPublicStatusSnapshot(cached, now + MAX_AGE_MS + 1);
  assert.equal(reread.freshness, 'stale');
  assert.deepEqual(reread.components.map(c => c.state), Array(4).fill('unverified'));
});
test('invalid or future cached timestamps fail closed at read time', () => {
  const valid = projectPublicStatus(proof(), checkedAt, now);
  const invalid = readPublicStatusSnapshot({ ...valid, checkedAt: 'not-a-date' }, now);
  assert.equal(invalid.checkedAt, null);
  assert.equal(invalid.freshness, 'unknown');
  assert.deepEqual(invalid.components.map(c => c.state), Array(4).fill('unverified'));
  const future = readPublicStatusSnapshot(valid, now - 1);
  assert.equal(future.freshness, 'unknown');
  assert.deepEqual(future.components.map(c => c.state), Array(4).fill('unverified'));
});
test('malformed cached component identities and states fail closed', () => {
  const valid = projectPublicStatus(proof(), checkedAt, now);
  const duplicate = { ...valid, components: [...valid.components.slice(0, 3), valid.components[0]] };
  assert.deepEqual(readPublicStatusSnapshot(duplicate, now).components.map(c => c.state), Array(4).fill('unverified'));
  const invalidState = { ...valid, components: valid.components.map((c, i) => i === 0 ? { ...c, state: 'live' } : c) };
  assert.equal(readPublicStatusSnapshot(invalidState, now).components[0].state, 'unverified');
});
test('projector rejects duplicate, unknown, or missing raw probe targets', () => {
  const duplicate = proof(); duplicate.results[1] = { ...duplicate.results[0] };
  assert.deepEqual(states(duplicate), Array(4).fill('unverified'));
  const unknown = proof(); unknown.results[0] = { ...unknown.results[0], name: 'private-host' };
  assert.deepEqual(states(unknown), Array(4).fill('unverified'));
  const badSha = proof(); badSha.expected = 'internal-sha';
  assert.deepEqual(states(badSha), Array(4).fill('unverified'));
});
