// Feature sales pages (lib/features.ts): one page per feature MIMT has today, FR + EN, honest prices and plans.
import assert from "node:assert/strict";
import { test } from "node:test";
import { PLANS, formatCad } from "@mimt/shared";
import { FEATURE_GUIDES, FEATURE_PAGES, featureCopy } from "../lib/features.ts";
import { GUIDES } from "../lib/guides.ts";
import { LANDING_PAGES, isBusinessLanding } from "../lib/landing.ts";
import { PAGE_META } from "../lib/meta.ts";
import { ROUTES } from "../lib/site.ts";

test("every feature page is a landing page with its own FR and EN route", () => {
  const paths = new Set<string>();
  for (const key of FEATURE_PAGES) {
    assert.ok(LANDING_PAGES.includes(key), key);
    for (const lang of ["fr", "en"] as const) {
      assert.ok(!paths.has(ROUTES[key][lang]), ROUTES[key][lang]);
      paths.add(ROUTES[key][lang]);
      assert.ok(PAGE_META[key][lang].title.length <= 60, `${key} ${lang} title too long for search results`);
      assert.ok(PAGE_META[key][lang].description.length <= 170, `${key} ${lang} description too long`);
    }
  }
});

test("prices come from PLANS and match the plan that really includes the feature", () => {
  const biz = (lang: "fr" | "en") => formatCad(PLANS.business.monthlyPriceCents, lang);
  const pro = (lang: "fr" | "en") => formatCad(PLANS.business_pro.monthlyPriceCents, lang);
  for (const lang of ["fr", "en"] as const) {
    for (const key of ["featAttendant", "featRingGroups", "featAiReceptionist"] as const) assert.ok(featureCopy(key, lang).lead.includes(biz(lang)), key);
    assert.ok(featureCopy("featRecording", lang).lead.includes(pro(lang)));
    assert.ok(PLANS.business_pro.features.includes("call_recording") && !PLANS.business.features.includes("call_recording"));
    assert.ok(PLANS.business.features.includes("auto_attendant") && PLANS.business.features.includes("ring_groups"));
    assert.ok(PLANS.premium.features.includes("vm_transcription") && !PLANS.lock.features.includes("vm_transcription"));
  }
});

test("business features sell business plans; consumer ones do not", () => {
  for (const key of ["featAttendant", "featRingGroups", "featAiReceptionist", "featRecording"] as const) assert.ok(isBusinessLanding(key), key);
  for (const key of ["featVoicemail", "featTexting", "featPorting"] as const) assert.ok(!isBusinessLanding(key), key);
});

test("no feature MIMT does not have, no discount wording", () => {
  for (const key of FEATURE_PAGES) {
    for (const lang of ["fr", "en"] as const) {
      const text = JSON.stringify(featureCopy(key, lang));
      assert.ok(!/\bfax|télécopi|webinaire|webinar|contact center|centre de contact|\bteams\b/i.test(text), `${key} ${lang}`);
      assert.ok(!/% de rabais|\d+ ?% off|rabais|discount|gratuit à vie|free forever/i.test(text), `${key} ${lang}`);
      assert.ok(!/\b(ringcentral|rogers|telus|bell|vidéotron|videotron)\b/i.test(text), `${key} ${lang}`);
    }
  }
});

test("each feature page links to three existing guides", () => {
  for (const key of FEATURE_PAGES) {
    assert.equal(FEATURE_GUIDES[key].length, 3, key);
    for (const id of FEATURE_GUIDES[key]) assert.ok(GUIDES.some((g) => g.id === id), `${key} ${id}`);
  }
});
