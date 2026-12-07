import type { IvrMenu } from "@mimt/shared";
import { describe, expect, it } from "vitest";
import { buildIvrTree, ivrRoots } from "./ivrTree";

const m = (id: string, ...to: Array<[string, string]>): IvrMenu => ({
  id,
  businessId: "b",
  name: id,
  greeting: { fr: "x", en: "x" },
  greetingRecordingUrl: null,
  options: to.map(([digit, target]) => ({ digit, target: { type: "ivr", ivrMenuId: target } })),
  timeoutS: 6,
  maxRetries: 2,
  timeoutTarget: null,
  invalidTarget: null,
  createdAt: "2026-01-01T00:00:00Z",
});

describe("IVR tree", () => {
  it("nests sub-menus under their parent key; unreferenced menus are the roots", () => {
    const menus = [m("root", ["1", "fr"], ["2", "en"]), m("fr", ["1", "fr-ventes"]), m("en"), m("fr-ventes")];
    expect(ivrRoots(menus).map((x) => x.id)).toEqual(["root"]);
    const [tree] = buildIvrTree(menus);
    expect(tree!.children.map((c) => `${c.digit}:${c.menu.id}`)).toEqual(["1:fr", "2:en"]);
    expect(tree!.children[0]!.children[0]!.menu.id).toBe("fr-ventes");
  });

  it("stops a loop on the branch and marks it; a fully circular set still shows every menu", () => {
    const [tree] = buildIvrTree([m("a", ["1", "b"]), m("b", ["1", "a"])]);
    expect(tree!.menu.id).toBe("a");
    expect(tree!.children[0]!.children[0]).toMatchObject({ cycle: true });
    expect(buildIvrTree([m("a", ["1", "b"]), m("b", ["1", "a"])])).toHaveLength(2);
  });

  it("ignores keys to menus that no longer exist and is depth-limited", () => {
    expect(buildIvrTree([m("a", ["1", "gone"])])[0]!.children).toEqual([]);
    const chain = Array.from({ length: 12 }, (_, i) => m(`m${i}`, ...(i < 11 ? ([["1", `m${i + 1}`]] as Array<[string, string]>) : [])));
    let depth = 0;
    for (let n = buildIvrTree(chain, 4)[0]; n; n = n.children[0]!) {
      depth++;
      if (!n.children.length) break;
    }
    expect(depth).toBeLessThanOrEqual(5);
  });
});
