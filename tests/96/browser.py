"""Real Chromium touch + mocked native storage. No Android biometric or GPU claim."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,os,json,sys
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\n','\n')
html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);errors=[];cases=[]
 def boot(extra=''):
  p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=extra) if extra else None;p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(300);return p
 def passcase(name,detail=None):
  cases.append({'case':name,'detail':detail});print('PASS',name,detail if detail is not None else '',flush=True)
 p=boot();ev=p.evaluate;wait=p.wait_for_timeout;ev(fixture);wait(450)
 ev("Object.assign(state.settings,{motion62:true,animations:true,dragAnim32:true,nav32:'d',homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:45,archiveSwipeStyle71:'sweep'});applyTheme();renderHome();mode885='deep';traceEnabled91=true;diagClear57();diagSet57(true)");wait(450)
 # actual menu open and close click including WAAPI removal
 p.locator('[data-act=homeMenu33]').first.tap();wait(350)
 assert ev('overlay.children.length>0'),(errors,ev('view'),ev('diagReport57().lifecycle96')); p.locator('#overlay [data-act=close]').first.tap();wait(400)
 menus=ev("diagReport57().lifecycle96.rows.filter(x=>x.kind==='menu')")
 assert any(r.get('closeRequested') is not None and r.get('removedAt') is not None for r in menus),menus
 assert any(r.get('clickId') is not None and r.get('openFirstRaf') is not None for r in menus),menus
 passcase('dialog click, construct, frame, close and removal',menus[-1])
 # open a real select dropdown (archive group). No private group names in lifecycle report.
 ctl=p.locator('.home56 .group-strip .select-trigger').first
 if ctl.count():
  ctl.tap();wait(350);assert ev('!!popup');ev('closeSelect()');wait(350)
  ms=ev("diagReport57().lifecycle96.rows.filter(x=>x.kind==='menu'&&x.target==='dropdown')");assert ms and ms[-1]['status']=='removed-after-close',ms;passcase('dropdown open/close',ms[-1])
 # page scroll and bottom nav lifecycle
 ev("state.entries=Array.from({length:60},(_,i)=>({...state.entries[0],id:'x'+i,title:'SYNTHETIC PRIVATE TITLE',body:'SYNTHETIC PRIVATE BODY',date:day(),pinned32:false,created:Date.now()-i*1000,updated:Date.now()-i*1000}));recent35=[];save();renderHome();window.scrollTo(0,0)");wait(900)
 ev("window.scrollTo(0,350)");wait(300);ev("window.scrollTo(0,700)");wait(300)
 assert ev("diagReport57().lifecycle96.rows.some(x=>x.kind==='page-scroll')");passcase('page scroll event and end')
 p.locator('.nav [data-act=calendar]').tap();wait(1500);p.locator('.nav [data-act=home]').tap();wait(450)
 assert ev("diagReport57().lifecycle96.rows.some(x=>x.kind==='nav-animation'&&x.status==='finished')");passcase('actual WAAPI bottom navigation finish')
 # actual touch recovery with a synchronous >450ms stall; native compatibility click should arrive late.
 ev("()=>{exitRecordSelection57();go('home');window.scrollTo(0,0);window.calls96=[];window.block96=false;const orig96=actions;actions=function(a){calls96.push(a);if(block96&&a==='calendar'){block96=false;const until=performance.now()+1050;while(performance.now()<until){}}return orig96.apply(this,arguments)}}");wait(700)
 # arm the existing recovery path, equivalent to post-swipe state (full swipe tested separately).
 ev("armPostSwipeTapTrial06('record');calls96=[];block96=true")
 p.locator('.nav [data-act=calendar]').tap();wait(800)
 assert ev("calls96.filter(x=>x==='calendar').length")==1,ev('calls96')
 rows=ev("diagReport57().lifecycle96.rows.filter(x=>x.kind==='click-suppressed')");assert rows,ev('ordinaryRelease88');passcase('same physical click after >1s main-thread stall',rows[-1])
 p.locator('.nav [data-act=home]').tap();wait(500);assert ev("calls96.filter(x=>x==='home').length")==1;passcase('next deliberate click not swallowed')
 # editor toolbar: actual scroll and input, no text in new report.
 ev("openEntry(state.entries[0].id)");wait(600)
 bar=p.locator('.v12-toolbar').first;box=bar.bounding_box();cdp=p.context.new_cdp_session(p)
 def touch(t,x=0,y=0):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y}] if t not in ('touchEnd','touchCancel') else []})
 x=box['x']+min(box['width']-25,270);y=box['y']+box['height']/2
 touch('touchStart',x,y)
 for j in range(1,7):touch('touchMove',x-20*j,y);wait(18)
 touch('touchEnd');wait(1800)
 rows=ev("diagReport57().lifecycle96.rows.filter(x=>x.kind==='toolbar-coast'||x.kind==='toolbar-scroll')");assert rows,rows;passcase('toolbar actual scroll or coast',rows[-1])
 # input using a synthetic event with no text observation; real content editable when available.
 ev("(()=>{const e=app.querySelector('.journal-line .line-input,.journal-line .rich-edit28');if(e)e.dispatchEvent(new InputEvent('input',{bubbles:true,data:'SYNTHETIC PRIVATE INPUT'}))})()")
 wait(250);assert ev("diagReport57().lifecycle96.rows.some(x=>x.kind==='editor-input')");passcase('editor input timing')
 ev('diagSet57(false)');report=ev('diagReport57().lifecycle96');assert not ev('lifeAttached96||lifeObserver96||lifePending96.size||lifeMenus96.size||lifeScrolls96.size||lifeAnimations96.size');assert 'SYNTHETIC PRIVATE' not in json.dumps(report);n=len(report['rows']);ev("go('home');modal('private title','private body');closeModal();window.scrollTo(0,500)");wait(500);assert len(ev('diagReport57().lifecycle96.rows'))==n;passcase('stop detaches observers, no private text and no more rows',{'rows':n,'cost':report['cost']})
 ev('diagClear57()');assert ev('diagReport57().lifecycle96.rows.length===0');passcase('clear resets lifecycle');p.close()
 # opt-in startup/lock with mock callback; not actual biometric.
 extra="window.cfg96={mode:'deep',label:'auto',trace:true,monitor:false,scopes:['touch','frames','layout']};window.flag96=true;MJEncryptedStore253.getDiagnosticConfig94=()=>ok(JSON.stringify(cfg96));MJEncryptedStore253.setNextDiagnosticT7B6=x=>{flag96=x;return ok(true)};MJEncryptedStore253.takeNextDiagnosticT7B6=()=>{let x=flag96;flag96=false;return ok(x)};disk.set('momentJournal.transferSecurity.v1',JSON.stringify({guard:false,encrypted:false,appLock39:true,salt:'fake',verifier:'fake'}));"
 p=boot(extra);ev=p.evaluate;assert ev('startupLocked39&&!diagOn57&&nextDiagPendingT7B6');ev("lifeAuthMark96('auth-request');lifeAuthNative96({requestToPromptMs:4,promptToCallbackMs:80,callbackWorkMs:2,token:'DO NOT EXPORT'});lifeAuthMark96('auth-bridge-success');finishUnlock252(document.getElementById('lockScreen39'))");p.wait_for_timeout(500);r=ev('diagReport57().lifecycle96.unlock');assert r and r.get('secondRafDocumentMs') and 'DO NOT EXPORT' not in json.dumps(r),r;passcase('armed startup auth timing retained and sanitized (mock only)',r);ev('lockStartup39()');assert ev('!lifeAttached96&&lifeUnlock96===null&&lifeAuth96.length===0');passcase('lock clears lifecycle');p.close()
 assert not errors,errors;b.close();Path(sys.argv[1]).write_text(json.dumps(cases,ensure_ascii=False,indent=2));print('PASS all lifecycle cases',flush=True)
