# V100 Alpha 8 Trial08 B01 手机一键构建

下载完整源码 ZIP 到 Download，保持原有 gh 登录和 `~/mj91-repo`。基线 `v99-b46` 必须为已验证的 V99。保持原签名 Secret 和证书门禁，先备份，不卸载。命令在子 shell 执行，失败即停止。已有分支/标签时不要重复创建，从对应成功步骤继续；不要强推。

```bash
(
set -e
cd ~/mj91-repo
test -z "$(git status --porcelain)" || { echo '仓库有未提交内容，请先保存'; exit 1; }
SRC=$(mktemp -d)
trap 'rm -rf -- "$SRC"' EXIT
unzip -oq ~/storage/downloads/MomentJournal_V100_B01_Source.zip -d "$SRC"
test -f "$SRC/MomentJournal_V100/package.json"
git switch v99-b46
git pull --ff-only origin v99-b46
git switch -c v100-b01
git rm -r .
cp -a "$SRC/MomentJournal_V100/." .
git add -A
git commit -m "V100 Alpha 8 B01 virtual filter integration and persistent mode"
git push -u origin v100-b01
git tag v100-b01-original
git push origin v100-b01-original
RUN_ID=''
for i in $(seq 1 30); do
  RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v100-b01-original --limit 1 --json databaseId --jq '.[0].databaseId // empty')
  [ -n "$RUN_ID" ] && break
  sleep 3
done
test -n "$RUN_ID" || { echo '尚未找到构建任务，请查看 Actions'; exit 1; }
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V100-B01-original-signed -D ~/storage/downloads/MJ100
(cd ~/storage/downloads/MJ100 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ100/MomentJournal-Trial08-B01-v100.apk
)
```

已更新 workflow tag `v100-*`、原签名门禁、APK 资源一致性验证和构建产物名。Android APK 尚未实际构建，GitHub Actions 待运行。

安装后默认完整渲染。设置→性能采样→高级实验设置→列表渲染模式→智能渲染（实验），该选择将随现有设置保存；旧临时开关只改变当前会话。切换前停止采样、重新开始深度采样。若需测试启动与解锁，应保存模式，设置下次启动自动采样，再锁定/重启；若出现问题使用完整渲染恢复。
