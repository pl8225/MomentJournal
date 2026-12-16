"""V86 user-facing checks on a desktop Chromium mobile viewport, mock native bridge only."""
import sys,json,os
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'b31'))
from browser85 import *
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p,e=boot(b)
 wait=p.wait_for_timeout
 def ck(name,expr):
  assert not errors,errors
  assert e(expr),name
  passed.append(name);print('PASS',name,flush=True)
 ck('version and recommended settings',"MJ_BUILD_CODE===86&&Object.keys(recommended85).length===26&&state.settings.glass41&&motionEnabled62()")
 ck('no official templates injected on new install',"state.templates.length===1&&state.templates[0].id==='blank'")
 e("state.templates.push({id:'legacy86',name:'Personal',body:'DO NOT INSERT'});state.groups=['g'];state.settings.groupDefault75='g:g';state.settings.groupTemplates75=[['g','legacy86']];save();go('home')")
 e("app.querySelector('[data-act=new]').click()")
 ck('home direct blank editor',"view==='editor'&&current().body==='\\n\\n'&&current().group==='g'&&!overlay.querySelector('.modal')")
 ck('no template toolbar',"!app.querySelector('.v12-toolbar [data-act=template]')&&!state.settings.toolOrder.includes('template')")
 ck('legacy template preserved',"state.templates.some(t=>t.id==='legacy86'&&t.body==='DO NOT INSERT')&&state.settings.groupTemplates75[0][1]==='legacy86'")
 e("go('calendar');selectedDate='2026-12-10';newDialog(selectedDate)")
 ck('calendar keeps date',"view==='editor'&&current().date==='2026-12-10'&&!current().body.trim()")
 e("go('home');widgetAt75=Date.now();checkWidget75()")
 ck('widget direct blank editor',"view==='editor'&&!current().body.trim()&&!widgetAt75")
 e("go('settings');state.settings.settingsMode56='hybrid';renderSettings()")
 ck('no lazy template route',"!groups55.some(g=>g.id==='templates')&&!settingsIndex63.some(x=>x[1]==='templates')")
 e("openSettings55('editor','basics')")
 ck('no default template control',"!app.textContent.includes('分组默认模板')")
 e("hydrateSettings63()")
 ck('no full template route',"!groups55.some(g=>g.id==='templates')&&!app.querySelector('[data-act=templates]')&&!app.querySelector('[data-tool=template]')")
 e("state.settings.settingsMode56='hybrid';state.settings.setNav43='cards';detail55='';renderSettings();openSettings55('appearance','');")
 wait(600)
 print('nav initial',e("[nav55.scrollWidth,nav55.clientWidth,nav55.getBoundingClientRect().toJSON(),getComputedStyle(nav55).touchAction]"),flush=True)
 def fling(sel):
  r=e(f"(()=>{{let n=document.querySelector('{sel}'),r=n.getBoundingClientRect();n.scrollLeft=0;return {{x:r.right-22,y:r.top+r.height/2,w:r.width,max:n.scrollWidth-n.clientWidth}}}})()")
  assert r['max']>90,r
  client=p.context.new_cdp_session(p); x=r['x'];y=r['y'];client.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
  for i in range(1,6):
   client.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x-18*i,'y':y}]});wait(12)
  client.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});v=e(f"document.querySelector('{sel}').scrollLeft");wait(125);v2=e(f"document.querySelector('{sel}').scrollLeft");print('FLING',sel,v,v2,r['max'],flush=True);return v,v2,r['max']
 x,y,m=fling('.settings-nav');assert y>x+2,(x,y,m);passed.append('native nav touch inertia');print('PASS native nav touch inertia',flush=True)
 wait(1000)
 # Select visible category, inspect in-flight layer and retarget it.
 e("nav55.scrollLeft=0;openSettings55('appearance','')");wait(500)
 e("openSettings55('editor','')");wait(60)
 ck('animated selection layer',"!!nav55.querySelector('.nav-indicator56[data-motion65]')&&navAnim56?.playState==='running'")
 print('motion frame',e("[nav55.querySelector('.nav-indicator56').getBoundingClientRect().left,nav55.querySelector('.on').getBoundingClientRect().left]"),flush=True)
 e("openSettings55('home','')");wait(50)
 ck('one indicator after interruption',"nav55.querySelectorAll('.nav-indicator56').length===1")
 wait(650);ck('indicator cleanup and selection',"!nav55.querySelector('.nav-indicator56')&&!nav55.classList.contains('moving65')&&nav55.querySelector('.on').dataset.sectionNav===settingsAnchor")
 e("state.settings.animations=false;applyTheme();openSettings55('editor','')");wait(50)
 ck('disabled animation immediate selection',"!nav55.querySelector('.nav-indicator56')&&nav55.querySelector('.on').dataset.sectionNav==='editor'")
 e("go('home');newDialog();state.settings.animations=true;applyTheme();editor()")
 wait(400)
 print('bar initial',e("(()=>{let n=app.querySelector('.v12-toolbar');return [n.scrollWidth,n.clientWidth,n.getBoundingClientRect().toJSON(),getComputedStyle(n).touchAction]})()"),flush=True)
 x,y,m=fling('.v12-toolbar');assert y>x+2,(x,y,m);passed.append('editor toolbar touch inertia');print('PASS editor toolbar touch inertia',flush=True)
 wait(900)
 ck('no active gesture after coast',"!gesture17&&!railMomentum86")
 print('TOTAL',len(passed),flush=True)
 (Path('evidence/b32')/'ui.json').write_text(json.dumps(passed,ensure_ascii=False,indent=2));b.close()
