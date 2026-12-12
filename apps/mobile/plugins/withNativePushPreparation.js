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
  for (const file of [klass + ".kt", klass + "Package.kt", ...(target === "huawei" ? ["MimtHmsMessageService.kt"] : [])]) {
    await fs.promises.copyFile(path.join(projectRoot, "native-push", target, file), path.join(dest, file));
  }
}

// Compile-only ADM SDK must be supplied locally; never commit the vendor JAR.
function applyProviderGradle(source, target) {
  const marker = "// mimt-native-push-" + target;
  if (source.includes(marker)) return source;
  const dependency = target === "huawei"
    ? 'implementation "com.huawei.hms:push:6.13.0.301"'
    : target === "amazon"
      ? 'compileOnly files(System.getenv("MIMT_ADM_SDK_JAR") ?: "libs/amazon-device-messaging.jar")'
      : null;
  if (!dependency) throw new Error("Unsupported native push target");
  const anchor = /^dependencies\s*\{/m;
  if (!anchor.test(source)) throw new Error("Missing app Gradle dependencies block");
  return source.replace(anchor, line => line + "\n    " + marker + "\n    " + dependency);
}

function registerHuaweiService(manifest) {
  const app = manifest?.manifest?.application?.[0];
  if (!app) throw new Error("Unsupported Android manifest application template");
  app.service = app.service || [];
  const name = "ca.mimt.app.nativepush.MimtHmsMessageService";
  if (!app.service.some(s => s.$?.["android:name"] === name)) {
    app.service.push({
      $: { "android:name": name, "android:exported": "false" },
      "intent-filter": [{ action: [{ $: { "android:name": "com.huawei.push.action.MESSAGING_EVENT" } }] }]
    });
  }
  return manifest;
}

function withNativePushPreparation(config, { target, enableProvider = false } = {}) {
  if (target !== "amazon" && target !== "huawei") return config;
  const { withDangerousMod, withMainApplication, withAppBuildGradle, withProjectBuildGradle, withAndroidManifest } = require("expo/config-plugins");
  if (enableProvider) {
    if (target === "huawei") config = withAndroidManifest(config, cfg => { cfg.modResults = registerHuaweiService(cfg.modResults); return cfg; });
    if (target === "huawei") config = withProjectBuildGradle(config, cfg => {
      const marker = "// mimt-huawei-maven";
      const source = cfg.modResults.contents;
      if (!source.includes(marker)) {
        const anchor = "allprojects {";
        if (source.split(anchor).length !== 2) throw new Error("Unsupported root Gradle template");
        cfg.modResults.contents = source.replace(anchor, anchor + "\n    " + marker + "\n    repositories { maven { url \"https://developer.huawei.com/repo/\" } }");
      }
      return cfg;
    });
    config = withAppBuildGradle(config, cfg => {
      if (cfg.modResults.language !== "groovy") throw new Error("Groovy app Gradle required");
      cfg.modResults.contents = applyProviderGradle(cfg.modResults.contents, target);
      return cfg;
    });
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

module.exports.applyProviderGradle = applyProviderGradle;

module.exports.registerHuaweiService = registerHuaweiService;
