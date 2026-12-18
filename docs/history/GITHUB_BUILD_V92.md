# V92 B39 手机构建

下载完整源码 ZIP 到手机 Download；保持 Termux 原有 gh 登录及仓库 `~/mj91-repo`。确认没有未提交工作。新建分支，不覆盖 V91 标签或主分支。以下操作需要仓库写权限。

```bash
cd ~/mj91-repo && git switch v91-b38 && git pull --ff-only origin v91-b38 && git switch -c v92-b39 && mkdir -p ~/mj92-source && unzip -o ~/storage/downloads/MomentJournal_V92_B39_Source.zip -d ~/mj92-source && git rm -r . && cp -a ~/mj92-source/MomentJournal_V92/. . && git add -A && git commit -m "V92 B39 scoped swipe recovery and trace optimization" && git push -u origin v92-b39 && git tag v92-b39-original && git push origin v92-b39-original
```

原签名 secret 已配置，不需要再次上传；工作流通过指纹确认后编译并校验全部资源。Actions 成功后：

```bash
RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v92-b39-original --status success --limit 1 --json databaseId --jq '.[0].databaseId')
[ -n "$RUN_ID" ] && gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V92-B39-original-signed -D ~/storage/downloads/MJ92 && (cd ~/storage/downloads/MJ92 && sha256sum -c SHA256SUMS.txt) && termux-open ~/storage/downloads/MJ92/MomentJournal-Trial07-B39-v92.apk
```

如果无成功构建则不下载。覆盖安装前备份；不卸载、不清空应用数据。不保证设备策略或安装渠道允许升级。若构建失败，保留日志，不跳过门禁。
