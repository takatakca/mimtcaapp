#!/usr/bin/env bash
# Run in the generated android/ directory. Retry only a rate-limited Gradle dependency download.
set -euo pipefail
log="$(mktemp "${RUNNER_TEMP:-/tmp}/mimt-gradle.XXXXXX")"
for attempt in 1 2 3; do
  if ./gradlew :app:assembleRelease --no-daemon -Dorg.gradle.jvmargs="-Xmx4096m -XX:MaxMetaspaceSize=1024m -Dfile.encoding=UTF-8" -PreactNativeArchitectures=arm64-v8a,armeabi-v7a,x86_64 2>&1 | tee "$log"; then
    exit 0
  fi
  if [[ "$attempt" == 3 ]] || ! grep -Eq 'Could not (GET|HEAD) .*Received status code 429' "$log"; then
    exit 1
  fi
  echo "::warning::Gradle dependency download rate limited. Waiting before retry."
  sleep "$((60 * attempt + RANDOM % 25))"
done
