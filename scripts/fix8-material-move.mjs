// Fix 8 修正：材质层必须"最后注入"才能赢过后注入的 css42/css45 —— 改为在 alpha4-ui.js 末尾以 <style> 追加。
import {readFileSync, writeFileSync} from 'node:fs';

const wf = 'native/web-final.html';
let s = readFileSync(wf, 'utf8');
const start = s.indexOf('<style id="mj-material-fix8">');
const end = s.indexOf('</style>', start);
if (start >= 0 && end > start) {
  s = s.slice(0, start) + s.slice(end + '</style>'.length);
  writeFileSync(wf, s, 'utf8');
  console.log('static material layer removed from web-final.html');
}

const css = `
/* mj-material-fix8: 单一玻璃材质来源，最后注入以覆盖 css42/css45 等运行时样式 */
#app :is(.panel,.entry,.hero,.compact-context,.context-card,.line-editor,.recent-card35,.recent-list35>a,.searchbox,.ble-card,.theme-card,.scope-panel44,.hr-trend,.modal,.sheet,.select-pop,.stats32>div,.stat),body>#app~* :is(.dock46){}
`;

const a4 = 'native/alpha4-ui.js';
let js = readFileSync(a4, 'utf8');
if (js.includes('mj-material-fix8')) { console.log('already in alpha4'); process.exit(0); }

const block = `
/* Alpha 7 Fix 8：统一玻璃材质。必须在所有运行时样式之后注入，否则会被 css42/css45 覆盖。 */
const cssFix8=document.createElement('style');cssFix8.id='mj-material-fix8';cssFix8.textContent=\`
:root{--mj-mat-opacity:var(--glass-opacity41,82%);--mj-mat-bg:color-mix(in srgb,var(--surface) var(--mj-mat-opacity),transparent);--mj-mat-blur:blur(var(--glass-blur41,10px)) saturate(1.06);--mj-mat-edge:color-mix(in srgb,var(--border) 88%,var(--accent) 12%);--mj-mat-shine:inset 0 1px 0 color-mix(in srgb,var(--fg) 6%,transparent);--mj-mat-shadow:0 6px 20px rgba(0,0,0,.18)}
:root[data-glass41=on] :is(.panel,.entry,.hero,.compact-context,.context-card,.line-editor,.recent-card35,.recent-list35>a,.searchbox,.ble-card,.theme-card,.scope-panel44,.hr-trend,.modal,.sheet,.select-pop,.settings-nav,.stats32>div,.stat) {
  background-color:var(--mj-mat-bg)!important;background-image:none!important;border-color:var(--mj-mat-edge)!important;
  box-shadow:var(--mj-mat-shine),var(--mj-mat-shadow)!important;
  backdrop-filter:var(--mj-mat-blur)!important;-webkit-backdrop-filter:var(--mj-mat-blur)!important}
:root[data-glass41=on] :is(.chip,.tool,.mini-vital>span,.usage-chip,.hr-capsule41,.select-trigger,.menuitem,.group-badge,.context-summary span,.selection-actions34 button,.fmt-key27,.fmt-option27){backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background-image:none!important;box-shadow:none!important}
:root[data-glass41=off] :is(.panel,.entry,.hero,.compact-context,.context-card,.line-editor,.recent-card35,.recent-list35>a,.searchbox,.ble-card,.theme-card,.scope-panel44,.hr-trend,.modal,.sheet,.select-pop,.settings-nav),:root:not([data-glass41]) :is(.panel,.entry,.searchbox,.modal,.sheet,.select-pop){backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:root .editor-shell>.editbar{background-color:var(--mj-mat-bg)!important;background-image:none!important;border:1px solid var(--mj-mat-edge)!important;border-radius:var(--editor-radius44,16px)!important;margin-inline:0!important;box-shadow:var(--mj-mat-shine),var(--mj-mat-shadow)!important}
:root[data-glass41=on] .editor-shell>.editbar{backdrop-filter:var(--mj-mat-blur)!important;-webkit-backdrop-filter:var(--mj-mat-blur)!important}
:root[data-glass41=off] .editor-shell>.editbar,:root:not([data-glass41]) .editor-shell>.editbar{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:root[data-glass41=on] .editor-shell .v12-toolbar.sticky-top{background-color:var(--mj-mat-bg)!important;background-image:none!important;box-shadow:var(--mj-mat-shine)!important;backdrop-filter:var(--mj-mat-blur)!important;-webkit-backdrop-filter:var(--mj-mat-blur)!important}
:root[data-glass41=off] .editor-shell .v12-toolbar.sticky-top{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
\`;document.head.append(cssFix8);
`;
js += block;
writeFileSync(a4, js, 'utf8');
console.log('material layer appended to alpha4-ui.js');
