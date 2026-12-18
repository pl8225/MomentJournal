# V109 B10 original signed build

Download the full `MomentJournal_V109_B10_Source.zip` and run in Termux:

```sh
ZIP="$HOME/storage/downloads/MomentJournal_V109_B10_Source.zip"
unzip -p "$ZIP" apply-and-build.sh > "$HOME/mj109-build.sh" && bash "$HOME/mj109-build.sh" "$ZIP"
```

The archive contains the full V106-based tree plus V109 changes. The script verifies source hashes, creates a separate worktree/branch from the current committed Git history, replaces the tracked source tree with the V109 archive, publishes `v109-b10-perfetto` and `v109-b10-original`, and waits for the existing original-signing build. It does not modify previous branches or delete phone data. VersionCode 109 allows installing on top of the same-signed V108 Fix1; back up first. If a build fails, read `~/mj109-error.txt` (created by script after a failed build) and retain the original tests.
