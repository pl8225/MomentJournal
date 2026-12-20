# V123 / 1.0 update-check test
Base: V122 source. Android versionCode 123; versionName 1.0; test-v123 tag only, no Release publication. Original signer policy unchanged.
- Export chevron right → down, 90°.
- Update controls moved to changelog host (outside version card list); About footer restored by removing appended card.
- Native comparator accepts two/three numeric parts. HTTP 404, rate limit/access, DNS and timeout details exposed. Test throttle and ignore keys isolated, automatic preference retained. Actual V122 failure cause not confirmed; live GitHub/device test required.
- Context note capsule uses ctxNote font/icon/height settings rather than unrelated capsule sizing. Existing row divider behavior retained (divider applies to independent row). Added theme/preview/dot setting, default theme, escaped first-line preview, read-only expandable note in reader. Preset updated. Separate note capsule font/icon/height controls now defer to context layout values; other capsule properties retained. UI behavior needs device validation.
- 173 Node tests passed, generated JS syntax passed, exact extracted Java comparator four cases passed. Native Java copy synced. No full Android compilation, browser regression or device validation here; GitHub CI retains its checks. No APK built here. No live API test. No performance/IME architecture changes.
- Termux scripts use test/v123 and test-v123 tag; verify artifact hash, signer report and package version, then open Android installer. Existing branch reused by build script; no force push. Tag may trigger additional CI run.
