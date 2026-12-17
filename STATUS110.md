# V110 B11 Beta 6 — unified performance panel and low-risk rendering candidate
Baseline V109 B10, no new dependencies. User approved four-section performance panel. No external vendor experiments restored.
- Implemented V110-06 unified UI, V110-07 ZIP export (existing native document picker, CRC-verified browser test), V110-03 single-column/grid row batch insertion, V110-04 reuse measured floating rect and skip unnecessary viewport read below scroll threshold, V110-05 two-anchor interval estimate and uncertainty metadata.
- V110-01 save barrier and V110-02 bottom rail cold measurement deferred: no unsafe bypass or speculative cache key changes. Original persistence and security code unchanged.
- Original native bridge and Android FrameMetrics plugin unchanged. Native compilation and actual device timings still pending. No system trace privilege escalation, SDK or actual display-frame data.
- Node 127/127; Chromium new integration 5/5, V109 Perfetto 6/6, V106 positioning 7/7 (mock native bridge). Paired desktop scrolling six jumps over 557 synthetic records: insertBefore on list 175→17, nodes 175→173. No clear latency benefit in single comparison, no device FPS claim.
