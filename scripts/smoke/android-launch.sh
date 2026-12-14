#!/usr/bin/env bash
# Only used on a new hosted Actions VM and a new AVD. No accounts are present.
set -euo pipefail
(cd out && sha256sum -c SHA256SUMS)
export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$PATH"
# Allow only the hosted runner's current user to accelerate this disposable AVD.
if [[ ! -w /dev/kvm ]]; then sudo setfacl -m "u:$(id -un):rw" /dev/kvm; fi
case "${1:?channel}" in
  amazon|huawei) tag=default ;; # stock Android without Google Play services
  play|apkpure|aptoide|uptodown|samsung) tag=google_apis ;;
  *) exit 2 ;;
esac
image="system-images;android-35;$tag;x86_64"
echo "Android 35, $tag, $1"
# A truncated SDK download on a hosted runner can yield "unknown archive".
# Retry the package install only. A failed boot or app check always fails the job.
for attempt in 1 2 3; do
  if sdkmanager --install "emulator" "$image"; then break; fi
  if [[ $attempt == 3 ]]; then exit 1; fi
  sleep "$(( attempt * 12 ))"
done
# Recent command-line tools may choose XDG paths while the emulator reads ~/.android/avd.
# Pin both locations and the virtual disk path to the hosted runner's private job directory.
export ANDROID_USER_HOME="$RUNNER_TEMP/mimt-android"
export ANDROID_EMULATOR_HOME="$ANDROID_USER_HOME"
export ANDROID_AVD_HOME="$ANDROID_USER_HOME/avd"
mkdir -p "$ANDROID_AVD_HOME"
disk="$ANDROID_AVD_HOME/mimt_launch.avd"
avdmanager create avd --name mimt_launch --path "$disk" --package "$image" --device pixel_6 <<< no
test -s "$disk/config.ini"
if [[ ! -s "$ANDROID_AVD_HOME/mimt_launch.ini" ]]; then
  printf 'avd.ini.encoding=UTF-8\npath=%s\ntarget=android-35\n' "$disk" > "$ANDROID_AVD_HOME/mimt_launch.ini"
fi
if [[ ! -s "$ANDROID_AVD_HOME/mimt_launch.ini" ]] || ! emulator -list-avds | grep -Fx mimt_launch; then
  echo "::error::The Android emulator cannot find the newly created mimt_launch AVD."
  exit 1
fi
adb start-server
emulator @mimt_launch -cores 2 -memory 3072 -no-window -no-snapshot -gpu swiftshader -no-audio -no-boot-anim > "$RUNNER_TEMP/emulator.log" 2>&1 &
emulator_pid=$!
# Fail immediately if the emulator exits. Log only this empty emulator's startup messages.
trap 'tail -n 24 "$RUNNER_TEMP/emulator.log"' ERR
timeout 260 adb wait-for-device &
adb_pid=$!
wait -n "$adb_pid" "$emulator_pid"
if ! kill -0 "$emulator_pid" 2>/dev/null; then
  tail -n 24 "$RUNNER_TEMP/emulator.log"
  echo "::error::The emulator stopped before the device became available."
  exit 1
fi
for attempt in {1..100}; do
  kill -0 "$emulator_pid"
  if timeout 8 adb shell getprop sys.boot_completed 2>/dev/null | grep -q 1; then break; fi
  sleep 2
done
timeout 8 adb shell getprop sys.boot_completed | grep -q 1
adb shell input keyevent 82
adb shell wm dismiss-keyguard
adb shell settings put global window_animation_scale 0
adb shell settings put global transition_animation_scale 0
adb shell settings put global animator_duration_scale 0
# Let the AOSP launcher and its permission controller finish first-boot setup.
# Pixel Launcher on Google APIs images can still be unresponsive after 18s.
# Keep all screen assertions, give the emulator time to finish first boot.
if [[ "$tag" == google_apis ]]; then sleep 60; else sleep 25; fi
adb install out/*.apk
adb shell dumpsys package ca.mimt.app | grep -E 'versionCode=|versionName='
adb shell am start -W -n ca.mimt.app/.MainActivity
python3 scripts/smoke/android-welcome.py
(cd native-proof && sha256sum *.png > SHA256SUMS)
