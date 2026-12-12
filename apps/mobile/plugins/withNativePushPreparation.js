// Staging only; not wired into app.config.ts. No provider SDK or secrets.
const fs = require("node:fs");
const path = require("node:path");

async function copyCommonSource(projectRoot, platformProjectRoot) {
  const source = path.join(projectRoot, "native-push", "common", "NativePushToken.kt");
  const dest = path.join(platformProjectRoot, "app", "src", "main", "java", "ca", "mimt", "app", "nativepush");
  await fs.promises.mkdir(dest, { recursive: true });
  await fs.promises.copyFile(source, path.join(dest, "NativePushToken.kt"));
}
const PACKAGES = { amazon: "MimtAdmPush", huawei: "MimtHmsPush" };

// Pure transformation for the Kotlin Expo template. Fail closed on template drift.
function registerPackage(source, target) {
  const klass = PACKAGES[target];
  if (!klass) return source;
  const registration = "add(ca.mimt.app.nativepush." + klass + "Package())";
  if (source.includes(registration)) return source;
  const anchor = /PackageList\(this\)\.packages\.apply\s*\{/g;
  const matches = [...source.matchAll(anchor)];
  if (matches.length !== 1) throw new Error("Unsupported MainApplication package template");
  return source.replace(anchor, (line) => line + "\n              " + registration);
}

async function copyProviderSources(projectRoot, platformProjectRoot, target) {
  const klass = PACKAGES[target];
  if (!klass) throw new Error("Unsupported native push target");
  await copyCommonSource(projectRoot, platformProjectRoot);
  const dest = path.join(platformProjectRoot, "app", "src", "main", "java", "ca", "mimt", "app", "nativepush");
  for (const file of [klass + ".kt", klass + "Package.kt"]) {
    await fs.promises.copyFile(path.join(projectRoot, "native-push", target, file), path.join(dest, file));
  }
}

function withNativePushPreparation(config, { target, enableProvider = false } = {}) {
  if (target !== "amazon" && target !== "huawei") return config;
  const { withDangerousMod, withMainApplication } = require("expo/config-plugins");
  if (enableProvider) {
    config = withMainApplication(config, (cfg) => {
      if (cfg.modResults.language !== "kt") throw new Error("Kotlin MainApplication required");
      cfg.modResults.contents = registerPackage(cfg.modResults.contents, target);
      return cfg;
    });
  }
  return withDangerousMod(config, ["android", async (cfg) => {
    if (enableProvider) await copyProviderSources(cfg.modRequest.projectRoot, cfg.modRequest.platformProjectRoot, target);
    else await copyCommonSource(cfg.modRequest.projectRoot, cfg.modRequest.platformProjectRoot);
    return cfg;
  }]);
}
module.exports = withNativePushPreparation;
module.exports.copyCommonSource = copyCommonSource;

module.exports.registerPackage = registerPackage;
module.exports.copyProviderSources = copyProviderSources;
