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
  if route=='calendar':ev("selectedDate=day();renderCalendar()");wait(300)
  # Scroll a record into a stable safe area; avoid button descendants.
  loc=p.locator('.entry[data-open=r0]').first;loc.wait_for(state='visible');ev("window.scrollBy(0,app.querySelector('.entry[data-open=r0]').getBoundingClientRect().top-150)");wait(250)
  return loc
 def swipe(loc):
  box=loc.bounding_box();x=box['x']+65;y=box['y']+box['height']*.5
  assert ev("([x,y])=>!!document.elementFromPoint(x,y)?.closest('.entry[data-open=r0]')",[x,y]),(x,y)
  drag(x,y,110);wait(400)
 for route in ['home','calendar']:
  for style in ['sweep','shift']:
   loc=setup(route,style);swipe(loc);assert ev('multi32&&chosen32.size===1'),(route,style,'select');swipe(loc);assert ev('!multi32&&postSwipeTapTrial06?.kind==="record"'),(route,style,'exit')
   # Count the actual action handler calls, including compatibility click if duplicated.
   ev("()=>{window.navCalls90=0;if(!window.navWrap90){window.navWrap90=true;const prev=actions;actions=function(a){if(a==='settings')window.navCalls90++;return prev.apply(this,arguments)}}}")
   p.locator('#app>.nav button[data-act=settings]').tap();wait(400)
   assert ev("view==='settings'&&window.navCalls90===1"),(route,style,ev('[view,window.navCalls90]'))
   print('PASS real touch select/cancel then single navigation:',route,style,flush=True)
 # Explicit non-destructive button paths, one toggle and one menu open.
 for route in ['home','calendar']:
  loc=setup(route,'sweep');swipe(loc);swipe(loc)
  old=ev("state.entries.find(e=>e.id==='r0').favorite")
  loc.locator('button[data-fav]').tap();wait(350)
  assert ev("state.entries.find(e=>e.id==='r0').favorite")!=old
  loc=setup(route,'sweep');swipe(loc);swipe(loc)
  loc.locator('button.entry-more19').tap();wait(350)
  assert ev('!!overlay.querySelector(".modal")');ev('closeModal()');wait(300)
  print('PASS favorite toggles once and more menu opens:',route,flush=True)
 # Top button actual editor mount and touch hold/drag, then tap.
 ev("go('home');openEntry('r0')");wait(500);ev('window.scrollTo(0,650)');wait(350)
 top=p.locator('#app>.scrolltop35');assert top.get_attribute('data-drag78')=='1';assert top.is_visible();box=top.bounding_box();assert box
 x=box['x']+box['width']/2;y=box['y']+box['height']/2
 drag(x,y,-75,-85,hold=500);wait(500);new=top.bounding_box();assert ev('Number.isFinite(state.settings.topX78)&&Number.isFinite(state.settings.topY78)&&!floatingDrag20');assert abs(new['x']-box['x'])>30,(box,new);assert ev('scrollY>100');wait(500);top.tap();wait(800);assert ev('scrollY<10'),ev('scrollY');print('PASS editor top mount, hold drag, saved preferences, later single tap',flush=True)
 assert not errors,errors
 b.close()
