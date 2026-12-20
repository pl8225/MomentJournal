// Fix 10：玻璃 DIY 参数完整性（UI-306/316）
// 1) 材质层的高光/阴影改用 DIY 变量（--shine54 / --shadow54），高光为 0 时不再残留。
// 2) 容器内控件只去除嵌套模糊，不再强行清空 background-image/box-shadow，
//    以保留胶囊、芯片自身的 DIY 外观配置与选中状态。
import {readFileSync, writeFileSync} from 'node:fs';
const f = 'native/alpha4-ui.js';
let s = readFileSync(f, 'utf8');
let n = 0;

const pairs = [
  ['--mj-mat-shine:inset 0 1px 0 color-mix(in srgb,var(--fg) 6%,transparent);',
   '--mj-mat-shine:inset 0 1px 0 color-mix(in srgb,var(--fg) var(--shine54,8%),transparent);'],
  ['--mj-mat-shadow:0 6px 20px rgba(0,0,0,.18)',
   '--mj-mat-shadow:0 4px 16px var(--shadow54,rgba(0,0,0,.16))'],
  [':is(.chip,.tool,.mini-vital>span,.usage-chip,.hr-capsule41,.select-trigger,.menuitem,.group-badge,.context-summary span,.selection-actions34 button,.fmt-key27,.fmt-option27){backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background-image:none!important;box-shadow:none!important}',
   ':is(.chip,.tool,.mini-vital>span,.usage-chip,.hr-capsule41,.select-trigger,.menuitem,.group-badge,.context-summary span,.selection-actions34 button,.fmt-key27,.fmt-option27){backdrop-filter:none!important;-webkit-backdrop-filter:none!important}']
];
for (const [a, b] of pairs) {
  if (s.includes(a)) { s = s.split(a).join(b); n++; }
}
if (!n) throw new Error('no material-layer rule changed');
writeFileSync(f, s, 'utf8');
console.log('material layer DIY-bound:', n);
