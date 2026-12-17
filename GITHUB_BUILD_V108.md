# V108 原签名构建
从手机 Download 下载 MomentJournal_V108_B09_Delta.zip，在 Termux 运行：
```bash
ZIP="$HOME/storage/downloads/MomentJournal_V108_B09_Delta.zip"
unzip -p "$ZIP" apply-and-build.sh > ~/mj108-build.sh && bash ~/mj108-build.sh "$ZIP"
```
基线 origin/v107-b08-fix1；新分支 v108-b09；新标签 v108-b09-original。不强制推送，不跳过真实库测试。构建失败请保留日志 `GH_PAGER=cat gh run view RUN_ID -R pl8225/MomentJournal --log-failed > ~/mj108-error.txt`。安装前备份，不卸载旧版。
