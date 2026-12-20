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

function hasAttribute(tag, name) {
  return new RegExp("(?:^|\\s)" + name + "(?=\\s|=|/?>)", "i").test(tag);
}

function hiddenOrInert(tag) {
  const style = attribute(tag, "style") ?? "";
  return hasAttribute(tag, "hidden") || hasAttribute(tag, "inert") ||
    attribute(tag, "aria-hidden")?.toLowerCase() === "true" ||
    /\b(?:display\s*:\s*none|visibility\s*:\s*hidden|content-visibility\s*:\s*hidden)\b/i.test(style);
}

function innerText(source, openingTag, closingTag) {
  const start = source.indexOf(openingTag);
  if (start < 0) return "";
  const contentStart = start + openingTag.length;
  const end = source.indexOf(closingTag, contentStart);
  if (end < 0) return "";
  return source.slice(contentStart, end)
    .replace(/<[^>]*>/g, " ")
    .replace(/&(?:nbsp|#160|#xA0);/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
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
  if (skipLinks.length === 1) {
    const link = skipLinks[0];
    if (hiddenOrInert(link)) errors.push("skip link must not be hidden, inert, or aria-hidden");
    const tabIndex = attribute(link, "tabindex");
    if (tabIndex !== null && Number(tabIndex) !== 0) errors.push("skip link must remain in the normal keyboard tab order");
    const label = attribute(link, "aria-label")?.trim() || innerText(source, link, "</a>");
    if (!label) errors.push("skip link must have an accessible name");
  }
  if (mainTargets.length === 1 && hiddenOrInert(mainTargets[0])) {
    errors.push("main content target must not be hidden, inert, or aria-hidden");
  }
  if (skipLinks.length === 1 && mainTargets.length === 1) {
    if (source.indexOf(skipLinks[0]) > source.indexOf(mainTargets[0])) {
      errors.push("skip-to-content link must precede the main content target");
    }
  }
  return errors;
}

function declarations(body) {
  const values = new Map();
  const importantProperties = new Set();
  for (const declaration of body.split(";")) {
    const colon = declaration.indexOf(":");
    if (colon < 0) continue;
    const property = declaration.slice(0, colon).trim().toLowerCase();
    if (!property) continue;
    const value = declaration.slice(colon + 1).trim().toLowerCase();
    const important = /\s*!important\s*$/.test(value);
    if (!important && importantProperties.has(property)) continue;
    if (important) importantProperties.add(property);
    values.set(property, value.replace(/\s*!important\s*$/, "").trim());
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
      const body = source.slice(open + 1, close - 1);
      rules.push({ selectors: header.split(",").map((s) => s.trim()), body, declarations: declarations(body) });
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

function isZeroLength(value) {
  return /^(?:0(?:\.0+)?(?:px|rem|em|pt|%)?)$/i.test(value?.trim() ?? "");
}

function isTransparent(value) {
  if (!value) return false;
  if (/\btransparent\b/i.test(value)) return true;
  if (/rgba\([^)]*,\s*0(?:\.0+)?\s*\)/i.test(value) || /hsla\([^)]*,\s*0(?:\.0+)?\s*\)/i.test(value)) return true;
  if (/\brgba?\([^)]*\/\s*0(?:\.0+)?%?\s*\)/i.test(value)) return true;
  const hexes = value.match(/#[0-9a-f]{4}(?:[0-9a-f]{4})?\b/gi) ?? [];
  return hexes.some((hex) => (hex.length === 5 && hex.endsWith("0")) || (hex.length === 9 && hex.endsWith("00")));
}

function suppressesOutline(values) {
  const outline = values.get("outline") ?? "";
  if (/\bnone\b/i.test(outline) || /^0(?:px|rem|em|pt)?(?:\s|$)/i.test(outline.trim()) || isTransparent(outline)) return true;
  if (isNone(values.get("outline-style")) || isZeroLength(values.get("outline-width"))) return true;
  if (isTransparent(values.get("outline-color"))) return true;
  return false;
}

function hasVisibleOutline(values) {
  const shorthand = values.get("outline") ?? "";
  const width = values.get("outline-width") ?? shorthand;
  const style = values.get("outline-style") ?? shorthand;
  const hasWidth = /(?:^|\s)(?:[1-9]\d*(?:\.\d+)?|\.\d+)(?:px|rem|em|pt)\b/i.test(width);
  const hasStyle = /\b(solid|dashed|dotted|double)\b/i.test(style);
  return hasWidth && hasStyle && !suppressesOutline(values);
}

function reEnablesMotion(values) {
  for (const property of ["animation", "transition"]) {
    const value = values.get(property);
    if (value && !isNone(value)) return true;
  }
  for (const property of ["animation-name", "animation-duration", "animation-delay", "transition-duration", "transition-delay"]) {
    const value = values.get(property);
    if (!value) continue;
    if (property.endsWith("-name") && value !== "none") return true;
    const times = [...value.matchAll(/(\d*\.?\d+)\s*(ms|s)\b/gi)];
    if (times.some((match) => Number(match[1]) > 0)) return true;
  }
  return false;
}

export function accessibilityCssErrors(css) {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, " ");
  const rules = topLevelRules(source);
  const errors = [];

  const focusVisibleRules = rules.filter((rule) => rule.selectors.some((selector) =>
    selector.includes(":focus-visible") && !/:not\(\s*:focus-visible\s*\)/i.test(selector),
  ));
  const globalFocus = focusVisibleRules.find((rule) => rule.selectors.includes(":focus-visible"));
  const outlineOffset = globalFocus?.declarations.get("outline-offset") ?? "";
  const hasPositiveOffset = /(?:^|\s)(?:[1-9]\d*(?:\.\d+)?|\.\d+)(?:px|rem|em|pt)\b/i.test(outlineOffset);

  if (!globalFocus || !hasVisibleOutline(globalFocus.declarations) || !hasPositiveOffset) {
    errors.push("global :focus-visible selector must provide a non-zero visible outline and positive outline-offset");
  }
  if (focusVisibleRules.some((rule) => suppressesOutline(rule.declarations))) {
    errors.push("no :focus-visible rule may suppress the visible keyboard outline");
  }
  const focusOnlySuppressor = rules.some((rule) =>
    rule.selectors.some((selector) =>
      selector.includes(":focus") &&
      !selector.includes(":focus-visible") &&
      !/:not\(\s*:focus-visible\s*\)/i.test(selector),
    ) && suppressesOutline(rule.declarations),
  );
  if (focusOnlySuppressor) {
    errors.push("a :focus rule must not suppress an outline that can also apply to keyboard-visible focus");
  }

  // Both focus selectors match keyboard focus and have the same specificity.
  // Resolve their declarations in source order before checking the final position.
  const skipFocus = declarations(rules
    .filter((rule) => rule.selectors.some((selector) =>
      [".skip-link:focus", ".skip-link:focus-visible"].includes(selector),
    ))
    .map((rule) => rule.body)
    .join(";"));
  const skipTop = Number.parseFloat(skipFocus.get("top") ?? "");
  if (!Number.isFinite(skipTop) || skipTop <= 0 ||
      skipFocus.get("display") === "none" || skipFocus.get("visibility") === "hidden") {
    errors.push("skip link must be moved into view and remain visible when focused");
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
  if (reducedRules.some((rule) => reEnablesMotion(rule.declarations))) {
    errors.push("prefers-reduced-motion: reduce must not re-enable animation or transition in a more specific rule");
  }
  return errors;
}
