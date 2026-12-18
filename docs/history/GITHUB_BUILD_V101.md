# V101 原签名 GitHub Actions 构建
完整源码下载至 Download 文件夹，Termux 执行。以 v100-b01 为基线；若已创建 v101-b02，不要重复执行上传段，使用原构建 ID 恢复。
```bash
(
set -e
cd ~/mj91-repo
test -z "$(git status --porcelain)"
SRC=$(mktemp -d)
trap 'rm -rf -- "$SRC"' EXIT
unzip -oq ~/storage/downloads/MomentJournal_V101_B02_Source.zip -d "$SRC"
test -f "$SRC/MomentJournal_V101/package.json"
git switch v100-b01
git pull --ff-only origin v100-b01
git switch -c v101-b02
git rm -r .
cp -a "$SRC/MomentJournal_V101/." .
git add -A
git commit -m "V101 B02 layout virtualization, cache safety and rendering settings"
git push -u origin v101-b02
git tag v101-b02-original
git push origin v101-b02-original
RUN_ID=''
for i in $(seq 1 30); do
  RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v101-b02-original --limit 1 --json databaseId --jq '.[0].databaseId // empty' || true)
  [ -n "$RUN_ID" ] && break
  sleep 3
done
test -n "$RUN_ID"
printf '%s\n' "$RUN_ID" > ~/mj101-run-id.txt
echo "RUN_ID=$RUN_ID"
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V101-B02-original-signed -D ~/storage/downloads/MJ101
(cd ~/storage/downloads/MJ101 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ101/MomentJournal-Trial08-B02-v101.apk
)
```
如果监控发生 unexpected EOF，原分支及标签不用重传。恢复后执行：
```bash
(
set -e
RUN_ID=$(cat ~/mj101-run-id.txt)
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V101-B02-original-signed -D ~/storage/downloads/MJ101
(cd ~/storage/downloads/MJ101 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ101/MomentJournal-Trial08-B02-v101.apk
)
```
如果构建任务真实失败，应查看失败日志，不通过重复上传掩盖失败。保留原签名门禁，APK 未在本地构建。
