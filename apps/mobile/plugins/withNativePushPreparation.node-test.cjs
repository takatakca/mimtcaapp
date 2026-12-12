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
