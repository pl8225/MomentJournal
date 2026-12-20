"""Desktop Chromium pressure/selection and configuration regression, mocked native bridge."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,os,sys
root=Path(__file__).resolve().parents[2]
base=Path(os.environ.get('MJ93_BASE','/tmp/mj93/MomentJournal_V93'))
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\n','\n')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);errors=[]
 def boot(path=root,config=None,armed=False,locked=False):
  p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
  html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(path/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock)
  if config is not None:p.add_script_tag(content='window.cfg94='+json.dumps(config)+';window.flag94='+str(armed).lower()+";MJEncryptedStore253.getDiagnosticConfig94=()=>ok(JSON.stringify(cfg94));MJEncryptedStore253.setDiagnosticConfig94=s=>{cfg94=JSON.parse(s);return ok(true)};MJEncryptedStore253.setNextDiagnosticT7B6=x=>{flag94=x;return ok(true)};MJEncryptedStore253.takeNextDiagnosticT7B6=()=>{let x=flag94;flag94=false;return ok(x)};"+('disk.set("momentJournal.transferSecurity.v1",JSON.stringify({guard:false,encrypted:false,appLock39:true,salt:"fake",verifier:"fake"}));' if locked else ''))
  p.add_script_tag(content=(path/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);return p
 cfg={'mode':'target','label':'B','trace':True,'monitor':True,'scopes':['touch','frames']}
 p=boot(config=cfg);ev=p.evaluate;assert ev('!diagOn57&&mode885==="target"&&label885==="B"&&traceEnabled91&&diagFloat57&&scopesOn885.size===2');ev("go('settings');rootSettings56();openSettings55('about','perfT7B3')");p.wait_for_timeout(350)
 p.locator('[data-p885=deep]').tap();p.locator('[data-trace91=toggle]').tap();p.locator('[data-perf-toggle=next-launch]').tap();actual=ev('cfg94');assert actual['mode']=='deep' and not actual['trace'] and actual['monitor'] and ev('flag94');p.close();print('PASS config restored, UI changes and arm persist',actual,flush=True)
 p=boot(config=actual,armed=True);assert p.evaluate('diagOn57&&!flag94&&mode885==="deep"&&!traceEnabled91&&diagFloat57&&startupDiagT7B6?.mode==="next-launch"');assert p.evaluate('sample885.segments.data[0].mode')=='deep';p.evaluate('diagClear57()');assert p.evaluate('cfg94.mode')=='deep';p.close();print('PASS one-shot starts with restored config; clear independent',flush=True)
 p=boot(config=cfg,armed=True,locked=True);assert p.evaluate('startupLocked39&&!diagOn57&&!diagFloat57&&nextDiagPendingT7B6');p.evaluate("finishUnlock252(document.getElementById('lockScreen39'))");p.wait_for_timeout(150);assert p.evaluate('diagOn57&&diagFloat57&&traceEnabled91&&mode885==="target"&&startupDiagT7B6.afterUnlock');p.evaluate('lockStartup39()');assert p.evaluate('startupLocked39&&!diagOn57&&!diagFloat57&&!startupDiagT7B6&&diagRows57.length===0');p.close();print('PASS lock/unlock lifecycle (mock verified-unlock callback)',flush=True)
 p=boot(config={**cfg,'scopes':['invalid']});assert p.evaluate('mode885==="standard"&&!diagOn57&&!traceEnabled91&&!diagFloat57');p.close();print('PASS malformed config ignored',flush=True)
 results=[]
 for path in ([root] if os.getenv("MJ94_CANDIDATE_ONLY") else [base,root]):
  p=boot(path);p.evaluate(fixture);p.wait_for_timeout(300);cdp=p.context.new_cdp_session(p);cdp.send('Performance.enable')
  def metrics():return {x['name']:x['value'] for x in cdp.send('Performance.getMetrics')['metrics']}
  def touch(t,x=0,y=0):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y}] if t not in ('touchEnd','touchCancel') else []})
  for n in [int(x) for x in os.getenv("MJ94_COUNTS","2,10,30,60,100,300").split(",")]:
   p.evaluate('''n=>{exitRecordSelection57();const sample=state.entries[0];state.entries=Array.from({length:n},(_,i)=>({...sample,id:'z'+i,title:'Synthetic '+i,body:'Synthetic line '+i,pinned32:false,created:Date.now()-i*1000,updated:Date.now()-i*1000}));filter='all';groupFilter='all';groupMode=false;recent35=[];Object.assign(state.settings,{cardView:'normal',glass41:true,glassRenderB9:'prism',recentEnabled37:false,homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:45,archiveSwipeStyle71:'sweep',motion62:true,dragAnim32:true});save();applyTheme();renderHome();window.scrollTo(0,0)}''',n);p.wait_for_timeout(900)
   loc=p.locator('#entries>.entry').first;loc.wait_for(state='visible');p.evaluate("window.scrollBy(0,app.querySelector('#entries>.entry').getBoundingClientRect().top-150)");p.wait_for_timeout(750)
   pre=p.evaluate("(()=>{const list=app.querySelector('#entries'),c=list.querySelector(':scope>.entry');return {cards:list.querySelectorAll('.entry').length,marked:list.querySelectorAll('[data-t7-block]').length,cv:getComputedStyle(c).contentVisibility,height:list.getBoundingClientRect().height,scroll:scrollY}})()")
   if path==root:assert pre['cards']==n and (pre['marked']==n if n>=30 else pre['marked']==0),(n,pre)
   m=metrics();heights=[]
   for i in range(4):
    box=loc.bounding_box();x=box['x']+65;y=box['y']+box['height']*.5
    assert p.evaluate("([x,y])=>!!document.elementFromPoint(x,y)?.closest('#entries>.entry')",[x,y]),(n,x,y)
    touch('touchStart',x,y)
    for j in range(1,7):touch('touchMove',x+110*j/6,y);p.wait_for_timeout(15)
    touch('touchEnd');p.wait_for_timeout(540);assert p.evaluate('multi32')==(i%2==0),(path,n,i)
    q=p.evaluate("(()=>{const l=app.querySelector('#entries'),c=l.querySelector(':scope>.entry');return {cv:getComputedStyle(c).contentVisibility,height:l.getBoundingClientRect().height,scroll:scrollY}})()")
    if path==root and n>=30:assert q['cv']=='auto',(n,q)
    heights.append(round(q['height']-pre['height'],2));assert abs(q['height']-pre['height'])<3,(n,q,pre)
   end=metrics();r={'version':'V93' if path==base else 'V94','n':n,'marked':pre['marked'],'heightDeltas':heights,'layoutMs':round((end['LayoutDuration']-m['LayoutDuration'])*1000,2),'styleMs':round((end['RecalcStyleDuration']-m['RecalcStyleDuration'])*1000,2),'taskMs':round((end['TaskDuration']-m['TaskDuration'])*1000,2)};results.append(r);print(json.dumps(r),flush=True)
  if path==root:
   # Offscreen card becomes visible and receives ordinary tap after scrolling; data is not truncated.
   p.evaluate("window.scrollTo(0,document.documentElement.scrollHeight)");p.wait_for_timeout(400)
   assert p.locator('#entries>.entry').count()==n
   last=p.locator('#entries>.entry').last;last.scroll_into_view_if_needed();assert last.bounding_box()['height']>20
   p.evaluate("go('settings')");assert p.evaluate('archiveObserver94===null&&archiveList94===null&&archiveIdle94===0')
   p.evaluate("go('home')");p.wait_for_timeout(1000);assert p.evaluate('archiveList94?.isConnected')
   p.evaluate("window.dispatchEvent(new Event('resize'))");assert p.evaluate("!app.querySelector('#entries').classList.contains('t7-flat-cache')")
   p.evaluate("state.settings.cardView='grid';applyTheme();renderHome()");p.wait_for_timeout(850);assert p.evaluate("!app.querySelector('#entries').hasAttribute('data-isolation94')")
   print('PASS offscreen scroll, route cleanup, resize invalidation, grid fallback',flush=True)
  p.close()
 assert not errors,errors;b.close()
 Path(sys.argv[1]).write_text(json.dumps(results,indent=2));print('PASS pressure and selection semantics',flush=True)
