import assert from "node:assert/strict";
import { test } from "node:test";
import { accessibilityCssErrors, accessibilityHtmlErrors } from "../scripts/accessibility-contract.mjs";

const validHtml = `
  <a class="skip-link" href="#contenu">Skip to content</a>
  <header><nav>Navigation</nav></header>
  <main id="contenu" tabindex="-1"><h1>MIMT</h1></main>
`;

const validCss = `
  :focus-visible { outline: 3px solid var(--cyan); outline-offset: 3px; }
  .skip-link:focus { top: 12px; }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { transition: none !important; animation: none !important; }
  }
`;

test("accepts the real skip-link/main and global focus/reduced-motion contract", () => {
  assert.deepEqual(accessibilityHtmlErrors(validHtml), []);
  assert.deepEqual(accessibilityCssErrors(validCss), []);
});

test("rejects decoy skip-link class and a separate anchor with the right href", () => {
  const html = `
    <div class="skip-link">Skip to content</div>
    <a href="#contenu">unrelated link</a>
    <main id="contenu" tabindex="-1">MIMT</main>
  `;
  assert.ok(accessibilityHtmlErrors(html).some((error) => error.includes("real <a.skip-link")));
});

test("rejects main id and tabindex when they are split across different elements", () => {
  const html = `
    <a class="skip-link" href="#contenu">Skip to content</a>
    <main id="contenu">MIMT</main>
    <div tabindex="-1">not the main target</div>
  `;
  assert.ok(accessibilityHtmlErrors(html).some((error) => error.includes("<main id=")));
});

test("rejects duplicate main-content ids", () => {
  const html = `
    <a class="skip-link" href="#contenu">Skip to content</a>
    <main id="contenu" tabindex="-1">MIMT</main>
    <section id="contenu">duplicate</section>
  `;
  assert.ok(accessibilityHtmlErrors(html).some((error) => error.includes("exactly one element with id")));
});

test("rejects component-only focus styles and an invisible global outline", () => {
  const componentOnly = `
    .card:focus-visible { outline: 3px solid red; outline-offset: 3px; }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition: none !important; animation: none !important; }
    }
  `;
  const invisible = validCss.replace("outline: 3px solid var(--cyan)", "outline: none");
  assert.ok(accessibilityCssErrors(componentOnly).some((error) => error.includes("global :focus-visible")));
  assert.ok(accessibilityCssErrors(invisible).some((error) => error.includes("global :focus-visible")));
});

test("rejects reduced-motion declarations scoped to one component or missing transitions", () => {
  const scoped = `
    :focus-visible { outline: 3px solid var(--cyan); outline-offset: 3px; }
    @media (prefers-reduced-motion: reduce) {
      .animated { transition: none !important; animation: none !important; }
    }
  `;
  const incomplete = `
    :focus-visible { outline: 3px solid var(--cyan); outline-offset: 3px; }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation: none !important; }
    }
  `;
  assert.ok(accessibilityCssErrors(scoped).some((error) => error.includes("prefers-reduced-motion")));
  assert.ok(accessibilityCssErrors(incomplete).some((error) => error.includes("prefers-reduced-motion")));
});

test("rejects a focus outline that exists only inside a conditional media block", () => {
  const conditionalOnly = [
    "@media print {",
    "  :focus-visible { outline: 3px solid var(--cyan); outline-offset: 3px; }",
    "}",
    "@media (prefers-reduced-motion: reduce) {",
    "  *, *::before, *::after { transition: none !important; animation: none !important; }",
    "}",
  ].join("\n");
  assert.ok(accessibilityCssErrors(conditionalOnly).some((error) => error.includes("global :focus-visible")));
});

test("accepts minifier-normalized universal pseudo-element selectors", () => {
  const minified = ":focus-visible{outline:3px solid var(--cyan);outline-offset:3px}.skip-link:focus{top:12px}@media(prefers-reduced-motion:reduce){*,::before,::after{transition:none!important;animation:none!important}}";
  assert.deepEqual(accessibilityCssErrors(minified), []);
});


test("rejects hidden, inert, keyboard-removed, and unnamed skip links", () => {
  const hidden = validHtml.replace('href="#contenu"', 'href="#contenu" aria-hidden="true"');
  const removed = validHtml.replace('href="#contenu"', 'href="#contenu" tabindex="-1"');
  const unnamed = validHtml.replace(">Skip to content</a>", "></a>");
  assert.ok(accessibilityHtmlErrors(hidden).some((error) => error.includes("hidden, inert, or aria-hidden")));
  assert.ok(accessibilityHtmlErrors(removed).some((error) => error.includes("normal keyboard tab order")));
  assert.ok(accessibilityHtmlErrors(unnamed).some((error) => error.includes("accessible name")));
});

test("rejects a hidden main target", () => {
  const html = validHtml.replace('<main id="contenu" tabindex="-1"', '<main id="contenu" tabindex="-1" aria-hidden="true"');
  assert.ok(accessibilityHtmlErrors(html).some((error) => error.includes("main content target must not be hidden")));
});

test("rejects later or more-specific focus-visible rules that remove the outline", () => {
  const later = validCss.replace("  .skip-link:focus", "  :focus-visible { outline: none; }\n  .skip-link:focus");
  const specific = validCss.replace("  .skip-link:focus", "  button:focus-visible { outline: 0; }\n  .skip-link:focus");
  assert.ok(accessibilityCssErrors(later).some((error) => error.includes("no :focus-visible rule may suppress")));
  assert.ok(accessibilityCssErrors(specific).some((error) => error.includes("no :focus-visible rule may suppress")));
});

test("rejects transparent focus indicators and broad focus-only outline suppression", () => {
  const transparent = validCss.replace("var(--cyan)", "transparent");
  const mainFocus = validCss + "\nmain:focus { outline: none; }";
  const scopedMouseOnly = validCss + "\nmain:focus:not(:focus-visible) { outline: none; }";
  assert.ok(accessibilityCssErrors(transparent).some((error) => error.includes("global :focus-visible")));
  assert.ok(accessibilityCssErrors(mainFocus).some((error) => error.includes("a :focus rule must not suppress")));
  assert.deepEqual(accessibilityCssErrors(scopedMouseOnly), []);
});

test("rejects a skip link that remains off-screen when focused", () => {
  const offscreen = validCss.replace("top: 12px", "top: -60px");
  assert.ok(accessibilityCssErrors(offscreen).some((error) => error.includes("moved into view")));
});

test("rejects motion re-enabled by a more-specific reduced-motion rule", () => {
  const reenabled = validCss.replace("  }\n", "    .animated { animation: pulse 1s; }\n  }\n");
  assert.ok(accessibilityCssErrors(reenabled).some((error) => error.includes("must not re-enable animation")));
});


test("rejects an outline removed even when a box-shadow is present", () => {
  const shadowOnly = validCss + "\n.card:focus-visible { outline: none; box-shadow: 0 0 0 3px cyan; }";
  assert.ok(accessibilityCssErrors(shadowOnly).some((error) => error.includes("no :focus-visible rule may suppress")));
});


test("rejects a real-looking skip link pointing elsewhere while a separate anchor targets main", () => {
  const html = validHtml.replace(
    '<a class="skip-link" href="#contenu">Skip to content</a>',
    '<a class="skip-link" href="/elsewhere">Skip to content</a>\n<a href="#contenu">Another link</a>',
  );
  assert.ok(accessibilityHtmlErrors(html).some((error) => error.includes("real <a.skip-link")));
});

test("rejects a later rule that moves the focused skip link out of view or hides it", () => {
  const moved = validCss + "\n.skip-link:focus-visible { top: -60px; }";
  const hidden = validCss + "\n.skip-link:focus { visibility: hidden; }";
  for (const css of [moved, hidden]) {
    assert.ok(accessibilityCssErrors(css).some((error) => error.includes("moved into view")));
  }
});

test("uses the effective skip-link focus declarations across rules", () => {
  const split = validCss.replace(
    ".skip-link:focus { top: 12px; }",
    ".skip-link:focus { color: white; } .skip-link:focus-visible { top: 12px; }",
  );
  const important = validCss.replace("top: 12px", "top: 12px !important") +
    "\n.skip-link:focus-visible { top: -60px; }";
  assert.deepEqual(accessibilityCssErrors(split), []);
  assert.deepEqual(accessibilityCssErrors(important), []);
});
