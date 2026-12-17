# Moment Journal V108 / Trial08 B09 / Beta 4

基线：V107 B08 Fix1，已核对 Fix1 的三文件 SHA-256。独立候选，versionCode 108，versionName 1.26.0-beta.4-trial08-b09-v108，原应用 ID、签名证书门禁不变。

## 接入范围
- FastDOM 1.0.12：保留原设置页两处调度，不无依据扩大。
- Motion 12.24.7：保留 Fix1 的 animateMini 清理逻辑，新增底部导航选中文字淡入（新一代动画开启时）。保留原 WAAPI 动画曲线与取消接口作为回退；仅实验启用。
- @tanstack/virtual-core 3.13.12：新增单列虚拟列表的范围索引实验，通过 getVirtualItemForOffset 使用现有 prefix 尺寸数据。现有 DOM 渲染、测量、缓存、锚点、滚动及手势仍由时记拥有；不是完整虚拟列表替换。网格与瀑布流保留原实现。检查索引边界和尺寸一致性，失败回退原索引；使用 WeakMap 避免长期保留旧前缀。
- 轻量玻璃：视觉优先模式下仅档案/日历列表卡片的实际 CSS 模糊半径乘以 0.65，保留饱和度、背景和尺寸。关闭玻璃、Prism、均衡、流畅优先不受影响。自研 CSS 实验，不是 WebGL 或原生玻璃接入。
- 所有实验独立且默认关闭，仅会话有效，不改持久设置、推荐预设或数据库。性能采样报告增加数字状态和回退计数。

## 测试证据
- Node 134/134，通过。其中新 TanStack API 测试使用明确标记的接口替身，而非真实库。
- 实际 Chromium + mock 原生桥：V107 FastDOM / Motion 缺库回退 8/8；V108 CSS、UI、300 记录旧列表回退 6/6；原定位/新增行 25/25；官方配置 23/23；V106 遮挡过程回归 7/7。不同脚本之间可能存在重叠；不加总为独立测试数。
- 实际 CSS: 20px → 13px，背景色和几何一致，关闭后还原。只证明样式改变，不能证明 GPU 开销或 FPS 改善。
- 本地 npm registry DNS 不可用，无法下载 Motion 或 TanStack 正式包，未执行新增真实库测试、完整 npm build 或 Android 构建。GitHub 门禁必须真实下载固定版本并校验元数据、MIT 许可证、tarball 完整性、生成资源哈希；必须通过 V107 Fix1 vendor-smoke 与 V108 vendor-smoke（边界、缓存、300 记录滚动、样式与 Motion 生命周期），不能跳过。
- 无真机性能结果，尚不推荐开启为正式默认。TanStack 可能比原二分索引更慢，特别是测量变化频繁时。

## 未实施
未修改 AndroidX WebKit 1.14.0、Capacitor、原生窗口与数据安全；未集成 BlurView、AndroidLiquidGlass、COUI、liquid-glass-webgl；没有 Android 实机/原生构建环境验证背景采样、输入法及 GPU 兼容性。保留为后续研究候选，而非假接入。

## 安装
使用 Delta.zip 内 apply-and-build.sh，从 origin/v107-b08-fix1 安全创建 v108-b09 分支。脚本核对 Git 基线 blob 和补丁 SHA-256，推送新分支和 v108-b09-original 标签；构建成功后原签名下载并校验 APK。已有分支或标签时停止，避免覆盖；网络中断后查询原 run 而非再次提交。安装前备份，不卸载旧版。无 APK 已生成。
