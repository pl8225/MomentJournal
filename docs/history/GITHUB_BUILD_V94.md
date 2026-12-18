# V94 B41 手机一键构建、下载、校验并打开安装

下载完整源码 ZIP 到手机 Download；使用原有 gh 登录及 `~/mj91-repo`。保持 Termux 运行，安装时由 Android 系统要求手动确认。命令在子 shell 执行，失败即停止，不跳过门禁，不替换原密钥，不卸载旧版。

```bash
(
set -e
cd ~/mj91-repo
test -z "$(git status --porcelain)" || { echo '仓库有未提交内容，请先保存'; exit 1; }
SRC=$(mktemp -d)
trap 'rm -rf -- "$SRC"' EXIT
unzip -oq ~/storage/downloads/MomentJournal_V94_B41_Source.zip -d "$SRC"
test -f "$SRC/MomentJournal_V94/package.json"
git switch v93-b40
git pull --ff-only origin v93-b40
git switch -c v94-b41
git rm -r .
cp -a "$SRC/MomentJournal_V94/." .
git add -A
git commit -m "V94 B41 archive render isolation and sampling preferences"
git push -u origin v94-b41
git tag v94-b41-original
git push origin v94-b41-original
RUN_ID=''
for i in $(seq 1 30); do
  RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v94-b41-original --limit 1 --json databaseId --jq '.[0].databaseId // empty')
  [ -n "$RUN_ID" ] && break
  sleep 3
done
test -n "$RUN_ID" || { echo '尚未找到构建任务，请查看 Actions'; exit 1; }
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V94-B41-original-signed -D ~/storage/downloads/MJ94
(cd ~/storage/downloads/MJ94 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ94/MomentJournal-Trial07-B41-v94.apk
)
```

若已经触发构建，请直接从 `RUN_ID` 的查找步骤开始。保持原签名证书验证、原有 Secret、源代码封存及 Web/Android/APK 字节检查。覆盖前做好备份，不卸载。当前未在真实 GitHub runner 或 Android 设备执行此版本。
