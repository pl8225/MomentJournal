"""Synthetic native bridge tests; no real device, no personal records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,re,sys
root=Path.cwd();web=Path(os.getenv('MJ_WEB','www'));out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
results={};errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'));p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 wait(150);ev(fixture);wait(220)
 ev("state.groups=Array.from({length:25},(_,i)=>'测试分组 '+i);state.settings.motion62=true;applyTheme();renderHome();enhanceSelects()")
 wait(280)
 ev("""()=>{let s=app.querySelector('#groupFilter');openSelect(s,s.parentElement.querySelector('.select-trigger'));
 window.picker705=popup.menu;window.edit705=picker705.querySelector('input');
 window.real705=floatingViewport20;window.bottom705=754;
 floatingViewport20=()=>({...real705(),height:bottom705,bottom:bottom705});
 window.geom705=()=>{let r=picker705.getBoundingClientRect();return [r.top,r.bottom,r.height,edit705.getBoundingClientRect().top,scrollY,picker705.dataset.anchorUpB5,document.activeElement===edit705,picker705.getAnimations().length]}
 }""")
 p.wait_for_function("picker705.getAnimations().length===0",timeout=3000)
 ev("window.edits72=[];new MutationObserver(q=>edits72.push(...q.map(e=>e.attributeName))).observe(picker705,{attributes:true,attributeFilter:['style','data-anchor-up-b5']})")
 before=ev('geom705()');print('before',before)
 p.locator('.select-pop input[type=search]').tap()
 initial=ev('geom705()')
 print("tap",initial)
 assert initial[6] and abs(initial[3]-before[3])<=1 and abs(initial[0]-before[0])<=1
 hidden=ev("document.documentElement.hasAttribute('data-select-edit-b5')")
 wait(720)
 print('unresized focus chrome hidden',hidden,ev("document.documentElement.hasAttribute('data-select-edit-b5')"))
 ev("bottom705=680;positionSelectB5(true)")
 assert ev("edits72.length===0"),ev("edits72")
 samples=[]
 for h in [680,570,480,435,405,392,355,325,351,405,430,515,754]:
  previous=ev('geom705()');interim=ev('h=>{bottom705=h;positionSelectB5(false);return geom705()}',h)
  assert interim[:6]==previous[:6], (previous,interim)
  t=ev('()=>{positionSelectB5(true);return geom705()}')
  samples.append(t);print(h,t)
  assert t[1]<=h-7 and t[5]==initial[5] and t[4]==initial[4] and t[6] and ev('popup.menu===picker705')
 ev("bottom705=754;positionSelectB5(true)")
 wait(140)
 (out/'stream.json').write_text(json.dumps([initial]+samples))
 assert all(abs(t[3]-initial[3])<=1 for t in samples if t[1]-initial[0]>=116 and initial[5]=='false')
 assert not hidden
 ev("window.size705=searchGeometryB6;searchGeometryB6=()=>({w:361,h:338});searchChromeB6()")
 assert ev("document.documentElement.hasAttribute('data-select-edit-b5')")
 ev("searchGeometryB6=size705;searchChromeB6()");wait(270)
 assert not ev("document.documentElement.hasAttribute('data-select-edit-b5')")
 assert not errors,errors
 b.close()
