#!/usr/bin/env node
// Offline, idempotent validation. Optional export creates a NEW directory, never uploads.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const mobile = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const store = resolve(mobile, "../../docs/store");
const { build } = JSON.parse(readFileSync(join(mobile, "eas.json"), "utf8"));
const { locales, channels, ...common } = JSON.parse(readFileSync(join(store, "android-listings.json"), "utf8"));
const stores = ["play", "amazon", "huawei", "samsung", "apkpure", "aptoide", "uptodown"];
assert.deepEqual(Object.keys(channels).sort(), [...stores].sort());
assert.equal(common.package, "ca.mimt.app");
const files = new Map();
const manifest = { ...common, status: "draft", nativeScreenshots: [], assets: {}, stores: {} };

for (const [name, folder, width, height] of [
  ["play-icon-512.png", join(mobile, "assets/brand"), 512, 512],
  ["play-feature-graphic.png", join(mobile, "assets/brand"), 1024, 500],
  ["fire-icon-114.png", join(store, "assets"), 114, 114],
  ["fire-icon-512.png", join(store, "assets"), 512, 512],
]) {
  const png = readFileSync(join(folder, name));
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", name);
  assert.equal(png.readUInt32BE(16), width, name);
  assert.equal(png.readUInt32BE(20), height, name);
  if (name.startsWith("fire")) assert.equal(png[25], 6, "Fire icons must have an alpha channel");
  if (name === "play-icon-512.png") assert.ok(png.length <= 1024 * 1024, name);
  const path = "assets/" + name;
  manifest.assets[path] = { width, height, bytes: png.length, sha256: createHash("sha256").update(png).digest("hex") };
  files.set(path, png);
}

for (const channel of stores) {
  const play = channel === "play";
  const profile = play ? "production" : channel;
  const { label, console: url, ...content } = channels[channel];
  const type = play ? "app-bundle" : "apk";
  assert.equal(build[profile].android.buildType, type);
  assert.equal(build[profile].env.STORE_TARGET ?? "play", channel);
  const listings = {};
  for (const locale of ["fr-CA", "en-CA"]) {
    const { title, intro, features, conditions, emergency, keywords, releaseNotes, privacy, support } = locales[locale];
    const { short, notice } = content[locale];
    const fields = { title, short, intro, conditions, emergency, keywords, releaseNotes, privacy, support, notice };
    for (const value of [...Object.values(fields), ...features]) {
      assert.ok(typeof value === "string" && value.trim().length > 0, channel + "/" + locale);
    }
    assert.ok(title.length <= 30 && short.length <= 80 && releaseNotes.length <= 500);
    assert.ok(features.length >= 3 && features.length <= 5);
    assert.ok(privacy.startsWith("https://mimt.ca/") && support.startsWith("https://mimt.ca/"));
    assert.ok(emergency.includes("9-1-1"));
    const bullets = features.join("\n");
    const description = [intro, notice, features.map((f) => "• " + f).join("\n"), conditions, emergency].join("\n\n");
    assert.ok(description.length <= 4000);
    const base = channel + "/" + locale;
    listings[locale] = { directory: base, privacy, support };
    const fieldsToExport = { title, short, description, "release-notes": releaseNotes };
    if (channel === "amazon") Object.assign(fieldsToExport, { features: bullets, keywords });
    for (const [name, text] of Object.entries(fieldsToExport)) files.set(base + "/" + name + ".txt", text);
  }
  const assets = channel === "amazon" ? ["fire-icon-114.png", "fire-icon-512.png"]
    : ["play", "aptoide", "uptodown"].includes(channel) ? ["play-icon-512.png", "play-feature-graphic.png"] : ["play-icon-512.png"];
  manifest.stores[channel] = { label, url, profile, type, listings, candidateAssets: assets.map((a) => "assets/" + a) };
}
files.set("manifest.json", JSON.stringify(manifest, null, 2) + "\n");
files.set("README.md", readFileSync(join(store, "ANDROID-2026-12-13.md")));
if (process.argv.length > 3) throw new Error("Usage: node android-store-kit.mjs [new-output-directory]");
if (process.argv[2]) {
  const root = resolve(process.argv[2]);
  mkdirSync(root);
  for (const [path, content] of files) {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content, { flag: "wx" });
  }
}
console.log("7 profils, 14 fiches FR/EN et 4 visuels validés. Captures natives et signatures à fournir.");
