"""Chromium app with actual FastDOM and absent Motion/TanStack; test CSS experiment and fallback."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parents[2];out=Path(sys.argv[1]);results=[]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0];fixture=(root/'tests/108/list-fixture.js').read_text()
html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));js=(root/'www/js/app-alpha1.js').read_text()
def record(case,detail=None):
 results.append({'case':case,'detail':detail});out.write_text(json.dumps(results,ensure_ascii=False,indent=2));print('PASS',case,detail,flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/cq107/fastdom.js').read_text());p.add_script_tag(content=js);p.wait_for_timeout(250);ev=p.evaluate;wait=p.wait_for_timeout
 assert ev('MJCQ108.status().glassAvailable');assert not ev('MJCQ108.status().virtualAvailable');assert not ev('MJCQ108.status().glass');record('offline boot defaults and missing vendor')
 assert ev(fixture)=={'count':300,'invalid':0};wait(400)
 assert ev('!!virtualActive98'); assert ev('virtualActive98.logical')==300
 def material():return ev('''()=>{const el=recordList95().querySelector('.entry'),s=getComputedStyle(el),r=el.getBoundingClientRect();return {filter:s.backdropFilter,blur:s.getPropertyValue('--glass-frost45'),rect:[r.x,r.y,r.width,r.height],background:s.backgroundColor}}''')
 original=material();ev("MJCQ108.setMode('glass',true)");wait(120);light=material();ev("MJCQ108.setMode('glass',false)");wait(120);restored=material();assert original==restored,(original,restored);assert original['rect']==light['rect'] and original['background']==light['background'];assert original['filter']!=light['filter'] and 'blur' in light['filter'],(original,light);record('actual card CSS A/B and geometry parity',{'original':original,'light':light})
 ev("MJCQ108.setMode('glass',true);state.settings.glassRenderB9='prism';applyTheme()");wait(100);assert material()['filter']=='none';record('prism does not accidentally re-enable card blur')
 ev("state.settings.glass41=false;applyTheme()");wait(100);assert material()['filter']=='none';record('glass-off remains off')
 for frac in [.1,.6,.95,.25,0]:
  ev('f=>scrollTo(0,(document.scrollingElement.scrollHeight-innerHeight)*f)',frac);wait(200);assert ev('!!virtualActive98&&virtualActive98.nodes.size<80');assert ev('''()=>[...recordList95().querySelectorAll('[data-virtual-row98]')].some(n=>{const r=n.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight})'''),frac
 record('300 row scroll fallback retains visible cards')
 ev("go('settings');openSettings55('about','perfT7B3')");wait(200);p.locator('.perf-advanced89 summary').filter(visible=True).click();assert p.locator('[data-p885="cq108-virtual"]').filter(visible=True).is_disabled();glass=p.locator('[data-p885="cq108-glass"]').filter(visible=True);glass.click();assert not ev('MJCQ108.status().glass');glass.click();assert ev('MJCQ108.status().glass');record('experiment panel fallback and independent toggle');assert not errors,errors;b.close()
