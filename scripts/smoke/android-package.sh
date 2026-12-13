#!/usr/bin/env bash
# Inspect the actual Gradle output. A passing Expo config alone cannot prove a standalone APK.
set -euo pipefail
channel="${1:?store channel}"
apk="${2:?assembled APK}"
tools="$(find "${ANDROID_HOME:?}/build-tools" -mindepth 1 -maxdepth 1 -type d | sort -V | tail -1)"
"$tools/apksigner" verify "$apk"
badging="$("$tools/aapt" dump badging "$apk")"
grep -Fq "package: name='ca.mimt.app' versionCode='${ANDROID_VERSION_CODE:?}'" <<< "$badging"
grep -Fq "launchable-activity: name='ca.mimt.app.MainActivity'" <<< "$badging"
grep -Fq "android.permission.RECORD_AUDIO" <<< "$badging"
if [[ "$channel" != play ]] && grep -Eq "com.android.vending.BILLING|com.google.android.gms.permission.AD_ID|android.permission.ACCESS_ADSERVICES_" <<< "$badging"; then
  echo "::error::Unexpected Play billing or advertising permission in $channel"
  exit 1
fi
unzip -tq "$apk" assets/index.android.bundle
node apps/mobile/scripts/check-android-artifact.mjs "$channel" "$apk"
echo "PASS $channel — ca.mimt.app, APK signature, launcher, permissions, JS and channel settings"
