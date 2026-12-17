# V107 Beta 3 · 原签名 GitHub Actions 构建
将 MomentJournal_V107_B08_Source.zip 下载到手机 Download 目录。以下以已经发布的 v106-b07 分支为基线，首次创建 v107-b08。
```bash
(
set -e
cd ~/mj91-repo
test -z "$(git status --porcelain)"
SRC=$(mktemp -d)
trap 'rm -rf -- "$SRC"' EXIT
unzip -oq ~/storage/downloads/MomentJournal_V107_B08_Source.zip -d "$SRC"
test -f "$SRC/MomentJournal_V107/package.json"
git switch v106-b07
git pull --ff-only origin v106-b07
git switch -c v107-b08
git rm -r .
cp -a "$SRC/MomentJournal_V107/." .
git add -A
git commit -m "V107 B08 Beta 3 Core Quality vendor experiment"
git push -u origin v107-b08
git tag v107-b08-original
git push origin v107-b08-original
RUN_ID=''
for i in $(seq 1 30); do
  RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v107-b08-original --limit 1 --json databaseId --jq '.[0].databaseId // empty' || true)
  [ -n "$RUN_ID" ] && break
  sleep 3
done
test -n "$RUN_ID"
printf '%s\n' "$RUN_ID" > ~/mj107-run-id.txt
echo "RUN_ID=$RUN_ID"
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V107-B08-original-signed -D ~/storage/downloads/MJ107
(cd ~/storage/downloads/MJ107 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ107/MomentJournal-Trial08-B08-v107.apk
)
```
如果只是上传后网络中断，不重复创建分支或标签。恢复：
```bash
(
set -e
RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v107-b08-original --limit 1 --json databaseId --jq '.[0].databaseId // empty')
test -n "$RUN_ID"
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V107-B08-original-signed -D ~/storage/downloads/MJ107
(cd ~/storage/downloads/MJ107 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ107/MomentJournal-Trial08-B08-v107.apk
)
```
保留应用 ID、原签名证书门禁、构建指纹与 APK 资源一致性检查。未实际触发 GitHub Actions；本地未构建 Android APK。安装前独立备份，不卸载原应用。

## CQ107 构建门禁
GitHub 构建先获取固定版本 FastDOM 1.0.12 / Motion 12.24.7，验证 FastDOM 源码一致性、包完整性及 Motion 元数据/许可证，再运行实际库 Chromium smoke；失败则停止构建。首次构建需可访问 npm registry。未在当前环境完成真实 Motion 下载、Android 构建或签名验证。若门禁失败，保留日志，不跳过。
