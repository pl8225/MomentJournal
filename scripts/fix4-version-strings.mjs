import {readFileSync, writeFileSync} from 'node:fs';
const f = 'scripts/prepare-1260.mjs';
let s = readFileSync(f, 'utf8');
const before = s;
s = s.replaceAll('data-user-text>V1.26.0 Android Alpha 7 Fix</p>', 'data-user-text>V1.26.0 Android Alpha 7 Fix 4</p>');
s = s.replace(
  '<h3>V1.26.0 Android Alpha 7 Fix</h3><p>修复启动后全局窗口布局反复跳动。</p>',
  '<h3>V1.26.0 Android Alpha 7 Fix 4</h3><p>原生 Java 构建来源一致性、分隔线与设置依赖修复。</p><h3>V1.26.0 Android Alpha 7 Fix</h3><p>修复启动后全局窗口布局反复跳动。</p>'
);
if (s === before) throw new Error('no version string replaced; check anchors');
writeFileSync(f, s, 'utf8');
console.log('prepare-1260.mjs version strings updated');
