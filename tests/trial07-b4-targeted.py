"""B4: targeted cache eligibility and settings position regression; synthetic data only."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,sys,os,statistics
root=Path(__file__).resolve().parents[1];www=Path(sys.argv[1]);out=Path(sys.argv[2]);mode=sys.argv[3] if len(sys.argv)>3 else 'candidate'
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
r={'mode':mode,'cases':[],'perf':[],'errors':[]}
def put():out.write_text(json.dumps(r,ensure_ascii=False,indent=2))
def ck(name,ok,detail=None):
 r['cases'].append(dict(name=name,ok=bool(ok),detail=detail));put();print(name,ok,detail,flush=True);assert ok,(name,detail)
fixture='''n=>{let t=Date.now();state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',animations:true,glass41:true,glassRenderB9:'performance',cardView:'normal',uiZoom:100,settingsMode56:'overview',rememberSettings42:true,backup32:false,folderAutoA2:false,recentEnabled37:false,pinnedCollapsedTrial02:true},entries:Array.from({length:n},(_,i)=>({id:'r'+i,title:'Synthetic '+i,body:('示例正文 '+i+'\\n').repeat(20),date:day(new Date(t-(i%15)*86400000)),created:t-i*1000,updated:t-i*1000,group:i<4?'Small':'Other',pinned32:i<2})),groups:['Small','Other','Empty']});recent35=[];query='';filter='all';groupFilter='all';groupMode=false;scope44=null;calendarInfoB8=null;month=new Date();selectedDate=null;save();applyTheme();go('home')}'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN',device_scale_factor=3.5);p.on('pageerror',lambda e:r['errors'].append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(100)
 p.evaluate(fixture,55);p.wait_for_timeout(350)
 if mode not in ('baseline','perf-only'):
  q=p.evaluate('''async()=>{const h=app.querySelector('.home56');const before=!!h.querySelector('.pin-wrap-trial02')?.hidden;scrollTo(0,800);await new Promise(requestAnimationFrame);const y=scrollY;app.querySelector('.nav [data-act=calendar]').click();app.querySelector('.nav [data-act=home]').click();return {same:h===app.querySelector('.home56'),before,after:!!app.querySelector('.pin-wrap-trial02')?.hidden,y,afterY:scrollY,selected:app.querySelector('.pin-toggle-trial02')?.getAttribute('aria-expanded'),nav:app.querySelectorAll(':scope>.nav').length}}''');ck('folded pins cached without expanding or scroll jump',q['same'] and q['before'] and q['after'] and q['selected']=='false' and abs(q['y']-q['afterY'])<=3 and q['nav']==1,q)
  for group,n in [('g:Small',4),('g:Empty',0),('all',55)]:
   q=p.evaluate('''async g=>{groupFilter=g;renderHome();await new Promise(requestAnimationFrame);let h=app.querySelector('.home56');go('calendar');go('home');return {same:h===app.querySelector('.home56'),n:app.querySelectorAll('#entries .entry').length}}''',group);ck('filtered cached shell '+group,q['same'] and q['n']==n,q)
  q=p.evaluate('''()=>{let h=app.querySelector('.home56');go('calendar');state.entries[0].title='Updated sample';save();go('home');return {fresh:h!==app.querySelector('.home56'),title:app.querySelector('[data-open=r0] h3')?.textContent}}''');ck('data mutation invalidates folded shell',q['fresh'] and q['title']=='Updated sample',q)
  p.evaluate("go('settings');rootSettings56();openSettings55('appearance','interface')");p.wait_for_timeout(350)
  q=p.evaluate('''()=>{let calls=0;let old=MJStore253.setItem;MJStore253.setItem=function(k,v){if(k===settingsPositionKey42)calls++;return old.call(this,k,v)};scrollTo(0,0);captureSettings42();const a=calls;captureSettings42();const b=calls;go('home');const c=calls;go('settings');return {a,b,c,y:scrollY,detail:detail55}}''');ck('unchanged top position avoids duplicate native writes',q['a']==q['b']==q['c'] and q['y']==0 and q['detail']=='interface',q)
  q=p.evaluate('''async()=>{scrollTo(0,600);await new Promise(requestAnimationFrame);let y=scrollY;captureSettings42();let pos={...position42};go('calendar');go('settings');let first=scrollY;await new Promise(requestAnimationFrame);return {y,first,next:scrollY,anchor:!!pos.anchor,section:pos.section,detail:detail55}}''');ck('scrolled settings detail restored before first frame',q['y']>0 and abs(q['y']-q['first'])<=3 and abs(q['y']-q['next'])<=3 and q['detail']=='interface',q)
  q=p.evaluate('''()=>{MJStore253.removeItem(settingsPositionKey42);captureSettings42();let data=JSON.parse(MJStore253.getItem(settingsPositionKey42));return data.y===position42.y}''');ck('removed preference is persisted again',q)
  q=p.evaluate('''async()=>{go('home');diagSet57(true);let op=diagStartOp57('nav:calendar','programmatic');multi32=true;captureRouteT7B2('home');multi32=false;diagFinish57(op,'complete');let reason=diagRows57.at(-1).cache.some(c=>c.layer==='capture-reason:home'&&c.result==='multiselect');let op2=diagStartOp57('nav:home','programmatic');homeShellMarkupT7B4('<div></div>');diagFinish57(op2,'complete');const phase=diagRows57.at(-1).spans.some(s=>s.name==='homeShellMarkup');diagSet57(false);return {reason,phase}}''');ck('specific rejection and archive DOM phase recorded',q['reason'] and q['phase'],q)
  q=p.evaluate('''()=>{let holder=()=>{let t=performance.now();while(performance.now()-t<5){}};diagSet57(true);diagWorkHook58('testFixed',()=>holder,v=>holder=v);holder();let before=diagReport57().backgroundWork.some(x=>x.name==='testFixed'&&x.durationMs>=2&&x.operationId===null);diagSet57(false);const count=diagWork58.length;holder();let stopped=diagWork58.length===count;diagClear57();return {before,stopped,cleared:diagWork58.length===0}}''');ck('independent bounded work spans retained only during sampling',q['before'] and q['stopped'] and q['cleared'],q)
  p.evaluate(fixture,55);p.wait_for_timeout(350)
 # compare only with same fixture, folded pin state, warmed cache, no sampling
 for n in (() if mode=='checks-only' else (55,300)):
  p.evaluate(fixture,n);p.wait_for_timeout(350)
  for name,setup,action in [('calendar_home',"go('calendar')","app.querySelector('.nav [data-act=home]').click()"),('settings_home',"go('settings')","app.querySelector('.nav [data-act=home]').click()"),('settings_detail',"go('settings');openSettings55('appearance','theme')","openSettings55('data','backup')")]:
   samples=[]
   for i in range(7):
    p.evaluate(setup);p.wait_for_timeout(320)
    samples.append(p.evaluate('''async a=>{let t=performance.now();(0,eval)(a);let sync=performance.now()-t;await new Promise(requestAnimationFrame);return {sync,first:performance.now()-t}}''',action))
   v={'n':n,'name':name,'syncMedian':statistics.median(x['sync'] for x in samples),'firstMedian':statistics.median(x['first'] for x in samples),'samples':samples};r['perf'].append(v);put();print(n,name,round(v['syncMedian'],1),round(v['firstMedian'],1),flush=True)
 ck('no browser exceptions',not r['errors'],r['errors']);b.close()
