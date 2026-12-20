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
 import base64
 raw=(root/'native/alpha4-ui.js').read_text('utf8')
 prev=next(l for l in raw.splitlines() if l.startswith(':root[data-glass41=on]::before{')).split('z-index:-1;',1)[1]
 override=':root[data-glass41=on]::before{content:none!important}:root[data-glass41=on] body{'+prev.replace('attachment:scroll','attachment:fixed')
 def shot():return base64.b64encode(p.screenshot()).decode()
 for theme,zoom,mode in [('light',100,'prism'),('dark',100,'prism'),('dark',140,'balanced'),('light',70,'performance')]:
  ev(f"Object.assign(state.settings,{{theme:'{theme}',uiZoom:{zoom},glassRenderB9:'{mode}',glass41:true}});applyTheme();go('home');scrollTo(0,120)")
  wait(650);before=p.add_style_tag(content=override)
  wait(250);a=shot();before.evaluate('el=>el.remove()');wait(250);d=shot()
  values=ev("""async imgs=>{let all=[];for(const data of imgs){let im=new Image;im.src='data:image/png;base64,'+data;await im.decode();let c=document.createElement('canvas');c.width=361;c.height=754;let ctx=c.getContext('2d');ctx.drawImage(im,0,0);all.push(ctx.getImageData(0,0,361,754).data)}
  let total=0,large=0,max=0;for(let i=0;i<all[0].length;i++){let diff=Math.abs(all[0][i]-all[1][i]);total+=diff;if(diff>3)large++;max=Math.max(max,diff)}
  return [total/all[0].length,large/all[0].length,max]}""",[a,d])
  print(theme,zoom,mode,values,flush=True)
 assert not errors,errors
 b.close()
