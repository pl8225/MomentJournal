"""Synthetic Chromium regression for scroll work and back-to-top direction.

Run with WWW RESULT.json. DOM counts are diagnostics, not Android frame timings.
"""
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
              data='synthetic; offline Chromium; in-memory native bridge', cases=[], errors=[])

fixture = r"""mode => {
    const t=Date.now(), d=day();
    state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',
        animations:true,pageAnim32:false,glass41:true,glassRenderB9:mode,cardView:'normal',
        contextStickyB4:true,bodySticky47:true,toolbarPosition:'sticky-smart',
        workLayout49:'independent',recentEnabled37:false,homeCollapsed56:false},
        groups:['Sample'],entries:Array.from({length:28},(_,i)=>({
            id:'r'+i,title:'Sample '+i,date:d,created:t-i*1000,updated:t-i*1000,
            group:'Sample',context:{food:'Sample'},substances:[{id:'s',name:'Sample'}],
            body:i?'Synthetic':Array.from({length:100},(_,j)=>'Synthetic line '+j).join('\n')
        }))});
    recent35=[];groupMode=false;query='';filter='all';groupFilter='all';scope44=null;
    applyTheme();go('home');
}"""

# Wait for real scroll events and the app's scheduled rendering work at each offset.
probe = """async () => {
    const sel='.editbar,.settings-nav', query=app.querySelectorAll;
    const card=app.querySelector('.compact-context'), attr='data-sticky-context-b4';
    const sample={route:view, glass:state.settings.glass41, mode:state.settings.glassRenderB9,
        headers:query.call(app,sel).length, scans:0, events:0, duplicateWrites:0, points:[]};
    const onScroll=()=>sample.events++;
    const observer=new MutationObserver(records=>{
        for(const r of records) if(r.oldValue==='' && card.getAttribute(attr)==='') sample.duplicateWrites++;
    });
    if(card) observer.observe(card,{attributes:true,attributeFilter:[attr],attributeOldValue:true});
    app.querySelectorAll=function(s){
        if(s.replaceAll(' ','')===sel) sample.scans++;
        return query.call(this,s);
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    try {
        for(const y of [0,450,900,1250,600,0]) {
            scrollTo({top:y,behavior:'instant'});
            for(let i=0;i<3;i++) await new Promise(requestAnimationFrame);
            const point={y:scrollY};
            if(card) Object.assign(point,{
                same:card===app.querySelector('.compact-context'),
                sticky:card.hasAttribute(attr) && getComputedStyle(card).position==='sticky',
                active:card.hasAttribute('data-sticky-active-b4'),
                height:card.getBoundingClientRect().height,
                headerStuck:!!app.querySelector('.editbar.stuck42')
            });
            sample.points.push(point);
        }
    } finally {
        window.removeEventListener('scroll',onScroll);
        delete app.querySelectorAll;
        observer.disconnect();
    }
    return sample;
}"""

# One deliberately early frame timestamp, captured when the real tap queues tick.
# Subsequent frames use unmodified browser timestamps. Read the actual viewport.
arm_top = """() => {
    const trace=window.topProbe={start:scrollY, skewMs:-4, first:null, route:view};
    window.addEventListener('click', ev=>{
        if(!ev.target.closest('.nav [data-act=home]')) return;
        const raf=window.requestAnimationFrame;
        window.requestAnimationFrame=function(cb) {
            if(cb.name!=='tick') return raf.call(window,cb);
            window.requestAnimationFrame=raf;
            const timestamp=performance.now()+trace.skewMs;
            return raf.call(window,()=>{
                trace.beforeTick=scrollY;
                cb(timestamp);
                trace.first=scrollY;
            });
        };
    },{capture:true,once:true});
}"""


def run_case(browser, mode):
    case = dict(mode=mode, checks=[])
    report['cases'].append(case)
    p = browser.new_page(viewport={'width':393,'height':852}, is_mobile=True, has_touch=True,
                         reduced_motion='no-preference', locale='zh-CN', offline=True)
    p.on('pageerror', lambda e: report['errors'].append(str(e)))
    p.set_default_timeout(5000)
    p.set_content(html)
    p.add_script_tag(content=mock)
    p.add_script_tag(content=bundle.decode('utf-8'))
    p.wait_for_timeout(150)
    p.evaluate(fixture, mode)
    p.wait_for_timeout(250)

    def tap(selector):
        p.locator(selector).tap()
        p.wait_for_timeout(250)

    def check(step, actual, ok):
        case['checks'].append(dict(step=step, actual=actual, ok=ok))

    def scrolled(result, route):
        return (result['route'] == route and result['glass'] and result['mode'] == mode
                and result['events'] >= 5 and [s['y'] for s in result['points']] == [0,450,900,1250,600,0])

    home = p.evaluate(probe)
    tap('.nav:not(.nav-preview41) [data-act=calendar]')
    calendar = p.evaluate(probe)
    check('skip-irrelevant-header-scans', [home,calendar],
          scrolled(home, 'home') and scrolled(calendar, 'calendar')
          and all(r['headers'] == r['scans'] == 0 for r in [home,calendar]))

    tap('.nav:not(.nav-preview41) [data-act=home]')
    tap('#entries .entry[data-open=r0] h3')
    editor = p.evaluate(probe)
    points = editor['points']
    check('stable-context-attribute', editor,
          scrolled(editor, 'editor') and editor['duplicateWrites'] == 0
          and all(s.get('same') and s['sticky'] for s in points)
          and all(s['active'] and s['headerStuck'] for s in points[1:-1])
          and not points[0]['active'] and not points[-1]['active']
          and abs(points[0]['height'] - points[-1]['height']) < 2
          and points[0]['height'] - points[2]['height'] > 10)

    tap('.editbar [data-act=back]')
    p.evaluate("scrollTo({top:900,behavior:'instant'})")
    p.wait_for_timeout(100)
    p.evaluate(arm_top)
    p.locator('.nav:not(.nav-preview41) [data-act=home]').tap()
    p.wait_for_function('topProbe.first!==null && !topFrameTrial06')
    top = p.evaluate('() => ({...topProbe, end:scrollY, finalRoute:view})')
    check('back-to-top-no-reverse', top,
          top['route'] == top['finalRoute'] == 'home' and top['start'] == top['beforeTick'] == 900
          and 0 < top['first'] <= top['start'] and top['end'] == 0)
    p.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'), headless=True)
    report['browser'] = browser.version
    try:
        for mode in ['quality','balanced','performance']:
            run_case(browser, mode)
    finally:
        browser.close()

checks = [c for case in report['cases'] for c in case['checks']]
failures = [case['mode']+'/'+c['step'] for case in report['cases'] for c in case['checks'] if not c['ok']]
report.update(passed=len(checks)-len(failures), total=len(checks), failures=failures)
args.result.parent.mkdir(parents=True, exist_ok=True)
args.result.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf-8')
print(report['passed'], '/', len(checks), 'failures', failures, 'errors', report['errors'])
if failures or report['errors']:
    raise SystemExit(1)
