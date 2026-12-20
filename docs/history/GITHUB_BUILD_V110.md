# V110 原签名构建
从 V109 B10 原签名标签建立独立 Git 工作树，导入完整源码。版本号 110，1.26.0-beta.6-trial08-b11-v110。保留原签名证书校验、构建输入指纹和 APK 资源校验。
将完整源码 ZIP 放入 Download，Termux 执行：
```bash
ZIP="$HOME/storage/downloads/MomentJournal_V110_B11_Source.zip"
unzip -p "$ZIP" apply-and-build.sh > ~/mj110-build.sh && bash ~/mj110-build.sh "$ZIP"
```
构建失败时查看 ~/mj110-error.txt。请勿重复推送已有标签。安装前备份，原签名覆盖安装。
