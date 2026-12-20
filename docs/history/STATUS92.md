# V92 / Trial07 B39 — 独立源码候选

## 基线及范围
V91 B38 完整源码，继承用户已成功运行的 GitHub Fix3 三项工作流修正。上游 V88.5 Astra、V90 只读对照。未修改旧工程、原始 APK、数据存储或签名策略。

## 已实施
- F08：提交侧滑后为下一次独立触摸恢复标记，不再只在最后一项取消时启用；覆盖档案新建、排序、分组模式/管理、筛选以及日历日期、月份、排序、今天、本月、新建。保留可信 touch、同一视图、原节点、命中、450ms/8px/滚动位移、锁屏/弹窗和同一序列去重守卫；记录卡收藏与更多仍只在非多选状态恢复；原生输入/搜索、可拖动悬浮新建、删除及安全授权不纳入新增恢复。没有全局模拟所有 click，也不保证 WebView 漏发 click 的底层原因已修。
- PERF-02 / REG-01：源码对照发现 motion-62.js、trial07-b1.js、trial07-b4.js、trial07-b34.js、trial07-b34-takeover.js 从 Astra 到 V91 内容一致；横滑核心除 V90 显式释放 pointer capture 外相同。V91 增加追踪及选择事件记录。保留原手势曲线、阈值、卡片渲染缓存、Prism 材质与 Astra 路径。仅减少重复 pointerdown 监听/时钟取样和空闲 move 处理，追踪满容量后 O(1) 环形覆盖，导出按时间顺序；默认关闭追踪。576 条的 V91 真机样本未满，环形优化不解释该次卡顿；不能宣称已解决性能回归。
- PERF-08：轻微移动只输出是否超过 8 CSS px，不导出坐标；旧报告缺新字段时维持零 move 判定。排除已执行选择、取消、中断等，并新增档案排序/分组/筛选类别。自动候选不是系统 click 缺失定论。
- BUILD-01：SDK setup action、现有原签名 Secret `MJ_ORIGINAL_DEBUG_KEYSTORE_B64`、Capacitor 生成资源预同步后再封存，保留源码、Web、Android、APK 字节及证书校验。版本 92 / 1.26.0-alpha.7.fix.39-trial07-b39-v92。四语言更新日志。

## 真机数据复核
按 home/record 且 returnStart/returnRaf 有效筛选，最近秩 P95（含完成/取消但有效首回调）：V89 n=10，回位首回调中位48.3 / P95 73.9 / 最大73.9 ms；V90 n=39，65.7 / 95.1 / 101.9 ms；V91 n=23，65.4 / 87.9 / 98.8 ms。松手事件至回调中位64.6→76.1→88.2 ms。修正前文不同P95口径；不同操作、折叠、采样条件不能证明代码回归。Astra 真机“恢复流畅”由用户反馈支持，未获得精确同条件基线。

## 验证
Node 84 项通过；生成 Web JS 语法检查通过；原签名脚本 bash -n 通过。Chromium 模拟桥测试证据另见报告。未实际构建 Android APK/访问 GitHub runner/使用原签名密钥，未验真机、SQLite、指纹、BLE。原签名及 Lab flags 不变。旧任务仍保留；PERF-02 原因未确认，PERF-03/04/05/06/09 等未改。


### Chromium 验证日志（模拟原生桥，非 Android）
```text
PASS post-swipe page control (trusted touch, native click suppressed) home new False
PASS post-swipe page control (trusted touch, native click suppressed) home new True
PASS post-swipe page control (trusted touch, native click suppressed) home sort False
PASS post-swipe page control (trusted touch, native click suppressed) home sort True
PASS post-swipe page control (trusted touch, native click suppressed) calendar calsort25 False
PASS post-swipe page control (trusted touch, native click suppressed) calendar calsort25 True
PASS post-swipe page control (trusted touch, native click suppressed) calendar today False
PASS post-swipe page control (trusted touch, native click suppressed) calendar today True
PASS post-swipe page control (trusted touch, native click suppressed) calendar nextmonth False
PASS post-swipe page control (trusted touch, native click suppressed) calendar nextmonth True
PASS post-swipe page control (trusted touch, native click suppressed) calendar date False
PASS post-swipe page control (trusted touch, native click suppressed) calendar date True
PASS normal compatibility click de-duplicated
TRACE {"targets": {"calendar.date": 1, "action.nextmonth": 1}, "stages": {"down": 2, "gotpointercapture": 2, "up": 2, "lostpointercapture": 2, "app-click": 2, "calendar-date-start": 1, "calendar-date-rendered": 1, "action-start": 1, "action-return": 1}, "possibleMissingClick": [], "unknown": 0, "known": 2, "incomplete": false}
PASS scoped metadata/history parent and back
PASS bounded trace, passive calendar controls and disabled/clear lifecycle
```

