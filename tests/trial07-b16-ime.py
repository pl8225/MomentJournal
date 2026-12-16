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
 ev("state.groups=Array.from({length:25},(_,i)=>'测试分组 '+i);renderHome();enhanceSelects()")
 wait(220)
 ev("""()=>{const sel=app.querySelector('#groupFilter'),trigger=sel.parentElement.querySelector('.select-trigger');
 Object.assign(trigger.style,{position:'fixed',top:'560px',left:'24px'});openSelect(sel,trigger);
 window.vp70=floatingViewport20;window.height70=754;
 floatingViewport20=()=>({...vp70(),height:height70,bottom:height70});
 window.sample70=()=>{const m=popup.menu,r=m.getBoundingClientRect();return [r.top,r.bottom,r.height,m.dataset.anchorUpB5,m.querySelector('.select-list-trial06').clientHeight,window.scrollY]}
 }""")
 wait(300)
 ev("window.input70=popup.menu.querySelector('input');input70.focus({preventScroll:true});height70=370;positionSelectB5(true)")
 wait(120)
 first=ev("sample70()")
 ev("input70.value='不存在';input70.dispatchEvent(new InputEvent('input',{bubbles:true}));positionSelectB5(true)")
 wait(60)
 empty=ev('sample70()')
 print('reduced viewport, full and empty',first,empty)
 assert first[1]<=363 and first[4]>=70 and first[3]=='true'
 assert abs(first[0]-empty[0])<1 and first[5]==empty[5]
 ev("popup.menu.querySelector('.select-search-trial06 button').click()")
 for height in [355,340,372,580,754]:
  ev("height70="+str(height)+";positionSelectB5(true)")
  row=ev('sample70()')
  assert row[0]>=7 and row[1]<=height-7 and row[3]==first[3] and row[5]==first[5],row
 assert ev("input70.value===''&&popup.menu.querySelector('.select-list-trial06').scrollHeight>280")
 assert not errors,errors
 print('PASS synthetic geometry only. No physical IME.')
 b.close()
