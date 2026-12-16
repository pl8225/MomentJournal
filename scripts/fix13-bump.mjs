import {readFileSync, writeFileSync} from 'node:fs';
const j = JSON.parse(readFileSync('package.json', 'utf8'));
j.version = '1.26.0-alpha.7.fix.13';
writeFileSync('package.json', JSON.stringify(j, null, 2) + '\n');
const g = 'android/app/build.gradle';
let gr = readFileSync(g, 'utf8');
gr = gr.replace('versionCode 23', 'versionCode 24').replace(/versionName "[^"]+"/, 'versionName "1.26.0-alpha.7.fix.13"');
writeFileSync(g, gr);
for (const f of ['Build_APK.bat', 'artifacts/dev-adb.ps1']) {
  writeFileSync(f, readFileSync(f, 'utf8').split('fix.12-debug.apk').join('fix.13-debug.apk'));
}
writeFileSync('scripts/native-build-1260.mjs', readFileSync('scripts/native-build-1260.mjs', 'utf8').split('Fix 12 payload').join('Fix 13 payload'));
writeFileSync('scripts/prepare-1260.mjs', readFileSync('scripts/prepare-1260.mjs', 'utf8').split('V1.26.0 Android Alpha 7 Fix 12</p>').join('V1.26.0 Android Alpha 7 Fix 13</p>'));
console.log('bumped fix.13 / versionCode 24');
