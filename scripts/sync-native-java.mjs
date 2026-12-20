// 幂等同步：native/ 权威资源 → android/ 实际编译目录
// 1) native/*.java → android/app/src/main/java/com/qneruck/momentjournal/（UTF-8 无 BOM、LF）
// 2) native/launcher-res/<dir>/<file> → android/app/src/main/res/<dir>/<file>
// 源文件与目的文件都做同一套规范化（去 BOM、CRLF/CR → LF），保证 Windows 检出（core.autocrlf）后
// 编译产物与权威源字节一致。任一步失败或校验不一致即中止构建，避免"改了源码但 APK 没变"。
import {readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const JAVA_DEST = ['android', 'app', 'src', 'main', 'java', 'com', 'qneruck', 'momentjournal'];
const RES_DEST = ['android', 'app', 'src', 'main', 'res'];
const FILES = ['MomentDataPlugin.java', 'MomentSecurityPlugin.java', 'Approval63.java', 'MomentPerfettoPlugin.java'];
const MOJIBAKE = [/鏃惰/, /锛€/, /銆€/, /\uFFFD/, /楠岃/, /浣跨敤/];
// 规范化：去 UTF-8 BOM，统一换行为 LF（同时处理 CRLF 与孤立 CR）
const norm = s => s.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
// 源与目的共用同一条读取路径：读入即规范化，任何平台/检出配置下结果一致
const readNormalized = file => norm(readFileSync(file, 'utf8'));
const hasCR = s => s.indexOf('\r') >= 0;

function syncJava(file) {
  const src = join(root, 'native', file);
  const dest = join(root, ...JAVA_DEST, file);
  if (!existsSync(src)) throw new Error('missing authoritative source: native/' + file);
  // 源文件读取后立即规范化（源本身若为 CRLF 也不会污染目的文件）
  const text = readNormalized(src);
  if (hasCR(text)) throw new Error('normalize failed on source: native/' + file);
  for (const re of MOJIBAKE) {
    if (re.test(text)) throw new Error(`native/${file} contains mojibake (${re}); fix encoding before building`);
  }
  if (!existsSync(dest)) mkdirSync(dirname(dest), {recursive: true});
  writeFileSync(dest, text, 'utf8');
  const back = readFileSync(dest, 'utf8');
  if (back !== text) throw new Error('sync verification failed for ' + file);
  if (hasCR(back)) throw new Error('sync verification failed (CRLF) for ' + file);
  return `${file}(${Buffer.byteLength(text)}B)`;
}

function syncLauncherRes() {
  const base = join(root, 'native', 'launcher-res');
  if (!existsSync(base)) return 0;
  let copied = 0;
  for (const dir of readdirSync(base)) {
    const srcDir = join(base, dir);
    if (!statSync(srcDir).isDirectory()) continue;
    const dstDir = join(root, ...RES_DEST, dir);
    mkdirSync(dstDir, {recursive: true});
    for (const name of readdirSync(srcDir)) {
      const src = join(srcDir, name);
      if (!statSync(src).isFile()) continue;
      const text = readNormalized(src);
      const dst = join(dstDir, name);
      writeFileSync(dst, text, 'utf8');
      if (readFileSync(dst, 'utf8') !== text) throw new Error('launcher res sync failed: ' + dir + '/' + name);
      copied++;
    }
  }
  return copied;
}

const results = FILES.map(syncJava);
const launcherCount = syncLauncherRes();
console.log(`Native synced: ${results.join(', ')}; launcher res ${launcherCount} files`);
