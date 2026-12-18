# V105 Beta 1 · 原签名 GitHub Actions 构建
将 MomentJournal_V105_B06_Source.zip 下载到手机 Download 目录。以下以已经发布的 v104-b05 分支为基线，首次创建 v105-b06。
```bash
(
set -e
cd ~/mj91-repo
test -z "$(git status --porcelain)"
SRC=$(mktemp -d)
trap 'rm -rf -- "$SRC"' EXIT
unzip -oq ~/storage/downloads/MomentJournal_V105_B06_Source.zip -d "$SRC"
test -f "$SRC/MomentJournal_V105/package.json"
git switch v104-b05
git pull --ff-only origin v104-b05
git switch -c v105-b06
git rm -r .
cp -a "$SRC/MomentJournal_V105/." .
git add -A
git commit -m "V105 B06 Beta 1 editor focus and append animation"
git push -u origin v105-b06
git tag v105-b06-original
git push origin v105-b06-original
RUN_ID=''
for i in $(seq 1 30); do
  RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v105-b06-original --limit 1 --json databaseId --jq '.[0].databaseId // empty' || true)
  [ -n "$RUN_ID" ] && break
  sleep 3
done
test -n "$RUN_ID"
printf '%s\n' "$RUN_ID" > ~/mj105-run-id.txt
echo "RUN_ID=$RUN_ID"
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V105-B06-original-signed -D ~/storage/downloads/MJ105
(cd ~/storage/downloads/MJ105 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ105/MomentJournal-Trial08-B06-v105.apk
)
```
如果只是上传后网络中断，不重复创建分支或标签。恢复：
```bash
(
set -e
RUN_ID=$(gh run list -R pl8225/MomentJournal --branch v105-b06-original --limit 1 --json databaseId --jq '.[0].databaseId // empty')
test -n "$RUN_ID"
gh run watch "$RUN_ID" -R pl8225/MomentJournal --exit-status
gh run download "$RUN_ID" -R pl8225/MomentJournal -n MomentJournal-V105-B06-original-signed -D ~/storage/downloads/MJ105
(cd ~/storage/downloads/MJ105 && sha256sum -c SHA256SUMS.txt)
termux-open ~/storage/downloads/MJ105/MomentJournal-Trial08-B06-v105.apk
)
```
保留应用 ID、原签名证书门禁、构建指纹与 APK 资源一致性检查。未实际触发 GitHub Actions；本地未构建 Android APK。安装前独立备份，不卸载原应用。
