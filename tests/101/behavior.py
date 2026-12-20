"""B45 candidate integration checks (mock native store, real Chromium touch)."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
 def record(case,detail=None):
  results.append({'case':case,'detail':detail});print('PASS',case,detail,flush=True);Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
 ev('''()=>{const s=state.entries[0];state.entries=Array.from({length:560},(_,i)=>({...s,id:'test'+i,title:'Synthetic '+i+' varied title '.repeat(i%5),body:'Synthetic text '.repeat(1+i%12),tags:Array.from({length:i%3},(_,j)=>'tag'+j),date:day(new Date(Date.now()-(i%4)*86400000)),group:i<2?'Small':'Other',pinned32:i===2,created:Date.now()-i*1000,updated:Date.now()-i*1000}));state.groups=['Small','Other'];recent35=[];filter='all';groupFilter='all';groupMode=false;query='';month=new Date();selectedDate='';Object.assign(state.settings,{cardView:'normal',glass41:true,glassRenderB9:'prism',recentEnabled37:false,homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:45,archiveSwipeStyle71:'sweep',calendarSwipeStyle71:'sweep',motion62:true,dragAnim32:true,pinnedCollapsedTrial02:true});save();applyTheme();go('home');window.scrollTo(0,0)}''');wait(700)
 ev('setVirtual98(false)');wait(300);assert ev('!virtualEnabled98&&recordList95().querySelectorAll(".entry").length===560');ev('setVirtual98(true);go("home")');wait(250)
 ev('window.scrollTo(0,Math.floor(document.scrollingElement.scrollHeight*.55))');wait(300)
 origin=ev('''()=>{const c=[...recordList95().querySelectorAll('[data-virtual-row98]')].find(c=>{const r=c.getBoundingClientRect();return r.top>150&&r.top<550});window.testOrigin98={id:c.dataset.open,top:c.getBoundingClientRect().top};openEntry(c.dataset.open,c);return testOrigin98}''');wait(350);assert ev('view==="editor"');ev('returnFromCardB10()');wait(500)
 after=ev('''()=>{const c=recordList95().querySelector('[data-open="'+CSS.escape(testOrigin98.id)+'"]');return {found:!!c,top:c?.getBoundingClientRect().top,route:view}}''');assert after['found'] and abs(after['top']-origin['top'])<6,(origin,after);record('record identity anchor return',{'before':origin['top'],'after':after['top']})
 # Real touch swipe at a mounted visible card. Existing pointer handler retains the same node during animation.
 ev('window.scrollTo(0,0)');wait(300);ev('mode885="deep";diagClear57();diagSet57(true)');cdp=p.context.new_cdp_session(p)
 def touch(t,x=0,y=0):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y}] if t not in ('touchEnd','touchCancel') else []})
 card=p.locator('[data-virtual-row98]').first;box=card.bounding_box();x=box['x']+60;y=box['y']+min(50,box['height']/2);assert 0<y<754,box;touch('touchStart',x,y)
 for j in range(1,7):touch('touchMove',x+20*j,y);wait(16)
 touch('touchEnd');wait(400);assert ev('multi32&&chosen32.size===1'),ev('chosen32.size');record('actual touch swipe selects one mounted record',ev('chosen32.size'));ev('exitRecordSelection57();go("calendar")');wait(350)
 # Actual favorite click on calendar, even in legacy mode: no list replacement, underlying model agrees.
 for flag in [True,False]:
  ev('flag=>{setVirtual98(flag);window.scrollTo(0,0);window.favoriteBefore98=recordList95();window.favoriteCard98=recordList95().querySelector(".entry");window.favoriteId98=favoriteCard98.dataset.open;window.favoriteState98=state.entries.find(e=>e.id===favoriteId98).favorite}',flag);wait(300)
  ev('window.favoriteBefore98=recordList95();window.favoriteCard98=recordList95().querySelector(".entry");window.favoriteId98=favoriteCard98.dataset.open;window.favoriteState98=state.entries.find(e=>e.id===favoriteId98).favorite')
  p.locator('.calendar-records32 .entry [data-fav]').first.tap();wait(350)
  assert ev('favoriteBefore98===recordList95()&&favoriteCard98.isConnected&&state.entries.find(e=>e.id===favoriteId98).favorite!==favoriteState98&&favoriteCard98.querySelector("[data-fav]").classList.contains("on")===!favoriteState98'),flag;record('calendar favorite local update; virtual '+str(flag))
 ev('go("home");setVirtual98(true);state.settings.cardView="grid";state.settings.gridHeightTrial01="waterfall";renderHome()');wait(250);assert ev('!virtualActive98&&recordList95().querySelectorAll(".entry").length===560');record('grid falls back')
 ev('state.settings.cardView="normal";renderHome();setVirtual98(false);diagClear57()');wait(200)
 # Synthetic task observer inputs test retention accounting, not real task timing.
 r=ev('''()=>{diagClear57();diagLong57({getEntries:()=>Array.from({length:400},(_,i)=>({startTime:diagStart57+i*10,duration:50+i}))});const r=diagReport57();return {count:r.longTaskSession98.count,total:r.longTaskSession98.totalMs,max:r.longTaskSession98.maxMs,dropped:r.dropped.longTasks,kept:r.longTasks.length,top:r.longTaskSession98.longest.length}}''');assert r=={'count':400,'total':99800,'max':449,'dropped':144,'kept':256,'top':32},r;record('synthetic 400 task retention accounting',r)
 ev('diagClear57()');assert ev('diagLongAll98.count===0&&diagLongTop98.length===0');record('clear resets full task counters')
 ev("go('settings');rootSettings56();openSettings55('about','perfT7B3')");wait(300);p.locator('.perf-advanced89 summary').first.tap();wait(80);p.locator('[data-virtual-toggle98]').tap();assert ev('virtualEnabled98');p.locator('[data-virtual-toggle98]').tap();ev('setVirtual98(false)');wait(300);assert ev('!virtualEnabled98');record('actual performance panel experimental toggle');assert not errors,errors;b.close()
