"""Inject a stale clip update; does NOT reproduce a physical WebView failure.
Usage: python tests/trial06-b7-shield-stale.py BASE_WWW CANDIDATE_WWW OUTPUT
"""
import json, os, re, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base,new,out=map(Path,sys.argv[1:4]);out.mkdir(parents=True,exist_ok=True)
source=(root/'tests/trial06-b7-shield.py').read_text()
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=source.split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for label,w in [('phase2',base),('shield',new)]:
  p=browser.new_page(viewport={'width':393,'height':852},device_scale_factor=1,is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));h=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(w/'index.html').read_text(),flags=re.I);h=re.sub(r'<script src="js/[^\"]+"></script>','',h);p.set_content(h);p.add_script_tag(content=mock);p.add_script_tag(content=(w/'js/app-alpha1.js').read_text());p.wait_for_timeout(100)
  for zoom in [100,120]:
   for cap in [False,True]:
    p.evaluate(fixture,dict(glass=False,cap=cap,context=False,zoom=zoom,layout='independent',toolbar='sticky-smart',mode='rich',rows=100));p.wait_for_timeout(80);p.evaluate('scrollTo(0,1500)');p.wait_for_timeout(100)
    # Freeze ONLY body paint, not the real sticky geometry, for an artificial reversed scroll.
    p.evaluate('window.savedPainterB7=paintEditorClip;paintEditorClip=function(){};scrollTo(0,1150)');p.wait_for_timeout(100)
    info=p.evaluate('''()=>{let sh=app.querySelector('.editor-shell'),b=sh.querySelector('.line-editor'),d=sh.querySelector('.dock46'),c=b.querySelector('.body-cap51.pinned51'),edge=Math.max(d.getBoundingClientRect().bottom,c?.getBoundingClientRect().top||0),br=b.getBoundingClientRect(),y=edge+36,x=br.left+10;return {edge,y,x,scrollY,bodyTop:br.top,clip:getComputedStyle(b).clipPath,shield:sh.querySelector('.body-shield-b7:not([hidden])')?.getBoundingClientRect().bottom||null,hit:b.contains(document.elementFromPoint(br.left+br.width/2,y)),bodyUnchanged:originalB7===current().body}}''')
    shot=out/f'{label}-stale-z{zoom}-cap{int(cap)}.png';p.screenshot(path=str(shot));im=Image.open(shot).convert('RGB');info['pixel']=list(im.getpixel((round(info['x']),round(info['y']))));info['bgPixel']=list(im.getpixel((3,round(info['y']))));info.update(version=label,zoom=zoom,cap=cap);results.append(info)
    assert info['bodyUnchanged'];assert info['hit']==(label=='shield'),info
    assert (info['pixel']!=info['bgPixel'])==(label=='shield'),info
    if label=='shield':assert abs(info['shield']-info['edge'])<2 and info['clip']=='none',info
    p.evaluate('paintEditorClip=savedPainterB7;syncDock46Now();scrollTo(0,0)');p.wait_for_timeout(80)
    assert p.evaluate("getComputedStyle(app.querySelector('.line-editor')).clipPath==='none' && !app.querySelector('.body-shield-b7:not([hidden])')")
  assert not errors,errors;p.close()
 browser.close()
(out/'stale-results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2));print(json.dumps(results,ensure_ascii=False,indent=2))
