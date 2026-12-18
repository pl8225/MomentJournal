# V104 Alpha Final · 原签名 GitHub Actions 构建
将 MomentJournal_V104_B05_Source.zip 下载到手机 Download 目录。以下以已经发布的 v103-b04 分支为基线，首次创建 v104-b05。
```bash
(
set -e
cd ~/mj91-repo
test -z "$(git status --porcelain)"
SRC=$(mktemp -d)
trap 'rm -rf -- "$SRC"' EXIT
unzip -oq ~/storage/downloads/MomentJournal_V104_B05_Source.zip -d "$SRC"
test -f "$SRC/MomentJournal_V104/package.json"
git switch v103-b04
git pull --ff-only origin v103-b04
git switch -c v104-b05
git rm -r .
cp -a "$SRC/MomentJournal_V104/." .
git add -A
git commit -m "V104 B05 Alpha Final release preparation and editor positioning"
git push -u origin v104-b05
git tag v104-b05-original
git push origin v104-b05-original
RUN_ID=''
for i in $(seq 1 30); do
  RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v104-b05-original --limit 1 --json databaseId --jq '.[0].databaseId // empty' || true)
  [ -n "$RUN_ID" ] && break
  sleep 3
done
test -n "$RUN_ID"
printf '%s\n' "$RUN_ID" > ~/mj104-run-id.txt
echo "RUN_ID=$RUN_ID"
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V104-B05-original-signed -D ~/storage/downloads/MJ104
(cd ~/storage/downloads/MJ104 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ104/MomentJournal-Trial08-B05-v104.apk
)
```
如果只是上传后网络中断，不重复创建分支或标签。恢复：
```bash
(
set -e
RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v104-b05-original --limit 1 --json databaseId --jq '.[0].databaseId // empty')
test -n "$RUN_ID"
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V104-B05-original-signed -D ~/storage/downloads/MJ104
(cd ~/storage/downloads/MJ104 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ104/MomentJournal-Trial08-B05-v104.apk
)
```
保留应用 ID、原签名证书门禁、构建指纹与 APK 资源一致性检查。未实际触发 GitHub Actions；本地未构建 Android APK。安装前独立备份，不卸载原应用。
