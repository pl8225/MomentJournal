// Fix 8 — 全局玻璃材质统一（UI-306/307/315/316/327）
// 做法：建立单一材质来源（--mj-mat-*），用它统一表面背景/模糊/边缘/高光，
// 同时清掉表面上的方向性渐变（高光条纹/灰紫来源）与容器内的嵌套模糊（重复渲染），
// 并消除编辑页顶栏的负边距渗出（矩形底色与接缝）。
import {readFileSync, writeFileSync} from 'node:fs';

const f = 'native/web-final.html';
let s = readFileSync(f, 'utf8');
if (s.includes('/* mj-material-fix8 */')) { console.log('already applied'); process.exit(0); }

const layer = `<style id="mj-material-fix8">
/* mj-material-fix8: 单一玻璃材质来源。所有表面的背景/模糊/边缘/高光只从这里取。 */
:root{
  --mj-mat-opacity: var(--glass-opacity41, 82%);
  --mj-mat-bg: color-mix(in srgb, var(--surface) var(--mj-mat-opacity), transparent);
  --mj-mat-bg-2: color-mix(in srgb, var(--surface2) var(--mj-mat-opacity), transparent);
  --mj-mat-blur: blur(var(--glass-blur41, 10px)) saturate(1.06);
  --mj-mat-edge: color-mix(in srgb, var(--border) 88%, var(--accent) 12%);
  --mj-mat-shine: inset 0 1px 0 color-mix(in srgb, var(--fg) 6%, transparent);
  --mj-mat-shadow: 0 6px 20px color-mix(in srgb, #000 18%, transparent);
}
/* 1) 表面：一个来源，去掉方向性渐变（条纹/灰紫来自线性渐变叠色） */
:root[data-glass41=on] :is(.panel,.entry,.hero,.compact-context,.context-card,.line-editor,.recent-card35,.recent-list35>a,.searchbox,.ble-card,.theme-card,.scope-panel44,.hr-trend,.dock46,.modal,.sheet,.select-pop,.settings-nav,.stats32>div,.stat){
  background-color: var(--mj-mat-bg) !important;
  background-image: none !important;
  border-color: var(--mj-mat-edge) !important;
  box-shadow: var(--mj-mat-shine), var(--mj-mat-shadow) !important;
  backdrop-filter: var(--mj-mat-blur) !important;
  -webkit-backdrop-filter: var(--mj-mat-blur) !important;
}
/* 2) 容器内的控件不叠加第二层模糊，也不带自己的渐变光泽（只继承表面） */
:root[data-glass41=on] :is(.chip,.tool,.mini-vital>span,.usage-chip,.hr-capsule41,.select-trigger,.menuitem,.group-badge,.context-summary span,.selection-actions34 button,.fmt-key27,.fmt-option27){
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  background-image: none !important;
  box-shadow: none !important;
}
/* 3) 玻璃关闭：表面回到实色，且不留任何残留模糊/高光 */
:root[data-glass41=off] :is(.panel,.entry,.hero,.compact-context,.context-card,.line-editor,.recent-card35,.recent-list35>a,.searchbox,.ble-card,.theme-card,.scope-panel44,.hr-trend,.dock46,.modal,.sheet,.select-pop,.settings-nav),
:root:not([data-glass41]) :is(.panel,.entry,.searchbox,.dock46,.modal,.sheet,.select-pop){
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
/* 4) 编辑页顶栏与吸顶工具栏：同一材质、无负边距渗出、无第二层滤镜 */
:root .editor-shell>.editbar,
:root[data-glass41=on] .editor-shell>.editbar,
:root .editor-shell>.editbar.stuck42,
:root[data-glass41=on] .editor-shell>.editbar.stuck42{
  background-color: var(--mj-mat-bg) !important;
  background-image: none !important;
  border: 1px solid var(--mj-mat-edge) !important;
  border-radius: var(--editor-radius44, 16px) !important;
  margin-inline: 0 !important;
  box-shadow: var(--mj-mat-shine), var(--mj-mat-shadow) !important;
}
:root[data-glass41=on] .editor-shell>.editbar{backdrop-filter: var(--mj-mat-blur) !important; -webkit-backdrop-filter: var(--mj-mat-blur) !important}
:root[data-glass41=off] .editor-shell>.editbar,
:root:not([data-glass41]) .editor-shell>.editbar{backdrop-filter: none !important; -webkit-backdrop-filter: none !important}
/* 吸顶的格式工具栏与顶栏同材质，避免出现第二块矩形底 */
:root[data-glass41=on] .editor-shell .v12-toolbar.sticky-top{
  background-color: var(--mj-mat-bg) !important;
  background-image: none !important;
  box-shadow: var(--mj-mat-shine) !important;
  backdrop-filter: var(--mj-mat-blur) !important;
  -webkit-backdrop-filter: var(--mj-mat-blur) !important;
}
:root[data-glass41=off] .editor-shell .v12-toolbar.sticky-top,
:root:not([data-glass41]) .editor-shell .v12-toolbar.sticky-top{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
</style>`;

// 插到 </head> 之前，确保位于所有既有样式之后（包括运行时注入的 css42/45 之后仍按后续追加顺序生效）
if (!s.includes('</head>')) throw new Error('no head close tag');
s = s.replace('</head>', layer + '\n</head>');
writeFileSync(f, s, 'utf8');
console.log('glass material layer installed');
