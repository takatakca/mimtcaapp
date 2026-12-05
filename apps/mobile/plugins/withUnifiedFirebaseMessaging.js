// Expo config plugin: ONE FirebaseMessagingService for the whole Android app.
//
// The problem (was TODO(device) in src/services/push.ts): Android delivers an FCM message to a
// single FirebaseMessagingService, but this app has two consumers, and each library declares its
// own service with the MESSAGING_EVENT intent filter:
//   - @twilio/voice-react-native-sdk → com.twiliovoicereactnative.VoiceFirebaseMessagingService
//     (incoming calls), and
//   - expo-notifications → expo.modules.notifications.service.ExpoFirebaseMessagingService
//     (message notifications).
// With both declared, which one receives a given message is not guaranteed — calls or texts can
// silently lose their push.
//
// The fix is Twilio's documented "out-of-band Firebase Messaging Service" arrangement, done in
// code (no device, no Firebase console):
//   1. This plugin declares the app's own service, ca.mimt.app.MimtFirebaseMessagingService,
//      with the MESSAGING_EVENT intent filter (source written by the dangerous mod below).
//      It extends Expo's service, so message notifications keep Expo's exact behaviour, and it
//      first offers every data payload to the Voice SDK through Voice.handleMessage(...) — the
//      same entry point, handler and call-message listener Twilio's own service uses.
//   2. Expo's own service declaration is removed from the merged manifest (tools:node="remove").
//   3. Twilio's built-in service is disabled through the SDK's own resource switch,
//      twiliovoicereactnative_firebasemessagingservice_enabled=false, written as an app-level
//      resource override (app resources win over library resources). The SDK checks that switch
//      itself: its JS handleFirebaseMessage() refuses to run while the built-in service is on,
//      which is exactly the out-of-band contract.
//
// Nothing here needs google-services.json: without Firebase in the build there is simply no FCM
// message to route, and src/lib/pushConfig.ts keeps push registration off in that case.
//
// One build detail: both libraries declare firebase-messaging and voice-android as
// `implementation` dependencies, which hides those classes from the APP module's compiler — a
// Kotlin service in the app module cannot even name RemoteMessage or Voice. The plugin therefore
// also adds the two artifacts to the app module (withAppBuildGradle below), at the exact versions
// the libraries already resolve to (firebase-messaging 25.0.1 via expo-notifications, which
// Gradle already prefers over Twilio's 23.4.0; voice-android 6.10.3 via the Twilio SDK), so the
// runtime dependency graph does not change — only compile-time visibility does.

const fs = require("node:fs");
const path = require("node:path");
const { withAndroidManifest, withAppBuildGradle, withDangerousMod } = require("expo/config-plugins");

const SERVICE_NAME = "ca.mimt.app.MimtFirebaseMessagingService";
const EXPO_SERVICE_NAME = "expo.modules.notifications.service.ExpoFirebaseMessagingService";
const MESSAGING_EVENT = "com.google.firebase.MESSAGING_EVENT";

// The unified service. It mirrors Twilio's VoiceFirebaseMessagingService (same wake lock, same
// Voice.handleMessage call with the SDK's own MessageHandler and CallMessageListenerProxy) and
// falls through to Expo's implementation — inherited, not reimplemented — for everything else,
// including onNewToken (Expo's delegate dispatch) and onDeletedMessages.
const KOTLIN_SOURCE = `package ca.mimt.app

import android.os.PowerManager
import com.google.firebase.messaging.RemoteMessage
import com.twilio.voice.Voice
import com.twiliovoicereactnative.CallMessageListenerProxy
import com.twiliovoicereactnative.VoiceFirebaseMessagingService
import expo.modules.notifications.service.ExpoFirebaseMessagingService

/**
 * The app's only FirebaseMessagingService (declared by plugins/withUnifiedFirebaseMessaging.js,
 * which also removes Expo's declaration and disables Twilio's built-in service through the SDK's
 * twiliovoicereactnative_firebasemessagingservice_enabled resource switch).
 *
 * Android delivers an FCM message to a single service, but this app has two consumers: Twilio
 * Voice (incoming calls) and expo-notifications (message notifications). Twilio payloads go to
 * the Voice SDK first — the exact call its own service makes; everything else falls through to
 * Expo's service implementation, inherited unchanged.
 */
class MimtFirebaseMessagingService : ExpoFirebaseMessagingService() {
  override fun onMessageReceived(remoteMessage: RemoteMessage) {
    // Same wake lock as Twilio's own service: keep the device awake while an invite is handled.
    val pm = getSystemService(POWER_SERVICE) as PowerManager
    if (!pm.isInteractive) {
      @Suppress("DEPRECATION")
      pm.newWakeLock(
        PowerManager.SCREEN_DIM_WAKE_LOCK or PowerManager.ACQUIRE_CAUSES_WAKEUP,
        "MimtFirebaseMessagingService:notificationLock",
      ).acquire(30_000)
    }

    val data = remoteMessage.data
    if (
      data.isNotEmpty() &&
      Voice.handleMessage(this, data, VoiceFirebaseMessagingService.MessageHandler(), CallMessageListenerProxy())
    ) {
      return // A Twilio Voice payload (call invite / cancellation): handled.
    }
    super.onMessageReceived(remoteMessage)
  }
}
`;

// App-level override of the Twilio Voice SDK's own switch: resources in the app module override
// the library's res/values/config.xml default (true), so the SDK's built-in service is disabled
// and this app's unified service is the only FCM entry point.
const TWILIO_CONFIG_XML = `<?xml version="1.0" encoding="utf-8"?>
<resources>
  <!-- Twilio Voice SDK out-of-band Firebase Messaging arrangement: the built-in
       VoiceFirebaseMessagingService is disabled; ca.mimt.app.MimtFirebaseMessagingService
       receives every FCM message and forwards Twilio payloads to the SDK itself.
       Written by plugins/withUnifiedFirebaseMessaging.js. -->
  <bool name="twiliovoicereactnative_firebasemessagingservice_enabled">false</bool>
</resources>
`;

/** Adds the unified service + removes Expo's service declaration. Pure and idempotent. */
function applyManifest(manifest) {
  manifest.manifest.$ = manifest.manifest.$ ?? {};
  if (!manifest.manifest.$["xmlns:tools"]) {
    manifest.manifest.$["xmlns:tools"] = "http://schemas.android.com/tools";
  }
  const application = manifest.manifest.application?.[0];
  if (!application) throw new Error("withUnifiedFirebaseMessaging: no <application> in AndroidManifest.xml");
  application.service = application.service ?? [];

  if (!application.service.some((s) => s.$?.["android:name"] === EXPO_SERVICE_NAME)) {
    application.service.push({ $: { "android:name": EXPO_SERVICE_NAME, "tools:node": "remove" } });
  }

  if (!application.service.some((s) => s.$?.["android:name"] === SERVICE_NAME)) {
    application.service.push({
      $: { "android:name": SERVICE_NAME, "android:exported": "false" },
      "intent-filter": [{ action: [{ $: { "android:name": MESSAGING_EVENT } }] }],
    });
  }
  return manifest;
}

const GRADLE_MARKER = "// mimt-unified-fcm";

const GRADLE_DEPENDENCIES = `
    ${GRADLE_MARKER}: compile-time visibility for MimtFirebaseMessagingService — both libraries
    // declare these as implementation (hidden from the app module's compiler). Versions match the
    // ones already resolved in this build; the runtime graph is unchanged.
    implementation "com.google.firebase:firebase-messaging:25.0.1"
    implementation "com.twilio:voice-android:6.10.3"`;

/** Adds the two compile-time dependencies to the app module's build.gradle. Pure, idempotent. */
function applyBuildGradle(gradle) {
  if (gradle.includes(GRADLE_MARKER)) return gradle;
  const block = /^dependencies\s*\{/m;
  if (!block.test(gradle)) {
    throw new Error("withUnifiedFirebaseMessaging: dependencies block not found in android/app/build.gradle");
  }
  return gradle.replace(block, (line) => line + GRADLE_DEPENDENCIES);
}

function withUnifiedFirebaseMessaging(config) {
  config = withAndroidManifest(config, (cfg) => {
    cfg.modResults = applyManifest(cfg.modResults);
    return cfg;
  });

  config = withAppBuildGradle(config, (cfg) => {
    if (cfg.modResults.language !== "groovy") {
      throw new Error("withUnifiedFirebaseMessaging: only a Groovy build.gradle is supported");
    }
    cfg.modResults.contents = applyBuildGradle(cfg.modResults.contents);
    return cfg;
  });

  return withDangerousMod(config, [
    "android",
    async (cfg) => {
      const packageName = cfg.android?.package;
      if (!packageName) throw new Error("withUnifiedFirebaseMessaging: android.package is not set");
      const appRoot = path.join(cfg.modRequest.platformProjectRoot, "app", "src", "main");

      const serviceDir = path.join(appRoot, "java", ...packageName.split("."));
      await fs.promises.mkdir(serviceDir, { recursive: true });
      await fs.promises.writeFile(path.join(serviceDir, "MimtFirebaseMessagingService.kt"), KOTLIN_SOURCE);

      const valuesDir = path.join(appRoot, "res", "values");
      await fs.promises.mkdir(valuesDir, { recursive: true });
      await fs.promises.writeFile(path.join(valuesDir, "twilio-voice-config.xml"), TWILIO_CONFIG_XML);

      return cfg;
    },
  ]);
}

module.exports = withUnifiedFirebaseMessaging;
module.exports.applyManifest = applyManifest;
module.exports.applyBuildGradle = applyBuildGradle;
module.exports.KOTLIN_SOURCE = KOTLIN_SOURCE;
module.exports.TWILIO_CONFIG_XML = TWILIO_CONFIG_XML;
module.exports.SERVICE_NAME = SERVICE_NAME;
module.exports.EXPO_SERVICE_NAME = EXPO_SERVICE_NAME;
