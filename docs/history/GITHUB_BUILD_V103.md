# V103 原签名 GitHub Actions 构建
完整源码下载至 Download 文件夹，Termux 执行。以 v102-b03 为基线；若已创建 v103-b04，不要重复执行上传段，使用原构建 ID 恢复。
```bash
(
set -e
cd ~/mj91-repo
test -z "$(git status --porcelain)"
SRC=$(mktemp -d)
trap 'rm -rf -- "$SRC"' EXIT
unzip -oq ~/storage/downloads/MomentJournal_V103_B04_Source.zip -d "$SRC"
test -f "$SRC/MomentJournal_V103/package.json"
git switch v102-b03
git pull --ff-only origin v102-b03
git switch -c v103-b04
git rm -r .
cp -a "$SRC/MomentJournal_V103/." .
git add -A
git commit -m "V103 B04 adaptive rendering and safe sampling UI"
git push -u origin v103-b04
git tag v103-b04-original
git push origin v103-b04-original
RUN_ID=''
for i in $(seq 1 30); do
  RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v103-b04-original --limit 1 --json databaseId --jq '.[0].databaseId // empty' || true)
  [ -n "$RUN_ID" ] && break
  sleep 3
done
test -n "$RUN_ID"
printf '%s\n' "$RUN_ID" > ~/mj103-run-id.txt
echo "RUN_ID=$RUN_ID"
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V103-B04-original-signed -D ~/storage/downloads/MJ103
(cd ~/storage/downloads/MJ103 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ103/MomentJournal-Trial08-B04-v103.apk
)
```
如果监控发生 unexpected EOF，原分支及标签不用重传。恢复后执行：
```bash
(
set -e
RUN_ID=$(cat ~/mj103-run-id.txt)
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V103-B04-original-signed -D ~/storage/downloads/MJ103
(cd ~/storage/downloads/MJ103 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ103/MomentJournal-Trial08-B04-v103.apk
)
```
如果构建任务真实失败，应查看失败日志，不通过重复上传掩盖失败。保留原签名门禁，APK 未在本地构建。
