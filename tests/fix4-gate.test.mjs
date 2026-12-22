// GATE-01 回归测试：native/*.java 为权威源，必须与 Gradle 实际编译的 android Java 完全一致，
// 无 BOM、无 CRLF、无乱码，且构建链在打包前会自动同步；版本入口保持一致。
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const bin = p => readFileSync(new URL('../' + p, import.meta.url));
const D = 'android/app/src/main/java/com/qneruck/momentjournal/';

test('权威 native Java 与 Gradle 实际编译的 android Java 字节一致', () => {
  for (const f of ['MomentDataPlugin.java', 'MomentSecurityPlugin.java']) {
    assert.ok(existsSync(new URL('../native/' + f, import.meta.url)));
    assert.ok(existsSync(new URL('../' + D + f, import.meta.url)));
    assert.ok(bin('native/' + f).equals(bin(D + f)), f + ': native 与 android 拷贝不一致');
  }
});

test('Java 源为 UTF-8 无 BOM、LF，且不含乱码', () => {
  for (const f of ['MomentDataPlugin.java', 'MomentSecurityPlugin.java']) {
    const buf = bin('native/' + f);
    assert.notEqual(buf[0], 0xEF, f + ' 含 UTF-8 BOM');
    assert.ok(!buf.includes(Buffer.from('\r\n')), f + ' 含 CRLF');
    const text = buf.toString('utf8');
    assert.ok(!text.includes('\uFFFD'), f + ' 含替换字符');
    for (const re of [/鏃惰/, /楠岃/, /浣跨敤/]) assert.ok(!re.test(text), f + ' 含乱码 ' + re);
    assert.match(text, /[\u4e00-\u9fff]{2,}/, f + ' 中文文案缺失');
  }
});

test('Fix2 原生修复必须存在于 Gradle 实际编译的源码中', () => {
  const d = read(D + 'MomentDataPlugin.java');
  const s = read(D + 'MomentSecurityPlugin.java');
  assert.match(d, /PRAGMA busy_timeout=5000/);
  assert.match(d, /pickerLostA7\(\)/);
  assert.match(d, /Export verification failed/);
  assert.match(d, /SELECT id,at FROM recovery_a7/);
  assert.match(d, /return ok\(db\.delete\("kv","k=\?",new String\[\]\{k\}\)>0\)/);
  assert.match(s, /isDestroyed\(\)/);
  assert.match(s, /if\(top!=lastTop\|\|bottom!=lastBottom\)\{\s*lastTop=top;\s*lastBottom=bottom;/);
});

test('构建链在打包前同步权威 Java', () => {
  const build = read('scripts/native-build-1260.mjs');
  assert.match(build, /import '\.\/sync-native-java\.mjs';/);
  const sync = read('scripts/sync-native-java.mjs');
  assert.match(sync, /MOJIBAKE/);
  assert.match(sync, /sync verification failed/);
});

test('版本入口一致：package.json / Gradle / 构建脚本 / 可见版本', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.version, /^1\.28\.0$/);
  const ver = pkg.version;
  const gradle = read('android/app/build.gradle');
  assert.ok(gradle.includes('versionName "' + ver + '"'), 'Gradle versionName 应与 package.json 一致');
  assert.ok(Number((gradle.match(/versionCode (\d+)/) || [])[1]) >= 15);
  assert.ok(read('Build_APK.bat').includes('MomentJournal-' + ver + '-V132.apk'), 'Build_APK 输出名应跟随版本');
  assert.ok(gradle.includes('mjPerfTest") ? "-codex-perf46-local" : ""'));
  assert.ok(read('native/trial07-b28.js').includes('V1.28.0'));
  assert.ok(read('scripts/prepare-1260.mjs').includes('Prepared 1.28.0 Android payload (V132)'));
  assert.match(read('scripts/prepare-1260.mjs'), /V1\.26\.0 Android Alpha 7 Fix \d/);
});
