"""Opt-in candidate in actual bundled app, desktop Chromium / mocked native store."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys,statistics
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
 cdp=p.context.new_cdp_session(p);cdp.send('Performance.enable')
 def metrics():return {x['name']:x['value'] for x in cdp.send('Performance.getMetrics')['metrics']}
 def timed(js):
  m=metrics();r=ev('code=>new Promise(resolve=>{const t=performance.now();(new Function(code))();const sync=performance.now()-t;requestAnimationFrame(()=>{const first=performance.now()-t;requestAnimationFrame(()=>resolve({sync,first,second:performance.now()-t,mounted:recordList95()?.querySelectorAll(".entry").length,virtual:!!virtualActive98}))})})',js);end=metrics();r.update({k:round((end[k]-m[k])*1000,2) for k in ['LayoutDuration','RecalcStyleDuration','TaskDuration']});return r
 for n in [60,300,560,1000,2000]:
  ev('''n=>{exitRecordSelection57();const s=state.entries[0];state.entries=Array.from({length:n},(_,i)=>({...s,id:'test'+i,title:'Synthetic '+i+' varied title '.repeat(i%5),body:'Synthetic text '.repeat(1+i%12),tags:Array.from({length:i%3},(_,j)=>'tag'+j),date:day(new Date(Date.now()-(i%4)*86400000)),group:i<2?'Small':'Other',pinned32:i===2,created:Date.now()-i*1000,updated:Date.now()-i*1000}));state.groups=['Small','Other'];recent35=[];filter='all';groupFilter='all';groupMode=false;query='';month=new Date();selectedDate='';Object.assign(state.settings,{cardView:'normal',glass41:true,glassRenderB9:'prism',recentEnabled37:false,homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:45,archiveSwipeStyle71:'sweep',calendarSwipeStyle71:'sweep',motion62:true,dragAnim32:true,pinnedCollapsedTrial02:true});save();applyTheme();go('home');window.scrollTo(0,0)}''',n);wait(300)
  for flag in [False,True]:
   ev('flag=>{setVirtual98(flag);window.scrollTo(0,0)}',flag);wait(250);samples=[]
   for j in range(2):
    timed("groupFilter='g:Small';renderHome()");wait(220);assert ev('recordList95().querySelectorAll(".entry").length')==2
    r=timed("groupFilter='all';renderHome()");wait(300);samples.append(r)
   if flag:
    assert ev('virtualActive98.rows.length+virtualActive98.pins')==n,(n,ev('virtualActive98?.rows.length'))
    for fraction in [.25,.65,.95,.15,0]:
     ev('f=>window.scrollTo(0,Math.round((document.scrollingElement.scrollHeight-innerHeight)*f))',fraction);wait(180)
     actual=ev('''()=>{const p=virtualActive98;const cards=[...p.list.querySelectorAll('[data-virtual-row98]')];const vis=cards.filter(c=>{const r=c.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight});return {mount:cards.length,visible:vis.length,start:p.start,end:p.end,scroll:scrollY,height:document.scrollingElement.scrollHeight}}''');assert actual['mount']<70,(n,fraction,actual);assert actual['visible']>0 or fraction==0,(n,fraction,actual)
    # select a mounted row, then scroll away and back; logical selection survives.
    ev("window.scrollTo(0,0)");wait(200);ev("toggleRecord57(virtualActive98.rows[0].entry.id,{swipe:true})");assert ev('multi32&&chosen32.has(virtualActive98.rows[0].entry.id)');ev("window.scrollTo(0,Math.floor(document.scrollingElement.scrollHeight*.8))");wait(200);assert ev('chosen32.size===1');ev("window.scrollTo(0,0)");wait(200);assert ev('recordList95().querySelector(\"[data-virtual-row98=\\\"0\\\"]\").classList.contains(\"selected57\")');ev('exitRecordSelection57()');wait(150)
   cold=timed("clearRoutePagesT7B2('test');go('calendar')");wait(300)
   if flag and n>=300: assert ev('!!virtualActive98&&virtualActive98.rows.length>=60')
   row={'n':n,'virtual':flag,'groupReturn':samples,'calendarCold':cold};results.append(row);print(json.dumps(row),flush=True);Path(sys.argv[1]).write_text(json.dumps(results,indent=2))
   ev("go('home')");wait(100)
  ev('setVirtual98(false)');wait(100);assert ev('recordList95().querySelectorAll(".entry").length')==n
 assert not errors,errors
 ev('setVirtual98(true);lockStartup39()');assert ev('!virtualActive98&&!virtualEnabled98');print('PASS lock, fallback, mounted scope, scroll, selection',flush=True)
 b.close()
