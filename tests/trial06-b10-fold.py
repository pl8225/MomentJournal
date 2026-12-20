"""Synthetic Chromium UI regression for grouped archive selection. Usage: ... WWW RESULT.json"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re

from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('www', type=Path)
parser.add_argument('result', type=Path)
args = parser.parse_args()
tests = Path(__file__).resolve().parent
mock = (tests / 'alpha3-browser.py').read_text(encoding='utf-8').split("mock='''", 1)[1].split("'''", 1)[0]
bundle = (args.www / 'js/app-alpha1.js').read_bytes()
html = (args.www / 'index.html').read_text(encoding='utf-8')
html = re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>', '', html, flags=re.I)
html = re.sub(r'<script src="js/[^"]+"></script>', '', html)
report = dict(www=str(args.www.resolve()), bundleSHA256=hashlib.sha256(bundle).hexdigest(),
              data='synthetic; in-memory native bridge', cases=[], errors=[])
fixture = """x => {
    const t=Date.now(), d=day();
    state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',
        animations:x.anim,animationSpeed:160,expandAnim32:true,glass41:true,glassRenderB9:'quality',
        cardView:x.mode,homeFilter56:'compact',homeCollapsed56:false,recentEnabled37:true,
        foldGroupsB8:[],pinnedCollapsedTrial02:true},
        groups:['甲组','乙组'],entries:Array.from({length:10},(_,i)=>({
            id:'r'+i,title:'合成记录 '+i,date:d,created:t-i*1000,updated:t-i*1000,
            group:i%2?'乙组':'甲组',body:'合成正文',pinned32:i===8
        }))});
    recent35=[];groupMode=false;query='';filter='all';groupFilter='all';scope44=null;
    applyTheme();go('home');
}"""
# Independent expectations: r8 is pinned and folded. Only r0 has a second entry point.
odd = ['r1','r3','r5','r7','r9']
group = '[data-fold-group-b8="甲组"]'
recent = '.recent-toggle56'
select_all = '.batch-tools57 [data-act=selectall32]'


def run_case(browser, mode, anim):
    case = dict(mode=mode, anim=anim, checks=[])
    report['cases'].append(case)
    p = browser.new_page(viewport={'width':393,'height':852}, is_mobile=True,
                         has_touch=True, locale='zh-CN', offline=True)
    p.set_default_timeout(5000)
    p.on('pageerror', lambda e: report['errors'].append(str(e)))
    p.set_content(html)
    p.add_script_tag(content=mock)
    p.add_script_tag(content=bundle.decode('utf-8'))
    p.wait_for_timeout(120)
    p.evaluate(fixture, dict(mode=mode, anim=anim))

    def tap(selector):
        p.locator(selector).tap()
        p.wait_for_timeout(250 if anim else 60)

    def check(step, expected, collapsed):
        actual = p.evaluate("""() => {
            const wrap=app.querySelector('.recent-wrap57'), rec=wrap.querySelector('[data-open=r0]');
            const fold=app.querySelector('[data-fold-group-b8="甲组"]');
            return {ids:[...chosen32].sort(), scope:selectionScope32().map(e=>e.id).sort(),
                count:parseInt(app.querySelector('#batchCount32')?.textContent,10),
                folded:fold.getAttribute('aria-expanded')==='false' && fold.nextElementSibling.hidden,
                recentClosed:wrap.hidden && wrap.inert, recentHeight:wrap.getBoundingClientRect().height,
                recentRects:rec.getClientRects().length, recentSelected:rec.getAttribute('aria-pressed'),
                checked:[...app.querySelectorAll('#entries .entry.selected57')].map(n=>n.dataset.open).sort(),
                multi:multi32, pinClosed:app.querySelector('.pin-wrap-trial02').hidden};
        }""")
        expected_scope = sorted(odd if collapsed else odd+['r0'])
        ok = (actual['ids'] == actual['checked'] == sorted(expected)
              and actual['count'] == len(expected) and actual['scope'] == expected_scope
              and actual['folded'] and actual['pinClosed'] and actual['multi']
              and actual['recentClosed'] == collapsed
              and (actual['recentHeight'] < 1) == collapsed
              and actual['recentSelected'] == str('r0' in expected).lower())
        case['checks'].append(dict(step=step, expected=sorted(expected), expectedScope=expected_scope,
                                   actual=actual, ok=ok))

    tap('#entries .entry[data-open=r0] h3')
    tap('.editbar [data-act=back]')
    tap('.filter-menu56')
    tap('#overlay [data-act=groupmode]')
    tap(group)
    tap('[data-act=homeMenu33]')
    tap('#overlay [data-act=multi32]')
    tap(select_all)
    check('visible-recent-included-once', odd+['r0'], False)
    tap(recent)
    check('collapse-prunes-hidden-selection', odd, True)
    # Exit and re-enter so stale selections cannot influence the independent select-all test.
    tap('.batch-tools57 [data-act=multi32]')
    tap('[data-act=homeMenu33]')
    tap('#overlay [data-act=multi32]')
    tap(select_all)
    check('collapsed-recent-excluded', odd, True)
    tap(recent)
    check('reopen-does-not-reselect', odd, False)
    tap('.batch-tools57 [data-act=multi32]')
    tap('[data-act=homeMenu33]')
    tap('#overlay [data-act=multi32]')
    tap('#entries .entry[data-open=r1] h3')
    tap('.batch-tools57 [data-act=homebatch57]')
    tap('#overlay [data-act=homeinvert57]')
    check('invert-visible-scope', ['r0','r3','r5','r7','r9'], False)
    p.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'), headless=True)
    report['browser'] = browser.version
    try:
        for mode, anim in [('normal', False), ('grid', True)]:
            run_case(browser, mode, anim)
    finally:
        browser.close()

checks = [c for case in report['cases'] for c in case['checks']]
failures = [c['step'] for c in checks if not c['ok']]
report.update(passed=len(checks)-len(failures), total=len(checks), failures=failures)
args.result.parent.mkdir(parents=True, exist_ok=True)
args.result.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf-8')
print(report['passed'], '/', len(checks), 'failures', failures, 'errors', report['errors'])
if failures or report['errors']:
    raise SystemExit(1)
