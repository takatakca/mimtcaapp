// The proof map (docs/MIMT-BESOINAVOCAT-PROOF-MAP.md) names the tests behind each real-call proof. It must not rot:
// every test file it names exists, and it never claims a real call happened.
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const DOC = new URL("../../../docs/MIMT-BESOINAVOCAT-PROOF-MAP.md", import.meta.url);
const TESTS = new URL("./", import.meta.url);

describe("proof map: simulated vs real", () => {
  const doc = readFileSync(DOC, "utf8");
  it("names six proofs and every test file it cites exists", () => {
    const rows = doc.split("\n").filter((l) => /^\| [1-6] \|/.test(l));
    expect(rows).toHaveLength(6);
    const files = [...new Set([...doc.matchAll(/`([A-Za-z0-9]+\.test\.ts)`/g)].map((m) => m[1]!))];
    expect(files.length).toBeGreaterThanOrEqual(10);
    for (const f of files) expect(existsSync(new URL(f, TESTS)), f).toBe(true);
  });
  it("states that no real call happened and never shows a validated-live claim", () => {
    expect(doc).toMatch(/Aucun appel réel n'a eu lieu/);
    for (const line of doc.split("\n").filter((l) => l.includes("LIVE VALIDÉ"))) expect(line).toMatch(/Ne jamais afficher/);
  });
});
