// Alpha 7 Fix 3 契约测试：首页筛选/胶囊行布局收敛，防止隐式拉伸与硬裁回归。
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

const a4 = read('native/alpha4-ui.js');

test('筛选行固定为单行并禁止子项隐式拉伸', () => {
  assert.match(a4, /\.home56 \.compact-filters56\{align-items:center!important\}/);
  assert.match(a4, /\.home56 \.compact-filters56>\.chips\{[^}]*max-height:46px!important/);
  assert.match(a4, /\.home56 \.compact-filters56>\.chips\{[^}]*flex-wrap:nowrap!important/);
  assert.match(a4, /\.home56 \.compact-filters56>\.chips>\*\{height:auto!important;align-self:center!important;flex:none!important\}/);
});

test('心率胶囊可收缩且文本改为单行省略，而不是被父级裁掉', () => {
  assert.match(a4, /:root \.hr-capsule41\{flex:0 1 auto!important;min-width:0!important;overflow:hidden!important\}/);
  assert.match(a4, /:root \.hr-capsule41 \.hr-cap-text41\{overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;min-width:0\}/);
});

test('Fix 3 样式块存在且不覆盖已确认的 Fix 2 修复', () => {
  assert.ok(a4.includes("cssFix3.id='fix3-style'"));
  assert.ok(a4.includes('#app .settings-section{content-visibility:auto;contain-intrinsic-size:auto 1200px}'));
});
