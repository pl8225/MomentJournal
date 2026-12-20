// Fix 7 / UI-307 首步：编辑页顶栏存在两套并列 !important 背景声明。
// 后一条（--editor-bg44 / --editor-filter44）本来就胜出，前一条只制造级联歧义与"矩形底色残留"的调试困难。
// 这里删掉前一条的背景/模糊声明，让顶栏背景与玻璃只由 --editor-* 变量驱动（视觉等价，行为收敛）。
import {readFileSync, writeFileSync} from 'node:fs';
const f = 'native/web-final.html';
let s = readFileSync(f, 'utf8');

const old = ':root .editor-shell>.editbar,:root[data-glass41=on] .editor-shell>.editbar{background:var(--bg)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none;border:0!important;border-radius:0!important;margin-inline:calc(-1 *';
const neu = ':root .editor-shell>.editbar,:root[data-glass41=on] .editor-shell>.editbar{box-shadow:none;border:0!important;border-radius:0!important;margin-inline:calc(-1 *';
if (s.includes(old)) {
  s = s.split(old).join(neu);
} else if (!s.includes(neu)) {
  throw new Error('editbar duplicate-background rule not found');
}
writeFileSync(f, s, 'utf8');
console.log('editor top-bar duplicate background removed');
