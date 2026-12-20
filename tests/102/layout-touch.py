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

 cdp=p.context.new_cdp_session(p)
 def touch(t,x=0,y=0):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y}] if t not in ('touchEnd','touchCancel') else []})
 for layout in ['compact','large','grid','waterfall']:
  ev("layout=>{state.settings.virtualMode100='prefer';state.settings.cardView=layout==='waterfall'?'grid':layout;state.settings.gridHeightTrial01=layout==='waterfall'?'waterfall':'row';applyTheme();renderHome();window.scrollTo(0,0)}",layout);wait(300);assert ev('!!virtualActive98')
  card=p.locator('[data-virtual-row98].entry,[data-virtual-row98] .entry').first;box=card.bounding_box();x=box['x']+min(40,box['width']/3);y=box['y']+min(36,box['height']/2);assert 0<y<754,box;touch('touchStart',x,y)
  for j in range(1,6):touch('touchMove',x+20*j,y);wait(18)
  touch('touchEnd');wait(450);assert ev('multi32&&chosen32.size===1'),(layout,ev('chosen32.size'));record(layout+' actual touch selection');ev('exitRecordSelection57()');wait(250)
  ev('window.scrollTo(0,Math.floor(document.scrollingElement.scrollHeight*.55))');wait(450)
  origin=ev("""()=>{const c=[...recordList95().querySelectorAll('[data-virtual-row98].entry,[data-virtual-row98] .entry')].find(c=>{const r=c.getBoundingClientRect();return r.top>120&&r.top<550});window.testOrigin98={id:c.dataset.open,top:c.getBoundingClientRect().top};openEntry(c.dataset.open,c);return testOrigin98}""");wait(300);assert ev('view==="editor"');ev('returnFromCardB10()');wait(500)
  after=ev("""()=>{const c=recordList95().querySelector('[data-open="'+CSS.escape(testOrigin98.id)+'"]');return {found:!!c,top:c?.getBoundingClientRect().top,route:view}}""");assert after['found'],(layout,origin,after);record(layout+' anchor return',{'before':origin['top'],'after':after['top'],'errorPx':abs(after['top']-origin['top'])})
 assert not errors,errors;b.close()
