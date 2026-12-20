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
      const query = new URL(route.request().url()).searchParams;
      expect([...query.keys()]).toEqual(["areaCode"]);
      const q = query.get("areaCode")!;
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
    await expect(input).toHaveAttribute("inputmode", "numeric");
    await expect(input).toHaveAccessibleName(fr ? "Indicatif régional canadien" : "Canadian area code");
    const chips = await picker.locator(".picker__chips button").allTextContents();
    expect(chips.length).toBeGreaterThan(0);
    expect(chips.every(c => /^[2-9][0-9]{2}$/.test(c))).toBe(true);
    for (const bad of ["51", "Toronto", "5145", "911", "51x"]) {
      await input.fill(bad);
      await input.press("Enter");
      await expect(picker.locator(".picker__status--error")).toBeVisible();
      await expect(picker.locator(".picker__item")).toHaveCount(0);
    }
    await page.waitForTimeout(450);
    expect(searches).toEqual([]);
    await input.fill("");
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
    // A delayed/mislabeled backend result for 450 carries only a 514. It must not be offered.
    await input.fill("450");
    await expect.poll(() => searches).toEqual(["514", "438", "450"]);
    await expect(picker.locator(".picker__status--error")).toBeVisible();
    await expect(picker.locator(".picker__item")).toHaveCount(0);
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

for (const lang of ["fr", "en"] as const) {
  const fr = lang === "fr";
  for (const code of ["lock", "premium", "business", "business_pro"] as const) {
    test(`paid plan card ${lang} ${code} — picker and handoff match the chosen plan`, async ({ page, context }) => {
      // Static export and in-memory responses only. Never follow the handoff or contact an API.
      await serveExport(context, []);
      const e164 = "+15145550199";
      await context.route(origin + "/v1/public/numbers/search?*", (route) => route.fulfill({
        json: { areaCodes: ["514"], numbers: [{ e164 }] },
      }));
      await context.route(origin + "/v1/public/numbers/holds", (route) => route.fulfill({
        status: 201, json: {
          id: "a1234567-1234-4abc-8def-123456789abc", token: "A".repeat(32), e164,
          status: "held", expiresAt: new Date(Date.now() + 600_000).toISOString(),
        },
      }));
      await page.addInitScript(() => {
        localStorage.setItem("mimt.promo.v1", new Date().toISOString());
        localStorage.setItem("mimt-ads-consent", "denied");
      });
      await page.goto(origin + (fr ? "/forfaits/" : "/en/plans/"));
      const card = page.locator(`article[aria-labelledby="plan-${code}"]`);
      const label = `${await card.locator("h3").innerText()} · ${await card.locator(".plan__price").textContent()}`;
      await card.locator(".plan__cta").click();

      const business = code.startsWith("business");
      const path = business ? (fr ? "/affaires/" : "/en/business/") : (fr ? "/" : "/en/");
      await expect(page).toHaveURL(`${origin}${path}?plan=${code}#numero`);
      const picker = page.locator(business ? "#numero-affaires" : "#numero");
      await expect(picker.getByRole("status")).toContainText(label);
      await picker.getByRole("button", { name: "514", exact: true }).click();
      await picker.locator(".picker__item").click();
      await expect(picker.locator(".picker__includes strong")).toHaveText(label);
      await expect(picker.locator(".picker__biz")).toHaveCount(business ? 1 : 0);
      if (business) {
        await picker.locator("#numero-affaires-biz").fill("Démo & Co");
        await picker.locator("#numero-affaires-type").selectOption("retail");
      }
      const link = new URL((await picker.locator(".picker__go").getAttribute("href"))!);
      expect(link.search).toBe("");
      const params = new URLSearchParams(link.hash.slice(1));
      expect(params.get("plan")).toBe(code);
      expect(params.get("biz")).toBe(business ? "Démo & Co" : null);
      expect(params.get("type")).toBe(business ? "retail" : null);
    });
  }

  test(`replacement ${lang} — preserve the original choice on conflict and verify it before handoff`, async ({ page, context }) => {
    await serveExport(context, []);
    const root = origin + "/v1/public/numbers/";
    const a = "+15145550101", b = "+14385550102";
    const first = { id: "a1234567-1234-4abc-8def-123456789abc", e164: a, status: "held", expiresAt: new Date(Date.now() + 590_000).toISOString() };
    const second = { ...first, id: "b1234567-1234-4abc-8def-123456789abc", e164: b };
    let attempts = 0;
    const calls: string[] = [];
    await context.route(root + "search?*", (route) => {
      const code = new URL(route.request().url()).searchParams.get("areaCode");
      return route.fulfill({ json: { areaCodes: [code], numbers: [{ e164: code === "514" ? a : b }] } });
    });
    await context.route(root + "holds", (route) => {
      const e164 = route.request().postDataJSON().e164;
      calls.push("pick " + e164);
      if (e164 === b && ++attempts === 1) return route.fulfill({ status: 409, json: { error: "number_held" } });
      return route.fulfill({ status: 201, json: e164 === a ? { ...first, token: "A".repeat(32) } : { ...second, token: "B".repeat(32) } });
    });
    let reads = 0;
    await context.route(root + "holds/*", (route) => {
      const req = route.request();
      calls.push(req.method());
      if (req.method() !== "GET" || req.url() !== root + "holds/" + first.id || req.headers()["x-hold-token"] !== "A".repeat(32)) {
        return route.fulfill({ status: 400, json: {} });
      }
      reads++;
      if (reads === 1) return route.fulfill({ status: 503, json: {} });
      if (reads === 2) return route.fulfill({ json: second });
      if (reads === 4) return route.fulfill({ json: { ...first, status: "expired" } });
      return route.fulfill({ json: first });
    });
    await page.addInitScript(() => {
      localStorage.setItem("mimt.promo.v1", new Date().toISOString());
      localStorage.setItem("mimt-ads-consent", "denied");
    });
    await page.goto(origin + (fr ? "/?plan=premium#numero" : "/en/?plan=premium#numero"));
    const picker = page.locator("#numero");
    const change = picker.getByRole("button", { name: fr ? "Choisir un autre numéro" : "Pick another number", exact: true });
    const resume = picker.getByRole("button", { name: fr ? /^Revenir au / : /^Return to / });
    const go = picker.locator(".picker__go");
    const choose = async (area: string) => {
      await picker.getByRole("button", { name: area, exact: true }).click();
      await picker.locator(".picker__item").click();
    };
    await expect(picker.getByRole("status")).toContainText("Premium");
    await choose("514");
    const linkA = `https://app.mimt.ca/numero#hold=${first.id}&t=${"A".repeat(32)}&plan=premium`;
    await expect(go).toHaveAttribute("href", linkA);
    await change.click();
    await choose("438");
    await expect(picker.locator(".picker__status--error")).toContainText(fr ? "pris" : "taken");
    for (let i = 0; i < 2; i++) {
      await resume.click();
      await expect(picker.locator(".picker__status--error")).toContainText(fr ? "Impossible" : "Could not");
      await expect(go).toHaveCount(0);
    }
    await resume.click();
    await expect(go).toHaveAttribute("href", linkA);
    await change.click();
    await resume.click();
    await expect(picker.locator(".picker__status--error")).toContainText(fr ? "plus disponible" : "no longer available");
    await expect(resume).toHaveCount(0);
    await expect(go).toHaveCount(0);
    await choose("514");
    await change.click();
    await choose("438");
    await expect(go).toHaveAttribute("href", `https://app.mimt.ca/numero#hold=${second.id}&t=${"B".repeat(32)}&plan=premium`);
    expect(calls).toEqual(["pick " + a, "pick " + b, "GET", "GET", "GET", "GET", "pick " + a, "pick " + b]);
  });

  test(`number hold ${lang} — reject proxy errors, unusable holds and duplicate submissions`, async ({ page, context }) => {
    await serveExport(context, []);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const e164 = "+15145550199";
    const id = "a1234567-1234-4abc-8def-123456789abc";
    const token = "A".repeat(32);
    const created = { id, token, e164, status: "held", expiresAt: new Date(Date.now() + 600_000).toISOString() };
    const failures = [
      { status: 503, contentType: "text/html", body: "Service unavailable" },
      { status: 200, contentType: "text/html", body: "Bad gateway" },
      { status: 201, json: { ...created, e164: "+14385550199" } },
      { status: 201, json: { ...created, token: null } },
      { status: 201, json: { ...created, expiresAt: "2020-01-01T00:00:00Z" } },
    ];
    const requests: unknown[] = [];
    let finish!: () => void;
    const pending = new Promise<void>((resolve) => { finish = resolve; });
    await context.route(origin + "/v1/public/numbers/search?*", (route) => route.fulfill({ json: {
      label: { fr: "Montréal", en: "Montreal" }, areaCodes: ["514"], numbers: [{ e164, locality: null, region: "QC" }],
    } }));
    await context.route(origin + "/v1/public/numbers/holds", async (route) => {
      requests.push(route.request().postDataJSON());
      const failure = failures[requests.length - 1];
      if (failure) return route.fulfill(failure);
      await pending;
      return route.fulfill({ status: 201, json: created });
    });
    await page.addInitScript(() => localStorage.setItem("mimt.promo.v1", new Date().toISOString()));
    await page.goto(origin + (fr ? "/#numero" : "/en/#numero"));
    await page.getByRole("button", { name: fr ? "Refuser" : "Refuse", exact: true }).click();
    const picker = page.locator("#numero");
    const chip = picker.getByRole("button", { name: "514", exact: true });
    const pick = picker.locator(".picker__item");
    for (const _failure of failures) {
      await chip.click();
      await pick.click();
      await expect(picker.locator(".picker__status--error")).toBeVisible();
      await expect(picker.locator(".picker__go")).toHaveCount(0);
      await expect(picker.locator("input")).toHaveValue("514");
    }
    await chip.click();
    await pick.evaluate((button: HTMLButtonElement) => { button.click(); button.click(); });
    await expect.poll(() => requests.length).toBe(failures.length + 1);
    await expect(pick).toBeDisabled();
    await expect(chip).toBeDisabled();
    await expect(picker.locator("input")).toBeDisabled();
    finish();
    await expect(picker.locator(".picker__go")).toHaveAttribute("href", `https://app.mimt.ca/numero#hold=${id}&t=${token}&plan=lock`);
    await expect(picker.getByRole("timer")).toBeVisible();
    expect(requests).toEqual(Array(failures.length + 1).fill({ e164 }));
    expect(errors).toEqual([]);
  });

  test(`affiliate ${lang} — fast autofill, service outage and explicit acknowledgement`, async ({ page, context }) => {
    await serveExport(context, []);
    const now = Date.now();
    await page.clock.setFixedTime(now);
    await page.addInitScript(() => localStorage.setItem("mimt.promo.v1", new Date().toISOString()));
    const payloads: unknown[] = [];
    await context.route(origin + "/v1/public/affiliates/applications", (route) => {
      payloads.push(route.request().postDataJSON());
      if (payloads.length === 1) return route.fulfill({ status: 503, contentType: "text/html", body: "Unavailable" });
      if (payloads.length === 2) return route.fulfill({ status: 202, json: { received: false } });
      return route.fulfill({ status: 202, json: { received: true } });
    });
    await page.goto(origin + (fr ? "/affilies/#demande" : "/en/affiliates/#demande"));
    await page.getByRole("button", { name: fr ? "Refuser" : "Refuse", exact: true }).click();
    const form = page.locator("#demande form.lead-form--affiliate");
    const email = form.locator('[name="email"]');
    const submit = form.locator('[type="submit"]');
    const status = form.getByRole("status");
    await form.locator('[name="legalName"]').fill("Test");
    await email.fill("qa@example.invalid");
    await form.locator('[name="phone"]').fill("5145550199");
    await form.locator('[name="channels"]').first().check();
    await form.locator('[name="privacy"]').check();
    await form.locator('[name="adult"]').check();
    await submit.click();
    await expect(status).toContainText(fr ? "trois secondes" : "three seconds");
    expect(payloads).toHaveLength(0);
    await page.clock.setFixedTime(now + 3000);
    for (const count of [1, 2]) {
      await submit.click();
      await expect.poll(() => payloads.length).toBe(count);
      await expect(form).toHaveAttribute("aria-busy", "false");
      await expect(status).toHaveClass(/form-status--error/);
      await expect(email).toHaveValue("qa@example.invalid");
    }
    await submit.click();
    await expect(status).toHaveClass(/form-status--ok/);
    await expect(email).toHaveValue("");
    expect(payloads).toHaveLength(3);
    expect(payloads[2]).toMatchObject({ elapsedMs: 3000, consents: { marketing: false, privacyNotice: true } });
  });
}

test("desktop promotion respects form focus, cycles Tab and restores focus on Escape", async ({ page, context }) => {
  await serveExport(context, []);
  await page.setViewportSize({ width: 1366, height: 844 });
  await page.goto(origin + "/#numero");
  await page.getByRole("button", { name: "Refuser", exact: true }).click();
  const exitIntent = () => page.evaluate(() => document.dispatchEvent(new MouseEvent("mouseout", { clientY: 0 })));
  const input = page.locator("#numero-q");
  await input.focus();
  await exitIntent();
  await expect(input).toBeFocused();
  await expect(page.locator(".promo")).toHaveCount(0);
  await page.reload();
  await expect(page.locator('form.lead-form [type="submit"]').first()).toBeEnabled();
  const opener = page.locator(".wordmark").first();
  await opener.focus();
  await exitIntent();
  const close = page.locator(".promo__close");
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator(".promo__actions a").last()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(close).toBeHidden();
  await expect(opener).toBeFocused();
});
