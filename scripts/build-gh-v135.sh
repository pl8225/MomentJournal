#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${MJ_DEBUG_KEYSTORE_B64:?Set original debug keystore secret; no unsigned or replacement-key build is published}"
: "${ANDROID_HOME:?Android SDK missing}"
export LC_ALL=C
out=output/trial07
apk=android/app/build/outputs/apk/debug/app-debug.apk
mkdir -p "$out"
umask 077
keydir=$(mktemp -d "${RUNNER_TEMP:-/tmp}/mj91-key.XXXXXX")
key="$keydir/original.keystore"
trap 'rm -rf -- "$keydir"' EXIT
export MJ_CI_DEBUG_STORE="$key"
printf '%s' "$MJ_DEBUG_KEYSTORE_B64" | base64 --decode > "$key"
unset MJ_DEBUG_KEYSTORE_B64
# Android standard debug alias and password; prove certificate before building.
expected=d74868f7242a1fdb915eb672bd4fc196bbf9f73cd49ad73fdbfdeb57d90c6023
actual=$(keytool -exportcert -keystore "$key" -storepass android -alias androiddebugkey | sha256sum | cut -d' ' -f1)
[[ "$actual" == "$expected" ]] || { echo 'Original signing certificate mismatch' >&2; exit 1; }
(cd android && bash gradlew --no-daemon assembleDebug -PmjVaultLab=false -PmjVaultAuthLab=false)
bt="$ANDROID_HOME/build-tools/36.0.0"
"$bt/apksigner" verify --verbose --print-certs "$apk" > "$out/SIGNER_V135.txt"
grep -Fx "Signer #1 certificate SHA-256 digest: $expected" "$out/SIGNER_V135.txt"
[[ $(grep -c '^Signer #[0-9]* certificate SHA-256 digest:' "$out/SIGNER_V135.txt") == 1 ]]
"$bt/aapt2" dump badging "$apk" > "$out/APK_INFO_V135.txt"
grep -F "name='com.qneruck.momentjournal' versionCode='135' versionName='1.28.0'" "$out/APK_INFO_V135.txt"
node scripts/release-policy.mjs "$out/APK_INFO_V135.txt" "$out/SIGNER_V135.txt"
node scripts/verify-build-88.mjs verify "$out/BUILD_INPUTS_V135.json" "$apk" "$out/BUILD_GATE_V135.json"
cp "$apk" "$out/MomentJournal-1.28.0-V135.apk"
(cd "$out" && sha256sum MomentJournal-1.28.0-V135.apk > SHA256SUMS.txt)
