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
 import itertools
 ev("go('settings')")
 for lang,theme,zoom in itertools.product(['zh-CN','zh-TW','en','ja'],['light','dark'],[70,100,140]):
  ev("""([language,theme,uiZoom])=>{Object.assign(state.settings,{language,theme,uiZoom});applyTheme();renderSettings()}""",[lang,theme,zoom])
  wait(90)
  counts=ev("""()=>{let total=0,missing=[],overflow=0;
  for(const sec of new Set(settingsIndex63.map(r=>r[0]))){
   openSettings55(sec,'');
   const icons=Array.from(app.querySelectorAll('#settings-'+sec+' .settings-list55 button>.group-icon55 svg'));
   const n=settingsIndex63.filter(r=>r[0]===sec).length;
   if(n!==icons.length)missing.push([sec,n,icons.length]);
   for(const icon of icons){
    const r=icon.getBoundingClientRect(),b=icon.closest('button').getBoundingClientRect();
    if(r.width<=0||r.height<=0||r.left<b.left-1||r.right>b.right+1)overflow++;
    total++;
   }
  }
  return {total,missing,overflow,language:uiLocale(),zoom:state.settings.uiZoom}
  }""")
  results[str((lang,theme,zoom))]=counts
  print(lang,theme,zoom,counts,flush=True)
 (out/'icons.json').write_text(json.dumps(results,indent=2))
 assert not errors,errors
 assert all(x['total']==58 and not x['missing'] and not x['overflow'] for x in results.values())
 b.close()
