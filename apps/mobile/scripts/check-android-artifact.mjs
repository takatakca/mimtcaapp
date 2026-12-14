#!/usr/bin/env node
// Expo Constants writes assets/app.config at *Gradle* time. Checking only expo prebuild
// misses a lost STORE_TARGET and can ship a Play build to a companion storefront.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { extname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const channels = ["play", "amazon", "huawei", "samsung", "apkpure", "aptoide", "uptodown"];

export function checkSettings(channel, config) {
  if (!channels.includes(channel)) throw new Error("Unknown distribution channel");
  const { android, extra } = config ?? {};
  const play = channel === "play";
  const noFcm = channel === "amazon" || channel === "huawei";
  if (android?.package !== "ca.mimt.app") throw new Error("Unexpected Android package");
  if (extra?.distributionChannel !== channel) throw new Error("Wrong embedded distribution channel");
  if (extra.storeTarget !== (noFcm ? channel : "play")) throw new Error("Wrong native push routing");
  if (extra.adsEnabled !== play) throw new Error("Unexpected ad setting");
  if (play ? !["iap", "companion"].includes(extra.storePurchases) : extra.storePurchases !== "companion") {
    throw new Error("Unexpected purchase mode");
  }
  if (typeof extra.androidPush !== "boolean" || (noFcm && (extra.androidPush || android.googleServicesFile))) {
    throw new Error("Unexpected Firebase setting");
  }
  return { package: android.package, channel, version: config.version, purchases: extra.storePurchases,
    ads: extra.adsEnabled, fcmConfigured: extra.androidPush };
}

async function verify(channel, path) {
  if (!path || ![".aab", ".apk"].includes(extname(path))) {
    throw new Error("Usage: node check-android-artifact.mjs <channel> <file.apk|file.aab>");
  }
  const isBundle = extname(path) === ".aab";
  if (isBundle && channel !== "play") throw new Error("Expected a companion APK");
  const asset = isBundle ? "base/assets/app.config" : "assets/app.config";
  const result = spawnSync("unzip", ["-p", resolve(path), asset], { encoding: "utf8", maxBuffer: 1024 * 1024 });
  if (result.error || result.status !== 0 || !result.stdout) throw new Error("Could not read Expo config with unzip");
  let config;
  try {
    config = JSON.parse(result.stdout);
  } catch {
    throw new Error("Invalid or duplicate Expo config");
  }
  const settings = checkSettings(channel, config);
  const digest = createHash("sha256");
  for await (const chunk of createReadStream(path)) digest.update(chunk);
  // Log only this allowlist. A passing check does not attest a release signature or device behaviour.
  console.log(JSON.stringify({ ...settings, sha256: digest.digest("hex") }));
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  verify(process.argv[2], process.argv[3]).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
