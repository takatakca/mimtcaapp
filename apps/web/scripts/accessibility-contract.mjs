// Fail-closed accessibility contract checks for the exported MIMT website.
function attribute(tag, name) {
  const pattern = "(?:^|\\s)" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))";
  const match = tag.match(new RegExp(pattern, "i"));
  return match ? (match[1] ?? match[2] ?? match[3] ?? "") : null;
}

function cleanHtml(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");
}

export function accessibilityHtmlErrors(html) {
  const source = cleanHtml(html);
  const tags = source.match(/<[a-z][^>]*>/gi) ?? [];
  const anchors = tags.filter((tag) => /^<a\b/i.test(tag));
  const skipLinks = anchors.filter((tag) => {
    const classes = (attribute(tag, "class") ?? "").split(/\s+/);
    return classes.includes("skip-link") && attribute(tag, "href") === "#contenu";
  });
  const mainTargets = tags.filter((tag) =>
    /^<main\b/i.test(tag) && attribute(tag, "id") === "contenu" && attribute(tag, "tabindex") === "-1",
  );
  const contentIds = tags.filter((tag) => attribute(tag, "id") === "contenu");
  const errors = [];

  if (skipLinks.length !== 1) errors.push("expected exactly one real <a.skip-link href=\"#contenu\"> element");
  if (mainTargets.length !== 1) errors.push("expected exactly one <main id=\"contenu\" tabindex=\"-1\"> element");
  if (contentIds.length !== 1) errors.push("expected exactly one element with id=\"contenu\"");
  if (skipLinks.length === 1 && mainTargets.length === 1) {
    if (source.indexOf(skipLinks[0]) > source.indexOf(mainTargets[0])) {
      errors.push("skip-to-content link must precede the main content target");
    }
  }
  return errors;
}

function declarations(body) {
  const values = new Map();
  for (const declaration of body.split(";")) {
    const colon = declaration.indexOf(":");
    if (colon < 0) continue;
    const property = declaration.slice(0, colon).trim().toLowerCase();
    const value = declaration.slice(colon + 1).trim().toLowerCase();
    if (property) values.set(property, value.replace(/\s*!important\s*$/, "").trim());
  }
  return values;
}

function rulesIn(source) {
  const rules = [];
  const pattern = /([^{}]+)\{([^{}]*)\}/g;
  for (const match of source.matchAll(pattern)) {
    const selectorText = match[1].replace(/^}\s*/, "").trim();
    if (selectorText.startsWith("@")) continue;
    rules.push({ selectors: selectorText.split(",").map((s) => s.trim()), declarations: declarations(match[2]) });
  }
  return rules;
}

function topLevelRules(source) {
  const rules = [];
  let cursor = 0;
  while (cursor < source.length) {
    while (cursor < source.length && /[\s;]/.test(source[cursor])) cursor++;
    if (cursor >= source.length) break;
    const open = source.indexOf("{", cursor);
    if (open < 0) break;
    const header = source.slice(cursor, open).trim();
    let depth = 1;
    let close = open + 1;
    for (; close < source.length && depth > 0; close++) {
      if (source[close] === "{") depth++;
      else if (source[close] === "}") depth--;
    }
    if (depth !== 0) break;
    if (header && !header.startsWith("@")) {
      rules.push({ selectors: header.split(",").map((s) => s.trim()), declarations: declarations(source.slice(open + 1, close - 1)) });
    }
    cursor = close;
  }
  return rules;
}

function mediaContents(css, mediaPattern) {
  const contents = [];
  const pattern = /@media\s*\([^{}]*\)\s*\{/gi;
  for (const match of css.matchAll(pattern)) {
    if (!mediaPattern.test(match[0])) continue;
    const open = match.index + match[0].lastIndexOf("{");
    let depth = 1;
    for (let i = open + 1; i < css.length; i++) {
      if (css[i] === "{") depth++;
      else if (css[i] === "}") depth--;
      if (depth === 0) {
        contents.push(css.slice(open + 1, i));
        break;
      }
    }
  }
  return contents;
}

function isNone(value) {
  return value?.replace(/\s*!important\s*$/, "").trim() === "none";
}

export function accessibilityCssErrors(css) {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, " ");
  const rules = topLevelRules(source);
  const errors = [];
  const focus = rules.find((rule) => rule.selectors.includes(":focus-visible"));
  const outline = focus?.declarations.get("outline") ?? "";
  const outlineOffset = focus?.declarations.get("outline-offset") ?? "";
  const hasVisibleOutline =
    /(?:[1-9]\d*(?:\.\d+)?|\.\d+)px/.test(outline) &&
    /\b(solid|dashed|dotted|double)\b/.test(outline) &&
    !/\bnone\b/.test(outline) &&
    /(?:[1-9]\d*(?:\.\d+)?|\.\d+)px/.test(outlineOffset);

  if (!focus || !hasVisibleOutline) {
    errors.push("global :focus-visible selector must provide a non-zero visible outline and positive outline-offset");
  }

  const reducedMotion = mediaContents(source, /prefers-reduced-motion\s*:\s*reduce/i);
  const reducedRules = reducedMotion.flatMap(rulesIn);
  const universal = reducedRules.find((rule) => {
    const selectors = rule.selectors;
    const before = selectors.some((selector) => ["*::before", "::before", ":before"].includes(selector));
    const after = selectors.some((selector) => ["*::after", "::after", ":after"].includes(selector));
    return selectors.includes("*") && before && after;
  });
  if (!universal || !isNone(universal.declarations.get("animation")) || !isNone(universal.declarations.get("transition"))) {
    errors.push("prefers-reduced-motion: reduce must disable animation and transition on *, *::before and *::after together");
  }
  return errors;
}
