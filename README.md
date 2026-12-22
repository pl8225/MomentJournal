<h1 align="center">时记 · Moment Journal</h1>

<p align="center"><strong>一款把日记留在本机的 Android 应用。</strong><br>记下一行，也可以把这一天慢慢写完。</p>

<p align="center"><a href="https://github.com/pl8225/MomentJournal/releases">下载与版本</a> · <a href="#界面预览">界面预览</a> · <a href="https://github.com/pl8225/MomentJournal/issues">反馈问题</a></p>

## 界面预览

<p align="center">
  <a href="./docs/screenshots/archive-b135-android.png"><img src="./docs/screenshots/archive-b135-android.png" width="31%" alt="档案：查看演示分组里的日记"></a>
  <a href="./docs/screenshots/editor-b135-android.png"><img src="./docs/screenshots/editor-b135-android.png" width="31%" alt="编辑：逐行记录周末的日常与心情"></a>
  <a href="./docs/screenshots/calendar-b135-android.png"><img src="./docs/screenshots/calendar-b135-android.png" width="31%" alt="日历：查看 12 月 20 日的演示日记"></a>
</p>

<p align="center"><em>档案 · 逐行编辑 · 日历</em></p>

以上三图截自时记 1.28.0 测试候选（Build 135）的 Android 应用，运行于 MuMu 模拟器。日记、心情与体征均为虚构演示数据。点图可看原图。

<details>
<summary>记心情、换主题，以及时记以前的样子</summary>

<p align="center">
  <a href="./docs/screenshots/mood-b135-android.png"><img src="./docs/screenshots/mood-b135-android.png" width="31%" alt="心情：查看演示记录里的评分与感受"></a>
  <a href="./docs/screenshots/themes.webp"><img src="./docs/screenshots/themes.webp" width="31%" alt="历史版本：主题与配色"></a>
  <a href="./docs/screenshots/settings.webp"><img src="./docs/screenshots/settings.webp" width="31%" alt="历史版本：设置分类"></a>
</p>

左图截自同一 Build 135 Android 模拟器。中、右两图来自[旧版界面图集](https://github.com/pl8225/MomentJournal/tree/94493b432df196f13500cd5ff5cbf210e501ccba/docs/screenshots)，保留当时的主题和设置界面，不代表当前版本。

</details>

## 记录与回看

- **随时添一行。** 早上记个想法，晚上接着写。每行都能单独编辑，也可以用富文本或 Markdown 整理成长文。
- **留下文字之外的线索。** 在记录旁补上睡眠、进食或测量数值；兼容的蓝牙设备还可以记录心率。1.28.0 测试版加入了心情记录，可以只选一个感受，也可以给当时的心情打个分。
- **换个入口找回来。** 记得日子就翻日历，只记得几个字就搜索。常翻的记录可以收藏或置顶，相关的几篇也可以关联起来。
- **按自己的习惯读写。** 主题、字号、玻璃效果和动画可以分别调整。

## 安装与更新

- **想日常使用：** 到 [Releases](https://github.com/pl8225/MomentJournal/releases) 找未标为 Pre-release 且附带 APK 的正式发布。下载 `.apk` 安装；GitHub 自动提供的 Source code ZIP 不能安装。
- **想体验新功能：** 1.28.0 仍是测试候选。请核对对应的 Build 编号和测试说明；测试标签不等于正式版，也不保证附带 APK。建议先用演示记录试用。

覆盖升级前，把备份保存到应用之外。如果 Android 提示签名冲突，不要为安装新版而卸载旧应用。换机时，先在新设备恢复并核对记录，再清理旧设备。

## 数据与隐私

日记保存在设备上。可按需启用应用锁、生物识别和存储加密；应用锁不等于已开启存储或备份加密。加密备份的密码请单独保管。误删先看回收站，误改可查历史版本。有关导入、导出和备份，见[数据格式说明](./DATA_FORMAT.md)。

<details>
<summary><strong>开发与构建</strong></summary>

时记使用 Capacitor 8 和 Android WebView 呈现界面，原生层使用 Java、SQLite 与 Android Keystore。需要 Node.js 22、JDK 21 和 Android SDK 36。

```sh
npm ci
npm test
npm run build
npx --no-install cap sync android
```

用 Android Studio 打开 `android/` 构建调试包。只想查看界面，可运行 `npm run preview`。生物识别、蓝牙和 Android 文件选择器需在 Android 环境中验证；本机调试签名通常不能覆盖原签名安装包。

[界面与业务](./native/) · [Android 工程](./android/) · [自动化测试](./tests/)

</details>

## 反馈与支持

在 [Issues](https://github.com/pl8225/MomentJournal/issues) 附上应用版本和 Build、Android 与 WebView 版本，以及能重复出现问题的操作。如果是卡顿，可以用应用内的「性能采样」记录那一次操作。请使用演示数据，不要贴出私人日记、完整备份或密码。

由 [pl8225](https://github.com/pl8225) 开发。[支持时记](./SUPPORT.md) 完全自愿，不影响任何功能的使用。
