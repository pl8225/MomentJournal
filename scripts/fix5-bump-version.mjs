import {readFileSync, writeFileSync} from 'node:fs';
const j = JSON.parse(readFileSync('package.json', 'utf8'));
j.version = '1.26.0-alpha.7.fix.5';
writeFileSync('package.json', JSON.stringify(j, null, 2) + '\n');

const g = 'android/app/build.gradle';
let gr = readFileSync(g, 'utf8');
gr = gr.replace('versionCode 15', 'versionCode 16').replace('versionName "1.26.0-alpha.7.fix.4"', 'versionName "1.26.0-alpha.7.fix.5"');
writeFileSync(g, gr);

const swap = [
  ['Build_APK.bat', 'MomentJournal_V1.26.0-alpha.7.fix.4-debug.apk', 'MomentJournal_V1.26.0-alpha.7.fix.5-debug.apk'],
  ['artifacts/dev-adb.ps1', 'MomentJournal_V1.26.0-alpha.7.fix.4-debug.apk', 'MomentJournal_V1.26.0-alpha.7.fix.5-debug.apk'],
  ['scripts/native-build-1260.mjs', 'Android Alpha 7 Fix 4 payload bundled', 'Android Alpha 7 Fix 5 payload bundled']
];
for (const [f, a, b] of swap) {
  let s = readFileSync(f, 'utf8');
  if (s.includes(b)) continue;
  if (!s.includes(a)) throw new Error('anchor missing in ' + f + ': ' + a);
  writeFileSync(f, s.split(a).join(b));
}

let pr = readFileSync('scripts/prepare-1260.mjs', 'utf8');
pr = pr.split('V1.26.0 Android Alpha 7 Fix 4</p>').join('V1.26.0 Android Alpha 7 Fix 5</p>');
pr = pr.replace('<h3>V1.26.0 Android Alpha 7 Fix 4</h3><p>原生 Java 构建来源一致性、分隔线与设置依赖修复。</p>',
  '<h3>V1.26.0 Android Alpha 7 Fix 5</h3><p>原生构建守卫、窗口外观恢复、桌面图标比例与玻璃/动画一致性。</p><h3>V1.26.0 Android Alpha 7 Fix 4</h3><p>原生 Java 构建来源一致性、分隔线与设置依赖修复。</p>');
writeFileSync('scripts/prepare-1260.mjs', pr);
console.log('bumped to fix.5 / versionCode 16');
