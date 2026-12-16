import {readFileSync, writeFileSync} from 'node:fs';
const j = JSON.parse(readFileSync('package.json', 'utf8'));
j.version = '1.26.0-alpha.7.fix.9';
writeFileSync('package.json', JSON.stringify(j, null, 2) + '\n');
const g = 'android/app/build.gradle';
let gr = readFileSync(g, 'utf8');
gr = gr.replace('versionCode 19', 'versionCode 20').replace('versionName "1.26.0-alpha.7.fix.8"', 'versionName "1.26.0-alpha.7.fix.9"');
writeFileSync(g, gr);
for (const f of ['Build_APK.bat', 'artifacts/dev-adb.ps1']) {
  writeFileSync(f, readFileSync(f, 'utf8').split('fix.8-debug.apk').join('fix.9-debug.apk'));
}
writeFileSync('scripts/native-build-1260.mjs', readFileSync('scripts/native-build-1260.mjs', 'utf8').split('Fix 8 payload').join('Fix 9 payload'));
writeFileSync('scripts/prepare-1260.mjs', readFileSync('scripts/prepare-1260.mjs', 'utf8').split('V1.26.0 Android Alpha 7 Fix 8</p>').join('V1.26.0 Android Alpha 7 Fix 9</p>'));
console.log('bumped fix.9 / versionCode 20');
