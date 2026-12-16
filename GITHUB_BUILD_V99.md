# V99 B46 手机一键构建、下载、校验并打开安装

下载完整源码 ZIP 到手机 Download；基线分支 v98-b45 必须是已验证的 V98 B45；使用原有 gh 登录及 `~/mj91-repo`。保持 Termux 运行，安装时由 Android 系统要求手动确认。命令在子 shell 执行，失败即停止，不跳过门禁，不替换原密钥，不卸载旧版。

```bash
(
set -e
cd ~/mj91-repo
test -z "$(git status --porcelain)" || { echo '仓库有未提交内容，请先保存'; exit 1; }
SRC=$(mktemp -d)
trap 'rm -rf -- "$SRC"' EXIT
unzip -oq ~/storage/downloads/MomentJournal_V99_B46_Source.zip -d "$SRC"
test -f "$SRC/MomentJournal_V99/package.json"
git switch v98-b45
git pull --ff-only origin v98-b45
git switch -c v99-b46
git rm -r .
cp -a "$SRC/MomentJournal_V99/." .
git add -A
git commit -m "V99 B46 virtual window, scoped cache and toolbar response"
git push -u origin v99-b46
git tag v99-b46-original
git push origin v99-b46-original
RUN_ID=''
for i in $(seq 1 30); do
  RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v99-b46-original --limit 1 --json databaseId --jq '.[0].databaseId // empty')
  [ -n "$RUN_ID" ] && break
  sleep 3
done
test -n "$RUN_ID" || { echo '尚未找到构建任务，请查看 Actions'; exit 1; }
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V99-B46-original-signed -D ~/storage/downloads/MJ99
(cd ~/storage/downloads/MJ99 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ99/MomentJournal-Trial07-B46-v99.apk
)
```

若已经触发构建，请直接从 `RUN_ID` 的查找步骤开始。保持原签名证书验证、原有 Secret、源代码封存及 Web/Android/APK 字节检查。覆盖前做好备份，不卸载。当前未在真实 GitHub runner 或 Android 设备执行此版本。


安装后默认关闭虚拟列表；本版本仍是实验候选，建议先备份并使用测试记录。设置 → 性能采样 → 高级实验设置 → 虚拟列表实验（本次会话）。切换前建议停止采样并备份，开启后另起采样；锁定或重启会自动关闭。
