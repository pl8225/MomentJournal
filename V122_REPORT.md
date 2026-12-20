# V122 / 1.26.10 — UI and release checks
Base: V121 source archive. No changes to IME, rendering architecture, journal persistence or original signer policy.
- F01: suppress duplicate disclosure pseudo-elements in changelog in app and overlay.
- F02: remove redundant note check, use theme-colored icon for filled note and light outline for capsule; preserve note-specific DIY sizing and separate row mode.
- F03: export disclosure SVG, independent localized text node, rotate on open, respect motion settings.
- F04: scoped rounded sampling options, controls, result entries and export rows, preserve V110 layout.
- F05: native background GitHub latest release request, native package version, stable numeric tags, bounded response and timeout, no redirects, local independent preferences, auto default on with 24h attempt interval, manual check, dismiss/ignore/download via existing external browser bridge. No diary data sent. No automatic installation. Repository confirmed from existing About link, not queried live.
- Version bumped across build metadata and current-version assertions; historical notes preserved. Workflow builds test/v122 or manual dispatch; original signing secret and fingerprint unchanged.
Validation: 171/171 Node tests; generated JS syntax check; native source sync; extracted exact Java comparator compiled and passed four cases; shell syntax check. Full Android compilation, browser regression and device tests not performed here. Existing generated native bridge from V121 is rebuilt by npm run build in CI. No APK supplied. No release published. Existing V121 open performance/IME tasks remain open.
