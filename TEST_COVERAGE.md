# V116 增量覆盖

- tests/116/motion.mjs 检查路由和指示条中断位置、唯一图层、旧回调隔离、抽屉回弹再接管、后台清理、编辑器无祖先变换、减少动态效果和关闭动画。
- tests/116/controls.mjs 使用桌面鼠标、合成触摸和程序化输入，验证编辑页长按拖动、取消、滑条 171 次输入后的预览、回滚和保存、30 次选区事件合并。
- tests/92/gesture_browser.py 新增退出多选后档案到日历和设置、日历到档案和设置四条路径。阻止兼容 click 后确认路由执行一次。
- tests/106/visibility.py 改用 safeArea115、viewport115 和 editorPosition115.active。区分外部平移与应用 scrollTo/scrollBy，保留整行隐藏时限、滚动次数、底部边缘、关键盘与手动中断断言。测试使用模拟视口。
- tests/116/trace.mjs 保存过滤后的 CDP 事件、时序和调用栈，三轮交叉对照。tests/preflight/run.py 新增 routes116、controls116、visibility106。
- 系统输入法组合、硬件指纹、真实蓝牙、进程回收、系统级 Perfetto、读屏焦点及视觉验收仍需隔离设备。旧用例与未完事项继续保留。

## V118 增量覆盖

- tests/118/routes.mjs 在普通、网格、瀑布流及两组主题与玻璃组合下往返 12 次。采集首帧、时间序列、终态、命中和实际滚动。合成 click、Escape，不模拟 Android 返回分发。
- tests/118/interrupt.mjs 检查指示层反向、抽屉拖动及背景、分组反向、排序落位、设置接续、动态减少动效。
- tests/118/components.mjs 检查底栏位置与宽度连续、资料卡片反向和新行。lifecycle.mjs 检查 60/90/120 Hz 数学步进、标题区、取消、长文、新建、阅读、手动滚动及页面隐藏。
- tests/118/ime.mjs 关闭定位八组真实 Chromium 触摸派发，模拟 visualViewport 与原生数值，验证数值栈与监听释放。tests/106/visibility.py 原 21 个定位场景沿用。tests/115/position.test.mjs 的 21 项包含在 npm test 内。
- tests/118/visual.mjs 单独生成暂停在固定进度的图片，不能作为连续帧率的证据。以上五组行为测试已纳入 tests/preflight/run.py。未覆盖所有设备、系统返回、合成器、真实窗口和主题组合。

## V119 · Render Next 3
- preflight 增加 lists119（心率归属、回收站多选、日历）、geometry119（7 组 Markdown 与数值算法逐行对照）、surface119（返回顶部留白、多选、状态文字与 CDP 样式重算）。
- 复现交叉测试，在独立工作树执行 node tests/119/{modal-bench,editor,sticky}.mjs，各自传入 V118 目录及不同的输出 JSON；node tests/116/trace.mjs ../MomentJournal-V118 trace.json 118 119。复现前两边须生成 www。profile、input-trace、diag 为合成数据诊断，传单个目录，前两者另传结果路径。不要把桌面回调延迟解释为 Android 实际显示帧。

## V120 · 1.26.8
- npm test 包含 tests/120/replay.test.mjs。ime-v119.json 为 7+10 组数字轨迹。observed 是非本次应用写入回显的观测位置，app 只供对照，不注入回放。60/90/120 Hz 为离散模拟。还原旧版可设环境变量 MJ_POSITION_SOURCE 为 V119 的 native/editor-position-115.js，测试完清除。
- preflight 增加 rail120、mount120、favorite120、title120。保留 tests/106/visibility.py、tests/118/ime.mjs（增加有界 Insets 数值与释放）、tests/118/routes.mjs、tests/119 等。使用独立合成存储。
- 从根目录执行 node tests/120/rail.mjs rail.json ../MomentJournal-V119、node tests/120/routes.mjs routes.json ../MomentJournal-V119、node tests/120/title.mjs title.json ../MomentJournal-V119。两侧需生成 www，指定 CHROMIUM_PATH。工具栏包装单个元素的属性访问，路由采样带 CDP 栈，不能与无采样实机帧时混用。


## V121 · 1.26.9

tests/121 新增 IME 数值夹具及 dock、transition、sqlite、preference、route、masonry、load、edit、rail、observe。两轮原始日志与历史反例见 V121_Evidence.zip。冷态 100 档需独立验收。

- V125 新增 tests/125 的数值 IME、更新说明与原生版本门禁、备注布局、拖动把手像素对照和大记录 JCE/CAS 测试。npm test 运行数值回放，tests/preflight/run.py 使用新目录执行浏览器与宿主机检查。性能对照使用 tests/121 下的 editor、load（full）、rail，传入已构建的 V124 根目录。CDP 事件间隔是请求节奏，不代表物理刷新率。
