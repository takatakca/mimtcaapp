import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import appConfig from "../../app.config";
import { adsAllowed } from "../lib/storeMode";

const root = join(__dirname, "..", "..");

function build(env: Record<string, string>) {
  const saved = { ...process.env };
  Object.assign(process.env, env);
  try {
    return appConfig({ config: {} } as Parameters<typeof appConfig>[0]);
  } finally {
    for (const k of Object.keys(env)) {
      if (saved[k] === undefined) delete process.env[k];
      else process.env[k] = saved[k];
    }
  }
}

beforeEach(() => {
  // The test suite also runs inside the Amazon/Huawei build matrix, whose job env sets STORE_TARGET.
  // Each test must start from the Play default unless it explicitly passes a store target.
  delete process.env.STORE_TARGET;
});

afterEach(() => {
  delete process.env.STORE_TARGET;
});

describe("Android storefronts and native push routing", () => {
  it("defaults to Google Play and rejects unknown values", () => {
    expect(build({}).extra?.storeTarget).toBe("play");
    expect(build({ STORE_TARGET: "galaxy" }).extra?.storeTarget).toBe("play");
    expect(build({ STORE_TARGET: "galaxy" }).extra?.storePurchases).toBe("companion");
    expect(build({ STORE_TARGET: "galaxy" }).extra?.adsEnabled).toBe(false);
    expect(build({ STORE_TARGET: "amazon" }).extra?.storeTarget).toBe("amazon");
    expect(build({ STORE_TARGET: "huawei" }).extra?.storeTarget).toBe("huawei");
  });

  it("keeps the Google Play build exactly as before (in-app purchase, push, ads)", () => {
    const { extra, android } = build({ GOOGLE_SERVICES_JSON: "/tmp/google-services.json" });
    expect(extra?.storeTarget).toBe("play");
    expect(extra?.distributionChannel).toBe("play");
    expect(extra?.storePurchases).toBe("iap");
    expect(android?.blockedPermissions).not.toContain("com.android.vending.BILLING");
    expect(android?.blockedPermissions).not.toContain("com.google.android.gms.permission.AD_ID");
    expect(extra?.androidPush).toBe(true);
    expect(extra?.adsEnabled).toBe(true);
    expect(android?.googleServicesFile).toBe("/tmp/google-services.json");
    expect(android?.package).toBe("ca.mimt.app");
  });

  it.each(["amazon", "huawei"])("%s build: companion mode, no Firebase, no push, no ads, same package", (target) => {
    // Even if the Firebase file and iap mode leak into the environment, a store without Google services ignores them.
    const { extra, android } = build({
      STORE_TARGET: target,
      STORE_PURCHASES: "iap",
      GOOGLE_SERVICES_JSON: "/tmp/google-services.json",
    });
    expect(extra?.storeTarget).toBe(target);
    expect(extra?.distributionChannel).toBe(target);
    expect(android?.blockedPermissions).toContain("com.android.vending.BILLING");
    expect(android?.blockedPermissions).toContain("com.google.android.gms.permission.AD_ID");
    expect(extra?.storePurchases).toBe("companion");
    expect(extra?.androidPush).toBe(false);
    expect(extra?.adsEnabled).toBe(false);
    expect(android?.googleServicesFile).toBeUndefined();
    expect(android?.package).toBe("ca.mimt.app");
    // Never weakens the calling permissions.
    expect(android?.permissions).toContain("android.permission.RECORD_AUDIO");
    expect(android?.blockedPermissions ?? []).not.toContain("android.permission.RECORD_AUDIO");
  });

  it.each(["samsung", "apkpure", "aptoide", "uptodown"])("%s retains optional FCM without purchases or ads", (target) => {
    for (const file of ["", "/tmp/google-services.json"]) {
      const { extra, android } = build({ STORE_TARGET: target, STORE_PURCHASES: "iap", GOOGLE_SERVICES_JSON: file });
      expect(extra).toMatchObject({
        distributionChannel: target,
        storeTarget: "play",
        storePurchases: "companion",
        androidPush: Boolean(file),
        adsEnabled: false,
      });
      expect(android?.package).toBe("ca.mimt.app");
      expect(android?.googleServicesFile).toBe(file);
      expect(android?.blockedPermissions).toContain("com.android.vending.BILLING");
      expect(android?.blockedPermissions).toContain("com.google.android.gms.permission.AD_ID");
      expect(android?.permissions).toContain("android.permission.RECORD_AUDIO");
    }
  });

  it("removes AdServices only from the six non-Play storefronts, independent of their push provider", () => {
    const permissions = [
      "android.permission.ACCESS_ADSERVICES_AD_ID",
      "android.permission.ACCESS_ADSERVICES_TOPICS",
      "android.permission.ACCESS_ADSERVICES_ATTRIBUTION",
    ];
    for (const target of ["amazon", "huawei", "samsung", "apkpure", "aptoide", "uptodown"]) {
      const { android, extra } = build({ STORE_TARGET: target });
      expect(extra?.adsEnabled).toBe(false);
      expect(android?.blockedPermissions).toEqual(expect.arrayContaining(permissions));
    }
    for (const target of ["", "play", "galaxy"]) {
      const { android } = build({ STORE_TARGET: target, STORE_PURCHASES: "companion" });
      for (const permission of permissions) expect(android?.blockedPermissions).not.toContain(permission);
    }
  });

  it("ads stay allowed unless the build turns them off", () => {
    expect(adsAllowed(undefined)).toBe(true);
    expect(adsAllowed({})).toBe(true);
    expect(adsAllowed({ adsEnabled: true })).toBe(true);
    expect(adsAllowed({ adsEnabled: false })).toBe(false);
  });

  it("keeps Uptodown metadata within its publisher limits", () => {
    const listings = JSON.parse(readFileSync(join(root, "../../docs/store/android-listings.json"), "utf8")) as {
      channels: { uptodown: Record<string, { short: string; notice: string }> };
      locales: Record<string, { intro: string; features: string[]; conditions: string; emergency: string }>;
    };
    for (const locale of ["fr-CA", "en-CA"]) {
      const channel = listings.channels.uptodown[locale]!;
      const base = listings.locales[locale]!;
      const description = [base.intro, channel.notice, base.features.join(" "), base.conditions, base.emergency].join(" ");
      expect(channel.short.length).toBeLessThanOrEqual(70);
      expect(description.trim().split(/\\s+/).length).toBeGreaterThanOrEqual(50);
    }
  });

  it("eas.json has an APK profile per store, with the matching STORE_TARGET, and keeps the Play app bundle", () => {
    const eas = JSON.parse(readFileSync(join(root, "eas.json"), "utf8")) as {
      build: Record<string, { android?: { buildType?: string }; env?: Record<string, string> } | undefined>;
    };
    expect(eas.build.production?.android?.buildType).toBe("app-bundle");
    expect(eas.build.production?.env?.STORE_TARGET).toBeUndefined();
    for (const target of ["amazon", "huawei", "samsung", "apkpure", "aptoide", "uptodown"]) {
      expect(eas.build[target]?.android?.buildType).toBe("apk");
      expect(eas.build[target]?.env?.STORE_TARGET).toBe(target);
    }
  });
});
