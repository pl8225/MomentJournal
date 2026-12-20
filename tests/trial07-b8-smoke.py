from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,os
root=Path.cwd()
out=Path(sys.argv[1])
# Run from the source root after npm run build. Use an empty browser and the synthetic B6 fixture.

mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n').replace("animations:true,", "animations:true,nav32:'d',menuStyle54:'sheet',glassOpacity41:56,glassBlur41:15,glassHighlight54:20,glassShadow54:12,").replace("'performance'","'prism'")
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ['CHROMIUM_PATH'])
 p=b.new_page(viewport={'width':390,'height':810},is_mobile=True,has_touch=True,locale='zh-CN')
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html)
 p.add_script_tag(content=mock)
 p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text())
 ev=p.evaluate
 wait=p.wait_for_timeout
 wait(150)
 ev(fixture)
 wait(350)
 def probe(selectors):
  print(ev("""ss=>ss.map(q=>{let e=document.querySelector(q);if(!e)return [q,null];let s=getComputedStyle(e);return [q,s.getPropertyValue('--g62-role'),s.backgroundColor,s.backgroundImage.slice(0,16),s.backdropFilter,s.animationName]})""",selectors.split('|')))
 def shot(name):
  wait(360)
  p.screenshot(path=out/(name+'.png'))
 def check(label,expr):
  result=ev(expr)
  print(label,result,flush=True)
  assert result,label
 ev("go('settings');openSettings55('appearance','motion')")
 check('default and visible',"!state.settings.motion62&&!!sh55.querySelector('[data-pref49=motion62]')?.offsetWidth")
 ev("sh55.querySelector('[data-pref49=motion62]').click()")
 check('motion toggle persists in sanitize',"motionEnabled62()&&sanitize(state).settings.motion62")
 ev("openSettings55('appearance','glass')")
 check('four modes',"sh55.querySelector('[data-pref49=glassRenderB9]').options.length===4")
 for key in ['quality','performance','balanced','prism']:
  ev("""v=>{let s=sh55.querySelector('[data-pref49=glassRenderB9]');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}""",key)
  check('glass '+key,"document.documentElement.dataset.glassRenderB9==='"+key+"'&&motionEnabled62()")
 ev("go('home')")
 probe('.shell|.nav|.entry|.pin-wrap-trial02')
 wait(420)
 check('route reuse',"""()=>{let before=app.querySelector('.home56');go('calendar');go('home');return before===app.querySelector('.home56')}""")
 ev("go('calendar');go('settings');go('home')")
 wait(520)
 check('rail settled',"""()=>{let a=app.querySelector('.nav button.active').getBoundingClientRect(),b=app.querySelector('.nav-slide43').getBoundingClientRect();return Math.abs(a.x-b.x)+Math.abs(a.width-b.width)<1}""")
 # Geometry reads are counted on the live bottom rail only. Measure exactly
 # at the retarget point, before the next timeline tick.
 wait(480)
 ev("go('calendar')")
 wait(65)
 check('in-flight sampling matches displayed pill',"""()=>{
  const n=app.querySelector(':scope>.nav'),l=n.querySelector('.nav-slide43')
  const live=l.getBoundingClientRect(),box=n.getBoundingClientRect()
  const f=railSnapshot62(n,railKeyT7B7(n))
  if(!f)return false
  const error=Math.abs(f.x+n.clientLeft+box.x-live.x)+Math.abs(f.w-live.width)
  let reads=0,fn=Element.prototype.getBoundingClientRect
  Element.prototype.getBoundingClientRect=function(){if(this.closest('.nav'))reads++;return fn.call(this)}
  try{go('home')}finally{Element.prototype.getBoundingClientRect=fn}
  const next=app.querySelector('.nav-slide43').getBoundingClientRect()
  return error<1&&Math.abs(live.left-next.left)<1&&reads===0
 }""")
 wait(510)
 # Compare live backdrop owners across modes using one identical list.
 print('filters in 55 cards',ev("""()=>['quality','prism'].map(mode=>{
   state.settings.glassRenderB9=mode;applyTheme()
   return [mode,[...app.querySelectorAll('.entry')].filter(el=>getComputedStyle(el).backdropFilter!=='none').length]
 })"""))
 ev("state.settings.recentEnabled37=true;state.settings.homeCollapsed56=false;recent35=['r0','r1'];renderHome()")
 check('recent toggle mounted',"!!app.querySelector('.recent-full-trial02')")
 ev("app.querySelector('.recent-full-trial02').click()")
 wait(55)
 ev("app.querySelector('.recent-full-trial02').click()")
 wait(430)
 check('recent reverse',"app.querySelector('.recent-wrap57').getBoundingClientRect().height>1&&!app.querySelector('.recent-wrap57').inert")
 ev("state.settings.homeSwipe57=true;state.settings.homeSwipeDist57=45;state.settings.homeSwipeDir57='both';state.settings.recentEnabled37=false;renderHome()")
 wait(350)
 card=p.locator('#entries .entry[data-open=r0]').first.bounding_box()
 x,y=card['x']+80,card['y']+40
 p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+86,y,steps=7);p.mouse.up()
 wait(490)
 check('swipe selects and settles',"multi32&&app.querySelector('#entries .entry[data-open=r0]').classList.contains('selected57')&&getComputedStyle(app.querySelector('#entries .entry[data-open=r0]')).transform==='none'")
 ev("exitRecordSelection57();renderHome()")
 ev("actions('togglePinTrial02')")
 wait(70)
 print('fold running',ev("app.querySelector('.pin-wrap-trial02').getAnimations().map(a=>a.transitionProperty)"))
 ev("actions('togglePinTrial02')")
 wait(400)
 check('reverse pin',"app.querySelector('.pin-wrap-trial02').getBoundingClientRect().height<1")
 ev("groupMode=true;renderHome()")
 check('group toggle',"!!app.querySelector('[data-fold-group-b8]')")
 ev("app.querySelector('[data-fold-group-b8]').click()")
 wait(55)
 ev("app.querySelector('[data-fold-group-b8]').click()")
 wait(430)
 check('reverse group',"!app.querySelector('.group-fold-b8').inert&&!app.querySelector('.group-fold-b8').hidden&&!app.querySelector('.group-fold-b8')._a57")
 ev("groupMode=false;state.settings.theme='light';applyTheme();renderHome();entryMenu19('r0')")
 probe('.modal|.modalback|.sheet-grip57')
 wait(390)
 def drag(dy):
  r=p.locator('.sheet-grip57').bounding_box()
  x,y=r['x']+r['width']/2,r['y']+r['height']/2
  p.mouse.move(x,y);p.mouse.down();p.mouse.move(x,y+dy,steps=6);p.mouse.up()
 drag(22)
 wait(50)
 drag(16)
 wait(460)
 check('sheet re-grab',"!!overlay.querySelector('.modal')&&getComputedStyle(overlay.querySelector('.modal')).transform==='none'")
 drag(150)
 wait(500)
 check('sheet dismissed',"!overlay.querySelector('.modal')")
 ev("openEntry('r0',app.querySelector('[data-open=r0]'))")
 ev("state.settings.rowDragHoldB5=0;window.before62=lineText(current());scrollTo(0,0)")
 wait(390)
 check('drag armed and moved',"""()=>{
 const grip=app.querySelector('[data-grip32="0"]')
 const box=grip.getBoundingClientRect()
 const dest=app.querySelector('[data-grip32="1"]').getBoundingClientRect()
 startRowDragB5(grip,154,box.x,box.y,'pointer')
 moveRowDragB5(drag32,box.x,dest.y+12,{cancelable:false})
 return drag32?.motion62===true
 }""")
 ev("endDrag32({pointerId:154,type:'pointerup'})")
 wait(400)
 check('reordered only first two lines',"lineText(current())[0]===before62[1]&&lineText(current())[1]===before62[0]&&lineText(current()).length===before62.length")
 ev("""()=>{const h=app.querySelector('[data-grip32="1"]'),r=h.getBoundingClientRect()
 startRowDragB5(h,155,r.x,r.y,'pointer');moveRowDragB5(drag32,r.x,r.y+120,{cancelable:false})}""")
 wait(60)
 ev("endDrag32({pointerId:155,type:'pointercancel'})")
 wait(360)
 check('cancel is non-mutating',"lineText(current())[1]===before62[0]&&!app.querySelector('.drag32,.shift35')")
 ev("vitalDialog()")
 probe('.editor-shell|.modal')
 check('dialog diffuser',"!getComputedStyle(overlay.querySelector('.modal')).backgroundColor.includes(' / ')")
 ev("overlay.querySelector('.a4-date-trigger')?.click()")
 probe('.a4-date-panel')
 ev("closeDateA4();closeModal();state.settings.glass41=false;applyTheme();scrollTo(0,520)")
 wait(420)
 check('V48 shield',"!!document.querySelector('.line-editor[data-shield-body-b7]')&&!!document.querySelector('.body-shield-b7:not([hidden])')")
 ev("returnFromCardB10();state.settings.respectReducedMotion=true;applyTheme()")
 p.emulate_media(reduced_motion='reduce')
 ev("go('calendar')")
 check('reduced motion',"!motionEnabled62()&&getComputedStyle(app.querySelector('.shell')).animationName==='none'")
 ev("state.settings.glass41=true;state.settings.motion62=false;applyTheme()")
 check('independent rollback',"!document.documentElement.hasAttribute('data-motion62')&&document.documentElement.dataset.glassRenderB9==='prism'")
 ev("state.settings.themePreset='custom';state.settings.glassOpacity41=0;state.settings.glassBlur41=0;applyTheme();entryMenu19('r0')")
 check('DIY clear glass keeps diffuser',"!getComputedStyle(overlay.querySelector('.modal')).backgroundColor.includes(' / ')&&getComputedStyle(overlay.querySelector('.modal')).backgroundColor!=='rgba(0, 0, 0, 0)'")
 print('errors',errors)
 assert not errors
 b.close()
