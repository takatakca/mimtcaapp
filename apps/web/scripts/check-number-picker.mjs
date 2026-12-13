// Run after export. All browser traffic is intercepted, including the public API.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, sep } from "node:path";

const web = resolve(import.meta.dirname, "..");
const out = resolve(web, "out");
const origin = "https://site.invalid";
const require = createRequire(resolve(web, "../../e2e/package.json"));
const { chromium, expect } = require("@playwright/test");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });

try {
  for (const [path, id, width] of [
    ["/", "numero", 360], ["/en/", "numero", 1280],
    ["/affaires/", "numero-affaires", 1280], ["/en/business/", "numero-affaires", 360],
  ]) {
    const page = await browser.newPage({ viewport: { width, height: 800 }, serviceWorkers: "block", reducedMotion: "reduce" });
    const queries = [];
    const writes = [];
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("**/*", async (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (request.method() !== "GET") {
        writes.push(url.pathname);
        return route.abort();
      }
      if (url.pathname === "/v1/public/numbers/search") {
        queries.push(url.search);
        const headers = { "Access-Control-Allow-Origin": "*" };
        if (url.searchParams.get("areaCode") === "450") {
          return route.fulfill({ status: 400, json: { error: "invalid_request", message: "q is required" }, headers });
        }
        if (url.searchParams.get("areaCode") === "418") {
          return route.fulfill({ status: 429, json: { error: "rate_limited" }, headers });
        }
        if (url.search === "?q=450") {
          return route.fulfill({ json: { areaCodes: ["450"], numbers: [{ e164: "+14505550199" }] }, headers });
        }
        const code = url.searchParams.get("areaCode");
        const payload = {
          areaCodes: [code],
          label: { fr: "Montréal", en: "Montreal" },
          numbers: code === "416" ? [] : [{ e164: "+15145550199", locality: "Montréal", region: "QC" }],
        };
        if (code === "438") payload.fallback = { from: "438", to: "514" };
        return route.fulfill({ json: payload, headers });
      }
      if (url.origin !== origin) return route.abort();
      const file = resolve(out, "." + decodeURIComponent(url.pathname), url.pathname.endsWith("/") ? "index.html" : "");
      if (!file.startsWith(out + sep) || !existsSync(file)) return route.abort();
      return route.fulfill({ path: file });
    });
    await page.addInitScript(() => localStorage.setItem("mimt.promo.v1", new Date().toISOString()));
    await page.goto(origin + path + "#" + id);
    const fr = !path.startsWith("/en");
    await page.getByRole("button", { name: fr ? "Refuser" : "Refuse", exact: true }).click();
    const picker = page.locator("#" + id);
    const input = picker.getByLabel(fr ? "Indicatif régional canadien" : "Canadian area code");
    await expect(input).toHaveAttribute("inputmode", "numeric");
    for (const bad of ["Toronto", "5145550199", "514x", "999", "51"]) {
      await input.fill(bad);
      await input.press("Enter");
      await expect(input).toHaveAttribute("aria-invalid", "true");
    }
    assert.deepEqual(queries, []);
    await input.fill("51");
    await picker.getByRole("button", { name: "514", exact: true }).click();
    await expect(picker.locator(".picker__digits")).toHaveText(fr ? "514 555-0199" : "(514) 555-0199");
    await expect(picker).not.toContainText(/Montr[eé]al|Toronto|Québec/);
    assert.ok(await picker.evaluate((node) => node.scrollWidth <= node.clientWidth));
    await input.fill("438");
    await expect(picker.locator(".picker__status--error")).toBeVisible();
    await expect(picker.locator(".picker__item")).toHaveCount(0);
    await input.fill("416");
    await input.press("Enter");
    await expect(picker.locator(".picker__status")).toContainText(fr ? "Aucun numéro disponible pour le 416" : "No numbers available in 416");
    await expect(picker.locator(".picker__item")).toHaveCount(0);
    await input.fill("450");
    await input.press("Enter");
    await expect(picker.locator(".picker__digits")).toHaveText(fr ? "450 555-0199" : "(450) 555-0199");
    await input.fill("418");
    await input.press("Enter");
    await expect(picker.locator(".picker__status--error")).toContainText(fr ? "Trop de recherches" : "Too many searches");
    await expect(picker.locator(".picker__item")).toHaveCount(0);
    assert.deepEqual(queries, ["?areaCode=514", "?areaCode=438", "?areaCode=416", "?areaCode=450", "?q=450", "?areaCode=418"]);
    assert.deepEqual(writes, []);
    assert.deepEqual(errors, []);
    console.log(`PASS ${path}#${id} (${width}px)`);
    await page.close();
  }
} finally {
  await browser.close();
}
