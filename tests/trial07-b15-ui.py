"""B15 browser regressions for session-only positions and launcher/settings icons.
Uses synthetic records and a mocked native store; not an Android device test."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os, re, sys

root = Path(__file__).resolve().parents[1]
www = root / 'www'
out = Path(sys.argv[1] if len(sys.argv) > 1 else 'evidence/b15')
out.mkdir(parents=True, exist_ok=True)
mock = (root / 'tests/alpha3-browser.py').read_text().split("mock='''", 1)[1].split("'''", 1)[0]
mock = mock.replace('let disk=new Map();', "let disk=new Map([['momentJournal.settingsPosition42',JSON.stringify({y:640,section:'editor',detail:'basics',root:false})],['momentJournal.toolbar49',JSON.stringify({r0:240})]]);")
html = (www / 'index.html').read_text()
html = re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>', '', html, flags=re.I)
html = re.sub(r'<script src="js/[^"]+"></script>', '', html)
fixture = '''()=>{let t=Date.now();state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',animations:true,glass41:true,glassRenderB9:'performance',cardView:'normal',uiZoom:100,settingsMode56:'overview',rememberSettings42:true,rememberTools49:true,restorePos32:false,defaultEditorMode:'rich',backup32:false,backupUnifiedA7:false,folderAutoA2:false,recentEnabled37:false,pinnedCollapsedTrial02:true},entries:Array.from({length:55},(_,i)=>({id:'r'+i,title:'Synthetic '+i,body:Array.from({length:i===0?120:10},(_,j)=>`**Synthetic line ${j}** _example_`).join('\\n'),date:day(new Date(t-(i%15)*86400000)),created:t-i*1000,updated:t-i*1000,group:i<4?'Small':'Other',pinned32:i===54})),groups:['Small','Other','Empty']});recent35=[];query='';filter='all';groupFilter='all';groupMode=false;scope44=null;calendarInfoB8=null;month=new Date();selectedDate=null;save();applyTheme();go('home')}'''
results = {}
errors = []

def check(name, value, detail=None):
    results[name] = {'ok': bool(value), 'detail': detail}
    print(name, bool(value), detail, flush=True)
    assert value, name

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'), args=['--no-sandbox', '--disable-dev-shm-usage'])
    page = browser.new_page(viewport={'width': 361, 'height': 754}, is_mobile=True, has_touch=True, locale='zh-CN', device_scale_factor=3)
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_content(html)
    page.add_script_tag(content=mock)
    page.add_script_tag(content=(www / 'js/app-alpha1.js').read_text())
    page.wait_for_timeout(180)
    page.evaluate(fixture)
    page.wait_for_timeout(220)
    ev = page.evaluate

    # Cold boot: transient keys are cleared, and the route remains the archive home.
    check('B18-A runtime version', ev('MJ_BUILD_CODE===72'))
    check('version 69 contract', ev("MJV69?.versionCode===69&&MJV69.editorToolbarResetsOnEntry&&MJV69.sessionOnlySettingsPosition"))
    check('cold boot starts on archive', ev("view==='home'"))
    check('persisted settings position cleared', ev("MJStore253.getItem('momentJournal.settingsPosition42')===null&&position42.y===0&&position42.root===true"))
    check('persisted toolbar map cleared', ev("MJStore253.getItem('momentJournal.toolbar49')===null&&Object.keys(toolPositions49).length===0"))

    # The transient setting keys must remain in-memory only.
    ev("MJStore253.setItem('momentJournal.settingsPosition42','{\\\"y\\\":700}');MJStore253.setItem('momentJournal.toolbar49','{\\\"r0\\\":220}')")
    check('transient UI keys reject disk writes', ev("MJStore253.getItem('momentJournal.settingsPosition42')===null&&MJStore253.getItem('momentJournal.toolbar49')===null"))

    # Toolbar keeps its position on same-record rerenders, resets on a fresh entry.
    ev("openEntry('r0')")
    page.wait_for_timeout(120)
    check('editor toolbar exists and overflows', ev("!!app.querySelector('.v12-toolbar')&&app.querySelector('.v12-toolbar').scrollWidth>app.querySelector('.v12-toolbar').clientWidth"))
    ev("{let b=app.querySelector('.v12-toolbar');b.scrollLeft=b.scrollWidth;window.toolbarScrollBefore69=b.scrollLeft;editor()}")
    check('same editor rerender preserves in-session scroll', ev("app.querySelector('.v12-toolbar').scrollLeft===toolbarScrollBefore69&&toolbarScrollBefore69>0"))
    ev("go('home');openEntry('r0')")
    page.wait_for_timeout(100)
    check('reopening record resets toolbar to start', ev("app.querySelector('.v12-toolbar').scrollLeft===0"))

    # Settings position is restored within the same process, but never persisted.
    ev("go('settings');window.scrollTo(0,320);captureSettings42()")
    page.wait_for_timeout(80)
    check('settings position captured in memory', ev("position42.y>=200&&view==='settings'"), ev("({stored:position42.y,actual:window.scrollY})"))
    check('settings position is not persisted', ev("MJStore253.getItem('momentJournal.settingsPosition42')===null"))
    ev("go('home');go('settings')")
    page.wait_for_timeout(180)
    check('settings visit restored from current session', ev("view==='settings'&&Math.abs(window.scrollY-position42.y)<3"))
    check('obsolete toolbar position toggle hidden', ev("!app.querySelector('[data-pref49=rememberTools49]')"))

    # Semantic icons: all known groups map to a defined path and the icon preview
    # background rect has no inherited global SVG stroke.
    ev("go('settings');openSettings55('appearance','');")
    page.wait_for_timeout(100)
    check('appearance settings list renders semantic icons', ev("app.querySelectorAll('.settings-list55 .group-icon55 svg').length===settingsIndex63.filter(x=>x[0]==='appearance').length"))
    page.screenshot(path=str(out / 'settings-subcategory-icons.png'))
    ev("openSettings55('appearance','iconsA4');window.MJSecurityNative={...window.MJSecurityNative,launcherIcon:async()=>({icon:'original',followTheme:false}),setLauncherIcon:async a=>a};readLauncher67()")
    page.wait_for_timeout(160)
    check('all indexed settings groups have semantic icons', ev("settingsIndex63.every(([sec,id])=>!!settingsIconMapB15[id]&&!!paths[settingsIconMapB15[id]])"), ev("({groups:settingsIndex63.length,icons:Object.keys(settingsIconMapB15).length})"))
    check('18 launcher icon options remain available', ev("app.querySelectorAll('.a4-icon-grid [data-icon-a4]').length===18"))
    check('launcher preview background rect has no stroke', ev("{let r=app.querySelector('.a4-icon-grid .icon-preview-trial02b svg rect');!!r&&r.getAttribute('stroke')==='none'&&getComputedStyle(r).stroke==='none'}"))
    page.screenshot(path=str(out / 'settings-icons-no-edge.png'))

    check('no browser page errors', not errors, errors)
    (out / 'results.json').write_text(json.dumps(results, ensure_ascii=False, indent=2))
    browser.close()
