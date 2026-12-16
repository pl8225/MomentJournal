import {readFileSync, writeFileSync} from 'node:fs';
const j = JSON.parse(readFileSync('package.json', 'utf8'));
j.version = '1.26.0-alpha.7.fix.6';
writeFileSync('package.json', JSON.stringify(j, null, 2) + '\n');

const g = 'android/app/build.gradle';
let gr = readFileSync(g, 'utf8');
gr = gr.replace('versionCode 16', 'versionCode 17').replace('versionName "1.26.0-alpha.7.fix.5"', 'versionName "1.26.0-alpha.7.fix.6"');
writeFileSync(g, gr);

for (const [f, a, b] of [
  ['Build_APK.bat', 'fix.5-debug.apk', 'fix.6-debug.apk'],
  ['artifacts/dev-adb.ps1', 'fix.5-debug.apk', 'fix.6-debug.apk'],
  ['scripts/native-build-1260.mjs', 'Android Alpha 7 Fix 5 payload', 'Android Alpha 7 Fix 6 payload']
]) {
  let s = readFileSync(f, 'utf8');
  if (s.includes(b)) continue;
  if (!s.includes(a)) throw new Error('anchor missing ' + f);
  writeFileSync(f, s.split(a).join(b));
}

let pr = readFileSync('scripts/prepare-1260.mjs', 'utf8');
pr = pr.split('V1.26.0 Android Alpha 7 Fix 5</p>').join('V1.26.0 Android Alpha 7 Fix 6</p>');
pr = pr.replace('<h3>V1.26.0 Android Alpha 7 Fix 5</h3>',
  '<h3>V1.26.0 Android Alpha 7 Fix 6</h3><p>设置页缓存失效域收窄与首开渲染优化。</p><h3>V1.26.0 Android Alpha 7 Fix 5</h3>');
writeFileSync('scripts/prepare-1260.mjs', pr);
console.log('bumped to fix.6 / versionCode 17');
