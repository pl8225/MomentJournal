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
 def screen(name):
  png=p.screenshot(clip=dict(x=0,y=0,width=361,height=90));(out/(name+'.png')).write_bytes(png)
  return ev("""async data=>{const im=new Image(); im.src='data:image/png;base64,'+data;await im.decode();const c=document.createElement('canvas');c.width=361;c.height=90;const ctx=c.getContext('2d');ctx.drawImage(im,0,0);return Array.from({length:42},(_,y)=>{const a=ctx.getImageData(0,y,361,1).data;let v=0;for(let x=0;x<a.length;x+=4)v+=a[x]+a[x+1]+a[x+2];return Math.round(v/1083*10)/10})}""",base64.b64encode(png).decode())
 ev("Object.assign(state.settings,{motion62:true,glass41:true,glassRenderB9:'prism',pageAnim32:true});applyTheme();applyInsetsA2({top:24,bottom:12})")
 for viewname in ['home','calendar','settings','detail']:
  ev("openSettings55('appearance','iconsA4')" if viewname=='detail' else "go('"+viewname+"')")
  wait(590)
  info=ev("""()=>[scrollY,document.body.className,app.className, getComputedStyle(app).paddingTop,[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.top<36&&r.bottom>=18&&r.width>=240}).map(e=>[e.tagName,e.className,e.getBoundingClientRect().top,getComputedStyle(e).backgroundColor,getComputedStyle(e,'::before').content]).slice(0,10)]""")
  print(viewname,info,flush=True)
  results[viewname]=screen(viewname);print(results[viewname][19:35])
 (out/'colors.json').write_text(json.dumps(results))
 assert all(results[v][:30]==results['home'][:30] for v in ['calendar','settings','detail'])
 for i in range(20):
  ev("""i=>{Object.assign(state.settings,{theme:i%2?'light':'dark',glass41:i%4<2,settingsMode56:['hybrid','directory','classic','overview'][i%4]});applyTheme();applyInsetsA2({top:i<10?24:36,bottom:12});go('settings')}""",i)
  wait(155)
  row=ev("""()=>{let n=app.querySelector('.settings-nav');return [parseFloat(getComputedStyle(app).paddingTop),n?.getBoundingClientRect().height,n?.classList.contains('stuck42')]}""")
  assert row[0]==(30 if i<10 else 42) and (row[1] or not row[2]),(i,row)
  ev("go('calendar')" if i%2 else "go('home')")
  wait(120)
 print('PASS top pixel equality; 20 cycles, dynamic inset, hidden navigation not stuck')
 assert not errors,errors
 b.close()
