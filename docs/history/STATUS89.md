# V89 / Trial07 B36 — 源码候选交付

## 当前状态（覆盖旧 STATUS885.md 的状态，不覆盖历史）
- 基线唯一：V88.5 Astra original 源码 ZIP SHA256 `3757006765f1f459914c29fc09b19b54ba7e6075c65439f9c40fc564f3c93ed8`。V88 仍只用于追溯与性能对照。
- 用户真机反馈 V88.5 整体流畅度明显改善，并提供五张性能采样面板截图，明确认可表现层重构后授权“可以，开始”。该反馈不是全部专项真机通过。
- V89：versionCode 89，versionName `1.26.0-alpha.7.fix.36-trial07-b36-v89`，包名 `com.qneruck.momentjournal`，original 构建两个 Lab 参数 false；B36 是为避开 V88 内部 B35 命名而采用的批次号。作者、签名门禁、安全架构不变。
- 本次交付为**源码候选**，不是 APK。未执行 Gradle、Capacitor 原生构建、签名核对、Android 安装、真机验收，也没有实际测得 V89 性能改善。未对真实数据进行测试。没有连接或修改用户电脑/仓库，没有云端上传。

## 实施清单
| 任务 | 结果 |
|---|---|
| UI-01 / UI-05 | 控制、配置、结果三个区域；开始/停止按钮、状态与原四项指标 |
| UI-02 / UI-03 | 三模式单选带选中标志、模式说明；专项双列多选，至少一项，采样期间锁定配置 |
| UI-04 | 实验设置默认折叠；自动、A、B 与操作说明 |
| UI-06 | 总览卡片、P50/P95/max、帧回调比例、排查线索、响应统计 |
| UI-07 | 对照卡片、两个分组数值、有效样本、P50/P95 差值、比较条件、样本不足提示 |
| UI-08 / UI-09 | 技术详情延迟展开；缺失显示 —，无匹配对照提供引导；按操作汇总提示可能混合条件 |
| UI-10 | 简中/繁中/英/日；沿用全局色彩、边框及圆角变量，局部样式，无额外全局样式改动；桌面适配通过，真机待验 |
| 可靠性审查 | 分析算法原样；面板外壳命中条件与分析层对齐，丢弃/截断统计补计 omittedCss；报告内容未改算法；原有采样、导出、监视器、下次启动入口保留 |

## 重要：对照实验的正确用法
Astra 原算法只接受一个对照轴变化。比较玻璃、心率、记录长度等已经自动记录的条件时，用自动分组（或固定同一标签），仅改变一个条件；**不要同时从 A 改为 B 并切换玻璃**，否则变化两项，可能没有匹配结果。A/B 只用于其他已记录条件相同的实验。至少每组5个有效样本，建议10–15次，同一输入方式/路线/模式/监视器/缓存访问条件；先停止再导出。保留旧算法的 `first` 与 `repeat` 分组，不强行合并；不足样本不下性能结论。rAF 并非显示 FPS。

## 验证证据及限制
- `npm test` 70/70 通过。四处旧版本断言更新为 V89，功能及安全断言保留。首轮 69/70 的失败来自遗漏一条版本号断言，修正后全过。
- `node scripts/prepare-1260.mjs` 和 `node --check www/js/app-alpha1.js` 通过。Web JS 由官方准备脚本生成，没有手改生成文件。未重建 native-android.js bridge。
- `tests/89/panel_browser.py` 使用本机 Chromium + Python Playwright，模拟 Android bridge，移动视口 361×754 CSS px、真实浏览器 tap，程序构造对照数据；测试通过：启停、监视器独立、专项最少一项、运行中模式禁用、A/B、空/足/不足分组、技术详情展开、刷新、查看记录、模拟导出、清空；四语言 115% 缩放，hybrid/overview/directory/classic，浅色玻璃关闭与深色玻璃开启，无 JS pageerror。中途测试脚本的异步展开等待、常量导出函数替换错误已在测试脚本修正后重跑通过。不是 Android 实机证据。未运行完整 Astra 885 Node 浏览器套件（本地缺 Node playwright-core），保留并适配旧面板测试断言。
- `analysis-885.js` 与基线字节一致；`performance-885.js` 只改变报告 build；`trial07-b3-diagnostics.js` 只改变报告文件名，schema 仍 v2，`versionCode=89`。原生 Java、编辑器、档案、视口、安全、数据保存、底层动画与采样算法不变。没有新增后台采样定时器；分析图表只在打开时生成，原始详情展开时生成。
- 未执行原生持久化、真实 BLE、真实设备开销、锁定/退出、真实文件保存、启动自动采样跨进程测试；这些仍是待验范围。浏览器未验证所有字体、主题和真实 WebView。
- 本地 Git 恢复点：`3dcfcf1` 导入基线；`e06ebf1` 表现层阶段；`3f45baf` 翻译/引导/版本与测试阶段。交付不携带 .git，差异补丁保存阶段之间最终源文件变更；不声称这些是用户电脑上的提交。
- 构建源指纹 `0cb57e502a9a1c5eaf28cd0f278ec7b8be8f4cb720ed5c9415dc7eaf820ab4e2`（官方 stamp，非 APK seal/verify 结果）。

## Windows 本机构建
1. 完整解压至新目录（建议 `E:\MomentJournal_Alpha7_ChatGPT_Trial\MomentJournal_V89`），不要覆盖 V88.5。已安装 V88.5 的手机先确认可恢复备份。
2. 沿用已验证的原签名环境：JDK21、SDK36、build-tools36.0.0、Node/npm。运行 `Build_Trial07.bat`。脚本依次安装依赖（缺失时）、同步 Java、stamp、70项测试、构建 Web/native bridge、seal、Capacitor sync、Gradle original assembleDebug、签名及包名版本检查、Web/Android/APK 资源检查。
3. 仅在脚本完整通过后使用 `output\trial07\MomentJournal-Trial07-B36-v89.apk`。必须匹配既有证书 SHA256 `d74868f7242a1fdb915eb672bd4fc196bbf9f73cd49ad73fdbfdeb57d90c6023`。不上传私钥，不绕过签名守卫，不卸载/清数据。若签名冲突或失败停止。
4. 源码 ZIP 为轻量构建输入，不携带 V88.5 的生成 `www`、Android `assets/public` 或旧 APK；本机构建会再生成。浏览器复现可单独执行 `node scripts/prepare-1260.mjs`，安装 Python Playwright 并设 `CHROMIUM_PATH` 后运行 `python tests/89/panel_browser.py`。生成的 Web 预览不代表 Android APK。

## 首轮真机验收
1. 安全覆盖升级，关于显示 V89，记录/配置/备份保持，日常无异常。
2. 性能采样页面：模式选中清楚、专项双列、开关、停止保留、实验折叠及引导、启动自动采样、刷新/查看/清空/导出、深浅与玻璃/四语言/高缩放。检查真实文件导出及锁定/退出清空（使用合成测试记录）。
3. 标准模式，监视器关，自动分组，正常使用 1–2 分钟；停止后看总览、查看记录、导出 JSON。另测无样本/样本不足以及匹配对照；单一变量分组，不混用 A/B 与条件变化。
4. 保持历史真机流程：PERF-01 真实 BLE，PERF-02 档案侧滑≥20有效手势（对照日历）、PERF-03 短中长打开，PERF-04/06 只读与修改返回、真实 SQLite 读回，PERF-05 布局/IME，PERF-07A–G 采样开销与长时可靠性，REG-01 历史交互回归。未有证据前不擅自优化底层。
