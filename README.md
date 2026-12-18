<h1 align="center">时记 · Moment Journal</h1>

<p align="center">一款将日记保存在本机的 Android 应用</p>

<p align="center">
  <a href="https://github.com/pl8225/MomentJournal/releases">版本下载</a> ·
  <a href="./CHANGELOG.md">更新日志</a> ·
  <a href="./SUPPORT.md">支持时记</a> ·
  <a href="./DATA_FORMAT.md">数据格式</a> ·
  <a href="https://github.com/pl8225/MomentJournal/issues">问题反馈</a>
</p>

## 在一天里，随时写下几行

早上记下昨晚的睡眠，午后补一句灵感，晚上再写一篇长日记。时记让每一行都可以单独编辑，也可以把相关记录连起来，日后按日期、分组或关键词找回。

| 想做什么 | 在时记里 |
| --- | --- |
| 写日记 | 用富文本或 Markdown 写作，给重点加上格式，把相关记录关联起来。 |
| 回看过去 | 从日历跳到某一天，在档案中按分组查找，收藏或置顶常看的记录。 |
| 记录身体状态 | 在文字旁记下睡眠、进食、心率和血氧，也可以连接兼容的蓝牙心率设备。 |
| 调整阅读体验 | 自定义主题色、字号与界面缩放，按设备表现调整玻璃效果和动画。 |
| 保护和找回记录 | 按需启用应用锁、生物识别和存储加密。误改时查看历史版本，误删时检查回收站。 |

## 界面预览

<p align="center">
  <a href="./docs/screenshots/archive.webp"><img src="./docs/screenshots/archive.webp" width="23%" alt="档案首页"></a>
  <a href="./docs/screenshots/editor.webp"><img src="./docs/screenshots/editor.webp" width="23%" alt="记录编辑"></a>
  <a href="./docs/screenshots/calendar.webp"><img src="./docs/screenshots/calendar.webp" width="23%" alt="日历视图"></a>
  <a href="./docs/screenshots/heart-rate.webp"><img src="./docs/screenshots/heart-rate.webp" width="23%" alt="心率广播"></a>
</p>

<p align="center">
  <a href="./docs/screenshots/selection.webp"><img src="./docs/screenshots/selection.webp" width="23%" alt="记录行多选"></a>
  <a href="./docs/screenshots/themes.webp"><img src="./docs/screenshots/themes.webp" width="23%" alt="主题配色"></a>
  <a href="./docs/screenshots/settings.webp"><img src="./docs/screenshots/settings.webp" width="23%" alt="个性化设置"></a>
  <a href="./docs/screenshots/about.webp"><img src="./docs/screenshots/about.webp" width="23%" alt="关于时记"></a>
</p>

> 截图中的日记记录均为虚构演示数据。

## 安装与更新

正式版 APK 在 [GitHub Releases](https://github.com/pl8225/MomentJournal/releases) 发布。**当前源码版本为 1.26.1（V113），发布状态以 Releases 为准。**，发布进度见[更新日志](./CHANGELOG.md)。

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
