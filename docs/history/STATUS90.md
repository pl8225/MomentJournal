# V90 / Trial07 B37 — 源码候选交付与接续状态

## 版本和授权
- 唯一开发基线：用户已真机运行的 V89 B36 完整源码 ZIP，SHA-256 `7ea37a4702664e7a201159dc77b7c4b38b1e0463826c3a8fb7857e597ed037a0`。V88.5 Astra 是其上游性能基线；V88 仅历史对照。用户在确认 V90 的 A–E 24 子任务范围后明确说“开始吧”。未覆盖任何旧工程或 APK。
- V90：versionCode 90，versionName `1.26.0-alpha.7.fix.37-trial07-b37-v90`；包名 `com.qneruck.momentjournal`，original 两个 Lab 开关 false，原签名校验门禁不变。B37 是本轮新批次。
- 当前为**源码候选**。没有 Android SDK/原签名环境；未构建 APK、未验签、未安装或连接手机、未执行真实 SQLite/BLE 测试。没有声称真机验收或性能指标达标。

## 24 项实施状态（沿用原历史编号）
| ID | 结果 | 证据与限制 |
|---|---|---|
| A01 / F01 | 源码修复 | 编辑器原来直接插入 scrolltop35，绕过了 mountScrollTop37 的 wireFab20 注册。改走统一挂载函数，沿用长按400ms、拖动位置保存、单击及边界避让。Chromium CDP 触摸通过，真机待验。 |
| A02 / F08 | 源码候选修复 | 在原有 postSwipeTapTrial06 首次独立触摸补偿内扩展明确允许的底栏导航、记录收藏、更多菜单、返回顶部按钮；侧滑结束显式释放当前指针捕获。保持原指针序列、时长、移动距离、命中目标和同序列兼容 click 防重守卫；不全局模拟 click，不修改横滑动画、阈值。桌面验证档案/日历、卡内扫光/整卡位移导航、收藏及更多；返回顶部补偿仍需专项复验。Android 点击丢失的最终根因与修复效果待真机。 |
| B01 / PERF-02 | 调查完成阶段，未改性能路径 | 原始 V89 采样重算：档案10个回位，首回调中位数48.3ms、35.8–73.9ms；日历22个，15.4ms、8.5–24.6ms。差异明确但并未测量实际显示帧；建议同路线玻璃开关对照及 WebView trace。 |
| B02 / PERF-02 | 查到候选机制，未修改 | trial07-b1.js 中归档 flat cache 的 content-visibility:auto 只适用于非 multi-home57；选择状态进出切换该类，且 paintRecordSelection57 全卡更新选择状态。可能造成样式/布局/绘制开销；不是已证实根因。历史几何守卫存在，不能直接删除。 |
| B03 / PERF-06 | 调查，未修改 | V89 真机六次 serialize 与 sync-bridge（49.1–73.8ms；中位58.35ms），成功返回。trial07-b14.js 的 writeState58 同步 CAS/confirm 路径保留；当前无原生各阶段追踪，无法区分桥接、加密、事务与锁等待。 |
| B04 / PERF-06 | 调查，未修改 | 12条 invalidate-data：六组 save/write。trial07-b2.js 的 save wrapper、trial07-b14.js 的 native writeState58 分别失效；必须覆盖异步、直接写、失败路径等，不以简单去重冒险。 |
| B05 / PERF-04 | 调查，未修改 | 仅一次 record:back #33=93ms，renderHome 14ms、finishRecord 0.4ms、bottomLayout 0.4ms，archive-list miss/page-shell not-main-switch。后续等待需 trace；不能凭单样本改缓存凭据。 |
| C01 | 实施 | 主面板保留原设置容器，移除内部分组重复边框与背景。 |
| C02 | 实施 | 紧凑统计、间距、分隔线、按钮信息层级；沿用主题变量。 |
| C03 | 实施（小幅） | 保留单一主启停按钮，状态、指标更集中，减少外层卡片负担。 |
| C04 / F07 | 实施 | 八项本地线性 SVG（手指、切换、叠层、笔、网格、数据库、波形、秒表），跟随主题，双列保留文字与选中勾；已选数量。 |
| C05 | 实施 | 保留按钮原处理函数与 aria-pressed；开关减少重复视觉状态文字，单选/多选明确勾选，折叠行减边框。 |
| C06 | 实施 | 总览保留帧回调和线索，操作响应以紧凑折叠摘要展示。 |
| C07 | 实施 | 对照默认隐藏分组内部编号，去掉重复帧总览，明确采样内首次/重复，缺样本数，保留 P50/P95 与严格匹配。 |
| C08 | 实施 | 操作统计详情按需生成；原始技术详情保留。 |
| C09 / F05 | 实施并复现 | 新增测试发现进入设置时已挂载面板但最后一条操作尚未结束；仅设置面板可见时，在完成操作后合并一次 microtask 刷新，挂载末尾及打开分析时刷新。不加循环定时器。桌面返回与停止统计一致性通过。 |
| C10 | 部分实施 | 分析滚动容器调整 max-height、overflow-y、底部内边距、窄屏文字。桌面四语及115%宽度检查；真实弹窗裁切、渐隐、主题/缩放组合待验，未全局改弹窗。 |
| D01 | 实施 | interaction90.missingClick 依据退出提交、下一独立可信触摸、同序列 down/up、缺失 click/操作/补偿、存在后续输入等保守条件提示候选；不是故障自动定性。 |
| D02 | 实施 | 回位取消和未完成/超时分列，原 interrupted 字段保留兼容；取消未必异常。 |
| D03 | 实施 | 首次访问改为采样内首次访问，明确不等于冷启动；原始 visit/visitTiming 保留。 |
| D04 | 实施审查及补充 | interaction90.syntheticLinks 在有捕获 click 或明确恢复标记时连接可信手势与合成操作，仍保留 synthetic-click 源类型、原时钟和分组，时间关联不等于因果。 |
| E01 | 桌面通过 | 四语言，115% UI，四设置模式，浅色/深色与玻璃样本；两种横滑视觉。真实主题、系统手势、IME及全部历史功能仍待真机。 |
| E02 | 部分验证 | 原有70项 Node + 新增5项规则测试通过；V89 报告离线回放，新增 interaction90 外全部旧分析序列化结果一致；生成 Web 语法通过，模拟导出测试通过。原生文件导出、真机开销及数据持久化未验证。 |
| E03 | 源码交付 | 完整轻量包、差异包、证据、此报告；原签 APK 待本机构建。 |

## 数据与分析兼容
- 不修改原生 Java、SQLite、Keystore、同步/异步保存、Astra 档案缓存/底栏/编辑器核心。performance-885.js 仅更新 build 标识；analysis-885.js 仅追加 interaction90 辅助分析和输出字段，不修改原规则、统计口径、对照算法。报告 schema 仍为 moment-journal.performance.v2，旧消费者可忽略附加字段。
- V89 用户报告离线回放（仅派生摘要纳入证据包，不复制用户原始 JSON）：missingClick 8组（5组 calendar/nav，3组 home/record），cancelledReturn 13，unknownReturn 0，syntheticLinks 16（捕获 click 关联）。后者不将合成事件计为真实点击；档案 record 类别不等于已识别具体按钮。原报告未丢弃缓冲；若丢弃存在，新分析 incomplete=true。规则只能提供候选，不能覆盖未采样控件或确认功能成功。
- 桌面触摸来自 Chromium CDP/Playwright 的浏览器可信输入，非 Android 真机。不能证明 Android WebView 丢失兼容 click 的原因已修复。新规单元测试覆盖已捕获click、已补偿、取消、缺后续证据、跳过序列和明显移动等反例。模拟保存不是实际 SQLite 安全证明。
- 没有从系统外获取数据，没有上传云端，没有加入签名密钥、真实日志或个人日记内容。

## 构建与验收
1. 完整解压新目录 `E:\MomentJournal_Alpha7_ChatGPT_Trial\MomentJournal_V90`，勿覆盖 V89。保留可恢复备份，原签覆盖，禁止卸载/清数据；签名冲突即停止。
2. 沿用 Windows JDK21、SDK36、build-tools36.0.0、Node/npm 环境，执行 `Build_Trial07.bat`。通过75项测试、原始签名 `d74868f7242a1fdb915eb672bd4fc196bbf9f73cd49ad73fdbfdeb57d90c6023`、版本及资源一致性门禁后，预期 `output\trial07\MomentJournal-Trial07-B37-v90.apk`。
3. 优先真机测试 A01：编辑页滚动至按钮出现，长按后拖动到不同位置，松手保持位置，单击回顶部；重新打开记录/重启读回位置、不同页面及遮挡回归。不要用唯一重要记录测试保存。
4. A02：档案/日历各重复≥20轮侧滑选中→取消最后一项→首次点导航、收藏、更多、返回顶部、记录卡片；覆盖立即点击/动画结束后点击/长间隔、纵滑、反向侧滑、长按、其他工具栏布局、玻璃开关、动画开关、新旧样式。记录是否一次响应、是否重复操作；若其他具体控件仍失效请标明。关闭采样也要复验。
5. C/D：界面主题、八个图标、选中状态、四语、缩放、折叠详情、停止后的主面板与总览一致，真实导出、清空和锁定/退出；检查自动分组与A/B，单一条件变化，不把样本不足当结论。
6. 性能：先标准模式且监视器关、自动分组；深度专项另采。比较玻璃时固定其他设置与标签；至少各20有效档案/日历手势；原生保存用专用测试记录及正常重启读回。原 V89 数据仅作可比条件下的对照，不混合程序点击与真实点击时钟。
7. 原 PERF-01/03/04/05/06/07A–G、REG-01、GATE-01、历史 S/E/H/K/B/R/U 等未核销任务保留。PERF-08 全局诊断系统后续 Astra 专项待明确授权，未开始。不要将桌面通过当成真机通过。

## 本地复现
- `npm test`（75项）；`node scripts/prepare-1260.mjs`；`node --check www/js/app-alpha1.js`。
- Python Playwright + Chromium：`python tests/90/panel_browser.py output/v90-panel`、`python tests/90/gesture_browser.py`。均使用 mock bridge；不需要真实数据。首次测试过程中曾复现统计刷新失败，修正后通过；手势测试脚本的 evaluate 包装错误已修正。保留旧 tests/89 文件作为历史，不用于 V90 版本断言。
