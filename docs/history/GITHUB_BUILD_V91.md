# V91 B38 GitHub Actions 构建指南

适用：原包名 com.qneruck.momentjournal，versionCode 91，versionName 1.26.0-alpha.7.fix.38-trial07-b38-v91。
本工作流是待云端实测的候选，未在实际 GitHub 仓库运行。推荐私有仓库；不要上传真实日记、备份、密钥或性能原始报告。

## 1. 提交源码
把完整源码包内 MomentJournal_V91 目录的**内容**放入 Git 仓库根目录（已有仓库优先沿用，保留旧版本历史）。确认 `.github/workflows/android.yml`、`.gitignore`、`android`、`native`、`scripts` 均在根目录；不是上传整个 ZIP 或把工程嵌套一层。工作流需在默认分支存在才能手动触发。先核对 git status、git diff --cached，确认未追踪密钥和数据后再提交推送。

```powershell
gh auth status
git status --short
git add -A
git diff --cached --stat
git commit -m "Moment Journal V91 B38"
git push
```
若是新建仓库，可在独立工程目录先 git init -b main，再提交，使用 `gh repo create OWNER/REPO --private --source . --remote origin --push`；不要在已有仓库重建历史。OWNER/REPO 是占位符，替换为自己的仓库。

## 2. 原始签名（一次配置）
必须使用此前能覆盖安装时记的原始 debug.keystore。先确认它的 SHA-256 证书指纹为：
`d74868f7242a1fdb915eb672bd4fc196bbf9f73cd49ad73fdbfdeb57d90c6023`

Windows PowerShell（JDK 的 keytool 在 PATH 时）：
```powershell
$key = "$env:USERPROFILE\.android\debug.keystore"
keytool -list -v -keystore $key -alias androiddebugkey -storepass android
```
路径只是常见默认位置，实际原始签名文件不在这里时需改成真实路径。核对 SHA256（忽略冒号及大小写）。默认标准 debug alias 为 androiddebugkey，store/key password 为 android；非标准配置须调整工作流而不是替换密钥。不要将密钥上传到聊天、仓库、日志或 artifacts。Base64 不是加密，仅经 gh secret 管道提交：
```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes($key)) | gh secret set MJ_DEBUG_KEYSTORE_B64 --repo OWNER/REPO
```
即使仓库是私有的，也要限制 Actions、分支和仓库写入权限；有权修改并运行工作流的人可能接触 secret。若不愿将原签名交给云端，继续本地构建即可。

## 3. 手动触发与下载
```powershell
gh workflow run android.yml --ref main -R OWNER/REPO
gh run list --workflow android.yml --limit 5 -R OWNER/REPO
gh run watch RUN_ID --exit-status -R OWNER/REPO
gh run download RUN_ID -n MomentJournal-V91-B38-original-signed -D V91-build -R OWNER/REPO
```
将 main 替换为实际分支，RUN_ID 替换为 run list 返回的数字。也可在 GitHub 网页 Actions → Android original-signed APK → Run workflow，成功后下载 artifact。另支持 v91-* 标签触发，不自动发布 Release。

工作流：Ubuntu 24.04、JDK21、Node22、SDK36/Build Tools36.0.0；npm ci → 同步 Java → 源码指纹 → npm test → 生成 Web → 封存资源 → Capacitor sync → 原证书预检 → assembleDebug（两项 Lab false）→ apksigner/aapt2 → Web/Android/APK 资源逐字节校验 → artifact。未配置、错误签名或校验失败均不发布 APK。产物含 APK、源指纹、资源校验、签名报告、包信息、SHA256SUMS。

成功后先查看 SIGNER_V91.txt、APK_INFO_V91.txt 和 BUILD_GATE_V91.json；保留旧版和备份，确认原签名及包名一致再覆盖安装。不卸载、不清除应用数据。不生成替代密钥。保留 Windows Build_Trial07.bat 构建路径。
