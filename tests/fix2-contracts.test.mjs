// Alpha 7 Fix 2 回归契约测试：锁定本轮修复的源码行为，防止后续构建再次退化。
// 运行：node --test tests/fix2-contracts.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const web = read('native/web-final.html');
const a4 = read('native/alpha4-ui.js');
const a3 = read('native/alpha3-ui.js');
const androidUi = read('native/android-ui.js');
const dataPlugin = read('android/app/src/main/java/com/qneruck/momentjournal/MomentDataPlugin.java');
const secPlugin = read('android/app/src/main/java/com/qneruck/momentjournal/MomentSecurityPlugin.java');
const cfg = JSON.parse(read('capacitor.config.json'));
const pkg = JSON.parse(read('package.json'));
const gradle = read('android/app/build.gradle');

test('写入失败不再从 save()/flushWrite58() 逃逸，并保留 dirty 状态与重试', () => {
  assert.match(web, /let writeTimer58=0,writePending58=false,typing58=false,saved58Dirty=false,writeRetry58=0/);
  assert.match(web, /function markSaved58\(ok\)\{saved58Dirty=!ok/);
  // save() 与 flushWrite58() 都必须用 try/catch 包住真正的写入
  assert.equal((web.match(/try\{ok=writeState58\(\)===true\}catch\(e\)\{ok=false\}/g) || []).length, 2);
  // 失败后重新排队并指数退避
  assert.match(web, /writeRetry58=Math\.min\(30000,Math\.max\(1000,\(writeRetry58\|\|500\)\*2\)\)/);
  // 保存指示器反映真实状态
  assert.match(web, /id="saved" class="save">\$\{saved58Dirty\?'保存失败'/);
});

test('回收站恢复与永久删除校验 save() 结果并能回滚', () => {
  assert.ok(web.includes('function restoreTrash19(k){let ts=state.trash.filter'));
  assert.ok(web.includes('if(!save()){state.entries=keep.entries;state.trash=keep.trash;state.groups=keep.groups;'));
  assert.ok(web.includes("if(a.startsWith('purgeyes19:')){let keep=state.trash.slice();"));
  assert.ok(web.includes('if(!save()){state.trash=keep;render();trashDialog19();toast('));
  assert.match(web, /toast\('记录已不在回收站'\)/);
});

test('撤销/重做校验写入结果，失败时回滚栈与正文', () => {
  assert.match(web, /function historyApply\(isRedo\)\{[\s\S]{0,900}if\(!save\(\)\)\{Object\.assign\(e,backup\);from\.push\(target\)/);
});

test('启动 sanitize 静默裁剪会被计数并提示，不再无声丢记录', () => {
  assert.match(web, /const parsed=JSON\.parse\(raw\),inCount=Array\.isArray\(parsed&&parsed\.entries\)\?parsed\.entries\.length:0;/);
  assert.match(web, /if\(inCount!==outCount\)\{loadNotice58=tr\('载入时跳过 '\)/);
});

test('首次进入设置启用分区级 content-visibility（S03 性能修复）', () => {
  assert.match(a4, /#app \.settings-section\{content-visibility:auto;contain-intrinsic-size:auto 1200px\}/);
  // 触摸目标不低于 44px
  assert.match(a4, /:root \.select-trigger\{min-height:44px\}/);
  assert.match(a4, /:root \.a5-filter-button\{min-height:44px;min-width:44px\}/);
});

test('多选工具栏不再折行；日历紧凑格不再硬锁高度', () => {
  assert.match(a4, /\.selection-actions34\{[^}]*flex-wrap:nowrap!important/);
  assert.doesNotMatch(a4, /\.calendar\.compact58 \.calcell\{height:36px!important/);
  assert.match(a4, /\.calendar\.compact58 \.calcell\{min-height:36px!important;aspect-ratio:auto!important/);
});

test('记录标题字号设置真正生效（CSS 变量优先于硬编码 !important）', () => {
  assert.match(web, /\.titleinput\{font-size:var\(--titleSizeA4,calc\(var\(--ui-scale,1\)\*24px\)\)!important/);
  assert.match(web, /\.titleinput\{font-size:var\(--titleSizeA4,calc\(var\(--ui-scale,1\)\*22px\)\)!important/);
});

test('编辑页吸顶工具栏不再硬编码 54px，跟随安全区与顶栏高度', () => {
  assert.match(web, /\.editor-shell \.v12-toolbar\.sticky-top\{top:calc\(var\(--safeTopA2,0px\) \+ var\(--editbar-height43,var\(--editbarMinA4,44px\)\) \+ 6px\)!important\}/);
  assert.doesNotMatch(web, /\.v12-toolbar\.sticky-top\{top:54px!important\}/);
});

test('底部安全区统一为 max(env, 原生变量)，避免 zoom 下错位', () => {
  assert.match(a3, /\.selection-bar34\{[^}]*max\(env\(safe-area-inset-bottom\),var\(--safeBottomA2,0px\)\)/);
});

test('原生：SQLite 具备 busy_timeout，避免双连接并发写直接失败', () => {
  // PRAGMA busy_timeout 必须用 rawQuery（execSQL 在 Android 上会抛异常导致数据库无法打开）
  assert.match(dataPlugin, /db\.rawQuery\("PRAGMA busy_timeout=5000"/);
  assert.match(dataPlugin, /PRAGMA synchronous=FULL/);
});

test('原生：文件选择器 call 丢失时通知前端，且导出后回读校验', () => {
  assert.equal((dataPlugin.match(/if\(call==null\)\{pickerLostA7\(\);return;\}/g) || []).length, 3);
  assert.match(dataPlugin, /private void pickerLostA7\(\)/);
  assert.match(dataPlugin, /notifyListeners\("pickerLost"/);
  assert.match(dataPlugin, /Export verification failed/);
  assert.match(dataPlugin, /import java\.util\.Arrays;/);
  // 前端超时 + pickerLost 复位
  assert.match(androidUi, /ND260\.addListener\('pickerLost'/);
  assert.match(androidUi, /FILE_TIMEOUT_260=90000/);
});

test('原生：完整性检查覆盖 A7 恢复点；removeItem 反映真实删除结果', () => {
  assert.match(dataPlugin, /SELECT id,at FROM recovery_a7/);
  assert.match(dataPlugin, /\.put\("recovery",r\)/);
  assert.match(dataPlugin, /return ok\(db\.delete\("kv","k=\?",new String\[\]\{k\}\)>0\)/);
});

test('原生：insets 上报空指针防护与 safeInsets 兜底', () => {
  assert.match(secPlugin, /Activity act=getActivity\(\);if\(observedDecor!=null && act!=null && !act\.isFinishing\(\) && !act\.isDestroyed\(\)\)/);
  assert.match(secPlugin, /if\(top!=lastTop\|\|bottom!=lastBottom\)\{\s*lastTop=top;\s*lastBottom=bottom;/);
});

test('初次或过渡中的安全区读取沿用最近已上报值', () => {
  assert.match(secPlugin, /web\.isLayoutRequested\(\) \|\| decor\.isLayoutRequested\(\)/);
  assert.match(secPlugin, /call\.resolve\(r==null\?cachedInsets\(\):r\)/);
  assert.doesNotMatch(secPlugin, /setBackgroundDrawable\(/);
});

test('交付配置：版本号为 fix.2 或更高，versionCode 递增，调试开关为布尔值', () => {
  assert.equal(typeof cfg.android.webContentsDebuggingEnabled, 'boolean');
  assert.match(pkg.version, /^1\.26\.0-alpha\.7\.fix(\.\d+)?$/);
  assert.match(gradle, /versionName "1\.26\.0-alpha\.7\.fix(\.\d+)?"/);
  const code = Number((gradle.match(/versionCode (\d+)/) || [])[1]);
  assert.ok(code >= 13, `versionCode 应 >= 13，实际 ${code}`);
});
