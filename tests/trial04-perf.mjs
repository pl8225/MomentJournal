// Run against either generated payload with the same browser and synthetic workload.
// npm install --prefix output/browser --no-save playwright-core@1.65.2
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join} from 'node:path';

const require = createRequire(import.meta.url);
const {chromium} = require('../output/browser/node_modules/playwright-core');
const payload = process.argv[2] || 'www';
const select = process.argv[3] ? new Set(process.argv[3].split(',')) : null;
const throttling = Number(process.env.MJ_PERF_CPU || 4);
const samplesPerCase = Number(process.env.MJ_PERF_SAMPLES || 7);
const html = readFileSync(join(payload, 'index.html'), 'utf8')
    .replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi, '')
    .replace(/<script src="js\/[^"]+"><\/script>/g, '');
const script = readFileSync(join(payload, 'js/app-alpha1.js'), 'utf8');
const mock = readFileSync(new URL('alpha3-browser.py', import.meta.url), 'utf8')
    .split("mock='''")[1].split("'''")[0];

const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH, headless: true,
    args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'],
});
const scenarios = [];
try {
    const page = await browser.newPage({
        viewport: {width: 411, height: 868}, deviceScaleFactor: 2.625,
        isMobile: true, hasTouch: true, locale: 'zh-CN',
    });
    // Establish explicit Android-like viewport geometry; reuse an identical renderer.
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Performance.enable');
    await cdp.send('Emulation.setCPUThrottlingRate', {rate: throttling});
    const errors = [];
    page.on('pageerror', error => errors.push(String(error)));
    const evaluate = (fn, arg) => {
        let timer;
        return Promise.race([
            page.evaluate(fn, arg),
            new Promise((_, reject) => {
                timer = setTimeout(() => reject(new Error('Page evaluation timed out: ' + JSON.stringify(arg))), 45000);
            }),
        ]).finally(() => clearTimeout(timer));
    };
    await page.setContent(html);
    await page.addScriptTag({content: mock});
    await page.addScriptTag({content: script});
    await page.evaluate(() => {
        const base = Date.now();
        state = sanitize({
            version: 9,
            settings: {
                ...state.settings, animations: true, glass41: true,
                contextStickyB4: true, bodySticky47: true, toolbarPosition: 'sticky-smart',
                workLayout49: 'independent', cardView: 'grid', uiZoom: 100,
            },
            entries: Array.from({length: 500}, (_, index) => ({
                id: 'perf-' + index, title: 'Synthetic record ' + index,
                body: 'Synthetic journal content for performance measurement.',
                date: day(new Date(base - index * 86400000)),
                updated: base - index * 100000, created: base - index * 100000,
                favorite: index < 4, pinned32: index < 4, tags: [], group: 'Synthetic',
            })),
        });
        window.benchmarkEntries = state.entries;
        window.benchmarkFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
        window.benchmarkLongTasks = [];
        new PerformanceObserver(list => {
            benchmarkLongTasks.push(...list.getEntries().map(entry => entry.duration));
        }).observe({type: 'longtask'});
        go('home');
    });
    const snapshot = async () => Object.fromEntries((await cdp.send('Performance.getMetrics'))
        .metrics.map(({name, value}) => [name, value]));
    const quantiles = values => {
        if (!values.length) return null;
        const sorted = [...values].sort((a, b) => a - b);
        return Object.fromEntries([.5, .95, .99].map(q => [
            'p' + q * 100, +sorted[Math.ceil(sorted.length * q) - 1].toFixed(2),
        ]));
    };
    const cases = [
        ...[10, 55, 100, 500].map(size => ({name: 'home-' + size, action: 'home', size})),
        {name: 'home-scroll-500', action: 'archive-scroll', size: 500},
        {name: 'home-favorite-500', action: 'favorite', size: 500},
        {name: 'archive-to-editor-300', action: 'open-card', size: 300},
        {name: 'editor-to-archive-500', action: 'back', size: 500},
        {name: 'edited-to-archive-500', action: 'back-dirty', size: 500},
        {name: 'archive-fold-reverse', action: 'fold', size: 55},
        {name: 'calendar-55', action: 'calendar', size: 55},
        {name: 'settings-first', action: 'settings'},
        {name: 'settings-search', action: 'search'},
        {name: 'settings-category', action: 'category'},
        {name: 'settings-glass-slider', action: 'slider'},
        ...[80, 300].flatMap(size => ['open', 'highlight', 'scroll', 'input']
            .map(action => ({name: 'editor-' + action + '-' + size, action, size}))),
        {name: 'editor-open-markdown-300', action: 'markdown', size: 300},
    ];
    for (const scenario of cases) {
        if (select && !select.has(scenario.name)) continue;
        console.error('Measuring', scenario.name);
        const scroll = ['scroll', 'archive-scroll'].includes(scenario.action);
        const samples = [];
        for (let run = 0; run <= (scroll ? Math.min(3, samplesPerCase) : samplesPerCase); run++) {
            await evaluate(async ({action, size}) => {
                const isBack = ['back', 'back-dirty'].includes(action);
                const isEditor = ['open', 'highlight', 'scroll', 'input', 'markdown', 'open-card'].includes(action) || isBack;
                state.entries = benchmarkEntries.slice(0, isBack ? size : isEditor ? 55 : size || 55);
                state.settings.defaultEditorMode = action === 'markdown' ? 'markdown' : 'rich';
                go('home');
                if (isEditor) {
                    const raw = ['highlight','open-card','back','back-dirty'].includes(action)
                        ? '<mark style="background-color:#e57373">Synthetic</mark>' : 'Synthetic';
                    state.entries.find(entry => entry.id === 'perf-0').body = Array.from(
                        {length: isBack ? 80 : size}, (_, index) => index + ' ' + raw + ' journal line.',
                    ).join('\n');
                    if (action === 'scroll' || action === 'input' || isBack) {
                        openEntry('perf-0');
                        if (!isBack) {
                            preview = action === 'scroll';
                            editor();
                        }
                    }
                }
                if (['search', 'slider', 'category'].includes(action)) go('settings');
                if (action === 'slider') openSettings55('appearance', 'glass');
                window.scrollTo({top: 0, behavior: 'instant'});
                await benchmarkFrame();
                await benchmarkFrame();
            }, scenario);
            await page.waitForTimeout(240);
            const before = await snapshot();
            const sample = await evaluate(async ({action}) => {
                benchmarkLongTasks.length = 0;
                const frameTimes = [];
                const start = performance.now();
                if (action === 'scroll' || action === 'archive-scroll') {
                    let previous = await benchmarkFrame();
                    for (let index = 1; index <= 90; index++) {
                        window.scrollTo({top: (index <= 60 ? index : 90 - index) * 36, behavior: 'instant'});
                        const now = await benchmarkFrame();
                        frameTimes.push(now - previous);
                        previous = now;
                    }
                } else if (action === 'home') {
                    renderHome();
                } else if (action === 'open-card') {
                    document.querySelector('#entries .entry[data-open=perf-0]').click();
                    if (view !== 'editor') throw new Error('Record did not open');
                } else if (action === 'back' || action === 'back-dirty') {
                    if (action === 'back-dirty') {
                        typing58 = true;
                        try { updateField('title', current().title + ' x'); } finally { typing58 = false; }
                    }
                    document.querySelector('.editbar [data-act=back]').click();
                    if (view !== 'home') throw new Error('Archive did not open');
                } else if (action === 'fold') {
                    const button = document.querySelector('.pin-toggle-trial02');
                    for (let i = 0; i < 4; i++) {
                        button.click();
                        await benchmarkFrame();
                    }
                } else if (action === 'favorite') {
                    const button = document.querySelector('.entry [data-fav]');
                    const record = state.entries.find(entry => entry.id === button.dataset.fav);
                    const before = record.favorite;
                    button.click();
                    if (record.favorite === before) throw new Error('Favorite action did not update its record');
                } else if (action === 'calendar') {
                    go('calendar');
                } else if (action === 'settings') {
                    // A new settings tree on every sample, including after navigating back.
                    settingsCacheA5 = null;
                    go('settings');
                } else if (action === 'search') {
                    field55.value = '富文本';
                    search55();
                } else if (action === 'category') {
                    openSettings55('appearance', 'glass');
                } else if (action === 'slider') {
                    const element = document.querySelector('[data-pref41=glassOpacity41]');
                    if (!element) throw new Error('Glass opacity control missing');
                    for (const value of [80, 81, 82, 83, 84, 85]) {
                        element.value = value;
                        element.dispatchEvent(new Event('input', {bubbles: true}));
                    }
                    element.dispatchEvent(new Event('change', {bubbles: true}));
                    if (state.settings.glassOpacity41 !== 85) throw new Error('Glass slider did not commit');
                } else if (action === 'input') {
                    const input = document.querySelector('.line-input, .rich-edit28');
                    if (!input) throw new Error('Body editor missing');
                    input.focus();
                    if (input.matches('textarea,input')) {
                        input.value += ' x';
                    } else {
                        input.append(' x');
                    }
                    input.dispatchEvent(new InputEvent('input', {bubbles: true, inputType: 'insertText', data: ' x'}));
                } else {
                    openEntry('perf-0');
                    if (action === 'markdown') {
                        const fields = document.querySelectorAll('.line-input');
                        if (fields.length !== 300 || parseFloat(fields[0].style.height) < 30) {
                            throw new Error('Markdown fields did not render and size');
                        }
                    }
                }
                const synchronousMs = performance.now() - start;
                await benchmarkFrame();
                await benchmarkFrame();
                const feedbackProxyMs = performance.now() - start;
                await new Promise(resolve => setTimeout(resolve, 20));
                return {synchronousMs, feedbackProxyMs, frameTimes, longTasks: [...benchmarkLongTasks]};
            }, scenario);
            const after = await snapshot();
            if (run === 0) continue;
            const delta = key => after[key] - before[key];
            samples.push({
                ...sample, layout: delta('LayoutCount'), style: delta('RecalcStyleCount'),
                layoutMs: delta('LayoutDuration') * 1000, styleMs: delta('RecalcStyleDuration') * 1000,
                scriptMs: delta('ScriptDuration') * 1000, nodes: after.Nodes, jsHeapBytes: after.JSHeapUsedSize,
            });
        }
        const frames = samples.flatMap(sample => sample.frameTimes);
        scenarios.push({
            name: scenario.name,
            summary: {
                synchronousMs: scroll ? null : quantiles(samples.map(s => s.synchronousMs)),
                feedbackProxyMs: scroll ? null : quantiles(samples.map(s => s.feedbackProxyMs)),
                scriptMs: quantiles(samples.map(s => s.scriptMs)),
                layout: quantiles(samples.map(s => s.layout)),
                layoutMs: quantiles(samples.map(s => s.layoutMs)),
                style: quantiles(samples.map(s => s.style)),
                styleMs: quantiles(samples.map(s => s.styleMs)),
                frameMs: quantiles(frames), framesOver25Ms: frames.filter(n => n > 25).length,
                longTasks: samples.reduce((count, sample) => count + sample.longTasks.length, 0),
            },
            samples,
        });
        console.error(JSON.stringify(scenarios.at(-1).summary));
        assert.deepEqual(errors, []);
        if (process.env.MJ_PERF_PARTIAL) {
            writeFileSync(process.env.MJ_PERF_PARTIAL, JSON.stringify({browser: browser.version(), throttling, scenarios}, null, 2));
        }
    }
    console.log(JSON.stringify({browser: browser.version(), throttling, scenarios}, null, 2));
} finally {
    await browser.close();
}
