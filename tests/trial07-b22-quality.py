"""V76 synthetic Chromium regression; no real records or Android claims."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os
from PIL import Image
from io import BytesIO
root=Path.cwd()
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
errors=[];checks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout;wait(200);ev(fixture);wait(200)
 def ck(name,js):
  assert ev(js),name
  checks.append(name);print('PASS',name,flush=True)
 ck('version 76','MJ_BUILD_CODE===76')
 ev("openEntry('r0');current().body='normal **bold**\\n';preview=true;editor()")
 ck('semantic bold unchanged',"app.querySelector('.rich-edit28 strong').textContent==='bold'&&getComputedStyle(app.querySelector('.rich-edit28 strong')).fontWeight==='700'")
 print('native desktop font probe',ev('syncBold76()'),flush=True)
 # Mimic the device's identical 400/700 glyphs with a real regular mask.
 ev("window.realInk76=ink76;ink76=(t,w,f)=>realInk76(t,'400',f);fontCache76.clear();syncBold76()")
 ck('same glyphs activate fallback',"document.documentElement.hasAttribute('data-bold-fallback76')&&parseFloat(getComputedStyle(app.querySelector('.rich-edit28 strong')).webkitTextStrokeWidth)>0&&parseFloat(getComputedStyle(app.querySelector('.rich-edit28')).webkitTextStrokeWidth)===0")
 # Render two identical-font samples; the fallback changes actual painted pixels.
 ev("""()=>{const d=document.createElement('div');d.className='bold-example76';d.id='pixel76';d.style.cssText='position:fixed;top:0;left:0;z-index:99999;background:#000;color:#fff;font-size:34px;line-height:60px;width:260px';d.innerHTML='<strong style="font-weight:400!important;display:block;width:260px;height:60px">时记测试 Moment</strong>';overlay.append(d)}""")
 sample=p.locator('#pixel76');after=Image.open(BytesIO(sample.screenshot())).convert('L');ev("document.documentElement.removeAttribute('data-bold-fallback76')");before=Image.open(BytesIO(sample.screenshot())).convert('L');a=sum(after.getdata());n=sum(before.getdata());assert a>n*1.05,(n,a);checks.append('actual painted stroke difference');print('PASS actual painted stroke difference',n,a,round((a/n-1)*100,2),flush=True)
 ev("document.querySelector('#pixel76').remove();syncBold76();fontProbe75()")
 ck('diagnostic active',"overlay.textContent.includes('字重补偿')&&overlay.textContent.includes('已启用')")
 ev("closeModal();ink76=realInk76;fontCache76.clear();syncBold76();current().body='';editor();selectActive34(0);formatDialog27()")
 p.locator('[data-fmt27=bold]').tap();wait(100)
 ck('empty bold no literal stars',"current().body===''&&app.querySelector('[data-fmt27=bold]').getAttribute('aria-pressed')==='true'")
 f=p.locator('.rich-edit28').first;f.focus();p.keyboard.insert_text('新文字');wait(200)
 ck('empty bold committed',"current().body==='**新文字**'&&app.querySelector('.rich-edit28 strong')?.textContent==='新文字'")
 p.keyboard.insert_text('ABC');wait(100);ck('continued typing stays bold',"current().body==='**新文字ABC**'")
 ev("closeFormat29();current().body='';editor();selectActive34(0);formatDialog27();applyFormat27('bold');applyFormat27('bold')")
 ck('cancel pending',"current().body===''&&!pending76.has(richCurrent28())")
 ev("closeFormat29();current().body='';editor();selectActive34(0);formatDialog27();applyFormat27('bold');window.f76=richCurrent28();f76.focus();f76.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true}));f76.innerHTML='<div>中文</div>';f76.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true}));")
 ck('IME untouched while composing',"current().body===''&&!f76.querySelector('strong')")
 ev("f76.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'中文'}))")
 ck('IME commit bold',"current().body==='**中文**'&&f76.querySelector('strong')?.textContent==='中文'")
 ev("closeFormat29();current().body=Array.from({length:100},(_,i)=>i===20?'# Heading':i===50?'## Second':i===70?'**alpha** alpha':'line '+i).join('\\n');current().title='Reader check';editor();window.readerOrig76=current();window.readerBody76=current().body;window.beforeReader76=JSON.stringify(state.entries);read75()")
 wait(250)
 ck('reader fills viewport',"(()=>{let r=overlay.querySelector('.reader76').getBoundingClientRect();return r.width>=innerWidth-2&&r.height>=innerHeight-2&&r.top<2})()")
 ck('reader all rows and no edit controls',"overlay.querySelectorAll('.reader-row76').length===100&&!overlay.querySelector('[contenteditable],textarea,.grip32,[data-act^=editusage]')&&overlay.querySelector('.reader-body76 strong').textContent==='alpha'")
 ck('reader scroll independently',"(()=>{let x=overlay.querySelector('.reader-scroll76');return x.scrollHeight>x.clientHeight*2})()")
 p.locator('#readerToc76').tap();ck('reader toc two headings',"overlay.querySelectorAll('.reader-toc76 button').length===2")
 p.locator('.reader-toc76 button').last.tap();ck('reader heading jump',"overlay.querySelector('.reader-scroll76').scrollTop>300")
 p.locator('#readerFind76').tap();p.locator('.reader-tools76 input').fill('alpha');p.locator('.reader-tools76 input').press('Enter');wait(100)
 ck('reader search 2 matches',"overlay.querySelector('.reader-tools76 small').textContent==='1 / 2'&&!!overlay.querySelector('.reader-hit76')")
 p.locator('[data-step76="1"]').tap();ck('reader next match',"overlay.querySelector('.reader-tools76 small').textContent==='2 / 2'")
 ev("window.readPos76=overlay.querySelector('.reader-scroll76').scrollTop;window.nextButton76=document.querySelector('#next75');")
 if ev('!nextButton76.disabled'):
  p.locator('#next75').tap();p.locator('#prev75').tap()
  ck('reader per record position',"Math.abs(overlay.querySelector('.reader-scroll76').scrollTop-readPos76)<4")
 ck('read navigation not mutating records',"JSON.stringify(state.entries)===beforeReader76&&current()===readerOrig76")
 p.locator('#readerClose76').tap();ck('return original editor',"!overlay.querySelector('.reader76')&&current()===readerOrig76&&current().body===readerBody76")
 # Different UI scales and themes: actual surface and nav geometry.
 for zoom in [70,100,140]:
  for theme in ['classic','midnight','forest']:
   ev("([z,t])=>{state.settings.uiZoom=z;state.settings.themePreset=t;applyTheme();read75()}",[zoom,theme]);wait(100)
   ck('reader geometry '+str(zoom)+' '+theme,"(()=>{let r=overlay.querySelector('.reader76').getBoundingClientRect(),h=overlay.querySelector('.reader-head76').getBoundingClientRect(),f=overlay.querySelector('.reader-foot76').getBoundingClientRect(),s=overlay.querySelector('.reader-scroll76').getBoundingClientRect();return r.left<=2&&r.right>=innerWidth-2&&r.top<=2&&r.bottom>=innerHeight-2&&h.bottom<=s.top+2&&f.top>=s.bottom-2&&f.bottom<=innerHeight+2&&s.height>100})()")
   ev('closeModal()')
 ev("state.settings.uiZoom=100;applyTheme();current().body='# Heading\\n**时记测试**\\n12:53 Example\\n- one\\n- two';editor();read75()")
 wait(200)
 if os.getenv('MJ_SCREENSHOT'):p.screenshot(path=os.environ['MJ_SCREENSHOT'])
 ev('closeModal()')
 ev("current().body='- one\\u2028- two\\u2028## Same-row heading\\u2028paragraph\\u2028### Second heading';editor();window.revealBase76=reveal75;window.revealed76=null;reveal75=el=>{revealed76=el;revealBase76(el)};toc75()")
 p.locator('.toc75').last.tap();ck('editor toc same-row exact heading',"revealed76?.tagName==='H3'&&revealed76.textContent==='Second heading'")
 ev('reveal75=revealBase76')
 ck('inline diff safe',"diff75('a <old> z','a <new> z').includes('<del>old</del>')&&diff75('a <old> z','a <new> z').includes('<ins>new</ins>')&&diff75('a <old> z','a <new> z').includes('&lt;')")
 ck('multi-line diff retained',"!diff75('a\\nb','x\\ny').includes('<del>')")
 assert not errors,errors
 print('TOTAL',len(checks),flush=True)
 b.close()
