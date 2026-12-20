#!/usr/bin/env bash
# Actual Android platform Perfetto recording, with a bounded 60-second config.
# Run from the host/Termux after an authorized ADB connection; never starts ADB or enables debugging itself.
set -Eeuo pipefail
cd "$(dirname "$0")/.."
OUT=${1:-"$PWD/MomentJournal-SystemTrace-$(date +%Y%m%d-%H%M%S).perfetto-trace"}
command -v adb >/dev/null || { echo 'ADB not installed'; exit 1; }
adb get-state | grep -Fx device >/dev/null
sdk=$(adb shell getprop ro.build.version.sdk | tr -d '\r')
[[ "$sdk" =~ ^[0-9]+$ ]] && (( sdk >= 29 )) || { echo 'Use Android System Tracing on older devices; this helper requires Android 10+'; exit 1; }
[[ ! -e "$OUT" ]] || { echo 'Output already exists; choose another name'; exit 1; }
remote="/data/misc/perfetto-traces/mj109-$(date +%s)-$$.perfetto-trace"
trap 'adb shell rm -f "$remote" >/dev/null 2>&1 || true' EXIT
printf '%s\n' '60s trace: switch to Moment Journal, start in-app native sampling, perform actions, stop and export before trace ends.' 'System trace may contain information about other apps; keep private.'
adb shell perfetto --txt -c - -o "$remote" < tests/109/system-trace.pbtxt
adb pull "$remote" "$OUT"
test -s "$OUT"
sha256sum "$OUT"
echo "Saved $OUT — open in https://ui.perfetto.dev/"
