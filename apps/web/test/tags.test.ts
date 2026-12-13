// Google tags (lib/tags.ts): switched on by valid ids only, always behind Consent Mode defaults.
import assert from "node:assert/strict";
import { test } from "node:test";
import { tagBootstrap, tagIds, trackNumberHeld } from "../lib/tags.ts";
import { applyConsent } from "../lib/consent.ts";

test("accepting requests tag loading; refusing never requests it", () => {
  let loads = 0;
  const win = { gtag: () => undefined, adsbygoogle: undefined, __mimtLoadConsentTags: () => { loads += 1; } };
  applyConsent("denied", win as never);
  assert.equal(loads, 0);
  applyConsent("granted", win as never);
  assert.equal(loads, 1);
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

test("only a current grant allows a lead, with separate destinations and no visitor data", () => {
  const calls: unknown[][] = [];
  const win = { gtag: (...args: unknown[]) => calls.push(args) };
  const keys = ["NEXT_PUBLIC_GA4_ID", "NEXT_PUBLIC_GADS_ID", "NEXT_PUBLIC_GADS_HOLD_LABEL"];
  const saved = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  try {
    process.env.NEXT_PUBLIC_GA4_ID = "G-TEST000001";
    process.env.NEXT_PUBLIC_GADS_ID = "AW-0000000000";
    process.env.NEXT_PUBLIC_GADS_HOLD_LABEL = "TestOnly";
    trackNumberHeld(win as never);
    applyConsent("denied", win as never);
    trackNumberHeld(win as never);
    applyConsent("granted", win as never);
    assert.equal(calls.filter(([kind]) => kind === "event").length, 0);
    trackNumberHeld(win as never);
    applyConsent("denied", win as never);
    trackNumberHeld(win as never);
    assert.deepEqual(calls.filter(([kind]) => kind === "event"), [
      ["event", "generate_lead", { method: "number_picker", send_to: "G-TEST000001" }],
      ["event", "conversion", { send_to: "AW-0000000000/TestOnly" }],
    ]);
    applyConsent("granted", win as never);
    process.env.NEXT_PUBLIC_GA4_ID = "invalid";
    delete process.env.NEXT_PUBLIC_GADS_HOLD_LABEL;
    trackNumberHeld(win as never);
    assert.equal(calls.filter(([kind]) => kind === "event").length, 2);
  } finally {
    for (const key of keys) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  }
});

test("page metadata excludes query, fragment and referring URL before configuration", () => {
  const js = tagBootstrap({ ga4: "G-TEST000001" });
  const index = js.indexOf('gtag("set",{page_location:location.origin+location.pathname,page_referrer:""})');
  assert.ok(index > 0 && index < js.indexOf('gtag("config"'));
});
