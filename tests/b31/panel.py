"""Desktop A/B. Use B31 before panel optimization as a blocked control.
Run from repository root. A source-only build can set MJ_BEFORE_JS to a saved control."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from statistics import median
import json,os,re,subprocess
mock=Path('tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',Path('www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^"]+"></script>','',html)
before=Path(os.environ['MJ_BEFORE_JS']).read_text() if 'MJ_BEFORE_JS' in os.environ else subprocess.check_output(['git','show','68b0db6:www/js/app-alpha1.js']).decode()
data={'runs':[],'errors':[]}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'))
 data['engine']=b.version
 pages=[]
 for code in (before,Path('www/js/app-alpha1.js').read_text()):
  p=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1.5,is_mobile=True,has_touch=True,locale='zh-CN')
  p.on('pageerror',lambda err:data['errors'].append(str(err)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=code);pages.append(p)
 for i in range(9):
  variants={}
  for idx in ([0,1] if i%2==0 else [1,0]):
   p=pages[idx];p.bring_to_front();ev=p.evaluate
   ev(r"""i=>{const s=defaults().settings;if(i>=6){s.uiZoom=[80,100,140][i-6];s.formatDir43='down';s.formatFold47='expanded';s.language='en';if(i===7)s.formatMode44='inline';if(i===6)s.glass41=false}
   state=sanitize({entries:[{id:'a',date:day(),body:Array(36).fill('**沿河走了很久**').join('\n')}],settings:s,version:9});applyTheme();go('home');openEntry('a');selectActive34(0)}""",i)
   p.wait_for_timeout(490)
   r=ev("""async()=>{const t=performance.now();formatDialog27();const cost=performance.now()-t;const sleep=()=>new Promise(r=>setTimeout(r,620));await sleep();const a=app.querySelector('.inline-format29');
   const geo=()=>{const r=a.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).concat([getComputedStyle(a).visibility,a.querySelectorAll('[data-fmt27]').length,[...a.querySelectorAll('.active32')].map(x=>x.dataset.fmt27)])};
   let initial=geo();a.querySelector('.fmt-toggle47').click();await sleep();let expanded=geo();closeFormat29();return {cost,initial,expanded,closed:!app.querySelector('.inline-format29'),glass:state.settings.glassRenderB9,motion:motionEnabled62()}}""")
   variants[['before','after'][idx]]=r
  data['runs'].append(variants)
 for k in ['before','after']:
  data[k]=median(x[k]['cost'] for x in data['runs'][:6])
 data['different']=[i for i,x in enumerate(data['runs']) if any(x['before'][k]!=x['after'][k] for k in ['initial','expanded','closed'])]
 Path('evidence/b31/panel.json').write_text(json.dumps(data,indent=1))
 print(data['before'],data['after'],data['different'],data['errors'])
 assert not data['errors'] and not data['different']
 b.close()