// Staging only; not wired into app.config.ts. No provider SDK or secrets.
const fs = require("node:fs");
const path = require("node:path");

async function copyCommonSource(projectRoot, platformProjectRoot) {
  const source = path.join(projectRoot, "native-push", "common", "NativePushToken.kt");
  const dest = path.join(platformProjectRoot, "app", "src", "main", "java", "ca", "mimt", "app", "nativepush");
  await fs.promises.mkdir(dest, { recursive: true });
  await fs.promises.copyFile(source, path.join(dest, "NativePushToken.kt"));
}
function withNativePushPreparation(config, { target } = {}) {
  if (target !== "amazon" && target !== "huawei") return config;
  const { withDangerousMod } = require("expo/config-plugins");
  return withDangerousMod(config, ["android", async (cfg) => {
    await copyCommonSource(cfg.modRequest.projectRoot, cfg.modRequest.platformProjectRoot);
    return cfg;
  }]);
}
module.exports = withNativePushPreparation;
module.exports.copyCommonSource = copyCommonSource;
