/* Alpha 7 Fix 11 — 动画体系（PERF-002 / UI-318 / UI-328）
   目标：
   1) 统一缓动与时长来源（尊重 animationSpeed / --motion-ms），本文件不改写 --motion-ms 本身，
      也不覆盖既有的 drag / expand 独立开关（data-drag-anim32 / data-expand-anim32）。
   2) 本文件所有 transition/animation 声明都显式限定 [data-motion=on]；motion=off 时另有更高特异性的
      关闭规则，避免 :root .journal-line 这类规则压过 html[data-motion="off"] * （UI-328）。
   3) 手势进行中（拖拽排序、滑动多选、调节滑块）不参与过渡，保证跟手；松手后再交还过渡。
      只有真正发生拖动/横滑（位移超过阈值）才进入手势态，pointerdown 本身不冻结任何过渡。
   4) 不适合动画的场景（正文输入、实时心率数值）不添加动画。 */
(function () {
  var style = document.createElement('style');
  style.id = 'fix11-anim';
  style.textContent = `
/* 1) 统一缓动与时长的单一来源（只读 --motion-ms，不写死时长） */
:root{
  --mj-ease: cubic-bezier(.2,.7,.3,1);
  --mj-ease-out: cubic-bezier(.16,1,.3,1);
  --mj-dur: var(--motion-ms, 180ms);
}

/* 2) 页面/抽屉/弹窗/展开：统一缓动，不改变时长来源（仅 motion=on） */
:root[data-motion=on] .modal,
:root[data-motion=on] .sheet,
:root[data-motion=on] .modalback { animation-timing-function: var(--mj-ease) !important; }
:root[data-motion=on] details > *,
:root[data-motion=on] .context-detail { animation-timing-function: var(--mj-ease-out) !important; }

/* 3) 不适合动画的场景：正文输入与实时数值不加过渡（仅 motion=on） */
:root[data-motion=on] .journal-line .line-input { transition: none !important; }
:root[data-motion=on] .titleinput,
:root[data-motion=on] .bodyinput,
:root[data-motion=on] .live-hr,
:root[data-motion=on] .hr-capsule41,
:root[data-motion=on] .hr-stat21 { transition: none !important; }
:root[data-motion=on] .journal-line .row-select34,
:root[data-motion=on] .journal-line .grip32 { transition: none !important; }

/* 4) 记录行选中/多选反馈：只过渡颜色与描边，不过渡几何（避免布局抖动）——仅 motion=on。
   拖拽/滑动/位移态保持各自既有的无过渡或 transform 过渡（.drag32 / .swiping34 / .shift35 不覆盖）。 */
:root[data-motion=on] .journal-line:not(.drag32):not(.swiping34):not(.shift35) { transition: background-color var(--mj-dur) var(--mj-ease), border-color var(--mj-dur) var(--mj-ease), box-shadow var(--mj-dur) var(--mj-ease) !important; }

/* 5) 底部导航选中反馈：只在图标/文字上过渡，不给容器做位移——仅 motion=on */
:root[data-motion=on] .nav button { transition: color var(--mj-dur) var(--mj-ease), background-color var(--mj-dur) var(--mj-ease) !important; }

/* 6) UI-328：关闭动画时显式关死行/导航（特异性高于 html[data-motion="off"] * 与本文件各 on 规则） */
:root[data-motion=off] .journal-line,
:root[data-motion=off] .journal-line *,
:root[data-motion=off] .nav button,
:root[data-motion=off] .nav button * { transition: none !important; animation: none !important; }

/* 7) 手势期间只冻结被标记的元素（行/工具条/坞），保留 mj-gesture 类名但收窄影响范围 */
:root[data-motion=on] body :is([data-mj-drag="1"], [data-mj-drag="1"] *) { transition: none !important; animation: none !important; }
:root[data-motion=on] body.mj-gesture :is(.grip32, .row-select34, .a2-order, .a2-order *) { transition: none !important; }

/* 8) 尊重减少动态：与既有规则叠加，不冲突 */
@media (prefers-reduced-motion: reduce) {
  :root[data-motion=on] .journal-line,
  :root[data-motion=on] .journal-line *,
  :root[data-motion=on] .nav button,
  :root[data-motion=on] .nav button * { transition: none !important; animation: none !important; }
}
`;
  document.head.append(style);

  /* 手势状态：pointerdown 只记录起点；位移超过阈值且确为拖动/横滑后才进入；结束即清除。
     不使用 body 作为全局冻结开关——只有被标记的相关元素在 CSS 里取消过渡。 */
  var DRAG_THRESHOLD = 6;
  var MARK = 'data-mj-drag';
  var gestureTargets = '.journal-line, .selection-actions34, .selection-bar34, .grip32, .row-select34, .dock46, .v12-toolbar, .a2-order, .tool-setting, [data-pref49]';
  var dragHandles = '.grip32, .tool-setting, .a2-order, .v12-toolbar, [data-pref49]';
  var gestureTimer = 0;
  var pointerId = null;
  var startX = 0;
  var startY = 0;
  var startEl = null;
  var dragActive = false;
  var markedEls = [];

  function markDrag(el) {
    if (!el || !el.getAttribute || !el.setAttribute) return;
    if (el.getAttribute(MARK) === '1') return;
    el.setAttribute(MARK, '1');
    markedEls.push(el);
  }

  function clearDrag() {
    while (markedEls.length) {
      var el = markedEls.pop();
      try { el.removeAttribute(MARK); } catch (err) {}
    }
  }

  function containersFor(el) {
    var out = [];
    function add(node) { if (node && out.indexOf(node) < 0) out.push(node); }
    if (!el || !el.closest) return out;
    add(el);
    add(el.closest('.journal-line'));
    add(el.closest('.v12-toolbar'));
    add(el.closest('.dock46'));
    add(el.closest('.selection-bar34'));
    add(el.closest('.a2-order'));
    return out;
  }

  function beginGesture() {
    if (dragActive) return;
    dragActive = true;
    if (gestureTimer) { clearTimeout(gestureTimer); gestureTimer = 0; }
    // A toolbar pan already marks its own rail and dock. A body-wide
    // selector would restyle every unrelated row handle before scrollLeft.
    var rail = startEl.closest('.v12-toolbar');
    if (rail && !rail.querySelector('.tool.drag-tool')) {
      // A retake during the release grace period already owns this rail.
      // Do not invalidate the dock, its siblings or every toolbar descendant twice.
      if (markedEls.length === 1 && markedEls[0] === rail && rail.getAttribute(MARK)==='pan') return;
      if (markedEls.length) {
        document.body.classList.remove('mj-gesture');
        clearDrag();
      }
      // A pan writes scrollLeft directly. No transform on a dragged child
      // needs suppression, unlike the long-press reorder path below.
      rail.setAttribute(MARK, 'pan');
      markedEls.push(rail);
      return;
    } else {
      document.body.classList.add('mj-gesture');
    }
    var list = containersFor(startEl);
    for (var i = 0; i < list.length; i++) markDrag(list[i]);
  }

  function endGesture() {
    pointerId = null;
    startEl = null;
    if (!dragActive) return;
    dragActive = false;
    if (gestureTimer) clearTimeout(gestureTimer);
    gestureTimer = setTimeout(function () {
      gestureTimer = 0;
      document.body.classList.remove('mj-gesture');
      clearDrag();
    }, 60);
  }

  document.addEventListener('pointerdown', function (e) {
    if (pointerId !== null || dragActive) return;
    if (e.button > 0) return;
    var t = e.target;
    if (!t || !t.closest) return;
    var hit = t.closest(gestureTargets);
    if (!hit) return;
    if (t.closest('input[type=range]')) return;
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    startEl = hit;
  }, true);

  document.addEventListener('pointermove', function (e) {
    if (pointerId === null || dragActive) return;
    if (e.pointerId !== pointerId) return;
    var dx = e.clientX - startX;
    var dy = e.clientY - startY;
    var dist = Math.abs(dx) > Math.abs(dy) ? Math.abs(dx) : Math.abs(dy);
    if (dist < DRAG_THRESHOLD) return;
    // The toolbar reserves vertical swipes for document scrolling. Only
    // horizontal movement or an armed reorder may enter its gesture state.
    var dock = startEl.closest('.v12-toolbar, .dock46');
    if (dock && Math.abs(dy) > Math.abs(dx) && !dock.querySelector('.tool.drag-tool')) return;
    var onHandle = startEl && startEl.closest && startEl.closest(dragHandles);
    /* 非把手区域要求横向位移达标：纵向滚动不进入手势态 */
    if (!onHandle && Math.abs(dx) < DRAG_THRESHOLD) return;
    // Measure before the first drag marker invalidates toolbar styles.
    if (dock && typeof primeRail125==='function') primeRail125(e);
    beginGesture();
  }, {passive: true});

  document.addEventListener('pointerup', endGesture, true);
  document.addEventListener('pointercancel', endGesture, true);
  document.addEventListener('lostpointercapture', endGesture, true);
  window.addEventListener('blur', endGesture);
})();
