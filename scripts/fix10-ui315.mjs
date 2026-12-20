// Fix 10：UI-315 顶栏与吸顶工具栏接缝（源规则修改，不新增覆盖层）
// 1) 吸顶格式工具栏的 top 应从"固定 editbarMin"改为"实际顶栏高度 --editbar-height43"，
//    否则当顶栏内容高于 min-height（默认 46px 内容实测 56px）时工具栏会压进顶栏形成接缝。
// 2) 通宽模式 [data-editorshell44=full] 下顶栏横向通铺，必须去掉圆角/裁切/左右边框，
//    否则负边距 + 圆角 = 视觉矩形接缝。
import {readFileSync, writeFileSync} from 'node:fs';

const f = 'native/web-final.html';
let s = readFileSync(f, 'utf8');
let n = 0;

// 1) sticky 工具栏 top 绑定实际顶栏高度
const oldTop = 'top:calc(var(--safeTopA2,0px) + var(--editbarMinA4,44px) + 6px)!important';
const newTop = 'top:calc(var(--safeTopA2,0px) + var(--editbar-height43,var(--editbarMinA4,44px)) + 6px)!important';
if (s.includes(oldTop)) { s = s.split(oldTop).join(newTop); n++; }

// 2) 通宽模式去圆角/裁切/左右边框
const oldFull = ':root[data-editorshell44=full] .editor-shell>.editbar{top:0;margin-inline:calc(-1 * var(--shell-pad43,12px))!important;padding-inline:var(--shell-pad43,12px)!important;max-width:none!important}';
const newFull = ':root[data-editorshell44=full] .editor-shell>.editbar{top:0;margin-inline:calc(-1 * var(--shell-pad43,12px))!important;padding-inline:var(--shell-pad43,12px)!important;max-width:none!important;border-radius:0!important;clip-path:none!important;border-left-width:0!important;border-right-width:0!important}';
if (s.includes(oldFull)) { s = s.split(oldFull).join(newFull); n++; }

if (!n) throw new Error('no UI-315 source rule changed');
writeFileSync(f, s, 'utf8');
console.log('UI-315 source rules updated:', n);
