"""Measure trusted input on a disposable Moment Journal MuMu WebView."""

import argparse
import gzip
import json
import math
import os
from pathlib import Path
import statistics
import subprocess
import time

from playwright.sync_api import sync_playwright


PACKAGE = "com.qneruck.momentjournal"
FIXTURE = r"""() => {
    if (state.entries.some(entry => !entry.id.startsWith('perf46-'))) {
        throw Error('Unexpected entries in the diagnostic device');
    }
    const date = day(), t = Date.now();
    state = sanitize({
        version: 9,
        settings: {
            ...defaults().settings, language: 'zh-CN', themePreset: 'classic',
            glass41: true, animations: true, pageAnim32: true, settingsMotion56: true,
            settingsMode56: 'overview', rememberSettings42: false, homeHeader56: 'compact', cardView: 'normal',
            contextStickyB4: true, bodySticky47: true, toolbarPosition: 'sticky-smart',
            sort: 'updated', uiZoom: 100,
        },
        groups: Array.from({length: 48}, (_, i) => 'Synthetic group ' + i),
        entries: Array.from({length: 150}, (_, i) => ({
            id: 'perf46-' + i, title: 'Synthetic entry ' + i,
            body: i === 1 ? Array.from({length: 300}, (_, j) =>
                '合成日志第 ' + j + ' 行，**保留样式**和持续滑动。').join('\n') : '合成短正文。',
            updated: t - i * 1000, created: t - i * 1000, date, tags: [],
            group: 'Synthetic group ' + i % 48,
        })),
    });
    applyTheme();
    go('home');
    renderHome();
    scrollTo(0, 0);
}"""
PROBE = """() => {
    window.perf46 = {longTasks: []};
    new PerformanceObserver(list => {
        perf46.longTasks.push(...list.getEntries().map(e => [e.startTime, e.duration]));
    }).observe({type: 'longtask'});
    window.addEventListener('pointerdown', e => {
        if (e.isTrusted && perf46.armed) perf46.down = performance.now();
    }, true);
    window.addEventListener('click', e => {
        // The established home nav touchend handler calls button.click().
        if (!perf46.armed || (!e.isTrusted && !Number.isFinite(perf46.down))) return;
        perf46.armed = false;
        const start = performance.now();
        const item = perf46.tap = {
            inputDelay: Math.max(0, start - e.timeStamp), downToClick: start - perf46.down,
            trustedClick: e.isTrusted, start,
        };
        requestAnimationFrame(() => {
            item.raf1 = performance.now() - start;
            requestAnimationFrame(() => item.raf2 = performance.now() - start);
        });
    }, true);
    window.addEventListener('animationend', e => {
        if (e.animationName === 'mj18-enter' && perf46.tap) {
            perf46.tap.pageMotionEnd = performance.now() - perf46.tap.start;
        }
    }, true);
}"""
FRAMES = """({key, ms, ime}) => {
    const items = perf46[key] = [], start = performance.now();
    function frame() {
        const t = performance.now() - start;
        const item = {t, scroll: scrollY};
        if (ime) {
            const v = visualViewport;
            const menu = document.querySelector('.select-pop[data-search-trial06]');
            const box = menu?.getBoundingClientRect();
            Object.assign(item, {
                viewportHeight: v.height, viewportTop: v.offsetTop, layoutHeight: innerHeight,
                top: box?.top, height: box?.height,
                cap: menu?.style.maxHeight,
                anchorUp: menu?.dataset.anchorUpB5 === 'true',
                focused: menu?.contains(document.activeElement),
                navHidden: document.documentElement.hasAttribute('data-select-edit-b5'),
            });
        }
        items.push(item);
        if (t < ms) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}"""


def percentile(values, q):
    return sorted(values)[max(0, math.ceil(q * len(values)) - 1)]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--index", required=True)
    parser.add_argument("--name", required=True)
    parser.add_argument("--serial", required=True)
    parser.add_argument("--out", required=True, type=Path)
    parser.add_argument("--samples", type=int, default=7)
    parser.add_argument("--routes-only", action="store_true")
    parser.add_argument("--settings-only", action="store_true", help="Measure only the first settings open on each reload")
    parser.add_argument("--priority-routes", action="store_true", help="First settings and long record round trip")
    parser.add_argument("--ime-only", action="store_true")
    parser.add_argument("--fling-only", action="store_true", help="Android touch flings and immediate reversals")
    parser.add_argument("--fling-isolation", action="store_true", help="Compare individual effects in diagnostic runs")
    parser.add_argument("--fling-timings", action="store_true", help="Attribute slow scroll callbacks in a separate run")
    parser.add_argument("--fling-geometry", action="store_true", help="Sample sticky context and body geometry separately from timing")
    parser.add_argument("--fling-zoom", type=int, default=100)
    parser.add_argument("--fling-toolbar", default="sticky-smart", choices=("sticky-smart", "sticky-top", "sticky-bottom", "above", "below"))
    parser.add_argument("--web-trace", action="store_true", help="Record Chromium trace events for one diagnostic run")
    parser.add_argument("--route-trace", help="Route name to trace on the first iteration")
    parser.add_argument("--idle-seconds", type=int, default=0, help="Wait on archive before the first settings tap")
    parser.add_argument("--script", type=Path, help="Optional targeted runtime experiment in the diagnostic WebView")
    parser.add_argument("--style", type=Path, help="Optional isolated CSS experiment in the same diagnostic WebView")
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)

    manager = os.environ.get("MJ_MUMU_MANAGER", r"E:\MuMuPlayer\nx_main\MuMuManager.exe")
    adb = Path(os.environ["LOCALAPPDATA"]) / "Android/Sdk/platform-tools/adb.exe"

    def run(*command):
        return subprocess.check_output(command, encoding="utf-8", errors="replace", timeout=30).strip()

    info = json.loads(run(manager, "info", "-v", args.index))
    assert args.name.startswith("MJ-Codex-Perf46-")
    assert info["name"] == args.name and info["is_android_started"]
    assert info["adb_host_ip"] == "127.0.0.1"
    assert args.serial == f"127.0.0.1:{info['adb_port']}"

    def device(*command):
        return run(str(adb), "-s", args.serial, *command)

    assert device("get-state") == "device"
    pid = device("shell", "pidof", PACKAGE)
    assert pid.isdecimal() and f"@webview_devtools_remote_{pid}" in device("shell", "cat", "/proc/net/unix")
    port = device("forward", "tcp:0", f"localabstract:webview_devtools_remote_{pid}")
    observations, errors, ime_results = [], [], []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.connect_over_cdp(f"http://127.0.0.1:{port}")
            context = browser.contexts[0]
            page = next(p for p in context.pages if p.url.startswith(("https://localhost", "http://localhost")))
            page.set_default_timeout(10000)
            page.on("pageerror", lambda error: errors.append(str(error)))
            cdp = context.new_cdp_session(page)
            cdp.send("Performance.enable")
            device("shell", "dumpsys", "gfxinfo", PACKAGE, "reset")
            (args.out / "device.json").write_text(json.dumps({
                "instance": info, "serial": args.serial, "wmSize": device("shell", "wm", "size"),
                "wmDensity": device("shell", "wm", "density"), "webviewUserAgent": page.evaluate("navigator.userAgent"),
            }, indent=2))
            (args.out / "mem-before.txt").write_text(device("shell", "dumpsys", "meminfo", PACKAGE))

            def metrics():
                return {m["name"]: m["value"] for m in cdp.send("Performance.getMetrics")["metrics"]}

            def wait_for(expression):
                deadline = time.monotonic() + 10
                while not page.evaluate(expression):
                    if time.monotonic() >= deadline:
                        raise AssertionError((expression, page.evaluate("({view, probe: window.perf46})")))
                    time.sleep(0.03)

            def tap(selector):
                target = page.locator(selector).first
                target.scroll_into_view_if_needed()
                box = target.bounding_box()
                assert box, selector
                point = {"x": box["x"] + box["width"] / 2, "y": box["y"] + box["height"] / 2}
                cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [point]})
                cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})

            def measured(name, selector, expected, repeat):
                before = metrics()
                tracing_route = start_trace() if args.route_trace == name and repeat == 0 else None
                if tracing_route:
                    page.evaluate("name => console.timeStamp('Perf46 route ' + name)", name)
                page.evaluate("() => { perf46.armed = true; perf46.tap = null; delete perf46.down; }")
                tap(selector)
                wait_for("perf46.tap?.raf2 != null")
                result = page.evaluate("""() => ({
                    view, ...perf46.tap, tasks: perf46.longTasks.filter(t => t[0] >= perf46.tap.start - 1),
                })""")
                assert result["view"] == expected, (name, result)
                after = metrics()
                for key in ("LayoutCount", "RecalcStyleCount", "LayoutDuration", "RecalcStyleDuration", "ScriptDuration"):
                    result[key] = after[key] - before[key]
                observations.append({"name": name, "repeat": repeat, **result})
                page.wait_for_timeout(250)
                observations[-1]["pageMotionEnd"] = page.evaluate("perf46.tap?.pageMotionEnd ?? null")
                if tracing_route:
                    collect_trace(*tracing_route)

            def collect_trace(tracing, trace_events, trace_done):
                tracing.send("Tracing.end")
                for _ in range(120):
                    if trace_done:
                        break
                    page.wait_for_timeout(100)
                with gzip.open(args.out / "webview-trace.json.gz", "wt", encoding="utf-8") as stream:
                    json.dump({"traceEvents": trace_events, "complete": bool(trace_done)}, stream)

            def start_trace():
                tracing = browser.new_browser_cdp_session()
                events, done = [], []
                tracing.on("Tracing.dataCollected", lambda data: events.extend(data["value"]))
                tracing.on("Tracing.tracingComplete", done.append)
                tracing.send("Tracing.start", {
                    "categories": "devtools.timeline,blink,disabled-by-default-devtools.timeline.invalidationTracking",
                    "transferMode": "ReportEvents",
                })
                return tracing, events, done

            def reload_fixture():
                page.reload(wait_until="load")
                wait_for("typeof state !== 'undefined' && view === 'home'")
                if args.style:
                    page.add_style_tag(content=args.style.read_text(encoding="utf-8"))
                if args.script:
                    page.evaluate(args.script.read_text(encoding="utf-8"))
                page.evaluate(PROBE)
                page.evaluate(FIXTURE)
                page.wait_for_timeout(350)

            if args.fling_only:
                tests = {"full": {}}
                if args.fling_isolation:
                    tests.update({
                        "no-context-sticky": {"contextStickyB4": False},
                        "no-dock-sticky": {"toolbarPosition": "above"},
                        "no-body-cap": {"bodySticky47": False},
                        "no-context-fade": {"contextFadeTrial06": False},
                        "no-glass": {"glass41": False},
                    })
                results = []
                trace_events, trace_done = [], []
                tracing = None
                if args.web_trace:
                    tracing = browser.new_browser_cdp_session()
                    tracing.on("Tracing.dataCollected", lambda data: trace_events.extend(data["value"]))
                    tracing.on("Tracing.tracingComplete", trace_done.append)
                tracing_started = False
                try:
                    for repeat in range(args.samples):
                        variants = list(tests) if repeat % 2 == 0 else list(reversed(tests))
                        for variant in variants:
                            reload_fixture()
                            if args.fling_timings:
                                page.evaluate("""() => {
                                    const blocks = perf46.blocks = [];
                                    const measure = (name, fn) => (...args) => {
                                        const start = performance.now();
                                        try { return fn(...args); }
                                        finally {
                                            const duration = performance.now() - start;
                                            if (duration > 2) blocks.push([name, start, duration, scrollY]);
                                        }
                                    };
                                    updateContextStickyB4 = measure('context', updateContextStickyB4);
                                    measureDock46 = measure('dock (includes context and body)', measureDock46);
                                    syncBody48 = measure('body', syncBody48);
                                    clipUnderHeader52 = measure('body clipping', clipUnderHeader52);
                                }""")
                            settings = {
                                "uiZoom": args.fling_zoom,
                                "toolbarPosition": args.fling_toolbar,
                                **tests[variant],
                            }
                            page.evaluate("""settings => {
                                Object.assign(state.settings, {restorePos32: false}, settings);
                                applyTheme();
                                openEntry('perf46-1');
                            }""", settings)
                            page.wait_for_timeout(900)
                            bounds = page.evaluate("""() => ({
                                w: screen.width * devicePixelRatio, h: screen.height * devicePixelRatio,
                                content: document.documentElement.scrollHeight,
                                header: document.querySelector('.editbar').getBoundingClientRect().bottom,
                                glass: document.documentElement.dataset.glass41,
                                rows: document.querySelectorAll('.journal-line').length,
                            })""")
                            assert bounds["rows"] == 300, bounds
                            if tracing and not tracing_started:
                                tracing.send("Tracing.start", {
                                    "categories": "devtools.timeline,blink,disabled-by-default-devtools.timeline.invalidationTracking",
                                    "transferMode": "ReportEvents",
                                })
                                tracing_started = True
                            x, top, bottom = round(bounds["w"] * .57), round(bounds["h"] * .33), round(bounds["h"] * .84)
                            page.evaluate(r"""geometryEnabled => {
                                console.timeStamp('Perf46 Android touch sequence');
                                const start = performance.now(), frames = [], touches = [], geometry = [];
                                const capture = e => touches.push([e.type, performance.now() - start, scrollY]);
                                const types = ['touchstart', 'touchend', 'touchcancel'];
                                for (const name of types) window.addEventListener(name, capture, {capture: true, passive: true});
                                perf46.fling = {start, frames, touches, geometry, blocks: perf46.blocks, longTasks: perf46.longTasks};
                                const shell = document.querySelector('.editor-shell');
                                const head = shell.querySelector('.editbar');
                                const context = shell.querySelector('.compact-context');
                                const body = shell.querySelector('.line-editor');
                                const dock = shell.querySelector('.dock46');
                                const first = body.querySelector('.journal-line');
                                const rect = node => {
                                    const r = node?.getBoundingClientRect();
                                    return r ? [r.top, r.bottom] : null;
                                };
                                function sampleGeometry(t) {
                                    const cap = body.querySelector('.body-cap51');
                                    const path = body.style.clipPath && document.querySelector('#editor-body-clip path')?.getAttribute('d');
                                    const cut = path?.match(/^M \S+ (-?[\d.]+)/);
                                    geometry.push({
                                        t, y: scrollY, viewport: visualViewport.height + visualViewport.offsetTop,
                                        head: rect(head), dock: rect(dock), context: rect(context),
                                        space: rect(shell.querySelector('.context-space-trial06')),
                                        body: rect(body), first: rect(first), cap: rect(cap),
                                        contextActive: context.hasAttribute('data-sticky-active-b4'),
                                        capPinned: cap?.classList.contains('pinned51') ?? false,
                                        clipCut: cut ? Number(cut[1]) : null,
                                    });
                                }
                                function frame() {
                                    const t = performance.now() - start;
                                    frames.push([t, scrollY]);
                                    if (geometryEnabled) sampleGeometry(t);
                                    if (t < (geometryEnabled ? 5500 : 4500)) requestAnimationFrame(frame);
                                    else for (const name of types) window.removeEventListener(name, capture, true);
                                }
                                requestAnimationFrame(frame);
                            }""", args.fling_geometry)
                            up = f"input touchscreen swipe {x} {bottom} {x} {top} 105"
                            down = f"input touchscreen swipe {x} {top} {x} {bottom} 105"
                            device("shell", up)
                            page.wait_for_timeout(600)
                            device("shell", f"{up} && {down} && {up} && {down}")
                            page.wait_for_timeout(1550)
                            if args.fling_geometry:
                                device("shell", f"{down} && {down} && {down}")
                                page.wait_for_timeout(900)
                            result = page.evaluate("perf46.fling")
                            assert abs(result["frames"][0][1]) < 2, result["frames"][0]
                            assert any(frame[1] > 400 for frame in result["frames"]), (variant, bounds, result["touches"])
                            results.append({"variant": variant, "repeat": repeat, "zoom": args.fling_zoom, **bounds, **result})
                finally:
                    if tracing_started:
                        tracing.send("Tracing.end")
                        for _ in range(100):
                            if trace_done:
                                break
                            page.wait_for_timeout(100)
                        with gzip.open(args.out / "webview-trace.json.gz", "wt", encoding="utf-8") as stream:
                            json.dump({"traceEvents": trace_events, "complete": bool(trace_done)}, stream)
                    (args.out / "flings.json").write_text(json.dumps(results))
                    (args.out / "gfxinfo.txt").write_text(device("shell", "dumpsys", "gfxinfo", PACKAGE, "framestats"))
                assert not errors, errors
                return

            for repeat in range(0 if args.ime_only else args.samples):
                reload_fixture()
                if args.idle_seconds:
                    page.wait_for_timeout(args.idle_seconds * 1000)
                if repeat == 0:
                    policy = page.locator(".nav [data-act=settings]").evaluate("e => getComputedStyle(e).touchAction")
                    (args.out / "payload.json").write_text(json.dumps({
                        "navTouchAction": policy, "diagnosticStyle": str(args.style) if args.style else None,
                    }, indent=2))
                measured("settings-first", '.nav [data-act="settings"]', "settings", repeat)
                if args.settings_only:
                    continue
                if args.priority_routes:
                    measured("settings-to-home", '.nav [data-act="home"]', "home", repeat)
                    measured("open-300-rich", '#entries [data-open="perf46-1"]', "editor", repeat)
                    measured("back-300-rich", '.editbar [data-act="back"]', "home", repeat)
                    continue
                measured("settings-category", ".overview-categories56 button", "settings", repeat)
                measured("settings-to-home", '.nav [data-act="home"]', "home", repeat)
                measured("settings-repeat-rebuild", '.nav [data-act="settings"]', "settings", repeat)
                measured("repeat-settings-to-home", '.nav [data-act="home"]', "home", repeat)
                for entry, label in ((0, "short"), (1, "300-rich")):
                    measured(f"open-{label}", f'#entries [data-open="perf46-{entry}"]', "editor", repeat)
                    measured(f"back-{label}", '.editbar [data-act="back"]', "home", repeat)

            reload_fixture()
            if not args.ime_only:
                cdp.send("Profiler.enable")
                cdp.send("Profiler.start")
                measured("settings-profiled", '.nav [data-act="settings"]', "settings", -1)
                profile = cdp.send("Profiler.stop")["profile"]
                (args.out / "settings.cpuprofile").write_text(json.dumps(profile))

            if not args.routes_only:
                page.evaluate("go('home'); scrollTo(0, 0)")
                tap('#entries [data-open="perf46-1"]')
                page.wait_for_timeout(300)
                page.evaluate(FRAMES, dict(key="scroll", ms=2400, ime=False))
                size = page.evaluate("({w: innerWidth, h: innerHeight})")
                x, y = size["w"] // 2, size["h"] * 4 // 5
                for direction in (-1, -1, 1):
                    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x, "y": y}]})
                    for step in range(1, 13):
                        cdp.send("Input.dispatchTouchEvent", {
                            "type": "touchMove", "touchPoints": [{"x": x, "y": y + direction * 9 * step}],
                        })
                        time.sleep(0.02)
                    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
                page.wait_for_timeout(2500)
                scroll = page.evaluate("perf46.scroll")
                intervals = [b["t"] - a["t"] for a, b in zip(scroll, scroll[1:])]
                (args.out / "scroll.json").write_text(json.dumps({"frames": scroll, "p95": percentile(intervals, .95)}))
                page.evaluate("if (view !== 'home') go('home'); scrollTo(0, 0)")
                for repeat in range(4):
                    reload_fixture()
                    tap('.select-shell:has(#groupFilter) .select-trigger')
                    wait_for("!!document.querySelector('.select-search-trial06 input')")
                    page.evaluate(FRAMES, dict(key="ime", ms=1500, ime=True))
                    # Use the same real touch path without asking the automation to scroll a fixed menu.
                    box = page.locator(".select-search-trial06 input").bounding_box()
                    assert box, "Search menu disappeared before the input tap"
                    point = {"x": box["x"] + box["width"] / 2, "y": box["y"] + box["height"] / 2}
                    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [point]})
                    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
                    page.wait_for_timeout(1550)
                    ime_dump = device("shell", "dumpsys", "input_method")
                    ime_flags = [
                        line.strip() for line in ime_dump.splitlines()
                        if any(flag in line for flag in ("mInputShown=", "mShowRequested=", "mCurMethodId="))
                    ]
                    ime_results.append({
                        "cycle": repeat, "phase": "show", "frames": page.evaluate("perf46.ime"), "native": ime_flags,
                    })
                    if repeat == 0:
                        page.screenshot(path=str(args.out / "ime-open.png"))
                    page.evaluate(FRAMES, dict(key="ime", ms=1500, ime=True))
                    device("shell", "input", "keyevent", "4")
                    page.wait_for_timeout(1550)
                    ime_results.append({"cycle": repeat, "phase": "hide", "frames": page.evaluate("perf46.ime")})
                    page.evaluate("closeSelect(); scrollTo(0, 0)")

            (args.out / "gfxinfo.txt").write_text(device("shell", "dumpsys", "gfxinfo", PACKAGE, "framestats"))
            (args.out / "mem-after.txt").write_text(device("shell", "dumpsys", "meminfo", PACKAGE))
            assert not errors, errors
    finally:
        groups = {}
        for item in observations:
            groups.setdefault(item["name"], []).append(item["raf2"])
        summary = {
            name: {"n": len(values), "p50": statistics.median(values), "p95": percentile(values, .95)}
            for name, values in groups.items()
        }
        (args.out / "routes.json").write_text(json.dumps({"samples": observations, "summary": summary, "errors": errors}, indent=2))
        if ime_results:
            (args.out / "ime.json").write_text(json.dumps(ime_results))
        device("forward", "--remove", f"tcp:{port}")


if __name__ == "__main__":
    main()
