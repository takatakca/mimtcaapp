import type { IvrMenu } from "@mimt/shared";

export interface IvrTreeNode {
  menu: IvrMenu;
  /** Key that leads here from the parent (absent on roots). */
  digit?: string;
  /** True when this menu already appears higher on the same branch (the branch stops here). */
  cycle?: boolean;
  children: IvrTreeNode[];
}

/** Menus nobody else points to via a key, in list order. If every menu is part of a loop, all of them are roots. */
export function ivrRoots(menus: readonly IvrMenu[]): IvrMenu[] {
  const pointedTo = new Set<string>();
  for (const m of menus) for (const o of m.options) if (o.target.type === "ivr" && o.target.ivrMenuId !== m.id) pointedTo.add(o.target.ivrMenuId);
  const roots = menus.filter((m) => !pointedTo.has(m.id));
  return roots.length ? roots : [...menus];
}

/** Sub-menu tree through "ivr" keys. Depth-limited, and a menu already on the branch is shown once, marked as a cycle. */
export function buildIvrTree(menus: readonly IvrMenu[], maxDepth = 8): IvrTreeNode[] {
  const byId = new Map(menus.map((m) => [m.id, m]));
  const walk = (menu: IvrMenu, digit: string | undefined, path: readonly string[]): IvrTreeNode => {
    const node: IvrTreeNode = { menu, children: [], ...(digit !== undefined ? { digit } : {}) };
    if (path.includes(menu.id)) return { ...node, cycle: true };
    if (path.length >= maxDepth) return node;
    for (const o of menu.options) {
      if (o.target.type !== "ivr") continue;
      const child = byId.get(o.target.ivrMenuId);
      if (child) node.children.push(walk(child, o.digit, [...path, menu.id]));
    }
    return node;
  };
  return ivrRoots(menus).map((m) => walk(m, undefined, []));
}
