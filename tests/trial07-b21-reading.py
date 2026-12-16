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
 ev("""()=>{let e=state.entries.find(x=>x.id==='r0');e.body=Array.from({length:180},(_,i)=>i===10?'# Early':i===110?'## Later':i===115?'**alpha**':i===140?'alpha plus alpha':'line '+i).join(String.fromCharCode(10));query='alpha';renderHome();window.raw75=e.body}""")
 for mode in ['rich','markdown']:
  ev("m=>{state.settings.defaultEditorMode=m;query='alpha';openEntry('r0',app.querySelector('[data-open=r0]'))}",mode)
  wait(520)
  ck('first '+mode,"!!field75(115)?.closest('.found75')&&app.querySelector('.matches75 small').textContent==='1 / 3'&&scrollY>0")
  ev("app.querySelector('.matches75 button:nth-of-type(2)').click()")
  ck('next '+mode,"!!field75(140)?.closest('.found75')&&current().body===raw75")
  ev("actions('more')");wait(220)
  ck('menu '+mode,"!!overlay.querySelector('[data-act=toc75]')")
  ev("overlay.querySelector('[data-act=toc75]').click()");wait(120)
  ck('toc '+mode,"overlay.querySelectorAll('.toc75').length===2&&!!overlay.querySelector('.toc75[aria-current=true]')")
  ev("overlay.querySelector('.toc75').click()");wait(150)
  ck('jump '+mode,"Math.abs(field75(10).getBoundingClientRect().top-innerHeight/2)<180&&!app.querySelector('.matches75')&&current().body===raw75")
  ev("returnFromCardB10()");wait(440)
  ck('return '+mode,"view==='home'&&query==='alpha'")
 ck('hide empty contents',"headings75({body:'no heading'}).length===0")
 assert not errors,errors
 b.close()
