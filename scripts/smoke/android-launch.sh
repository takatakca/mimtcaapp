#!/usr/bin/env bash
# Only used on a new hosted Actions VM and a new AVD. No accounts are present.
set -euo pipefail
(cd out && sha256sum -c SHA256SUMS)
export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$PATH"
# Allow only the hosted runner's current user to accelerate this disposable AVD.
if [[ ! -w /dev/kvm ]]; then sudo setfacl -m "u:$(id -un):rw" /dev/kvm; fi
case "${1:?channel}" in
  amazon|huawei) tag=default ;; # stock Android without Google Play services
  play|apkpure|aptoide|samsung) tag=google_apis ;;
  *) exit 2 ;;
esac
image="system-images;android-35;$tag;x86_64"
echo "Android 35, $tag, $1"
sdkmanager --install "emulator" "$image"
# Use one explicit location for the SDK tools and emulator on hosted runners.
export ANDROID_USER_HOME="$RUNNER_TEMP/mimt-android"
export ANDROID_EMULATOR_HOME="$ANDROID_USER_HOME"
export ANDROID_AVD_HOME="$ANDROID_USER_HOME/avd"
mkdir -p "$ANDROID_AVD_HOME"
avdmanager create avd --name mimt_launch --package "$image" --device pixel_6 \
  --path "$ANDROID_AVD_HOME/mimt_launch.avd" <<< no
if [[ ! -s "$ANDROID_AVD_HOME/mimt_launch.ini" ]] || ! emulator -list-avds | grep -Fx mimt_launch; then
  echo "::error::The Android emulator cannot find the newly created mimt_launch AVD."
  exit 1
fi
emulator @mimt_launch -no-window -no-snapshot -gpu swiftshader_indirect -no-audio -no-boot-anim > "$RUNNER_TEMP/emulator.log" 2>&1 &
emulator_pid=$!
# Report startup failures from this empty emulator without logging app/session data.
trap 'tail -n 24 "$RUNNER_TEMP/emulator.log"' ERR
timeout 260 adb wait-for-device &
adb_pid=$!
wait -n "$adb_pid" "$emulator_pid"
if ! kill -0 "$emulator_pid" 2>/dev/null; then
  tail -n 24 "$RUNNER_TEMP/emulator.log"
  echo "::error::The emulator stopped before the device became available."
  exit 1
fi
timeout 200 bash -c 'until adb shell getprop sys.boot_completed | grep -q 1; do sleep 2; done'
adb shell input keyevent 82
adb shell wm dismiss-keyguard
adb shell settings put global window_animation_scale 0
adb shell settings put global transition_animation_scale 0
adb shell settings put global animator_duration_scale 0
adb install out/*.apk
adb shell dumpsys package ca.mimt.app | grep -E 'versionCode=|versionName='
adb shell am start -W -n ca.mimt.app/.MainActivity
python3 scripts/smoke/android-welcome.py
(cd native-proof && sha256sum *.png > SHA256SUMS)
