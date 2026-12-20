# Render Next · 1.26.3 / 115

原始桌面目录无 Git，原样导入独立仓库 24df62a。运行改动限 native/virtual-98.js、native/web-final.html、native/motion-62.js。沿用原生成链、WebView 和原生桥。

## 外部源码取证

通过 GitHub tree、原始文件或源码压缩包读取，参考副本在任务工作区 work/ref115。下列路径相对链接根目录。锁文件表示源码解析结果，未编译三个外部项目。

- [FlClash](https://github.com/concord-net/FlClash/tree/75e06dad8d33cb9967868e1c9e45e313b7fc7b99) 0.9.6+2026110401，LICENSE GPLv3。pubspec.lock 457–464 flutter_riverpod 3.5.0、965–971 prism_ui 0.1.3 本地路径，gitlink 56c7cded。lib/views/dashboard/dashboard.dart 58–69 释放滚动控制器、175–180 dashboardStateProvider.select 限定订阅。lib/views/navigation.dart 13–48 Navigation.getItems 组织导航。lib/manager/core_manager.dart 52–72 listenManual 与 select、226–268 _setAway 和 dispose 关闭订阅和定时器。lib/providers/actions/core.dart 69–73 处理已被替代的操作。对应本项目仅更新可见状态、隐藏页面停止展示调度。
- [Prism UI](https://github.com/chen08209/prism_ui/tree/56c7cded544e94a50071433107fa3757db9b00b3) 0.1.3，GPLv3。lib/sliver_list/fenwick_tree.dart 43 update、layout_pass.dart 128 视口偏移定位。lib/drag_back.dart 131–166 速度阈值、停止控制器与 ArrivingSimulation，lib/scroll.dart 346–396 位移换算和释放速度。借鉴独立几何索引与可中断速度。lib/liquid_glass.dart 1349 着色器支持判定、1513 uniforms，lib/liquid_glass_capture.dart 56 LiquidGlassHost、111 RenderLiquidGlassFade。WebView 没有等价 Flutter 渲染对象，未移植捕获和着色器。
- [Concord](https://github.com/concord-net/concord/tree/3eb1c48768551095ed85057169bfd1ab760c0261) Cargo.toml 46 GPL-3.0-or-later，Cargo.lock tokio 1.54.1。该快照与 FlClash gitlink 08d5aa526c2826c1912b568f7b355cf3b318fb0e 不同。仅参考 crates/engine/src/engine/lifecycle.rs 47 spawn_independent、73–113 shutdown 的任务所有权与取消顺序。

未复制第三方实现、修改依赖或链接上述库。GPL 再分发兼容性没有获得授权，未来直接集成需另审。

## 选择和边界

1. 6c6de5e。virtualUpdate98 与 virtualMasonryUpdate102 滚动换窗时曾触发 paintRecordSelection57，包括固定栏和浮控等无关工作。现在 virtualTrack99 只在多选时对新卡执行共用 paintVirtualCardAstra。真实选择变动仍全局同步。瀑布流在列分配时建立两列和全宽尾项索引，visibleAstra 二分到首个相交行后顺扫，保留按原次序插入、活动焦点、滑动节点、ResizeObserver 和回位。可见查询 O(log n + k)，排序和高度改变后的全列重排仍有代价。未引入跨记录 DOM 池或 Fenwick 树，避免携带选择与焦点状态。回收站、心率档案未单独改写。
2. 89bf902。scheduleChromeAstra 合并底栏和浮控脏标记，flushChromeAstra 同帧共享视口，几何有变时重新读取。隐藏取消，恢复再排。心率胶囊减少相同文字和属性写入，采集、日志、桥接、保存与授权不受调度控制。未按页面全局延迟输入、引入永久图层或改变玻璃。
3. c77f60a。settle62 的 X 回位用 WeakMap 记录离散轨迹；resumeSwipeAstra 按 WAAPI currentTime 采样并接续速度，旧动画读取实际 transform。filterVelocityAstra 按时间过滤反向样本，advanceRailAstra 用 235ms 指数衰减积分，单次上限 64ms 防长暂停跳动。排序取消恢复原位置。保留已有点击抑制边界、旧运动模式与系统减弱选项，未给抽屉和菜单另设参数。
4. 57edbca。批量 editorRows705 避免逐行临时容器往返，editorMount885 在最终节点执行同一 decorateTimestampsAstra；单行路径保留。clipUnderHeader52 提前取滚动值。未虚拟化活动编辑区，避免破坏 IME 和选区。长正文仍需追踪同步正文、布局和首次绘制。
