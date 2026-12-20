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
  ev("exitRecordSelection57();Object.assign(state.settings,{topNew20:true,homeSwipe57:true,homeSwipeDist57:45,homeSwipeDir57:'both',archiveSwipeStyle71:'"+style+"',calendarSwipeStyle71:'"+style+"',motion62:true,dragAnim32:true,scrollTopEnabled37:true});applyTheme();go('"+route+"')");wait(400)
  if route=='calendar':ev("month=new Date();selectedDate=day();renderCalendar()");wait(300)
  # Scroll a record into a stable safe area; avoid button descendants.
  loc=p.locator('.entry[data-open=r0]').first;loc.wait_for(state='visible');ev("window.scrollBy(0,app.querySelector('.entry[data-open=r0]').getBoundingClientRect().top-150)");wait(250)
  return loc
 def swipe(loc):
  box=loc.bounding_box();x=box['x']+65;y=box['y']+box['height']*.5
  assert ev("([x,y])=>!!document.elementFromPoint(x,y)?.closest('.entry[data-open=r0]')",[x,y]),(x,y)
  drag(x,y,110);wait(400)
 ev("""()=>{window.calls92=[];const orig=actions;actions=function(a){calls92.push(a);return orig.apply(this,arguments)};window.drop92=false;window.addEventListener('click',e=>{if(window.drop92&&e.isTrusted&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}},true)}""")
 cases=[('home','[data-act=new]','new'),('home','[data-act=sort]','sort'),('calendar','[data-act=calsort25]','calsort25'),('calendar','[data-act=today]','today'),('calendar','[data-act=nextmonth]','nextmonth'),('calendar','.calcell:not(.sel)','date')]
 # Selection mode hides the rail. After cancelling the last selection it must work immediately.
 cases += [(route,'.nav:not(.nav-preview41) [data-act='+dest+']',dest) for route,dest in [('home','calendar'),('home','settings'),('calendar','home'),('calendar','settings')]]
 for route,sel,action in cases:
  for active in ([False] if sel.startswith('.nav') else [False,True]):
   loc=setup(route,'sweep');swipe(loc)
   if not active:swipe(loc)
   assert ev('multi32')==active,(route,action,active)
   assert ev('postSwipeTapTrial06?.kind==="record"')
   ctl=p.locator(sel).first;ctl.scroll_into_view_if_needed();wait(100)
   old=ctl.get_attribute('data-day') if action=='date' else None
   ev('calls92=[];drop92=true')
   ctl.tap();wait(200);ev('drop92=false')
   if action=='date':assert ev('selectedDate')==old,(active,old,ev('selectedDate'))
   else:assert ev(f'calls92.filter(x=>x==="{action}").length')==1,(route,action,active,ev('calls92'))
   if sel.startswith('.nav'):assert ev('view')==action,(route,action,ev('view'))
   if ev('view')=='editor':ev("go('home')")
   if ev('overlay.children.length'):ev('closeModal()')
   print('PASS post-swipe page control (trusted touch, native click suppressed)',route,action,active,flush=True)
 loc=setup('calendar','shift');swipe(loc);swipe(loc);ev('calls92=[];drop92=false')
 p.locator('[data-act=nextmonth]').tap();wait(250)
 assert ev("calls92.filter(x=>x==='nextmonth').length") == 1
 print('PASS normal compatibility click de-duplicated',flush=True)
 assert not errors,errors;b.close()
