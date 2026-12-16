// Fix 5 批次 A + UI-322 补丁（UTF-8 安全，幂等）
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';

function edit(file, fn) {
  const before = readFileSync(file, 'utf8');
  const after = fn(before);
  if (after === before) return false;
  writeFileSync(file, after, 'utf8');
  console.log('patched', file);
  return true;
}

/* A1: 旧升级脚本版本硬守卫 */
edit('scripts/apply-1260-alpha7-fix.mjs', s => {
  if (s.includes('BLOCKED_VERSION_GUARD')) return s;
  const anchor = "const already=/\\bversionName\\s+['\"]1\\.26\\.0-alpha\\.7\\.fix['\"]/.test(g);";
  if (!s.includes(anchor)) throw new Error('apply script version anchor not found');
  return s.replace(anchor,
    "// BLOCKED_VERSION_GUARD: 已进入 fix.N（N>=2）的工程禁止再运行本脚本，否则会把旧的 native Java/资源覆盖回去。\n" +
    "if(/\\bversionName\\s+['\"]1\\.26\\.0-alpha\\.7\\.fix\\.\\d+['\"]/.test(g)||/\\bversionName\\s+['\"]1\\.26\\.0-alpha\\.(?:8|9|1\\d)/.test(g))throw Error('Refusing to overwrite: project is already at a later fix/alpha build. Use Build_APK.bat only.');\n" +
    anchor);
});

/* A2: busy_timeout 查询用 try-with-resources 关闭 Cursor */
edit('native/MomentDataPlugin.java', s => {
  const old = 'try{Cursor bc=db.rawQuery("PRAGMA busy_timeout=5000",null);bc.moveToFirst();bc.close();}catch(Exception ignored){}';
  const neu = 'try(Cursor bc=db.rawQuery("PRAGMA busy_timeout=5000",null)){bc.moveToFirst();}catch(Exception ignored){}';
  if (s.includes(neu)) return s;
  if (s.split(old).length - 1 !== 1) throw new Error('busy_timeout statement not found exactly once');
  return s.split(old).join(neu);
});

/* A3: NATIVE-001 外观重新同步 */
edit('native/security-ui.js', s => {
  if (s.includes('fix5AppearanceResync')) return s;
  const anchor = 'const oldTheme252=applyTheme;applyTheme=function(){oldTheme252();nativeAppearance()};';
  if (!s.includes(anchor)) throw new Error('applyTheme wrapper anchor not found');
  const add = anchor + `
/* Alpha 7 Fix 5 (NATIVE-001): 小窗恢复全屏、系统深浅切换、任务切回后原生窗口/状态栏颜色可能与 WebView 脱节。
   去重键纳入系统深色偏好；恢复可见/前台/focus 时先清键再发一次，值真的没变时原生侧仍会跳过绘制。
   这里不请求布局或 Insets，不会重新引入 BUG-001 的 layout→paint 回路。 */
const fix5SysDark=matchMedia('(prefers-color-scheme: dark)');
function fix5ResyncAppearance(){if(!NS)return;appearanceKeyA2='';nativeAppearance()}
fix5SysDark.addEventListener?.('change',()=>{appearanceKeyA2='';applyTheme()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fix5ResyncAppearance()});
window.addEventListener('focus',()=>fix5ResyncAppearance());
try{NS?.addListener?.('foreground',()=>fix5ResyncAppearance())}catch(e){}
const fix5KeyFn=nativeAppearance;
nativeAppearance=function(){const p=paletteFor(state.settings.themePreset);const k=JSON.stringify({background:p.bg,navigation:p.surface,light:document.documentElement.dataset.theme==='light',sys:fix5SysDark.matches});if(k!==appearanceKeyA2)appearanceKeyA2='';return fix5KeyFn()};`;
  return s.replace(anchor, add);
});

/* UI-322: 六种桌面图标主体缩至当前的 80%（3.15 → 2.52，pivot/translate 不变以保持居中） */
const dirs = ['native/launcher-res/drawable', 'native/launcher-res/mipmap-anydpi', 'native/launcher-res/mipmap-anydpi-v26', 'native/launcher-res/mipmap-anydpi-v33'];
let scaled = 0;
for (const dir of dirs) {
  let names;
  try { names = readdirSync(dir).filter(f => f.endsWith('.xml') && f.startsWith('mj_launcher_')); } catch { continue; }
  for (const name of names) {
    const changed = edit(join(dir, name), s => {
      if (!s.includes('android:scaleX="3.15"')) return s;
      return s.split('android:scaleX="3.15"').join('android:scaleX="2.52"').split('android:scaleY="3.15"').join('android:scaleY="2.52"');
    });
    if (changed) scaled++;
  }
}
console.log('icon vectors scaled:', scaled);
console.log('fix5 batch done');
