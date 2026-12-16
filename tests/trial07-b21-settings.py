"""Synthetic browser regression for B21; never uses a real device or real user records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os, json, sys
root=Path.cwd()
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
errors=[];checks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout;wait(200);ev(fixture);wait(200)
 def ck(name,js):
  assert ev(js),name
  checks.append(name);print('PASS',name,flush=True)
 import json
 old=json.loads(Path('evidence/b21/settings-74.json').read_text('utf8'))
 new=json.loads(Path('evidence/b21/settings-75.json').read_text('utf8'))
 assert all(new['defaults'].get(k)==v for k,v in old['defaults'].items())
 assert {g['id'] for g in new['groups']} >= {g['id'] for g in old['groups']}
 assert all(ev("([k,v])=>JSON.stringify(sanitize({version:9,entries:[],settings:{[k]:v}}).settings[k])===JSON.stringify(v)",[k,v]) for k,v in old['defaults'].items())
 print('PASS historical default fields',len(old['defaults']))
 for ix,mode in enumerate(['overview','hybrid','directory','classic']):
  ev("""([mode,lang,z,g])=>{state.settings.settingsMode56=mode;state.settings.language=lang;state.settings.uiZoom=z;state.settings.glass41=g;applyTheme();go('settings');}""",[mode,['zh-CN','zh-TW','ja','en'][ix],[100,85,115,130][ix],ix%2==0])
  wait(300)
  ck(mode+' route table',"categoriesA4.length===8&&groups55.every(g=>routes75.get(g.id)===g.sec)")
  ev("field55.value='blur';field55.dispatchEvent(new Event('input',{bubbles:true}))")
  wait(300)
  ck(mode+' control search',"!!results55.querySelector('.settings-hit38 small')&&results55.querySelector('.settings-hit38 small').textContent.includes(' / ')")
  ev("results55.querySelector('button').click()");wait(120)
  ck(mode+' hit', "detail55==='glass'&&settingsAnchor==='appearance'&&!!app.querySelector('.setting-found38')")
  ev("returnSettingsLevel55()")
  ck(mode+' return',"field55.value==='blur'&&!results55.hidden")
  ev("field55.value='';search55();openSettings55('stamps','calendar')")
  ck(mode+' moved calendar',"settingsAnchor==='home'&&detail55==='calendar'&&!!groups55.find(g=>g.id===detail55).p.getClientRects().length")
  ev("go('home')");wait(150)
 ev("Object.assign(state.settings,{settingsMode56:'overview',language:'zh-CN',uiZoom:100,settingsDetailStickyTrial06:true});applyTheme();go('settings');openSettings55('editor','rowlayoutA3');scrollTo(0,0)")
 wait(400)
 print('advanced',ev("groups55.find(g=>g.id==='rowlayoutA3').adv.length"))
 ev("field55.value='gripGapA6';search55();results55.querySelector('button').click()");wait(200)
 ck('auto-open advanced',"advanced55.has('rowlayoutA3')&&app.querySelector('.setting-found38')?.getClientRects().length>0")
 ev("openSettings55('appearance','iconsA4');scrollTo(0,0)");wait(420)
 op="Number(getComputedStyle(back55.querySelector('.sticky-paint74')).opacity)"
 a=ev(op);ev("scrollTo(0,800)");wait(240);z=ev(op);print('paint',a,z)
 assert a==0 and z==1
 ev("window.c75=confirmInline68('x','y',true);true");wait(340)
 ck('centered only by opt-in',"getComputedStyle(overlay.querySelector('.confirm-back68')).alignItems==='center'")
 ev("confirmActive68.cancel()")
 assert not errors,errors
 b.close()
