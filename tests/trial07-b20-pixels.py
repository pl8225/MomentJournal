from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
from io import BytesIO
import re,json,os
root=Path.cwd();mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},device_scale_factor=1,is_mobile=True,has_touch=True,locale='zh-CN');p.set_content(html);p.add_script_tag(content=mock+';window.lastAppearance=null;MJSecurityNative.appearance=async v=>{window.lastAppearance=v}');p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(200);p.evaluate(fixture);p.wait_for_timeout(200);p.evaluate("Object.assign(state.settings,{settingsMode56:'overview',settingsDetailStickyTrial06:true,customColors:{...paletteClassic,bg:'#143253',fg:'#abcfff'}});go('settings');openSettings55('appearance','theme')");p.wait_for_timeout(350)
 for theme in ['classic','midnight','ocean','forest','custom']:
  for glass in ['off','prism','performance']:
   result=p.evaluate('''([theme,glass])=>{Object.assign(state.settings,{themePreset:theme,theme:'dark',glass41:glass!=='off',glassRenderB9:glass==='off'?'prism':glass});applyTheme();syncSettingsDetailB4();window.scrollTo(0,0);return {bg:paletteFor(theme).bg,appearance:lastAppearance}}''',[theme,glass]);p.wait_for_timeout(160)
   for scroll in [0,260]:
    p.evaluate('(y)=>window.scrollTo(0,y)',scroll);p.wait_for_timeout(160);r=p.evaluate('''()=>{const d=app.querySelector('.settings-detail55:not([hidden])'),b=d.getBoundingClientRect(),c=getComputedStyle(d.querySelector('.sticky-paint74'));return {scroll:scrollY,header:[b.top,b.bottom],opacity:c.opacity,background:c.backgroundColor,top:c.top,body:getComputedStyle(document.body).backgroundImage,mode:app.querySelector('.settings-shell').dataset.mode56,appearance:lastAppearance}}''');im=Image.open(BytesIO(p.screenshot())).convert('RGB');expected=tuple(bytes.fromhex(result['bg'][1:]));y=max(0,round((r['header'][0]+r['header'][1])/2));pixels=[im.getpixel((x,y0)) for x,y0 in [(2,0),(2,10),(2,y),(358,y)]];print(theme,glass,scroll,expected,pixels,r['header'],r['mode'],r['opacity'],r['top'],flush=True)
    assert r['appearance']['background']==result['bg'] and (float(r['opacity'])==0 if scroll==0 else float(r['opacity'])==1 and all(px==expected for px in pixels)),(theme,glass,scroll,expected,pixels)
 print('PASS 30 actual rendered pixel cases (5 themes x 3 glass modes x 2 scroll positions)')
 b.close()
