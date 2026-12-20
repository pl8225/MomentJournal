import {readFileSync, writeFileSync} from 'node:fs';
const j = JSON.parse(readFileSync('package.json', 'utf8'));
j.version = '1.26.0-alpha.7.fix.11';
writeFileSync('package.json', JSON.stringify(j, null, 2) + '\n');
const g = 'android/app/build.gradle';
let gr = readFileSync(g, 'utf8');
gr = gr.replace('versionCode 21', 'versionCode 22').replace(/versionName "[^"]+"/, 'versionName "1.26.0-alpha.7.fix.11"');
writeFileSync(g, gr);
for (const f of ['Build_APK.bat', 'artifacts/dev-adb.ps1']) {
  writeFileSync(f, readFileSync(f, 'utf8').split('fix.10-debug.apk').join('fix.11-debug.apk'));
}
writeFileSync('scripts/native-build-1260.mjs', readFileSync('scripts/native-build-1260.mjs', 'utf8').split('Fix 10 payload').join('Fix 11 payload'));
writeFileSync('scripts/prepare-1260.mjs', readFileSync('scripts/prepare-1260.mjs', 'utf8').split('V1.26.0 Android Alpha 7 Fix 10</p>').join('V1.26.0 Android Alpha 7 Fix 11</p>'));
console.log('bumped fix.11 / versionCode 22');
