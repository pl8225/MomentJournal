"""Visual diagnostic only: compare existing glass to a body-only no-frost preview.
Does not edit production CSS or establish Android performance/correctness.
"""
import json,os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops
root=Path(__file__).resolve().parents[1];out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
source=(root/'tests/trial06-b7-shield.py').read_text();fixture=source.split("fixture='''",1)[1].split("'''",1)[0].replace('\\n','\n')
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 h=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I);h=re.sub(r'<script src="js/[^\"]+"></script>','',h);p.set_content(h);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(150)
 for theme in ['classic','paper']:
  p.evaluate(fixture,dict(glass=True,cap=True,context=False,zoom=100,layout='independent',toolbar='sticky-smart',mode='rich',rows=80));p.evaluate('t=>{state.settings.themePreset=t;state.settings.glassBlur41=16;state.settings.glassOpacity41=82;applyTheme();scrollTo(0,900)}',theme);p.wait_for_timeout(140)
  def css():return p.evaluate('''()=>{let sh=app.querySelector('.editor-shell'),body=sh.querySelector('.line-editor'),d=sh.querySelector('.dock46:not(.bottom46)'),r=body.getBoundingClientRect();return {body:getComputedStyle(body).backdropFilter,toolbar:getComputedStyle(d).backdropFilter,bg:getComputedStyle(body).backgroundColor,y:scrollY,width:r.width,height:r.height}}''')
  a=css();p.screenshot(path=str(out/f'{theme}-original.png'));st=p.add_style_tag(content=':root[data-glass41=on] #app .editor-shell>.line-editor {backdrop-filter:none!important;-webkit-backdrop-filter:none!important}');p.wait_for_timeout(120);c=css();p.screenshot(path=str(out/f'{theme}-body-no-frost.png'));st.evaluate('e=>e.remove()');p.wait_for_timeout(40)
  assert c['body']=='none' and a['toolbar']==c['toolbar'] and a['bg']==c['bg'] and a['y']==c['y'],(a,c)
  results.append(dict(theme=theme,original=a,experimental=c))
 b.close()
assert not errors,errors
(out/'preview-results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2));print(json.dumps(results,ensure_ascii=False,indent=2))
