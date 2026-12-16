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
 for mode in (True,False):
  for count in [80,300]:
   stats=ev("""([mode,count])=>{
    const e=sampleA6();preview=mode;
    const text=['ordinary **text**','21:20 test','【2025-05-07 11:20】','<img src=x> & \\u2028','### header','1. list','- item',''];
    const rows=Array.from({length:count},(_,i)=>text[i%text.length]);
    const spread=items=>Array.from({length:count+3},(_,i)=>({...items[0],id:'x'+i,line:i===count+1?null:i}));
    e.vitals=spread(e.vitals);e.usages=spread(e.usages);
    const ref=rows.map((t,i)=>rowHtml(e,t,i)).join('');
    const start=performance.now(),html=editorRows705(e,rows);
    return [ref===html,html.includes('timestamp32'),html.includes('editusage:x0'),html.length,performance.now()-start]
   }""",[mode,count])
   print(mode,count,stats)
   assert stats[0] and stats[2] and stats[1]==mode
 assert not errors,errors
 b.close()
