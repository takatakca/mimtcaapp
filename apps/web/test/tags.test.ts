// Google tags (lib/tags.ts): switched on by valid ids only, always behind Consent Mode defaults.
import assert from "node:assert/strict";
import { test } from "node:test";
import { tagBootstrap, tagIds } from "../lib/tags.ts";
import { applyConsent } from "../lib/consent.ts";

test("accepting loads tags once; refusing never loads them", () => {
  let loads = 0;
  const win = { gtag: () => undefined, adsbygoogle: undefined, __mimtLoadConsentTags: () => { loads += 1; } };
  applyConsent("denied", win as never);
  assert.equal(loads, 0);
  applyConsent("granted", win as never);
  applyConsent("granted", win as never);
  assert.equal(loads, 2); // The loader itself is idempotent in tagBootstrap.
});

test("only valid ids turn a tag on", () => {
  assert.deepEqual(tagIds({ NEXT_PUBLIC_GA4_ID: "G-ABC123XYZ9", NEXT_PUBLIC_GADS_ID: "AW-1234567890" }, null), { adsenseClient: null, ga4: "G-ABC123XYZ9", ads: "AW-1234567890" });
  assert.deepEqual(tagIds({ NEXT_PUBLIC_GA4_ID: "UA-123", NEXT_PUBLIC_GADS_ID: "123" }, null), { adsenseClient: null, ga4: null, ads: null });
});

test("consent defaults come first and third-party tags load only after explicit grant", () => {
  const js = tagBootstrap({ adsenseClient: "ca-pub-4518068873401341", ga4: "G-ABC123XYZ9", ads: "AW-1234567890" });
  const consent = js.indexOf('gtag("consent","default"');
  assert.ok(consent >= 0 && consent < js.indexOf("googletagmanager") && consent < js.indexOf("adsbygoogle.js"));
  assert.match(js, /ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g/);
  assert.match(js, /var g=c==="granted"\?"granted":"denied"/);
  assert.match(js, /gtag\("config","G-ABC123XYZ9"\)/);
  assert.match(js, /gtag\("config","AW-1234567890"\)/);
  assert.match(js, /window\.__mimtLoadConsentTags=loadGrantedTags;if\(g==="granted"\)loadGrantedTags\(\)/);
  assert.match(js, /function loadGrantedTags\(\)\{if\(tagsLoaded\)return;tagsLoaded=true;/);
});

test("no GA4 or Ads id: no gtag.js is loaded", () => {
  const js = tagBootstrap({ adsenseClient: "ca-pub-4518068873401341" });
  assert.doesNotMatch(js, /googletagmanager/);
  assert.match(js, /adsbygoogle\.js\?client=ca-pub-4518068873401341/);
  assert.match(js, /if\(g==="granted"\)loadGrantedTags\(\)/);
});
