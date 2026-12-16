// The diagnostic APK enables DevTools only for this dedicated test instance.
import assert from 'node:assert/strict';
import {execFileSync, spawn} from 'node:child_process';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';

const require = createRequire(import.meta.url);
const {chromium} = require('../output/browser/node_modules/playwright-core');
const dir = process.argv[2];
if (!dir) throw new Error('Specify an evidence output directory');
mkdirSync(dir, {recursive: true});
const manager = process.env.MUMU_MANAGER || 'E:/MuMuPlayer/nx_main/MuMuManager.exe';
const adbPath = process.env.ADB_PATH || join(process.env.LOCALAPPDATA, 'Android/Sdk/platform-tools/adb.exe');
const instance = process.env.MUMU_TRIAL_INDEX || '3';
const run = (file, ...args) => execFileSync(file, args, {timeout: 30000}).toString('utf8');
const target = JSON.parse(run(manager, 'info', '--vmindex', instance));
assert.equal(target.name, 'Moment Journal Trial04');
assert.equal(target.is_main, false);
assert.equal(target.is_android_started, true);
const serial = target.adb_host_ip + ':' + target.adb_port;
const appId = 'com.qneruck.momentjournal';
run(adbPath, 'connect', serial);
const adb = (...args) => run(adbPath, '-s', serial, ...args);
const shell = (...args) => adb('shell', ...args);
const evidence = (name, content) => writeFileSync(join(dir, name), content);
const gfx = (...args) => shell('dumpsys', 'gfxinfo', appId, ...args);
const screen = name => evidence(name, execFileSync(adbPath, ['-s', serial, 'exec-out', 'screencap', '-p']));
const launch = () => shell('am', 'start', '-W', '-n', appId + '/.MainActivity');
const coldStarts = [];
const warmStarts = [];
evidence('display.txt', shell('dumpsys', 'display'));
evidence('input.txt', shell('dumpsys', 'input'));
evidence('webview.txt', shell('dumpsys', 'webviewupdate'));
for (let run = 0; run < 3; run++) {
    shell('am', 'force-stop', appId);
    coldStarts.push(launch());
    await delay(1000);
    shell('input', 'keyevent', 'KEYCODE_HOME');
    warmStarts.push(launch());
    await delay(800);
}
const pid = shell('pidof', appId).trim();
const port = adb('forward', 'tcp:0', 'localabstract:webview_devtools_remote_' + pid).trim();
let browser;
try {
    browser = await chromium.connectOverCDP('http://127.0.0.1:' + port);
    const page = browser.contexts()[0].pages()[0];
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', error => errors.push(String(error)));
    await page.waitForFunction(() => typeof state !== 'undefined' && !!document.querySelector('.nav'));
    assert.ok(await page.evaluate(() => state.entries.every(entry => entry.id.startsWith('trial04-synthetic-'))),
        'The testing instance must contain only synthetic records');
    const fixture = await page.evaluate(() => {
        const base = new Date(2026, 11, 10, 12).getTime();
        state = sanitize({
            version: 9,
            settings: {
                ...state.settings, animations: true, glass41: true, uiZoom: 100, cardView: 'grid',
                contextStickyB4: true, bodySticky47: true, toolbarPosition: 'sticky-smart',
                workLayout49: 'independent',
            },
            entries: Array.from({length: 55}, (_, i) => ({
                id: 'trial04-synthetic-' + i, title: 'Trial04 Synthetic ' + i,
                date: day(new Date(base - i * 86400000)), updated: base - i, created: base - i,
                body: i === 0 ? Array.from({length: 300}, (_, row) =>
                    'Synthetic ' + row + ' <mark style="background-color:#e57373">highlight</mark> test line.',
                ).join('\n') : 'Synthetic performance fixture.',
                tags: [], group: 'Trial04 synthetic',
            })),
        });
        const start = performance.now();
        const saved = save();
        const saveMs = performance.now() - start;
        go('home');
        return {saved, saveMs};
    });
    assert.ok(fixture.saved, 'Native fixture save failed');
    await page.reload();
    await page.waitForFunction(() => typeof state !== 'undefined' && state.entries.length === 55);
    const geometry = await page.evaluate(() => ({
        viewport: [innerWidth, innerHeight], visualViewport: [visualViewport.width, visualViewport.height],
        devicePixelRatio, screen: [screen.width, screen.height],
        homeNav: document.querySelector('.nav').getBoundingClientRect().toJSON(),
        safeTop: getComputedStyle(document.documentElement).getPropertyValue('--native-safe-top'),
        safeBottom: getComputedStyle(document.documentElement).getPropertyValue('--native-safe-bottom'),
        backdropFilter: getComputedStyle(document.querySelector('.entry')).backdropFilter,
    }));
    shell('uiautomator', 'dump', '/sdcard/mj-trial-layout.xml');
    adb('pull', '/sdcard/mj-trial-layout.xml', join(dir, 'home.xml'));
    screen('home.png');
    const cdp = await page.context().newCDPSession(page);
    const tap = async selector => {
        const locator = page.locator(selector);
        await locator.scrollIntoViewIfNeeded();
        const {x, y, width, height} = await locator.boundingBox();
        await cdp.send('Input.dispatchTouchEvent', {
            type: 'touchStart', touchPoints: [{x: x + width / 2, y: y + height / 2}],
        });
        await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
    };
    const navigate = async name => {
        await tap('.nav [data-act=' + name + ']');
        await page.waitForFunction(next => view === next, name);
    };
    const interactionTimes = [];
    for (const name of ['calendar', 'settings', 'home']) {
        const start = performance.now();
        await navigate(name);
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        interactionTimes.push({name, automationRoundTripMs: performance.now() - start});
        if (name === 'settings') screen('settings.png');
    }
    const compound = [];
    const routes = [];
    if (process.env.MJ_ROUTES === '1') {
        async function route(name, selector, expected) {
            const start = performance.now();
            await tap(selector);
            await page.waitForFunction(next => view === next, expected);
            await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
            routes.push({name, automationRoundTripMs: performance.now() - start});
        }
        for (let run = 0; run < 3; run++) {
            await route('card-to-editor', '#entries .entry[data-open=trial04-synthetic-0]', 'editor');
            await route('editor-to-archive', '.editbar [data-act=back]', 'home');
        }
        const fold = '.recent-full-trial02';
        const expandedBefore = await page.locator(fold).getAttribute('aria-expanded');
        const start = performance.now();
        for (let run = 0; run < 4; run++) await tap(fold);
        assert.equal(await page.locator(fold).getAttribute('aria-expanded'), expandedBefore);
        routes.push({name: 'recent-fold-four-taps', automationRoundTripMs: performance.now() - start});
    }
    if (process.env.MJ_COMPOUND === '1') {
        async function measure(name, run) {
            const start = performance.now();
            await run();
            compound.push({name, automationRoundTripMs: performance.now() - start});
        }
        for (let index = 0; index < 3; index++) {
            await measure('open-close-archive-menu', async () => {
                await tap('.home-more33');
                await tap('#overlay .modal [data-act=close]');
                await page.waitForFunction(() => !overlay.querySelector('.modal'));
            });
            await measure('switch-settings-category-and-back', async () => {
                await navigate('settings');
                await page.evaluate(() => {
                    openSettings55('appearance', 'glass');
                    const slider = document.querySelector('[data-pref41=glassOpacity41]');
                    for (const next of [81, 84, 87, 84, 82]) {
                        slider.value = next;
                        slider.dispatchEvent(new Event('input', {bubbles: true}));
                    }
                    slider.dispatchEvent(new Event('change', {bubbles: true}));
                    if (+slider.value !== state.settings.glassOpacity41) throw new Error('Slider commit mismatch');
                    openSettings55('editor', 'recordGridTrial01');
                    if (detail55 !== 'recordGridTrial01') throw new Error('Settings category did not switch');
                });
                await navigate('home');
            });
        }
        await measure('swipe-select-and-deselect', async () => {
            const selector = '.entry[data-open=trial04-synthetic-0]';
            const title = page.locator(selector + ' h3');
            await title.scrollIntoViewIfNeeded();
            await page.evaluate(sel => {
                state.settings.homeSwipe57 = true;
                state.settings.homeSwipeDir57 = 'both';
                state.settings.homeSwipeDist57 = 30;
                window.swipeTestCard = document.querySelector(sel);
            }, selector);
            const webview = readFileSync(join(dir, 'home.xml'), 'utf8')
                .match(/class="android\.webkit\.WebView"[^>]*bounds="\[(\d+),(\d+)\]/);
            assert.ok(webview, 'WebView window bounds missing');
            for (const selected of [true, false]) {
                await delay(300);
                const {x, y, width, height} = await title.boundingBox();
                const point = {x: x + width * .62, y: y + height / 2};
                const hit = await page.evaluate(({x, y}) => document.elementFromPoint(x, y)?.closest('.entry')?.dataset.open, point);
                assert.equal(hit, 'trial04-synthetic-0', 'Swipe target must be the first record');
                const dpr = geometry.devicePixelRatio;
                const px = Math.round(point.x * dpr) + Number(webview[1]);
                const py = Math.round(point.y * dpr) + Number(webview[2]);
                shell('input', 'swipe', String(px), String(py), String(px + Math.round(68 * dpr)), String(py), '300');
                await page.waitForFunction(wanted => multi32 === wanted && chosen32.has('trial04-synthetic-0') === wanted, selected);
                assert.ok(await page.evaluate(sel => window.swipeTestCard === document.querySelector(sel), selector));
            }
            await page.evaluate(() => { delete window.swipeTestCard });
        });
    }
    await tap('.entry[data-open=trial04-synthetic-0]');
    await page.waitForFunction(() => view === 'editor');
    await page.evaluate(() => {
        preview = true;
        editor();
        scrollTo({top: 0, behavior: 'instant'});
    });
    await delay(450);
    const reads = [];
    await cdp.send('Performance.enable');
    const metrics = async () => Object.fromEntries((await cdp.send('Performance.getMetrics'))
        .metrics.map(({name, value}) => [name, value]));
    const plans = ['glass', 'glass', 'glass'];
    if (process.env.MJ_SCROLL_PROBES === '1') plans.push('plain', 'plain', 'idle', 'idle');
    if (process.env.MJ_ISOLATE === '1') plans.push('clip-static', 'rows-static', 'contain');
    if (process.env.MJ_RENDER_TRACE === '1') plans.push('trace');
    if (process.env.MJ_ROUTES === '1') plans.push('archive', 'archive', 'archive');
    for (const [index, mode] of plans.entries()) {
        await page.evaluate(mode => {
            if (window.restoreRenderProbe) {
                window.restoreRenderProbe();
                delete window.restoreRenderProbe;
            }
            if (mode === 'clip-static') {
                const original = clipUnderHeader52;
                clipUnderHeader52 = () => {};
                window.restoreRenderProbe = () => { clipUnderHeader52 = original; };
            }
            if (mode === 'rows-static') {
                const original = paintBodyRowFades;
                paintBodyRowFades = () => {};
                window.restoreRenderProbe = () => { paintBodyRowFades = original; };
            }
            if (mode === 'contain') {
                const rows = [...document.querySelectorAll('.journal-line')];
                const sizes = rows.map(row => {
                    const s = getComputedStyle(row);
                    return row.clientHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom);
                });
                rows.forEach((row, index) => {
                    row.style.containIntrinsicBlockSize = 'auto ' + Math.max(0, sizes[index]) + 'px';
                    row.style.contentVisibility = 'auto';
                });
                window.restoreRenderProbe = () => rows.forEach(row => {
                    row.style.removeProperty('content-visibility');
                    row.style.removeProperty('contain-intrinsic-block-size');
                });
            }
        }, mode);
        if (mode === 'archive') {
            if (plans[index - 1] !== 'archive') screen('editor.png');
            await page.evaluate(() => {
                if (view === 'home') return;
                go('home');
                const original = state.entries;
                state.entries = [...original, ...Array.from({length: 500-original.length}, (_, i) => ({
                    ...original[1], id: 'trial04-synthetic-scroll-' + i, title: 'Synthetic archive ' + i,
                }))];
                renderHome();
            });
        }
        await page.evaluate(glass => {
            if (state.settings.glass41 !== glass) {
                state.settings.glass41 = glass;
                applyTheme();
            }
            scrollTo({top: 0, behavior: 'instant'});
        }, mode !== 'plain');
        await delay(250);
        gfx('reset');
        const before = await metrics();
        const traceEvents = [];
        const recordEvents = ({value}) => traceEvents.push(...value);
        if (mode === 'trace') {
            cdp.on('Tracing.dataCollected', recordEvents);
            await cdp.send('Tracing.start', {
                traceConfig: {includedCategories: ['devtools.timeline', 'toplevel', 'cc', 'viz', 'gpu']},
            });
        }
        const duration = 550;
        const sampler = page.evaluate(() => new Promise(resolve => {
            const frames = [];
            const longTasks = [];
            const observer = new PerformanceObserver(list => {
                longTasks.push(...list.getEntries().map(({startTime, duration}) => [startTime, duration]));
            });
            observer.observe({type: 'longtask'});
            const start = performance.now();
            let previous = 0;
            const end = start + 3000;
            function frame(now) {
                if (previous) frames.push(now - previous);
                previous = now;
                if (now < end) requestAnimationFrame(frame);
                else {
                    observer.disconnect();
                    resolve({frames, longTasks, start, scrollY});
                }
            }
            requestAnimationFrame(frame);
        }));
        // Real Android touch events within the body of the portrait app.
        const width = Math.round(geometry.screen[0] * geometry.devicePixelRatio);
        const height = Math.round(geometry.screen[1] * geometry.devicePixelRatio);
        const x = Math.floor(width * .58);
        const high = Math.floor(height * .29);
        const low = Math.floor(height * .74);
        const finished = mode === 'idle' ? Promise.resolve() : new Promise((resolve, reject) => {
            const adbGesture = spawn(adbPath, ['-s', serial, 'shell',
            'input swipe ' + x + ' ' + low + ' ' + x + ' ' + high + ' ' + duration +
            ' && input swipe ' + x + ' ' + low + ' ' + x + ' ' + high + ' ' + duration +
            ' && input swipe ' + x + ' ' + high + ' ' + x + ' ' + low + ' ' + duration,
            ], {windowsHide: true, stdio: 'ignore'});
            adbGesture.once('error', reject);
            adbGesture.once('exit', code => code === 0 ? resolve() : reject(new Error('ADB swipe failed: ' + code)));
        });
        const [sample] = await Promise.all([sampler, finished]);
        if (mode === 'trace') {
            const traceDone = new Promise(resolve => cdp.once('Tracing.tracingComplete', resolve));
            await cdp.send('Tracing.end');
            await traceDone;
            cdp.off('Tracing.dataCollected', recordEvents);
            evidence('webview-rolling-trace.json', JSON.stringify({traceEvents}));
        }
        if (mode !== 'idle') assert.ok(sample.scrollY > 0, 'Portrait swipes must scroll the record');
        const after = await metrics();
        reads.push({
            ...sample, mode, layoutCount: after.LayoutCount - before.LayoutCount,
            styleCount: after.RecalcStyleCount - before.RecalcStyleCount,
            layoutMs: (after.LayoutDuration - before.LayoutDuration) * 1000,
            styleMs: (after.RecalcStyleDuration - before.RecalcStyleDuration) * 1000,
            taskMs: (after.TaskDuration - before.TaskDuration) * 1000,
            scriptMs: (after.ScriptDuration - before.ScriptDuration) * 1000,
        });
        evidence('gfxinfo-' + index + '.txt', gfx('framestats'));
    }
    await page.evaluate(() => window.restoreRenderProbe?.());
    screen(plans.includes('archive') ? 'archive-scroll.png' : 'editor.png');
    evidence('app-memory.txt', shell('dumpsys', 'meminfo', appId));
    evidence('app-logcat.txt', adb('logcat', '-d', '--pid=' + pid, '-v', 'brief', '-t', '1500'));
    evidence('result.json', JSON.stringify({serial, geometry, fixture, coldStarts, warmStarts, interactionTimes, routes, compound, reads, errors}, null, 2));
    assert.deepEqual(errors, []);
    console.log('MuMu navigation, native save/reload, portrait swipes and evidence collection passed for ' + serial);
} finally {
    await browser?.close();
    adb('forward', '--remove', 'tcp:' + port);
}
