# V111 RC1 原签名构建
下载 `MomentJournal_V111_B12_Source.zip` 至 Download。Termux 执行：
```bash
ZIP="$HOME/storage/downloads/MomentJournal_V111_B12_Source.zip"
unzip -p "$ZIP" apply-and-build.sh > ~/mj111-build.sh && bash ~/mj111-build.sh "$ZIP"
```
独立工作树，以 V110 原签名标签 `v110-b11-original` 为 Git 基线；不会覆盖既有分支。原签名门禁与 APK 资源校验不变。失败日志 `~/mj111-error.txt`。不重复推送已存在标签。APK 构建成功后先备份再覆盖安装；本地未构建 Android APK。
