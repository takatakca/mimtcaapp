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
  const minified = ":focus-visible{outline:3px solid var(--cyan);outline-offset:3px}@media(prefers-reduced-motion:reduce){*,::before,::after{transition:none!important;animation:none!important}}";
  assert.deepEqual(accessibilityCssErrors(minified), []);
});
