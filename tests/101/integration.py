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
 ev('''()=>{const s=state.entries[0];state.entries=Array.from({length:572},(_,i)=>({...s,id:'test'+i,title:'Synthetic '+i,body:'Synthetic text '.repeat(1+i%12),tags:i<14?['small']:[],favorite:i<14,date:day(new Date(Date.now()-(i%4)*86400000)),group:i<14?'Small':'Other',pinned32:i===20,created:Date.now()-i*1000,updated:Date.now()-i*1000}));state.groups=['Small','Other'];recent35=[];filter='all';groupFilter='all';groupMode=false;query='';month=new Date();selectedDate='';Object.assign(state.settings,{cardView:'normal',glass41:true,glassRenderB9:'prism',recentEnabled37:false,homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:45,archiveSwipeStyle71:'sweep',calendarSwipeStyle71:'sweep',motion62:true,dragAnim32:true,pinnedCollapsedTrial02:true});save();applyTheme();go('home');window.scrollTo(0,0)}''');wait(450)
 def status():return ev('''()=>({route:view,active:!!virtualActive98,mount:recordList95()?.querySelectorAll('.entry').length,logical:virtualActive98?virtualLogical101(virtualActive98):null,enabled:virtualEnabled98,reason:virtualReason100,mode:state.settings.virtualMode100})''')
 assert status()['active'];ev('setVirtual98(false)');wait(200);assert status()['mount']==572 and not status()['active'];ev('setVirtual98(true)');wait(300);assert status()['logical']==572;record('initial virtual',status())
 for i in range(3):
  p.locator('[data-filter="favorite"]').first.tap();wait(250);assert status()['mount']==14 and not status()['active'],status()
  p.locator('[data-filter="all"]').first.tap();wait(300);assert status()['active'] and status()['logical']==572 and status()['mount']<60,status();record('real filter round '+str(i+1),status())
 for i in range(2):
  ev("go('calendar')");wait(200);assert status()['active'],status();ev("go('home')");wait(300);assert status()['active'] and status()['mount']<60,status();record('route cycle '+str(i+1),status())
 p.locator('#search').fill('Synthetic');wait(350);assert status()['active'] and status()['logical']==572,status();assert ev("recordList95().querySelectorAll('mark.match58').length>0");record('large text search virtual with highlights',status());p.locator('#search').fill('Synthetic 571');wait(350);assert not status()['active'] and status()['reason']=='size',status();p.locator('#search').fill('');wait(300);assert status()['active'] and status()['logical']==572,status();record('search clear restores virtual',status())
 ev('document.activeElement.blur();window.scrollTo(0,0)');wait(200)
 for layout,zoom in [('normal',100),('compact',100),('large',100),('grid',100),('compact',85),('large',120),('grid',120)]:
  ev("([layout,zoom])=>{state.settings.cardView=layout;state.settings.uiZoom=zoom;state.settings.gridHeightTrial01='row';applyTheme();renderHome();window.scrollTo(0,0)}",[layout,zoom]);wait(350)
  assert status()['active'] and status()['logical']==572 and status()['mount']<90,status();record(layout+' '+str(zoom)+'% virtual',status())
  p.locator('[data-filter="favorite"]').first.tap();wait(250);assert status()['mount']==14 and not status()['active'],status()
  p.locator('[data-filter="all"]').first.tap();wait(350);assert status()['active'] and status()['logical']==572,status()
  ev("window.scrollTo({top:Math.round(document.scrollingElement.scrollHeight*.65),behavior:'instant'})");wait(500)
  state=ev("()=>({start:virtualActive98.start,end:virtualActive98.end,rows:virtualActive98.rows.length,y:scrollY,h:document.scrollingElement.scrollHeight,visible:[...recordList95().querySelectorAll('.entry')].filter(x=>{const r=x.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}).length})")
  assert state['start']>0 and state['visible']>0,state;record(layout+' '+str(zoom)+'% scroll jump',state)
  ev("go('calendar')");wait(300);assert status()['active'],status();ev("go('home')");wait(300);assert status()['active'],status()
 ev("state.settings.cardView='grid';state.settings.uiZoom=100;state.settings.gridHeightTrial01='waterfall';applyTheme();renderHome()");wait(350);assert status()['mount']==572 and not status()['active'] and status()['reason']=='grid-height',status();record('waterfall fallback',status())
 ev("state.settings.cardView='normal';state.settings.gridHeightTrial01='row';state.settings.virtualMode100='smart';groupFilter='g:Small';renderHome()");wait(700);assert not status()['active'],status()
 ev("captureRouteT7B2('home');rememberArchiveList(null)");record('small fallback capture',ev("()=>({shell:routePagesT7B2.has('home'),list:!!archiveReturn})"));assert ev('!!archiveReturn');assert ev("routePagesT7B2.has('home')")
 ev("groupFilter='all';renderHome()");wait(300);assert status()['active'],status();record('large destination rejects cached full DOM',status())
 ev("go('settings');rootSettings56();openSettings55('home','renderMode101')");wait(350)
 assert p.locator('[data-pref49=virtualMode100]').count()==1;ev("()=>{let e=document.querySelector('[data-pref49=virtualMode100]');e.value='prefer';e.dispatchEvent(new Event('change',{bubbles:true}))}");wait(150);assert ev('JSON.parse(disk.get("momentJournal.v1")).settings.virtualMode100')=='prefer';assert ev('readJournal85(JSON.parse(disk.get("momentJournal.v1"))).settings.virtualMode100')=='prefer';assert ev('sanitize({entries:[],settings:{virtualMode100:"bad"}}).settings.virtualMode100')=='full';assert ev('sanitize({entries:[],settings:{}}).settings.virtualMode100')=='smart';record('new settings page saves preference, missing defaults smart');ev("hydrateSettings63()");wait(250);assert p.locator('[data-pref49=virtualMode100]').count()==1;ev("rootSettings56()");p.locator('#settingsSearch38').fill('虚拟列表');wait(350);assert p.locator('.settings-hit38').filter(has_text='列表渲染模式').count()>0;record('full settings and search include mode')
 ev("go('home')");wait(200);assert status()['active'];ev("security21.appLock39=true;security21.verifier='fake';security21.salt='fake';security21.autoBio252=false;lockStartup39()");assert ev('!virtualActive98&&!virtualHeights99.size&&!virtualEnabled98');assert ev('state.settings.virtualMode100')=='prefer';record('lock clears runtime, preserves preference')
 if ev('startupLocked39&&!!document.getElementById("lockScreen39")'):
  ev('finishUnlock252(document.getElementById("lockScreen39"))');wait(350);assert status()['active'],status();record('verified completion callback restores mode',status())
  raw=ev('disk.get("momentJournal.v1")');new=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');new.on('pageerror',lambda e:errors.append(str(e)));new.set_content(html);new.add_script_tag(content=mock);new.add_script_tag(content='disk.set("momentJournal.v1",'+json.dumps(raw)+')');new.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());new.wait_for_timeout(500);assert new.evaluate('!!virtualActive98&&virtualEnabled98&&virtualLogical101(virtualActive98)===572');record('fresh document first render uses persisted mode',new.evaluate('recordList95().querySelectorAll(".entry").length'));new.close()
 else: record('unlock callback not tested: mock lock disabled')
 assert not errors,errors;b.close()
