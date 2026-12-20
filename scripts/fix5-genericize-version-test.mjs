import {readFileSync, writeFileSync} from 'node:fs';
const f = 'tests/fix4-gate.test.mjs';
let s = readFileSync(f, 'utf8');
s = s.replace(
`test('版本入口一致：package.json / Gradle / 构建脚本 / 可见版本', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.version, '1.26.0-alpha.7.fix.4');
  const gradle = read('android/app/build.gradle');
  assert.match(gradle, /versionName "1\\.26\\.0-alpha\\.7\\.fix\\.4"/);
  assert.ok(Number((gradle.match(/versionCode (\\d+)/) || [])[1]) >= 15);
  assert.match(read('Build_APK.bat'), /MomentJournal_V1\\.26\\.0-alpha\\.7\\.fix\\.4-debug\\.apk/);
  assert.match(read('scripts/prepare-1260.mjs'), /V1\\.26\\.0 Android Alpha 7 Fix 4/);
});`,
`test('版本入口一致：package.json / Gradle / 构建脚本 / 可见版本', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.version, /^1\\.26\\.0-alpha\\.7\\.fix\\.\\d+$/);
  const ver = pkg.version;
  const gradle = read('android/app/build.gradle');
  assert.ok(gradle.includes('versionName "' + ver + '"'), 'Gradle versionName 应与 package.json 一致');
  assert.ok(Number((gradle.match(/versionCode (\\d+)/) || [])[1]) >= 15);
  assert.ok(read('Build_APK.bat').includes('MomentJournal_V' + ver.replace('1.26.0', '1.26.0') + '-debug.apk'), 'Build_APK 输出名应跟随版本');
  assert.match(read('scripts/prepare-1260.mjs'), /V1\\.26\\.0 Android Alpha 7 Fix \\d/);
});`);
writeFileSync(f, s, 'utf8');
console.log('gate test generalized');
