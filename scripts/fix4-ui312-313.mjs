import {readFileSync, writeFileSync} from 'node:fs';

// UI-313：分隔线在选中/多选行上被选择器排除，导致"选中后分隔线消失"。
// 直接把排除条件移除，让分隔线在选中行同样渲染（线在行下方间隙内，不会被选中填充覆盖）。
const f = 'native/alpha4-ui.js';
let s = readFileSync(f, 'utf8');
const needle = '.journal-line:has(+.journal-line):not(.chosen34):not(.selected)::after';
const count = s.split(needle).length - 1;
if (count !== 1) throw new Error(`expected 1 divider selector, found ${count}`);
s = s.split(needle).join('.journal-line:has(+.journal-line)::after');

// UI-312：设置里的记录预览容器裁掉了行下间隙内的分隔线（.a6-preview .journal-line{overflow:hidden}）。
if (!s.includes("cssFix4.id='fix4-style'")) {
  s += `
/* Alpha 7 Fix 4: 预览容器不裁切行下间隙中的分隔线（UI-312） */
const cssFix4=document.createElement('style');cssFix4.id='fix4-style';cssFix4.textContent=\`
.a6-preview .journal-line{overflow:visible}
.a6-preview .line-editor{overflow:visible}
\`;document.head.append(cssFix4);
`;
}
writeFileSync(f, s, 'utf8');
console.log('UI-312/313 patched');
