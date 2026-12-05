import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import appConfig from "../../app.config";

const require = createRequire(import.meta.url);
const fcm = require("../../plugins/withUnifiedFirebaseMessaging.js") as {
  applyManifest: (manifest: unknown) => {
    manifest: {
      $: Record<string, string>;
      application: [{ service: { $: Record<string, string>; "intent-filter"?: unknown }[] }];
    };
  };
  applyBuildGradle: (gradle: string) => string;
  KOTLIN_SOURCE: string;
  TWILIO_CONFIG_XML: string;
  SERVICE_NAME: string;
  EXPO_SERVICE_NAME: string;
};
const callKitIcon = require("../../plugins/withCallKitIcon.js") as {
  IMAGESET_NAME: string;
  ICON_FILE_NAME: string;
  SOURCE_IMAGE: string;
  contentsJson: () => {
    images: { filename?: string; idiom: string; scale: string }[];
    properties: Record<string, string>;
  };
};

const root = join(__dirname, "..", "..");

type PluginEntry = string | [string, Record<string, unknown>];

function pluginNames(): string[] {
  const resolved = appConfig({ config: {} } as Parameters<typeof appConfig>[0]);
  return ((resolved.plugins ?? []) as PluginEntry[]).map((p) => (Array.isArray(p) ? p[0] : p));
}

function sampleManifest() {
  return {
    manifest: {
      $: { "xmlns:android": "http://schemas.android.com/apk/res/android" },
      application: [{ $: { "android:name": ".MainApplication" }, service: [] as unknown[] }],
    },
  };
}

describe("Unified Firebase messaging plugin (Android push routing)", () => {
  it("is registered in app.config.ts", () => {
    expect(pluginNames()).toContain("./plugins/withUnifiedFirebaseMessaging");
  });

  it("declares exactly one FCM service — the app's — and removes Expo's", () => {
    const out = fcm.applyManifest(sampleManifest());
    const services = out.manifest.application[0].service;

    const unified = services.filter((s) => s.$["android:name"] === fcm.SERVICE_NAME);
    expect(unified).toHaveLength(1);
    expect(unified[0]?.$["android:exported"]).toBe("false");
    expect(JSON.stringify(unified[0]?.["intent-filter"])).toContain("com.google.firebase.MESSAGING_EVENT");

    const expoRemoval = services.filter((s) => s.$["android:name"] === fcm.EXPO_SERVICE_NAME);
    expect(expoRemoval).toHaveLength(1);
    expect(expoRemoval[0]?.$["tools:node"]).toBe("remove");
    expect(out.manifest.$["xmlns:tools"]).toBe("http://schemas.android.com/tools");
  });

  it("is idempotent", () => {
    const once = fcm.applyManifest(sampleManifest());
    const twice = fcm.applyManifest(once);
    const services = twice.manifest.application[0].service;
    expect(services.filter((s) => s.$["android:name"] === fcm.SERVICE_NAME)).toHaveLength(1);
    expect(services.filter((s) => s.$["android:name"] === fcm.EXPO_SERVICE_NAME)).toHaveLength(1);
  });

  it("the Kotlin service tries Twilio first and inherits Expo's behaviour", () => {
    expect(fcm.KOTLIN_SOURCE).toContain("class MimtFirebaseMessagingService : ExpoFirebaseMessagingService()");
    expect(fcm.KOTLIN_SOURCE).toContain("Voice.handleMessage(");
    expect(fcm.KOTLIN_SOURCE).toContain("VoiceFirebaseMessagingService.MessageHandler()");
    expect(fcm.KOTLIN_SOURCE).toContain("CallMessageListenerProxy()");
    expect(fcm.KOTLIN_SOURCE).toContain("super.onMessageReceived(remoteMessage)");
  });

  it("disables Twilio's built-in service through the SDK's own resource switch", () => {
    expect(fcm.TWILIO_CONFIG_XML).toContain(
      '<bool name="twiliovoicereactnative_firebasemessagingservice_enabled">false</bool>',
    );
  });

  it("gives the app module compile-time access to Firebase Messaging and the Voice SDK", () => {
    // Both libraries declare these as `implementation` (hidden from the app module's compiler);
    // the versions are the ones the libraries already resolve to.
    const gradle = "dependencies {\n    implementation 'com.facebook.react:react-native'\n}\n";
    const out = fcm.applyBuildGradle(gradle);
    expect(out).toContain('implementation "com.google.firebase:firebase-messaging:25.0.1"');
    expect(out).toContain('implementation "com.twilio:voice-android:6.10.3"');
    expect(fcm.applyBuildGradle(out)).toBe(out); // idempotent
  });

  it("push.ts no longer carries the open TODO(device)", () => {
    const push = readFileSync(join(root, "src/services/push.ts"), "utf8");
    expect(push).not.toContain("TODO(device)");
    expect(push).toContain("MimtFirebaseMessagingService");
  });
});

describe("CallKit icon plugin (iOS)", () => {
  it("is registered in app.config.ts", () => {
    expect(pluginNames()).toContain("./plugins/withCallKitIcon");
  });

  it("provides the imageset call.ts asks for, as a template image", () => {
    expect(callKitIcon.IMAGESET_NAME).toBe("CallKitIcon");
    const contents = callKitIcon.contentsJson();
    expect(contents.images[0]?.filename).toBe(callKitIcon.ICON_FILE_NAME);
    expect(contents.properties["template-rendering-intent"]).toBe("template");
  });

  it("copies an image that exists in the repo (the monochrome mark)", () => {
    expect(existsSync(join(root, callKitIcon.SOURCE_IMAGE))).toBe(true);
  });

  it("call.ts passes the same name and no longer carries the open TODO(brand)", () => {
    const call = readFileSync(join(root, "src/services/call.ts"), "utf8");
    expect(call).toContain(`callKitIconTemplateImageData: "${callKitIcon.IMAGESET_NAME}"`);
    expect(call).not.toContain("TODO(brand)");
  });
});
