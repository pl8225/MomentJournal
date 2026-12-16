# V98 B45 手机一键构建、下载、校验并打开安装

下载完整源码 ZIP 到手机 Download；基线分支 v97-b44 必须是已验证的 V97 B44；使用原有 gh 登录及 `~/mj91-repo`。保持 Termux 运行，安装时由 Android 系统要求手动确认。命令在子 shell 执行，失败即停止，不跳过门禁，不替换原密钥，不卸载旧版。

```bash
(
set -e
cd ~/mj91-repo
test -z "$(git status --porcelain)" || { echo '仓库有未提交内容，请先保存'; exit 1; }
SRC=$(mktemp -d)
trap 'rm -rf -- "$SRC"' EXIT
unzip -oq ~/storage/downloads/MomentJournal_V98_B45_Source.zip -d "$SRC"
test -f "$SRC/MomentJournal_V98/package.json"
git switch v97-b44
git pull --ff-only origin v97-b44
git switch -c v98-b45
git rm -r .
cp -a "$SRC/MomentJournal_V98/." .
git add -A
git commit -m "V98 B45 opt-in virtual list and local updates"
git push -u origin v98-b45
git tag v98-b45-original
git push origin v98-b45-original
RUN_ID=''
for i in $(seq 1 30); do
  RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v98-b45-original --limit 1 --json databaseId --jq '.[0].databaseId // empty')
  [ -n "$RUN_ID" ] && break
  sleep 3
done
test -n "$RUN_ID" || { echo '尚未找到构建任务，请查看 Actions'; exit 1; }
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V98-B45-original-signed -D ~/storage/downloads/MJ98
(cd ~/storage/downloads/MJ98 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ98/MomentJournal-Trial07-B45-v98.apk
)
```

若已经触发构建，请直接从 `RUN_ID` 的查找步骤开始。保持原签名证书验证、原有 Secret、源代码封存及 Web/Android/APK 字节检查。覆盖前做好备份，不卸载。当前未在真实 GitHub runner 或 Android 设备执行此版本。


安装后默认关闭虚拟列表；设置 → 性能采样 → 高级实验设置 → 虚拟列表实验（本次会话）。切换前建议停止采样并备份，开启后另起采样；锁定或重启会自动关闭。
