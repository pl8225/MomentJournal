<h1 align="center">时记 · Moment Journal</h1>

<p align="center">一款将日记保存在本机的 Android 应用</p>

<p align="center">
  <a href="https://github.com/pl8225/MomentJournal/releases">版本下载</a> ·
  <a href="./CHANGELOG.md">更新日志</a> ·
  <a href="./SUPPORT.md">支持时记</a> ·
  <a href="./DATA_FORMAT.md">数据格式</a> ·
  <a href="https://github.com/pl8225/MomentJournal/issues">问题反馈</a>
</p>

构建产物为 `MomentJournal-1.27.1-V125.apk`。GitHub Actions 在 `test/v125` 分支推送或手动触发时生成 `MomentJournal-1.27.1-original-signed`。测试标签为 `test-v125`，正式发布预留标签为 `v1.27.1`。创建标签不会触发重复构建。详见[发布说明草稿](./RELEASE_V125.md)。

## 在一天里，随时写下几行

早上记下昨晚的睡眠，午后补一句灵感，晚上再写一篇长日记。时记让每一行都可以单独编辑，也可以把相关记录连起来，日后按日期、分组或关键词找回。

| 想做什么 | 在时记里 |
| --- | --- |
| 写日记 | 用富文本或 Markdown 写作，给重点加上格式，把相关记录关联起来。 |
| 回看过去 | 从日历跳到某一天，在档案中按分组查找，收藏或置顶常看的记录。 |
| 记录身体状态 | 在文字旁记下睡眠、进食、心率和血氧，也可以连接兼容的蓝牙心率设备。 |
| 调整阅读体验 | 自定义主题色、字号与界面缩放，按设备表现调整玻璃效果和动画。 |
| 保护和找回记录 | 按需启用应用锁、生物识别和存储加密。误改时查看历史版本，误删时检查回收站。 |

## 安装与更新

正式版 APK 在 [GitHub Releases](https://github.com/pl8225/MomentJournal/releases) 发布。**当前源码版本为 1.27.1（V125，versionCode 125），尚未完成设备验收。** 变更见[更新日志](./CHANGELOG.md)。

- **首次安装**　从发布页下载 APK。页面上的 Source code 压缩包供开发使用，无法直接安装。
- **覆盖升级**　先将独立备份保存到应用之外，再安装应用 ID 和签名一致的新版本。若提示签名冲突，请保留旧应用，先确认安装包来源。
- **更换设备**　先在新设备上恢复备份，核对重要记录后再清理旧设备。使用加密备份时，请另行保管密码。

## 反馈问题

请在 [Issues](https://github.com/pl8225/MomentJournal/issues) 写明应用版本、Android 和 WebView 版本、复现步骤，以及预期和实际结果。

如果遇到卡顿，可以用「性能采样」记录一次操作。分享前请检查截图、日志和追踪文件，隐去个人信息。请勿上传日记原文、完整备份或签名文件。

<details>
<summary><strong>开发与构建</strong></summary>

界面由 HTML、CSS 和 JavaScript 实现，通过 Capacitor 8 和 Android WebView 运行。原生层使用 Java、SQLite 和 Android Keystore。

建议使用 Node.js 22、JDK 21、Android SDK Platform 36 和 Build Tools 36.0.0。工程配置为 minSdk 24、targetSdk 36。

在仓库根目录执行以下命令，安装依赖、运行测试并同步 Android 工程。

```sh
npm ci
npm test
npm run build
npx --no-install cap sync android
```

用 Android Studio 打开 `android/`，或进入该目录执行 `./gradlew assembleDebug`。Windows 使用 `gradlew.bat assembleDebug`。本地调试签名通常无法覆盖官方签名版本。

只预览界面时，运行 `npm run preview`，打开 `http://127.0.0.1:8765`。原生存储、生物识别和蓝牙功能需要在 Android 环境下验证。

| 入口 | 用途 |
| --- | --- |
| [native](./native/) · [android](./android/) | 界面、业务逻辑、原生桥接和 Android 工程 |
| [scripts](./scripts/) · [tests](./tests/) | 构建脚本和自动化测试 |
| [Android 工作流](./.github/workflows/android.yml) · [发布检查清单](./RELEASE_CHECKLIST_V111.md) | 构建流程和真机验收 |
| [历史文档](./docs/history/) | 过往方案、测试记录和版本任务，供追溯时查阅 |

性能采样支持导出 Perfetto 兼容时间线。分析系统调度和其他进程时，需要另行采集系统追踪。

</details>

---

由 [pl8225](https://github.com/pl8225) 开发。项目尚未指定开源许可证，第三方依赖及资源遵循各自的许可条款。

## 发布前验证

请使用合成数据及空的测试输出目录。需要 JDK 21、Node 22、Python 3 和 Python Playwright，环境变量 CHROMIUM_PATH 指向本机 Chromium 内核浏览器。无需连接手机。

```sh
npm ci
npm run build
npm test
python tests/preflight/run.py output/preflight-01
```

各组完成后更新 summary.json，非零退出表示失败。重跑单组可查看 tests/preflight/run.py 的命令清单。模拟桥覆盖保存、恢复与授权流程，不能代替 Android 存储、硬件指纹及进程中断测试。

原签名环境使用 Build_Trial07.bat，输出在 output/trial07。普通版使用 assembleDebug，显式禁用调试，保留既有签名与包名。不要将签名材料复制到工程或源码包。发布前逐项核对 [审计记录](./RELEASE_AUDIT_115.md) 与 [设备复测步骤](./RETEST.md)。

- V125 设备验收说明及按优先级排列的遗留项见 RETEST.md、V125_TASK_STATUS.md。应用的四种界面语言共用同一套更新与备注逻辑。请使用独立测试记录。构建需自行配置原签名环境，工程不含签名密钥。
