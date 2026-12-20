"""V80 synthetic Chromium tests. No Android, no real personal data."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os, json
from PIL import Image
from io import BytesIO
root=Path.cwd()
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
errors=[];checks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout;wait(150);ev(fixture);wait(200)
 def ck(name,js):
  assert ev(js),name
  checks.append(name);print('PASS',name,flush=True)

 ck('version 80','MJ_BUILD_CODE===80')
 ck('defaults and invalid prefs',"prefs78({}).formatIconStyle79==='a'&&prefs78({readerMetaStyle79:'bad'}).readerMetaStyle79==='a'")
 # Compare actual DOM layout not merely dataset.
 for z in [70,100,140]:
  for mode in ['classic','compact','minimal']:
   ev("([z,m])=>{state.settings.uiZoom=z;state.settings.homeHeader56=m;detail55='';applyTheme();go('home')}",[z,mode]);wait(65)
   get="(()=>{const t=app.querySelector('.shell .top'),b=t.querySelector('.brand'),l=b.querySelector('.logo'),h=b.querySelector('h1'),d=b.querySelector('.header-date56'),e=b.querySelector('.eyebrow');return {font:getComputedStyle(h).fontSize,logo:getComputedStyle(l).display!=='none',date:d?.textContent||'',eyebrow:e?.textContent||'',title:h.textContent}})()"
   reference=ev(get)
   for route in ['calendar','settings']:
    ev("r=>{detail55='';go(r)}",route);wait(65)
    actual=ev(get)
    assert actual==reference,(z,mode,route,reference,actual)
    ck('same real header '+str(z)+' '+mode+' '+route,"document.documentElement.scrollWidth<=innerWidth+2")
 for mode in ['hybrid','overview','directory','classic']:
  ev("m=>{detail55='';state.settings.settingsMode56=m;state.settings.homeHeader56='compact';state.settings.uiZoom=100;applyTheme();go('settings');openSettings55('about','about')}",mode);wait(100)
  ck('about detail hides root '+mode,"(()=>{let s=app.querySelector('.settings-shell');return [...s.querySelectorAll(':scope>.top,:scope>h2,:scope>.settings-search38')].every(n=>!n.getClientRects().length)&&!!s.querySelector('.settings-detail55')?.getClientRects().length})()")
  ev("app.querySelector('[data-act=mj22changelog]').click()");wait(100)
  ck('log detail '+mode,"detail55==='changes78'&&app.querySelector('.changes78 details[open] strong').textContent==='V80'&&!app.querySelector('.current78')&&!app.querySelector('.settings-search38').getClientRects().length")
  ck('single arrow '+mode,"(()=>{let s=app.querySelector('.changes78 summary');return s.querySelectorAll('svg').length===1&&getComputedStyle(s,'::before').display==='none'&&getComputedStyle(s.querySelector('svg')).transform==='matrix(0, 1, -1, 0, 0, 0)'})()")
  ev("app.querySelector('.changes78 summary').click()");wait(800)
  ck('arrow right collapsed '+mode,"getComputedStyle(app.querySelector('.changes78 summary svg')).transform==='matrix(1, 0, 0, 1, 0, 0)'")
  ev("returnSettingsLevel55()");wait(100);ck('log returns about '+mode,"detail55==='about'")
  ev("detail55='';go('settings');renderSettings()");wait(60)
  ck('root restores search '+mode,"!!app.querySelector('.settings-search38').getClientRects().length")
 # actual setting rows and options, lazy/full modes
 for mode in ['hybrid','classic']:
  for group,key in [('format','formatIconStyle79'),('editing','readerMetaStyle79')]:
   ev("([m,g])=>{detail55='';state.settings.settingsMode56=m;go('settings');openSettings55('editor',g)}",[mode,group]);wait(100)
   ck('setting registered '+mode+' '+key,"!!app.querySelector('[data-pref49="+key+"]')&&app.querySelector('[data-pref49="+key+"]').options.length===3")
   ev("k=>{const s=app.querySelector('[data-pref49='+k+']');s.value='b';s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))}",key)
   ck('setting change '+mode+' '+key,"state.settings."+key+"==='b'")
 ev("openEntry('r0');current().body='**bold**';preview=true;editor();selectActive34(0);formatDialog27()");wait(180)
 for style in ['a','b','c']:
  ev("s=>{state.settings.formatIconStyle79=s;applyFormatIcons79(app.querySelector('.inline-format29'))}",style)
  ck('format icons '+style,"app.querySelector('[data-fmt27=bold]').dataset.icon79==='"+style+"'&&!!app.querySelector('[data-fmt27=bold]')")
  if style=='a':ck('svg format icons',"!!app.querySelector('[data-fmt27=bold] svg')&&!!app.querySelector('[data-fmt27=indent] svg')")
 ev("window.b25Body=current().body;app.querySelector('[data-fmt27=bold]').dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true}))");wait(100)
 ck('inline bold only',"!!app.querySelector('.inline-format29 #boldSlider78')&&!overlay.querySelector('#boldSlider78')&&current().body===b25Body")
 ev("let b=app.querySelector('#boldSlider78');b.value=175;b.dispatchEvent(new Event('input',{bubbles:true}));b.dispatchEvent(new Event('change',{bubbles:true}))")
 ck('strength saved no body mutation',"state.settings.boldStrength78===175&&current().body===b25Body&&parseFloat(document.documentElement.style.getPropertyValue('--bold-stroke76'))>0")
 ev("app.querySelector('#boldReset78').click()");ck('strength reset',"state.settings.boldStrength78===100")
 for z in [70,100,140]:
  ev("z=>{state.settings.uiZoom=z;applyTheme();placeFormat44()}",z);wait(90)
  ck('bold geometry '+str(z),"(()=>{let b=app.querySelector('.bold-menu78'),h=b.querySelector('.bold-head79'),s=b.querySelector('input'),r=b.getBoundingClientRect();return b.scrollWidth<=b.clientWidth+2&&s.getBoundingClientRect().left>=r.left&&s.getBoundingClientRect().right<=r.right+2&&h.getBoundingClientRect().height<100})()")
 ev("openHighlightPaletteB2(app.querySelector('.inline-format29'))");ck('highlight closes bold',"!app.querySelector('.bold-menu78')&&!!app.querySelector('.highlight-palette-b2')")
 ev("boldMenu78(app.querySelector('.inline-format29'))");ck('bold closes highlight',"!!app.querySelector('.bold-menu78')&&!app.querySelector('.highlight-palette-b2')")
 ev("closeFormat29();state.settings.uiZoom=100;applyTheme();current().body='1161 test 1161\\n11\\n1';current().group='Group';current().substances=Array.from({length:30},(_,i)=>({id:'s'+i,name:i===3?'LongName'.repeat(15):'Item '+i,form:''}));editor()")
 for width in [320,361,480]:
  p.set_viewport_size({'width':width,'height':754})
  for style in ['a','b','c']:
   ev("s=>{state.settings.readerMetaStyle79=s;read75()}",style);wait(60)
   ck('metadata 30 '+str(width)+' '+style,"(()=>{let m=overlay.querySelector('.reader-meta-flow79'),r=m.getBoundingClientRect(),chips=[...m.querySelectorAll('.chip')];return chips.length===30&&chips.every(e=>e.getBoundingClientRect().right<=r.right+2&&e.scrollWidth<=e.clientWidth+2)&&m.scrollWidth<=m.clientWidth+2})()")
   ev('closeModal()')
 p.set_viewport_size({'width':361,'height':754});ev("read75();overlay.querySelector('#readerFind76').click()")
 p.locator('.reader-tools76 input').fill('1');wait(220)
 ck('initial search',"CSS.highlights.get('mj-reader76').size===1&&CSS.highlights.get('mj-reader77-all').size===8")
 ev("window.oldActive79=CSS.highlights.get('mj-reader76');window.oldNormal79=CSS.highlights.get('mj-reader77-all')")
 p.locator('.reader-tools76 input').fill('11');wait(40)
 ck('old highlights stay during debounce',"CSS.highlights.get('mj-reader76')===oldActive79&&CSS.highlights.get('mj-reader77-all')===oldNormal79")
 wait(200);ck('new highlights replaced',"CSS.highlights.get('mj-reader76')!==oldActive79&&CSS.highlights.get('mj-reader76').size===1")
 p.locator('.reader-tools76 input').fill('1161');wait(220)
 ck('latest input count',"overlay.querySelector('.reader-tools76 small').textContent==='1 / 2'")
 for theme in ['dark','light']:
  ev("t=>{state.settings.theme=t;state.settings.themePreset='custom';state.settings.customColors={...paletteFor('classic',t),accent:'#d76e9d'};applyTheme()}",theme)
  ck('soft DIY '+theme,"(()=>{let s=document.documentElement.style,p=paletteFor('custom');return s.getPropertyValue('--reader-find-active79')===blend(p.bg,p.accent,.60)&&s.getPropertyValue('--reader-find-soft77')===blend(p.bg,p.accent,.25)})()")
 ev('closeModal()');ck('cleanup',"!CSS.highlights.has('mj-reader76')&&!CSS.highlights.has('mj-reader77-all')")
 print('ERRORS',errors,flush=True);assert not errors,errors
 print('TOTAL',len(checks),flush=True);b.close()
