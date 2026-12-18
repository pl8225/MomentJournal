# Moment Journal · 时记

一款以个人记录、隐私保护和个性化体验为核心的 Android 日记应用。

时记希望为日常生活提供一个安静、自由的记录空间：按照自己的方式整理经历、想法与生活数据，而不是被固定的记录模板所限制。

> 当前源码版本：**1.26.0 RC1**（V111，正式候选版）。正式版尚待最终真机验收。

## 功能特色

- **日常记录**：档案、日历、分组、搜索、收藏及置顶，支持记录行独立编辑。
- **自由编辑**：富文本与 Markdown 双模式、局部文本格式、资料卡片及关联记录。
- **个性化外观**：主题与 DIY 配色、玻璃材质、圆角、界面缩放、动画及应用图标设置。
- **生活数据**：心率、血氧、睡眠、进食与物质记录等信息管理；支持兼容设备的蓝牙心率记录。
- **隐私与数据管理**：本地存储、应用锁、生物识别、加密选项、备份与恢复、历史版本及回收站。
- **性能与稳定性**：虚拟列表、可选渲染模式、内置性能采样、Perfetto 兼容时间线与原生窗口指标。

## 下载与安装

正式发布后，可在本仓库的 Releases 页面获取 APK。

已安装历史版本的用户请先备份数据，并使用具有相同应用 ID 和签名的 APK 覆盖升级。不要为安装更新而直接卸载旧版本。自行构建的 APK 通常不能覆盖使用不同签名安装的官方版本。

## 技术架构

| 模块 | 技术 |
| --- | --- |
| 界面与交互 | HTML、CSS、JavaScript |
| Android 容器 | Capacitor 8.5.3、Android WebView |
| 原生层 | Java、Android SDK、SQLite、Android Keystore |
| 构建 | Node.js、esbuild、Gradle |
| 性能分析 | 应用内性能采样、Android FrameMetrics、Perfetto |

当前 Android 工程配置：minSdk 24，compileSdk / targetSdk 36。最低 SDK 配置不等于所有设备均已完成兼容性验证。

## 本地开发

建议使用 Node.js 22、JDK 21、Android SDK Platform 36 与 Build Tools 36.0.0。

```bash
npm ci
npm test
npm run build
npx --no-install cap sync android
```

Web 界面开发预览（不等同于 Android 原生环境）：

```bash
npm run preview
```

在浏览器打开 `http://127.0.0.1:8765`。

Android 构建可使用 Android Studio 打开 `android/`，或者在完成上述步骤后执行：

```bash
cd android
./gradlew assembleDebug
```

Windows 使用 `gradlew.bat assembleDebug`。本地构建与官方原签名发布流程不同；官方签名密钥不随源码分发。

## 项目结构

```text
native/          Web 界面、业务逻辑与原生桥接
android/         Android 工程与原生实现
scripts/         构建、资源准备与校验脚本
tests/           自动化回归与性能测试
.github/         GitHub Actions 工作流
DATA_FORMAT.md   数据交换与兼容性说明
```

## 隐私与性能采样

时记以本地记录为核心。使用应用锁、加密和独立备份时，请妥善保管自己的数据与密码。

内置性能采样用于诊断卡顿与交互问题；导出的应用内时间线不等于 Android 系统级追踪。系统级 Perfetto 文件可能包含设备或其他应用的信息，请勿未经检查直接公开。

## 更新与反馈

版本变更见应用内「关于时记 → 更新日志」；正式发布后也可通过 GitHub Releases 查看发布说明。

提交问题时，请说明应用版本、Android / WebView 版本、复现步骤及预期行为。请勿在公开反馈中上传真实日记、未脱敏的备份、签名材料或其他敏感信息。

## 开发者与许可

开发者：**pl8225**

本项目的源码许可尚待作者正式确认。公开源码本身不代表已授予开源许可证；第三方依赖及资源遵循各自适用的许可条款。
