// Run the actual Actions confirmation shell with local fixtures for curl, Git and sleep.
// No checkout credentials, external HTTP, provider calls or real waiting.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const workflow = readFileSync(new URL("../../.github/workflows/auto-deploy-website.yml", import.meta.url), "utf8");
const script = workflow.split("      - name: Confirm published website")[1].split("        run: |\n")[1]
  .split("\n").map(line => line.slice(10)).join("\n");
const sha = "a".repeat(40);
const old = "b".repeat(40);
const fixtures = `
git() { printf '%s\\trefs/heads/main\\n' "$MAIN"; }
sleep() { :; }
curl() {
  while [[ "$1" != --output ]]; do shift; done
  if [[ "$2" == *.json ]]; then
    printf '%s' "$MANIFEST" > "$2"
    printf '%s' "$MANIFEST_HTTP"
  else
    printf '%s' "$PAGE" > "$2"
    printf '%s' "$PAGE_HTTP"
  fi
  return "$CURL_EXIT"
}
`;
function confirm(overrides = {}, fullWait = false) {
  const dir = mkdtempSync(join(tmpdir(), "mimt-confirm-"));
  try {
    return spawnSync("bash", ["-c", fixtures + (fullWait ? script : script.replace("attempts=120", "attempts=1"))], {
      encoding: "utf8", timeout: 20_000,
      env: {
        PATH: process.env.PATH, RUNNER_TEMP: dir, RELEASE_SHA: sha, MAIN: sha,
        RECOVERY_STATE: "UNVERIFIED", GITHUB_REPOSITORY: "takatakca/mimtcaapp",
        MANIFEST: JSON.stringify({ commit: sha }), PAGE: "Votre numéro canadien",
        MANIFEST_HTTP: "200", PAGE_HTTP: "200", CURL_EXIT: "0", ...overrides,
      },
    });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("a failed recovery still permits independent confirmation of the exact release", () => {
  const result = confirm();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Published MIMT French website/);
});
test("even an acknowledged queue must time out after 120 stale observations", () => {
  const result = confirm({ RECOVERY_STATE: "RECOVERY_QUEUED", MANIFEST: JSON.stringify({ commit: old }) }, true);
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stdout, /Attempt 120\/120/);
  assert.doesNotMatch(result.stdout, /Published MIMT/);
});
test("only direct HTTP 200, a single complete SHA, French content and no legacy copy pass", () => {
  for (const sample of [{ MANIFEST_HTTP: "206" }, { PAGE_HTTP: "302" }, { CURL_EXIT: "18" },
    { PAGE: "unexpected" }, { PAGE: "Votre numéro canadien About Fongo" },
    { MANIFEST: JSON.stringify({ commit: sha.slice(0, 12) }) },
    { MANIFEST: "{} " + JSON.stringify({ commit: sha }) },
    { MANIFEST: JSON.stringify({ commit: "untrusted-text" }) }]) {
    const result = confirm({ RECOVERY_STATE: "ALREADY_PUBLISHED", ...sample });
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stdout, /did not serve/);
    assert.doesNotMatch(result.stdout, /Published MIMT|untrusted-text/);
  }
});
test("when main advances the old job ends without a publication claim", () => {
  const result = confirm({ MAIN: old });
  assert.equal(result.status, 0);
  assert.match(result.stdout, /main moved on/);
  assert.doesNotMatch(result.stdout, /Published MIMT/);
});

test("manual API release rechecks main, refuses redirects and hides provider output", () => {
  const manual = readFileSync(new URL("../../.github/workflows/deploy.yml", import.meta.url), "utf8");
  const trigger = manual.split("      - name: Trigger Coolify deploy")[1].split("        run: |\n")[1]
    .split("\n      #")[0].split("\n").map(line => line.slice(10)).join("\n");
  function run(main, code) {
    return spawnSync("bash", ["-c", `
      gh() { printf '%s' "$MAIN"; }
      curl() {
        echo requested >&2
        [[ "$*" == *"-o /dev/null"* && "$*" == *"force=false"* ]] || return 1
        printf '%s' "$CODE"
      }
    ` + trigger], { encoding: "utf8", env: {
      PATH: process.env.PATH, GITHUB_SHA: sha, GITHUB_REPOSITORY: "takatakca/mimtcaapp",
      COOLIFY_TOKEN: "fake-only", COOLIFY_URL: "https://coolify.invalid", COOLIFY_API_UUID: "fake-api", MAIN: main, CODE: code,
    } });
  }
  const moved = run(old, "200");
  assert.equal(moved.status, 1);
  assert.doesNotMatch(moved.stderr, /requested/);
  for (const code of ["202", "302", "503", "private-body"]) {
    const result = run(sha, code);
    assert.equal(result.status, code === "202" ? 0 : 1);
    assert.equal(result.stderr, "requested\n");
    assert.doesNotMatch(result.stdout, /private-body|fake-only|fake-api/);
  }
});
