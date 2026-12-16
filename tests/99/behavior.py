"""B46: targeted real touch, cache scope, observed task overlap and virtual measurement tests.
Desktop Chromium / mocked storage, no Android performance claim."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys,os,statistics
root=Path(__file__).resolve().parents[2]
base=Path(os.environ.get('MJ98_BASE','/tmp/mj99/baseline/MomentJournal_V98'))
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);errors=[]
 def record(case,detail=None):
  results.append({'case':case,'detail':detail});print('PASS',case,detail,flush=True);Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
 def boot(path):
  p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:print('BROWSER ERROR',m.text,flush=True) if m.type=='error' else None)
  html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(path/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(path/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);p.wait_for_timeout(250);return p
 # Same fixture and scripted CDP touch sequence, isolated pages, alternating implementations.
 for label,path in ([] if os.getenv('MJ99_SKIP_TOOLBAR') else [('V98',base),('V99',root)]):
  p=boot(path);ev=p.evaluate;wait=p.wait_for_timeout;cdp=p.context.new_cdp_session(p)
  def touch(t,x=0,y=0):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y}] if t not in ('touchEnd','touchCancel') else []})
  ev("Object.assign(state.settings,{glass41:true,glassRenderB9:'prism',cardView:'normal',motion62:true});applyTheme();openEntry(state.entries[0].id);mode885='deep';diagClear57();diagSet57(true)");wait(500)
  bar=p.locator('.v12-toolbar').first;assert bar.count();samples=[]
  for k in range(4):
   ev("stopRail86();document.querySelector('.v12-toolbar').scrollLeft=0");wait(350)
   box=bar.bounding_box();x=box['x']+min(box['width']-25,270);y=box['y']+box['height']/2
   touch('touchStart',x,y)
   for j in range(1,7):touch('touchMove',x-20*j,y);wait(18)
   touch('touchEnd');wait(1300)
   rows=ev("diagReport57().lifecycle96.rows.filter(r=>r.kind==='toolbar-scroll'&&r.effectiveMoveToFirstScrollMs97!=null)");assert rows
   samples.append(rows[-1])
  record(label+' toolbar repeated touch',{'samples':len(samples),'firstMoveP50':statistics.median(r['effectiveMoveToFirstScrollMs97'] for r in samples),'p95Median':statistics.median(r['windows'][0]['p95CallbackMs'] for r in samples),'rows':samples})
  # At left boundary, overshoot then reverse without lifting the finger.
  ev("stopRail86();document.querySelector('.v12-toolbar').scrollLeft=10");wait(100);box=bar.bounding_box();x=box['x']+100;y=box['y']+box['height']/2
  touch('touchStart',x,y)
  for shift in [20,40,60,90,60]:touch('touchMove',x+shift,y);wait(25)
  at=ev("document.querySelector('.v12-toolbar').scrollLeft");touch('touchCancel');wait(100)
  record(label+' reverse after boundary',{'scrollAfter30pxReverse':at})
  if label=='V99':
   assert at>=20,at
   commands=ev("diagReport57().lifecycle96.rows.filter(r=>r.kind==='toolbar-command99')");assert len(commands)>=5 and all(r['writes']<=r['moves'] and r['scope'].endswith('presentation') for r in commands),commands;record('V99 command samples',commands)
   # A new deliberate touch immediately after drag/cancel is not swallowed.
   ev("()=>{stopRail86();document.querySelector('.v12-toolbar').scrollLeft=0;window.toolActions99=[];window.originalActions99=actions;actions=function(a){toolActions99.push(a);return originalActions99.apply(this,arguments)}}");wait(120)
   btn=bar.locator('.tool').first;act=btn.get_attribute('data-act');btn.tap();wait(200);assert ev('toolActions99').count(act)==1,(act,ev('toolActions99'));record('V99 next toolbar click once',{'action':act});ev('()=>{actions=originalActions99}');
   if ev('overlay.children.length'):ev('closeModal()');wait(300)
   ev("document.activeElement?.blur();window.scrollTo(0,0)");wait(350)
   # Long press still pins the tool, not an accidental click/reorder.
   bar=p.locator('.v12-toolbar').first;ev("stopRail86();document.querySelector('.v12-toolbar').scrollLeft=0");wait(120);btn=bar.locator('.tool').first;act=btn.get_attribute('data-act');before=ev('k=>state.settings.pinnedTools.includes(k)',act);box=btn.bounding_box();assert ev('([x,y])=>!!document.elementFromPoint(x,y)?.closest(".tool")',[box['x']+box['width']/2,box['y']+box['height']/2]),box;touch('touchStart',box['x']+box['width']/2,box['y']+box['height']/2);wait(500);mode=ev('gesture17?.mode');touch('touchEnd');wait(150);assert ev('k=>state.settings.pinnedTools.includes(k)',act)!=before,(act,mode,box,ev('gesture17?.mode'));record('V99 toolbar hold-to-pin preserved')
  p.close()
 if os.getenv('MJ99_TOOLBAR_ONLY'):
  assert not errors,errors;b.close();sys.exit(0)
 p=boot(root);ev=p.evaluate;wait=p.wait_for_timeout
 ev('''()=>{const s=state.entries[0];state.entries=Array.from({length:560},(_,i)=>({...s,id:'test'+i,title:'Synthetic '+i+' varied title '.repeat(i%5),body:'Synthetic text '.repeat(1+i%12),tags:Array.from({length:i%3},(_,j)=>'tag'+j),date:day(new Date(Date.now()-(i%4)*86400000)),group:i<2?'Small':'Other',pinned32:false,created:Date.now()-i*1000,updated:Date.now()-i*1000}));state.groups=['Small','Other'];recent35=[];filter='all';groupFilter='all';groupMode=false;query='';month=new Date();selectedDate='';Object.assign(state.settings,{cardView:'normal',glass41:true,glassRenderB9:'prism',recentEnabled37:false,homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:45,archiveSwipeStyle71:'sweep',calendarSwipeStyle71:'sweep',motion62:true,dragAnim32:true,pinnedCollapsedTrial02:true});save();applyTheme();go('home');window.scrollTo(0,0)}''');wait(1000)
 ev('mode885="deep";diagClear57();diagSet57(true)')
 # Favorite maintains measured live layout only for known local mutation; ordinary writes still clear.
 for route in ['home','calendar']:
  ev('r=>{go(r);window.scrollTo(0,0)}',route);wait(1100)
  before=ev('''()=>{const l=recordList95(),c=l.querySelector('.entry');window.cacheList99=l;window.cacheCard99=c;window.cacheId99=c.dataset.open;window.cacheFav99=state.entries.find(e=>e.id===cacheId99).favorite;return {marked:l.querySelectorAll('[data-t7-block]').length,cache:listSizes97.size,height:l.getBoundingClientRect().height}}''');assert before['marked']>=500,before
  p.locator(('#entries' if route=='home' else '.calendar-records32>.list')+' .entry [data-fav]').first.tap();wait(300)
  after=ev('''()=>{const l=recordList95();return {same:cacheList99===l&&cacheCard99.isConnected,marked:l.querySelectorAll('[data-t7-block]').length,cache:listSizes97.size,height:l.getBoundingClientRect().height,changed:state.entries.find(e=>e.id===cacheId99).favorite!==cacheFav99,icon:cacheCard99.querySelector('[data-fav]').classList.contains('on'),model:state.entries.find(e=>e.id===cacheId99).favorite,scope:favoriteScope99}}''')
  assert after['same'] and after['changed'] and after['icon']==after['model'] and after['marked']==before['marked'] and abs(after['height']-before['height'])<1 and after['scope'] is None,(route,before,after)
  assert after['cache']>=before['cache']-2,(route,before,after)
  assert ev('JSON.parse(disk.get("momentJournal.v1")).entries.find(e=>e.id===cacheId99).favorite===state.entries.find(e=>e.id===cacheId99).favorite')
  raw=ev('clearFlatT7(recordList95());recordList95().getBoundingClientRect().height');assert abs(raw-after['height'])<3,(raw,after)
  record('V99 local favorite retains measured live list '+route,{'before':before,'after':after,'heightUnisolated':raw})
 ev("state.entries[0].title+=' updated';save()");assert ev('listSizes97.size===0');record('ordinary mutation clears exact witness cache')
 # Opt-in mount, dirty measurement, numeric estimates and security boundaries.
 ev("go('home');setVirtual98(true);window.scrollTo(0,0)");wait(350);assert ev('!!virtualActive98&&virtualHeights99.size>0&&!!virtualActive98.observer99'),ev('[virtualEnabled98,!!virtualActive98,virtualHeights99.size,!!virtualActive98?.observer99,view,groupMode,scope44,query,state.settings.cardView,recordList95()?.querySelectorAll(".entry").length,virtualActive98?.dirty99.size,virtualFrame98]');hits=ev('virtualHeights99.size')
 ev("groupFilter='g:Small';renderHome();groupFilter='all';renderHome()");wait(350);assert ev('virtualActive98.estimateHits99>0');record('measured estimate reuse after remount',{'previousCacheSize':hits,'hits':ev('virtualActive98.estimateHits99'),'mounted':ev('virtualActive98.nodes.size')})
 ev('''()=>{const p=virtualActive98;window.sameP99=p;window.sameObserver99=p.observer99;const i=p.start;window.changedIndex99=i;window.oldHeight99=p.rows[i].height;const c=p.nodes.get(i).at(-1);c.style.setProperty('min-height',(oldHeight99+80)+'px','important')}''');wait(350);assert ev('virtualActive98===sameP99&&virtualActive98.rows[changedIndex99].height>oldHeight99+40'),ev('[virtualActive98===sameP99,virtualActive98?.rows[changedIndex99]?.height,oldHeight99,virtualActive98?.nodes.get(changedIndex99)?.at(-1).getBoundingClientRect().height,virtualActive98?.dirty99.size,virtualFrame98]');record('ResizeObserver remeasures changed mounted row')
 ev("go('calendar')");wait(350);assert ev('virtualActive98?.route==="calendar"&&virtualActive98!==sameP99');report=ev('diagReport57()');d=[o.get('destinationVirtual99') for o in report['operations'] if o.get('destinationVirtual99',{}).get('active')];assert d and d[-1]['logical']==560 and d[-1]['mounted']<70,d;record('destination explicit virtual scope',d[-1])
 ev('setVirtual98(false)');assert ev('!virtualActive98&&!virtualHeights99.size');record('toggle-off clears numeric cache')
 ev('setVirtual98(true)');wait(250);assert ev('virtualHeights99.size>0');ev('lockStartup39()');assert ev('!virtualActive98&&!virtualEnabled98&&!virtualHeights99.size');record('lock clears experimental state and numeric cache')
 p.close()
 p=boot(root);ev=p.evaluate;ev('mode885="deep";diagClear57();diagSet57(true)')
 # Synthetic 400 task entries, one completed operation covers all, ring drops 144.
 out=ev('''()=>{diagClear57();diagRows57=[{id:1,kind:'test',start:0,end:10000}];diagLong57({getEntries:()=>Array.from({length:400},(_,i)=>({startTime:diagStart57+i*10,duration:50+i}))});return {overlap:diagRows57[0].observedLongTasks99,count:diagLongAll98.count,ring:diagTasks57.length,dropped:diagTasksDropped57}}''');assert out=={'overlap':{'count':400,'overlapMs':99800,'maxTaskMs':449},'count':400,'ring':256,'dropped':144},out;record('per-operation overlap survives ring overwrite (synthetic)',out)
 p.close();assert not errors,errors;b.close()
