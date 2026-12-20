-- Use in Perfetto UI Query (system trace, not the relative JSON file).
SELECT ts, dur, name FROM slice WHERE name GLOB 'MJ109.*.start' OR name GLOB 'MJ109.*.stop' ORDER BY ts;
-- Match the name to nativeAnchors in app trace JSON. Trace clock in the system trace
-- can differ from elapsedRealtime; use matching markers rather than assuming the clock.
