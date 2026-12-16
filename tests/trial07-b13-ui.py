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
 ev("""()=>{window.events70=[];for(const k of ['pointerdown','pointerup','click','pointercancel','touchstart','touchend'])window.addEventListener(k,e=>events70.push([k,e.target.closest('[data-act]')?.dataset.act,e.isPrimary,e.detail,Math.round(performance.now())]),true)}""")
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
 check('single native undo click',ev("events70.filter(e=>e[0]==='click'&&e[1]==='undo'&&e[3]===1).length===1"))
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
 # Export while all protection preferences are set. Intercept only the native picker mock.
 ev("go('settings');openSettings55('about','perfT7B3');Object.assign(security21,{guard:true,encrypted:true,appLock39:true});window.MJAndroidNative={};window.sample67=null;exportNative260=(name,mime,content)=>{window.sample67={name,mime,content}}")
 wait(150)
 print('perf',ev("app.querySelector('[data-perf-action=export]')?.textContent"),flush=True)
 check('new labels',ev("app.querySelector('[data-perf-action=export]').textContent==='导出性能采样'&&groups55.find(x=>x.id==='perfT7B3').title==='性能采样'"))
 p.locator('[data-perf-action=export]').tap(force=True);wait(60)
 check('sampling export no password',ev("sample67?.name==='MomentJournal-Performance-V72.json'&&JSON.parse(sample67.content).versionCode===71&&!overlay.querySelector('#pass21')"))
 ev("window.sample67=null;window.gateCalled67=0;window.originalTransfer67=mj23Transfer;mj23Transfer=(...a)=>{gateCalled67++;return originalTransfer67(...a)};exportFile('ordinary.json','application/json','{}')");wait(50)
 check('ordinary JSON still gated',ev("sample67===null&&gateCalled67===1"));ev("mj23Transfer=originalTransfer67")
 ev("closeModal();Object.assign(security21,{guard:false,encrypted:false,appLock39:false});go('home');state.groups=Array.from({length:25},(_,i)=>'测试分组 '+i);renderHome();enhanceSelects()")
 wait(150)
 ev("{let sel=app.querySelector('#groupFilter');openSelect(sel,sel.parentElement.querySelector('.select-trigger'))}");wait(100)
 check('picker opened',ev("!!popup?.menu.querySelector('input[type=search]')"))
 p.screenshot(path=out/'picker-before.png');ev("popup.menu.querySelector('input').focus({preventScroll:true})")
 wait(80);ev("window.pickerDir67=popup.menu.dataset.anchorUpB5")
 # Simulate a reduced visual viewport; not an Android IME test.
 ev("window.originalViewport67=floatingViewport20;floatingViewport20=()=>({...originalViewport67(),height:370,bottom:370});positionSelectB5(true)")
 check('picker direction stays stable',ev("popup.menu.dataset.anchorUpB5===pickerDir67"))
 check('picker fits reduced viewport',ev("{const r=popup.menu.getBoundingClientRect(),l=popup.menu.querySelector('.select-list-trial06');r.bottom<=363&&r.top>=7&&l.clientHeight>=70}"))
 p.screenshot(path=out/'picker-reduced.png')
 ev("floatingViewport20=originalViewport67;positionSelectB5(true);closeSelect()")
 # Inspect theme icon UI with a mock native launcher; no system launcher claim.
 ev("window.iconCalls67=[];window.MJSecurityNative={...window.MJSecurityNative,launcherIcon:async()=>({icon:'original',followTheme:false}),setLauncherIcon:async a=>{iconCalls67.push(a);return a}};launcherState67.ready=false;go('settings');openSettings55('appearance','iconsA4');readLauncher67()")
 wait(160)
 check('18 icon options',ev("app.querySelectorAll('[data-icon-a4]').length===18"))
 check('follow defaults off',ev("launcherState67.ready&&!launcherState67.follow"))
 ev("setLauncher67('theme_ocean',false)");wait(50)
 check('manual icon chosen',ev("launcherState67.icon==='theme_ocean'&&!launcherState67.follow"))
 ev("setLauncher67('theme_ocean',true)");wait(60)
 ev("state.settings.themePreset='forest';applyTheme()");wait(500)
 check('theme follows opt-in',ev("launcherState67.icon==='theme_forest'&&launcherState67.follow"))
 ev("state.settings.themePreset='custom';applyTheme()");wait(500)
 check('DIY keeps selected icon',ev("launcherState67.icon==='theme_forest'"))
 p.screenshot(path=out/'theme-icons.png')
 # Mask geometry: the pseudo divider extends beyond the row border-box. A synthetic
 # cut isolates the actual CSS mask boundary (not a device scroll test).
 ev("go('home');openEntry('r0');current().body='Row one\\nRow two\\nRow three';preview=true;state.settings.rowDividerA3=true;state.settings.dividerAlphaA6=100;state.settings.dividerWidthA6=2;varsA3();varsA4();editor()")
 wait(150)
 print('divider geometry',ev("{const r=app.querySelector('.line-editor>.journal-line');r.setAttribute('data-row-fade-t3','');r.style.setProperty('--row-cut-t3','0px');let c=getComputedStyle(r),d=getComputedStyle(r,'::after');({clip:c.maskClip,size:c.maskSize,divider:d.bottom,content:d.content,rows:r.parentElement.children.length})}"),flush=True)
 check('divider mask extends past row',ev("{const r=app.querySelector('.line-editor>.journal-line'),c=getComputedStyle(r);c.maskClip==='no-clip'&&c.maskSize.includes('32px')&&getComputedStyle(r,'::after').content!=='none'&&parseFloat(getComputedStyle(r,'::after').bottom)<0}"))
 check('no page errors',not errors)
 (out/'results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2));b.close()
