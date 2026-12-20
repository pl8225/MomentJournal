from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,sys,json
root=Path.cwd();out=Path(sys.argv[1] if len(sys.argv)>1 else 'evidence/b13');out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n').replace('animations:true,','animations:true,nav32:"d",menuStyle54:"sheet",').replace("'performance'","'prism'")
errors=[]; results={}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'));p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN',accept_downloads=True)
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 wait(100);ev(fixture);wait(150)
 def check(n,v):
  results[n]=v;print(n,v,flush=True);assert v,n
 ev("Object.assign(state.settings,{motion62:true,glass41:true,glassRenderB9:'prism',pageAnim32:true,dragAnim32:true,settingsMode56:'overview',settingsMotion56:true,setNav43:'cards'});applyTheme();go('home');openEntry('r0');")
 wait(400);ev("current().body='';preview=true;editor();historyBase=snap();past=[];future=[];markLine(0,0,0);stamp('stamp');")
 # Actual input through the browser's touch dispatcher, not direct calls to the history function.
 # A touch swipe on the toolbar then tap Undo immediately, while the legacy 500ms suppression is active.
 print('tools',ev("[...app.querySelectorAll('.v12-toolbar .tool')].map(b=>({act:b.dataset.act,rect:[b.getBoundingClientRect().left,b.getBoundingClientRect().right]}))"),flush=True)
 # Wait for the mount and verify the target is visible BEFORE the gesture.
 # No wait or synthetic scroll is allowed between touchEnd and the next tap.
 ev("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))")
 ev("{let bar=app.querySelector('.v12-toolbar');bar.scrollLeft=bar.scrollWidth;window.scrollTo(0,0)}");wait(80)
 bar=p.locator('.v12-toolbar').first;rr=bar.bounding_box();print('bar',rr,flush=True)
 p.wait_for_function("()=>{let b=app.querySelector('.v12-toolbar'),u=b.querySelector('[data-act=undo]').getBoundingClientRect(),r=b.getBoundingClientRect();return u.left>=r.left&&u.right<=r.right}",timeout=1600)
 ev("""()=>{window.events70=[];for(const k of ['pointerdown','pointerup','click','pointercancel','touchstart','touchend'])window.addEventListener(k,e=>events70.push([k,e.target.closest('[data-act]')?.dataset.act,e.isPrimary,e.detail,Math.round(performance.now()),e.isTrusted]),true)}""")
 cdp=p.context.new_cdp_session(p)
 def touch(kind,x=None,y=None): cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[] if x is None else [{'x':x,'y':y,'id':1}]})
 # Drag left at the right edge so Undo stays in view. Pointer capture must suppress the swipe's click only.
 x=rr['x']+140;y=rr['y']+rr['height']/2
 touch('touchStart',x,y)
 for i in range(1,6):touch('touchMove',x-8*i,y)
 touch('touchEnd')
 print('suppression',ev('blockNavClick17-Date.now()'),flush=True)
 check('swipe set no unintended action',ev("current().body!==''&&past.length===1"))
 undo=p.locator('.v12-toolbar [data-act=undo]').first
 print('undo box',undo.bounding_box(),flush=True)
 ur=undo.bounding_box();ux=ur["x"]+ur["width"]/2;uy=ur["y"]+ur["height"]/2
 assert rr['x']<=ux<=rr['x']+rr['width'] and ev('blockNavClick17>Date.now()')
 touch("touchStart",ux,uy);touch("touchEnd")
 wait(160) # observe the browser click without delaying the actual tap
 print('dispatch',ev("[events70,blockNavClick17-Date.now(),past.length,current().body.length]"))
 check('first touch after swipe undoes',ev("current().body===''"))
 redo=p.locator('.v12-toolbar [data-act=redo]').first;redo.tap(timeout=1500,force=True)
 check('redo works',ev("current().body!==''"))
 check('single native undo click',ev("events70.filter(e=>e[0]==='click'&&e[1]==='undo'&&e[5]===true).length===1"))
 # Two successive horizontal swipes, including a reversal, followed by a new tap.
 wait(120)
 for offsets in ([10,20,30,40],[10,20,8,-5,-25,-40]):
  touch('touchStart',x,y)
  for dx in offsets:touch('touchMove',x+dx,y)
  touch('touchEnd')
 ur=undo.bounding_box();ux=ur['x']+ur['width']/2;uy=ur['y']+ur['height']/2
 assert rr['x']<=ux<=rr['x']+rr['width'] and ev('blockNavClick17>Date.now()')
 touch('touchStart',ux,uy);touch('touchEnd');wait(120)
 check('reverse swipe then independent undo',ev("current().body===''&&events70.filter(e=>e[0]==='click'&&e[1]==='undo').length===2"))
 touch('touchStart',x,y);touch('touchMove',x-30,y);touch('touchCancel')
 check('cancel releases drag without redo',ev("!gesture17&&current().body===''&&!app.querySelector('.nav-grabbing')"))
 check('no page errors',not errors)
 (out/'gesture.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
 print('TOTAL',len(results),flush=True);b.close()
