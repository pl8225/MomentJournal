"""Synthetic native bridge tests; no real device, no personal records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,re,sys
root=Path.cwd();out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
results={};errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'));p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 wait(150);ev(fixture);wait(220)
 for mode in [True,False]:
  ev("exitRecordSelection57();Object.assign(state.settings,{homeSwipe57:true,homeSwipeDist57:45,homeSwipeDir57:'both',motion62:"+str(mode).lower()+",dragAnim32:true});applyTheme();renderHome()")
  wait(450)
  a=p.locator('#entries .entry[data-open=r0]').first
  ev("window.scrollBy({top:app.querySelector('#entries .entry[data-open=r0]').getBoundingClientRect().top-120,behavior:'instant'})")
  wait(150)
  box=a.bounding_box();x=box['x']+65;y=box['y']+38
  p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+25,y);p.mouse.move(x+112,y,steps=5);wait(40)
  after=a.bounding_box()
  print('motion',mode,'startX',box['x'],'activeX',after['x'],'right',after['x']+after['width'],'viewport',ev("innerWidth"),'offset',ev("homeGesture57?.offset"))
  assert abs(after['x']-box['x'])<1 and after['x']+after['width']<=ev("innerWidth")+1
  assert ev("homeGesture57.offset>15 && !!homeGesture57.indicator70 && getComputedStyle(homeGesture57.indicator70).transform!=='none'")
  p.mouse.move(x-40,y,steps=3);wait(40);assert ev('homeGesture57.offset<0')
  p.mouse.move(x+95,y,steps=4);wait(25);p.mouse.up()
  assert ev("chosen32.has('r0')&&returningCards57.has(app.querySelector('#entries .entry[data-open=r0]'))")
  second=ev("Array.from(app.querySelectorAll('#entries .entry[data-open]')).find(n=>n.dataset.open!=='r0'&&n.getBoundingClientRect().top>0&&n.getBoundingClientRect().top<innerHeight-150&&document.elementFromPoint(77,n.getBoundingClientRect().top+36)?.closest('[data-open]')===n)?.dataset.open")
  assert second, 'need two visible records'
  target=p.locator('#entries .entry[data-open='+second+']').first.bounding_box()
  print('next',target,ev("([x,y])=>document.elementFromPoint(x,y)?.closest('[data-open]')?.dataset.open",[target['x']+65,target['y']+36]))
  p.mouse.click(target['x']+65,target['y']+36)
  print('selected',ev('[...chosen32]'))
  assert ev("chosen32.has('r0')&&chosen32.has('"+second+"')&&chosen32.size===2")
  wait(500)
  assert ev("!app.querySelector('.swipe-track70,.swipe-paint64,.swipe57')&&!homeGesture57")
  p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+92,y,steps=5)
  ev("endHome57({pointerId:homeGesture57.id,type:'pointercancel'})")
  p.mouse.up();wait(500)
  assert ev("chosen32.size===2&&!app.querySelector('.swipe-track70,.swipe57')")
  print('PASS reversal, immediate B, return and cancel')
 assert not errors,errors
 b.close()
