"""Chromium touch regression, mocked storage only. Not Android reproduction."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,os,sys
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\n','\n')
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(200);p.evaluate(fixture);p.wait_for_timeout(350)
 ev=p.evaluate;wait=p.wait_for_timeout;cdp=p.context.new_cdp_session(p)
 def touch(t,x=0,y=0):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y}] if t not in ('touchEnd','touchCancel') else []})
 def drag(x,y,dx,dy=0,hold=0):
  touch('touchStart',x,y);wait(hold)
  for i in range(1,7):touch('touchMove',x+dx*i/6,y+dy*i/6);wait(18)
  touch('touchEnd');wait(80)
 def setup(route,style):
  ev("exitRecordSelection57();Object.assign(state.settings,{homeSwipe57:true,homeSwipeDist57:45,homeSwipeDir57:'both',archiveSwipeStyle71:'"+style+"',calendarSwipeStyle71:'"+style+"',motion62:true,dragAnim32:true,scrollTopEnabled37:true});applyTheme();go('"+route+"')");wait(400)
  if route=='calendar':ev("month=new Date();selectedDate=day();renderCalendar()");wait(300)
  # Scroll a record into a stable safe area; avoid button descendants.
  loc=p.locator('.entry[data-open=r0]').first;loc.wait_for(state='visible');ev("window.scrollBy(0,app.querySelector('.entry[data-open=r0]').getBoundingClientRect().top-150)");wait(250)
  return loc
 def swipe(loc):
  box=loc.bounding_box();x=box['x']+65;y=box['y']+box['height']*.5
  assert ev("([x,y])=>!!document.elementFromPoint(x,y)?.closest('.entry[data-open=r0]')",[x,y]),(x,y)
  drag(x,y,110);wait(400)
 ev("""()=>{window.calls92=[];const orig=actions;actions=function(a){calls92.push(a);return orig.apply(this,arguments)};window.drop92=false;window.addEventListener('click',e=>{if(window.drop92&&e.isTrusted&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}},true)}""")
 # New archive controls with direct listeners and delegated actions.
 ev("mode885='deep';traceEnabled91=true;diagSet57(true)")
 def setup93():
  ev("closeSelect();closeModal();exitRecordSelection57();Object.assign(state.settings,{homeFilter56:'compact',recentEnabled37:true,homeCollapsed56:false,homeHidden56:[],homeMultiBar57:'float'});recent35=['r1','r2'];filter='all';groupFilter='all';groupMode=false;renderHome();enhanceSelects();syncBottomViewport329()")
  return setup('home','sweep')
 cases=[('.group-strip .select-trigger','archive.group-select','!!popup'),('.recent-toggle56','archive.recent-toggle','state.settings.homeCollapsed56'),('.filter-menu56','archive.filter-menu','!!overlay.children.length'),('.home-more33','action.homeMenu33','!!overlay.children.length'),('[data-filter=favorite]','archive.filter',"filter==='favorite'"),('[data-fav=r0]','record.favorite',"!!state.entries.find(x=>x.id==='r0').favorite"),('.entry[data-open=r0] .entry-more19','record.more','!!overlay.children.length')]
 for sel,kind,check in ([] if os.getenv('MJ93_GEOMETRY_ONLY') else cases):
  for active in ([False] if kind.startswith('record.') else [False,True]):
   loc=setup93();swipe(loc)
   if not active:swipe(loc)
   assert ev('multi32')==active,(kind,active)
   ctl=p.locator(sel).first;ctl.scroll_into_view_if_needed();wait(100)
   before=ev(check);ev('drop92=true');ctl.tap();wait(200);ev('drop92=false')
   assert ev(check)!=before,(kind,active,ev(check))
   assert ev(f"traceOrdered92().some(x=>x.target==='{kind}'&&x.stage==='outcome-observed'&&x.outcome==='changed')"),(kind,active,ev('traceOrdered92().slice(-15)'))
   print('PASS archive control',kind,active,flush=True)
 # Check one-frame geometry reuse, revalidation, and invalidation explicitly.
 loc=setup93();swipe(loc);assert ev("sample885.details.data.some(x=>x.name==='archive-bottom-cached93')"),ev("sample885.details.data.filter(x=>/viewport|archive-bottom/.test(x.name)).slice(-12)")
 ev('syncBottomViewport329();armArchiveGeometry93();syncBottomViewport329()')
 wait(150);assert ev('archiveGeometry93===null');assert ev('(()=>{armArchiveGeometry93();invalidateArchiveGeometry93();return archiveGeometry93===null&&bottomSnapshot93===null})()');wait(100)
 print('PASS geometry cache use, expiry and invalidation',flush=True)
 report=ev('diagReport57()');assert report['versionCode']==93 and report['interaction91']['eventProbeCost93']['calls']>0 and 'completeness93' in report['analysis'] and 'callbackBudget93' in report['analysis'];print('PASS diagnostic report',flush=True)
 assert not errors,errors;b.close()
