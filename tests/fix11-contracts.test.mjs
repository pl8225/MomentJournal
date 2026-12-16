// Alpha 7 Fix 11 契约测试：动画体系注入、手势跟手开关、玻璃/顶栏规则不回退。
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const web = read('native/web-final.html');
const prep = read('scripts/prepare-1260.mjs');

test('动画层已接入构建注入链', () => {
  assert.ok(existsSync(new URL('../native/fix11-anim.js', import.meta.url)));
  assert.ok(prep.includes("read('native/fix11-anim.js')"), 'prepare 应注入 fix11-anim.js');
});

test('动画层包含手势跟手与统一缓动', () => {
  const a = read('native/fix11-anim.js');
  assert.match(a, /body\.mj-gesture/);
  assert.match(a, /transition:\s*none\s*!important/);
  assert.match(a, /--mj-ease/);
  assert.match(a, /--mj-dur:\s*var\(--motion-ms/);
  // 正文输入/实时数值不应有过渡
  assert.match(a, /\.line-input[\s\S]{0,200}transition:\s*none/);
});

test('UI-315 顶栏修复未回退', () => {
  assert.match(web, /\[data-editorshell44=full\] \.editor-shell>\.editbar\{top:var\(--safeTopA2,0px\)!important/);
  assert.match(web, /var\(--editbar-height43,var\(--editbarMinA4,44px\)\)/);
});

test('工具栏纵向滑动保留页面滚动，仅横向手势或已长按的排序进入拖动动画态', () => {
  function activates(dx, dy, armed, targetClass = '.v12-toolbar') {
    const listeners = new Map();
    const markers = new Map();
    const target = {
      closest: selector => selector.split(', ').includes(targetClass) ? target : null,
      querySelector: selector => armed && selector === '.tool.drag-tool' ? {} : null,
      getAttribute: key => markers.get(key),
      setAttribute: (key, value) => markers.set(key, value),
    };
    const document = {
      head: {append() {}},
      body: {classList: {add() {}}},
      createElement: () => ({}),
      addEventListener: (name, listener) => listeners.set(name, listener),
    };
    runInNewContext(read('native/fix11-anim.js'), {document, window: {addEventListener() {}}});
    listeners.get('pointerdown')({target, pointerId: 1, button: 0, clientX: 0, clientY: 0});
    listeners.get('pointermove')({pointerId: 1, clientX: dx, clientY: dy});
    return markers.has('data-mj-drag');
  }
  assert.equal(activates(3, 14, false), false);
  assert.equal(activates(7, 18, false, '.dock46'), false);
  assert.equal(activates(16, 3, false), true);
  assert.equal(activates(3, 14, true), true);
  assert.equal(activates(16, 3, false, '.journal-line'), true);
});
