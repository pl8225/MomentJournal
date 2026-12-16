import {readFileSync, writeFileSync} from 'node:fs';
const j = JSON.parse(readFileSync('package.json', 'utf8'));
j.version = '1.26.0-alpha.7.fix.4';
writeFileSync('package.json', JSON.stringify(j, null, 2) + '\n');

const g = 'android/app/build.gradle';
let gr = readFileSync(g, 'utf8');
gr = gr.replace('versionCode 14', 'versionCode 15').replace('versionName "1.26.0-alpha.7.fix.3"', 'versionName "1.26.0-alpha.7.fix.4"');
writeFileSync(g, gr);

for (const f of ['Build_APK.bat', 'artifacts/dev-adb.ps1']) {
  let s = readFileSync(f, 'utf8');
  s = s.split('MomentJournal_V1.26.0-alpha.7.fix.3-debug.apk').join('MomentJournal_V1.26.0-alpha.7.fix.4-debug.apk');
  s = s.split('output\\MomentJournal_V1.26.0-alpha.7.fix-debug.apk').join('output\\MomentJournal_V1.26.0-alpha.7.fix.4-debug.apk');
  writeFileSync(f, s);
}
console.log('bumped to', j.version);
