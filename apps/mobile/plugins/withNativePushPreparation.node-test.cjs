const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const plugin = require("./withNativePushPreparation");
test("Play and unknown targets leave config unchanged", () => {
  const cfg = {};
  for (const target of ["play", "unknown", undefined]) assert.equal(plugin(cfg, { target }), cfg);
});
test("copies common Kotlin source exactly and idempotently", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "mimt-native-"));
  try {
    const source = path.join(root, "native-push", "common");
    await fs.mkdir(source, { recursive: true });
    await fs.writeFile(path.join(source, "NativePushToken.kt"), "package ca.mimt.app.nativepush\n");
    const android = path.join(root, "android");
    await plugin.copyCommonSource(root, android);
    await plugin.copyCommonSource(root, android);
    const dest = path.join(android, "app/src/main/java/ca/mimt/app/nativepush/NativePushToken.kt");
    assert.equal(await fs.readFile(dest, "utf8"), "package ca.mimt.app.nativepush\n");
  } finally { await fs.rm(root, { recursive: true, force: true }); }
});

test("registers only selected package and is idempotent", () => {
  const src = "PackageList(this).packages.apply {\n}";
  for (const [target, klass, other] of [["amazon","MimtAdmPush","MimtHmsPush"],["huawei","MimtHmsPush","MimtAdmPush"]]) {
    const out = plugin.registerPackage(src,target);
    assert.ok(out.includes(klass+"Package()"));
    assert.ok(!out.includes(other));
    assert.equal(plugin.registerPackage(out,target),out);
  }
  assert.equal(plugin.registerPackage(src,"play"),src);
  assert.throws(()=>plugin.registerPackage("unsupported","amazon"));
});

test("provider Gradle dependencies are isolated and idempotent", () => {
  const src = "dependencies {\n}";
  const h = plugin.applyProviderGradle(src, "huawei");
  const a = plugin.applyProviderGradle(src, "amazon");
  assert.ok(h.includes("com.huawei.hms:push:6.13.0.301"));
  assert.ok(!h.includes("MIMT_ADM_SDK_JAR"));
  assert.ok(a.includes("compileOnly files"));
  assert.ok(!a.includes("com.huawei.hms"));
  assert.equal(plugin.applyProviderGradle(h, "huawei"), h);
  assert.equal(plugin.applyProviderGradle(a, "amazon"), a);
  assert.throws(() => plugin.applyProviderGradle("invalid", "huawei"));
  assert.throws(() => plugin.applyProviderGradle(src, "play"));
});

test("Huawei Maven mod is isolated and idempotent", () => {
  const Module = require("node:module");
  const original = Module._load;
  const mods = [];
  Module._load = function(id, ...args) {
    if (id !== "expo/config-plugins") return original.call(this, id, ...args);
    return {
      withProjectBuildGradle: (cfg, fn) => { mods.push(fn); return cfg; },
      withAndroidManifest: cfg => cfg,
      withAppBuildGradle: cfg => cfg,
      withMainApplication: cfg => cfg,
      withDangerousMod: cfg => cfg
    };
  };
  try {
    plugin({}, { target: "amazon", enableProvider: true });
    plugin({}, { target: "huawei" });
    assert.equal(mods.length, 0);
    plugin({}, { target: "huawei", enableProvider: true });
    assert.equal(mods.length, 1);
    const cfg = { modResults: { language: "groovy", contents: "allprojects {\n repositories { google() }\n}" } };
    mods[0](cfg);
    const out = cfg.modResults.contents;
    assert.ok(out.includes("https://developer.huawei.com/repo/"));
    mods[0](cfg);
    assert.equal(cfg.modResults.contents, out);
    assert.throws(() => mods[0]({ modResults: { contents: "unsupported" } }));
  } finally { Module._load = original; }
});
