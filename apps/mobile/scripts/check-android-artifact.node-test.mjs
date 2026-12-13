import assert from "node:assert/strict";
import test from "node:test";
import { checkSettings } from "./check-android-artifact.mjs";

function build(channel, extra = {}) {
  const play = channel === "play";
  const noFcm = ["amazon", "huawei"].includes(channel);
  return {
    android: { package: "ca.mimt.app" },
    extra: {
      distributionChannel: channel,
      storeTarget: noFcm ? channel : "play",
      storePurchases: play ? "iap" : "companion",
      adsEnabled: play,
      androidPush: !noFcm,
      ...extra,
    },
  };
}

for (const store of ["play", "amazon", "huawei", "samsung", "apkpure", "aptoide", "uptodown"]) {
  test(`embedded ${store} settings, routing and mismatches`, () => {
    assert.equal(checkSettings(store, build(store)).channel, store);
    assert.equal(checkSettings(store, build(store, { androidPush: false })).fcmConfigured, false);
    assert.throws(() => checkSettings(store, { ...build(store), android: { package: "wrong" } }), /package/);
    assert.throws(() => checkSettings(store, build(store, { distributionChannel: "incorrect" })), /channel/);
    assert.throws(() => checkSettings(store, build(store, { adsEnabled: store !== "play" })), /ad setting/);
    assert.throws(() => checkSettings(store, build(store, { storeTarget: "unknown" })), /routing/);
    if (store !== "play") assert.throws(() => checkSettings(store, build(store, { storePurchases: "iap" })), /purchase/);
    if (["amazon", "huawei"].includes(store)) {
      assert.throws(() => checkSettings(store, build(store, { androidPush: true })), /Firebase/);
    }
  });
}
test("unrecognised stores fail closed", () => {
  assert.throws(() => checkSettings("other", build("other")), /Unknown/);
});
