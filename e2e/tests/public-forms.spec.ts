// The marketing site is a separate Next export. Never write a test endpoint into apps/web/out.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, join, resolve, sep } from "node:path";
import { expect, test, type BrowserContext } from "@playwright/test";

const web = resolve(import.meta.dirname, "../../apps/web");
const origin = "http://127.0.0.1:4199";
const endpoint = "/__test__/leads";
let build: string;

test.beforeAll(() => {
  test.setTimeout(240_000);
  build = mkdtempSync(join(web, "../web-e2e-"));
  cpSync(web, build, {
    recursive: true,
    filter: (file) => !["node_modules", ".next", "out"].includes(basename(file)) && !basename(file).startsWith(".env"),
  });
  symlinkSync(join(web, "node_modules"), join(build, "node_modules"), "junction");
  const next = createRequire(join(web, "package.json")).resolve("next/dist/bin/next");
  execFileSync(process.execPath, [next, "build"], {
    cwd: build,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1", NEXT_PUBLIC_FORMS_ENDPOINT: endpoint, NEXT_PUBLIC_API_URL: origin },
    stdio: "inherit",
    timeout: 210_000,
  });
});

test.afterAll(() => {
  if (build) rmSync(build, { recursive: true, force: true });
});

test.use({ contextOptions: { serviceWorkers: "block", reducedMotion: "reduce" } });

async function serveExport(context: BrowserContext, payloads: unknown[]) {
  // No network pass-through. Even a production URL in the bundle cannot send a lead.
  await context.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin !== origin) return route.abort();
    if (req.method() === "POST" && url.pathname === endpoint) {
      payloads.push(req.postDataJSON());
      if (payloads.length === 1) return route.fulfill({ status: 503, json: { ok: false } });
      if (payloads.length === 2) return route.fulfill({ status: 200, contentType: "text/html", body: "<html>Oops</html>" });
      return route.fulfill({ status: 200, json: { ok: true } });
    }
    const out = join(build, "out");
    const file = resolve(out, "." + decodeURIComponent(url.pathname), url.pathname.endsWith("/") ? "index.html" : "");
    if (req.method() !== "GET" || !file.startsWith(out + sep) || !existsSync(file)) return route.abort();
    return route.fulfill({ path: file });
  });
}

const forms = [
  { kind: "waitlist", fr: "/#liste-attente", en: "/en/#waitlist" },
  { kind: "demo", fr: "/affaires/#demo", en: "/en/business/#demo" },
  { kind: "contact", fr: "/contact/#ecrire", en: "/en/contact/#ecrire" },
] as const;

for (const lang of ["fr", "en"] as const) {
  for (const width of [390, 1366]) {
    for (const { kind, [lang]: path } of forms) {
      test(`public ${kind} ${lang} ${width}px`, async ({ page, context }) => {
        const payloads: unknown[] = [];
        await serveExport(context, payloads);
        await page.setViewportSize({ width, height: 844 });
        await page.addInitScript(() => localStorage.setItem("mimt.promo.v1", new Date().toISOString()));
        await page.goto(origin + path);
        const fr = lang === "fr";
        const banner = page.getByRole("dialog", { name: fr ? "Témoins publicitaires" : "Advertising cookies" });
        await banner.getByRole("button", { name: fr ? "Refuser" : "Refuse" }).click();
        await expect(banner).toBeHidden();
        const target = new URL(origin + path);
        const form = page.locator(`${target.hash} form.lead-form--${kind}`);
        const email = form.getByRole("textbox", { name: fr ? /^Courriel/ : /^Email/ });
        const marketing = form.locator('[name="marketing"]');
        const submit = form.locator('[type="submit"]');
        const status = form.getByRole("status");
        await expect(form).toBeVisible();
        await expect(marketing).not.toBeChecked();
        await expect(form.locator(".form-note a")).toHaveAttribute("href", fr ? "/confidentialite/" : "/en/privacy/");
        await submit.click();
        await expect(form.locator(":invalid").first()).toBeVisible();
        await email.fill("invalid");
        await expect(email).toHaveJSProperty("type", "email");
        await expect(email).toHaveJSProperty("required", true);
        expect(await email.evaluate((el: HTMLInputElement) => el.validity.typeMismatch)).toBe(true);
        await email.fill("qa@example.invalid");
        const fields: Record<string, string> = { email: "qa@example.invalid" };
        if (kind === "waitlist") {
          await form.locator('[name="interest"]').selectOption("business");
          fields.interest = "business";
        } else {
          await form.locator('[name="name"]').fill("  Test  ");
          await form.locator('[name="message"]').fill("  Démo & test  ");
          Object.assign(fields, { name: "Test", message: "Démo & test" });
          if (kind === "demo") {
            await form.locator('[name="company"]').fill("Entreprise test");
            const lines = form.locator('[name="lines"]');
            await lines.fill("0");
            await submit.click();
            expect(await lines.evaluate((el: HTMLInputElement) => el.validity.rangeUnderflow)).toBe(true);
            await lines.fill("3");
            Object.assign(fields, { company: "Entreprise test", lines: "3" });
          } else {
            await form.locator('[name="topic"]').selectOption("privacy");
            fields.topic = "privacy";
          }
        }
        expect(payloads).toHaveLength(0);
        await submit.click();
        await expect(status).toHaveClass(/form-status--error/);
        await expect(email).toHaveValue("qa@example.invalid");
        expect(payloads).toHaveLength(1);
        expect(payloads[0]).toMatchObject({
          form: kind, locale: fr ? "fr-CA" : "en-CA", fields,
          page: target.pathname, consents: { marketing: false },
        });
        await submit.click();
        await expect.poll(() => payloads.length).toBe(2);
        await expect(form).toHaveAttribute("aria-busy", "false");
        await expect(status).toHaveClass(/form-status--error/);
        await expect(email).toHaveValue("qa@example.invalid");
        await marketing.check();
        await submit.click();
        await expect(status).toHaveClass(/form-status--ok/);
        expect(payloads).toHaveLength(3);
        expect(payloads[2]).toMatchObject({ fields, consents: { marketing: true } });
        await expect(email).toHaveValue("");
        await expect(marketing).not.toBeChecked();
      });
    }
  }
}

test.describe("No JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  for (const lang of ["fr", "en"] as const) {
    test(`no personal data in URLs before hydration (${lang})`, async ({ page, context }) => {
      const payloads: unknown[] = [];
      await serveExport(context, payloads);
      const routes = [...forms, { kind: "affiliate", fr: "/affilies/#demande", en: "/en/affiliates/#demande" }];
      for (const entry of routes) {
        const url = new URL(origin + entry[lang]);
        await page.goto(url.href);
        const form = page.locator(`${url.hash} form.lead-form--${entry.kind}`);
        await expect(form).toHaveAttribute("method", /post/i);
        await expect(form.locator('[type="submit"]')).toBeDisabled();
        expect(await form.locator("noscript").textContent()).toMatch(/JavaScript/);
        const email = form.locator('[name="email"]');
        await email.fill("qa@example.invalid");
        await email.press("Enter");
        await expect(page).toHaveURL(url.href);
      }
      expect(payloads).toHaveLength(0);
    });
  }
});

for (const lang of ["fr", "en"] as const) {
  test(`public number search ${lang} — one request per choice, no stale results or holds`, async ({ page, context }) => {
    const searches: string[] = [];
    const writes: string[] = [];
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (r.method() !== "GET" && r.url().includes("/v1/public/numbers/")) writes.push(r.method());
    });
    await serveExport(context, []);
    await context.route("**/v1/public/numbers/search?*", async (route) => {
      const q = new URL(route.request().url()).searchParams.get("q")!;
      searches.push(q);
      if (q === "438") return route.fulfill({ status: 200, contentType: "text/html", body: "Unavailable" });
      return route.fulfill({ json: {
        label: { fr: "Montréal", en: "Montreal" }, areaCodes: [q],
        numbers: [{ e164: "+15145550199", locality: "Montreal", region: "QC" }],
      } });
    });
    const fr = lang === "fr";
    await page.addInitScript(() => localStorage.setItem("mimt.promo.v1", new Date().toISOString()));
    await page.goto(origin + (fr ? "/#numero" : "/en/#numero"));
    await page.getByRole("button", { name: fr ? "Refuser" : "Refuse", exact: true }).click();
    const picker = page.locator("#numero");
    const input = picker.locator("input");
    await picker.getByRole("button", { name: "514", exact: true }).click();
    await expect(picker.locator(".picker__item")).toHaveCount(1);
    await page.waitForTimeout(450); // past the 350 ms typing debounce
    expect(searches).toEqual(["514"]);
    await input.fill("");
    await expect(picker.locator(".picker__item")).toHaveCount(0);
    await input.fill("438");
    await input.press("Enter");
    await expect(picker.locator(".picker__status--error")).toBeVisible();
    await page.waitForTimeout(450);
    expect(searches).toEqual(["514", "438"]);
    expect(writes).toEqual([]);
    expect(errors).toEqual([]);
  });
}

for (const lang of ["fr", "en"] as const) {
  test(`mobile installation and browser rewards ${lang}`, async ({ page, context }) => {
    const payloads: unknown[] = [];
    const fr = lang === "fr";
    await serveExport(context, payloads);
    await page.setViewportSize({ width: 390, height: 664 });
    await page.addInitScript(() => localStorage.setItem("mimt.promo.v1", new Date().toISOString()));
    await page.goto(origin + (fr ? "/recompenses/" : "/en/rewards/"));
    await page.getByRole("button", { name: fr ? "Refuser" : "Refuse", exact: true }).click();
    await expect(page.locator("h1")).toContainText(/1[\s,]200 points/);
    await expect(page.locator(".missions")).not.toContainText(/Installez l'app mobile|Install the mobile app/);
    await page.locator(".nav-mobile summary").click();
    const open = page.locator("a[data-download]");
    await expect(open).toHaveAttribute("href", fr ? "/app-web/" : "/en/web-app/");
    await open.click();
    const modal = page.locator(".dl-modal");
    await expect(modal).toBeVisible();
    await expect(modal.locator(".dl-modal__cta")).toHaveAttribute("href", "https://app.mimt.ca");
    await expect(modal.locator(".store-badge, [aria-disabled=true]")).toHaveCount(0);
    await expect(modal.locator(".dl-waitlist form")).toBeVisible();
    await expect(modal.locator(".dl-modal__close")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();
    await expect(open).toBeFocused();
    expect(payloads).toHaveLength(0);
  });
}
