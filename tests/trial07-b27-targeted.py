"""V81 targeted synthetic Chromium tests. No Android, no real personal data."""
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

 ev("state.settings.theme='dark';state.settings.themePreset='classic';applyTheme();openEntry('r0');current().body='16:47 test <span style=\"color:#df9abb\">1</span> **1** <mark>1</mark>';preview=true;editor();read75()")
 p.locator('#readerFind76').tap();p.locator('.reader-tools76 input').fill('1');wait(250)
 print('READER',ev("overlay.querySelector('.reader-body76').innerHTML"),flush=True)
 ck('four hits',"CSS.highlights.get('mj-reader76').size===1&&CSS.highlights.get('mj-reader77-all').size===3")
 ck('timestamp present',"!!overlay.querySelector('.reader-body76 .timestamp32')")
 ck('CSS highlight preserves timestamp and custom ink',"(()=>{const b=overlay.querySelector('.reader-body76'),els=[b.querySelector('.timestamp32'),b.querySelector('span[style*=color]'),b.querySelector('strong'),b.querySelector('mark')];return els.every(e=>e&&['mj-reader76','mj-reader77-all'].every(n=>getComputedStyle(e,'::highlight('+n+')').color===getComputedStyle(e).color))})()")
 for z in [70,100,140]:
  ev("z=>{state.settings.uiZoom=z;applyTheme()}",z);wait(80)
  g=ev("(()=>{const b=overlay.querySelector('.reader-tools76 .searchbox'),a=b.querySelector('input'),i=b.querySelector('svg'),c=b.querySelector('.clear58'),mid=e=>{const r=e.getBoundingClientRect();return r.top+r.height/2};return [mid(a)-mid(b),mid(i)-mid(b),mid(c)-mid(b),getComputedStyle(a).paddingTop,getComputedStyle(a).paddingBottom]})()")
  print('geometry',z,g,flush=True);assert max(abs(x) for x in g[:3])<1.5 and g[3]==g[4],g;checks.append('search center '+str(z))
 ev("window.H81=window.Highlight;window.Highlight=undefined");p.locator('.reader-tools76 input').fill('16');wait(250)
 ck('fallback original timestamp color',"(()=>{let m=overlay.querySelector('mark.reader-match77');return !!m&&getComputedStyle(m).color===getComputedStyle(m.parentElement).color&&!!m.closest('.timestamp32')})()")
 ev("window.Highlight=H81;closeModal();state.settings.uiZoom=100;state.settings.animations=false;applyTheme();current().body='**bold**';editor();selectActive34(0);formatDialog27();boldMenu78(app.querySelector('.inline-format29'))")
 ev("window.before81=state.settings.boldStrength78;window.stroke81=document.documentElement.style.getPropertyValue('--bold-stroke76');window.save81=save;window.calls81=0;save=function(...args){calls81++;return save81(...args)};let s=app.querySelector('#boldSlider78');for(let i=101;i<=176;i++){s.value=i;s.dispatchEvent(new Event('input',{bubbles:true}))}");wait(80)
 ck('drag no global updates',"state.settings.boldStrength78===before81&&calls81===0&&document.documentElement.style.getPropertyValue('--bold-stroke76')===stroke81&&app.querySelector('#boldValue78').textContent==='176%'")
 ev("app.querySelector('#boldSlider78').dispatchEvent(new Event('change',{bubbles:true}))")
 ck('release one save',"state.settings.boldStrength78===176&&calls81===1&&current().body==='**bold**'")
 ev("let s=app.querySelector('#boldSlider78');s.value=35;s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true}))");wait(60)
 ck('cancel restores preview',"app.querySelector('#boldSlider78').value==='176'&&state.settings.boldStrength78===176&&calls81===1")
 ev("app.querySelector('#boldReset78').click();save=save81;closeFormat29();go('settings')")
 for lang in ['zh-CN','zh-TW','en','ja']:
  ev("l=>{state.settings.language=l;detail55='';go('settings');openSettings55('about','changes78')}",lang);wait(100)
  ck('history '+lang,"(()=>{let d=[...app.querySelectorAll('.changes78>details')];return d.length===changelog81.length&&d[0].open&&d.slice(1).every(x=>!x.open)&&d[0].querySelector('li').textContent===changelog81[0][2][uiLocale()][0]})()")
 ck('history structure and translations',"changelog81.length===87&&new Set(changelog81.map(r=>r[0])).size===87&&changelog81.every(r=>Object.values(r[2]).every(x=>x.length===r[2].en.length&&x.length<=12))")
 print('ERRORS',errors,flush=True);assert not errors,errors;print('TOTAL',len(checks),flush=True);b.close()
