"""V77 synthetic Chromium tests. No Android, no real personal data."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os, json
from PIL import Image
from io import BytesIO
root=Path.cwd()
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
errors=[];checks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout;wait(150);ev(fixture);wait(200)
 def ck(name,js):
  assert ev(js),name
  checks.append(name);print('PASS',name,flush=True)
 def search(term,delay=230):
  p.locator('.reader-tools76 input').fill(term);wait(delay)
 def count(s): return 'overlay.querySelector(".reader-tools76 small").textContent==='+json.dumps(s)
 ck('version 77','MJ_BUILD_CODE===79')
 ev("""()=>{openEntry('r0');let e=current();e.title='阅读测试';e.group='同名';e.substances=[{id:'a',name:'同名',cas:'123',form:'粉末',detail:'细节',note:'备注 <安全>'},{id:'b',name:'很长的物质名称'.repeat(14),form:'液体'},{id:'c',name:'',form:'',note:''}];e.tags=['标签甲','标签乙'];e.context={food:'已进食',sleep:'不显示的睡眠',place:'测试地点'};e.symptom32='备注内容';e.body='# Heading\\n记录 **记录** 和记录\\nfoo**BAR** baz a+b? [x]\\n' + Array.from({length:240},(_,i)=>i===200?'记录 END':'line '+i).join('\\n');state.settings.hiddenContext=['sleep'];preview=true;editor();window.before77=JSON.stringify(state.entries);read75()}""")
 ck('same-name group distinct from substance',"overlay.querySelector('.reader-group77').textContent==='同名'&&overlay.querySelector('.reader-group77 svg')&&overlay.querySelectorAll('.reader-meta76 .subchips .chip').length===2&&overlay.querySelector('.reader-meta76 .subchips .chip').textContent.includes('同名')")
 ck('all substance details escaped',"(()=>{let e=overlay.querySelector('.reader-meta76 .subchips .chip');return ['CAS 123','粉末','细节','备注 <安全>'].every(x=>e.textContent.includes(x))&&!e.querySelector('安全')})()")
 ck('metadata read-only hidden context',"!overlay.querySelector('.reader-meta76 button,.reader-meta76 [data-act],.reader-meta76 input')&&!overlay.querySelector('.reader-meta76').textContent.includes('不显示的睡眠')&&['标签甲','已进食','测试地点','备注内容'].every(x=>overlay.querySelector('.reader-meta76').textContent.includes(x))")
 ck('long substance wraps',"(()=>{let r=overlay.querySelector('.reader-scroll76').getBoundingClientRect();return [...overlay.querySelectorAll('.reader-meta76 .chip')].every(e=>e.getBoundingClientRect().right<=r.right&&e.scrollWidth<=e.clientWidth+2)})()")
 p.locator('#readerFind76').tap();search('记录')
 ck('live search without Enter',count('1 / 4'))
 ck('all visible highlights registered',"CSS.highlights.get('mj-reader77-all').size===3&&CSS.highlights.get('mj-reader76').size===1")
 ck('clear button within unified search box',"!!overlay.querySelector('.reader-tools76 .searchbox .clear58:not([hidden])')")
 p.locator('[data-step76="1"]').tap();ck('next repeated same-row hit',count('2 / 4'))
 p.locator('[data-step76="-1"]').tap();p.locator('[data-step76="-1"]').tap();ck('previous wraps to final match',count('4 / 4'))
 ck('final match scroll visible',"(()=>{let r=[...CSS.highlights.get('mj-reader76')][0].getBoundingClientRect(),s=overlay.querySelector('.reader-scroll76').getBoundingClientRect();return r.top>=s.top-2&&r.bottom<=s.bottom+2})()")
 search('a+b?');ck('literal regex characters',count('1 / 1'))
 search('fooBAR');ck('case insensitive across rich nodes',count('1 / 1'))
 search('不存在');ck('no matches count and disabled arrows',count('0 / 0')+"&&[...overlay.querySelectorAll('[data-step76]')].every(b=>b.disabled)&&!CSS.highlights.has('mj-reader76')")
 p.locator('.reader-tools76 .clear58').tap();ck('clear immediate removes count and marks',count('')+"&&!CSS.highlights.has('mj-reader77-all')&&overlay.querySelector('.reader-tools76 input').value===''&&overlay.querySelector('.clear58').hidden===true")
 ev("""()=>{let f=overlay.querySelector('.reader-tools76 input');f.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true}));f.value='记录';f.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true}));}""");wait(250)
 ck('IME does not search while composing',count('')+"&&!CSS.highlights.has('mj-reader76')")
 ev("overlay.querySelector('.reader-tools76 input').dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'记录'}))");wait(230);ck('IME commit searches automatically',count('1 / 4'))
 p.locator('.reader-tools76 input').fill('Heading');p.locator('.reader-tools76 input').fill('记录');wait(230);ck('rapid input latest query wins',count('1 / 4'))
 # Live theme variables and actual CSS pseudo styles, including two DIY accent changes.
 for k,m in [('classic','dark'),('classic','light'),('forest','dark'),('ocean','light'),('custom','dark'),('custom','light')]:
  result=ev("""([k,m])=>{state.settings.themePreset=k;state.settings.theme=m;if(k==='custom')state.settings.customColors={...paletteFor('classic',m),accent:m==='dark'?'#d76e9d':'#146fa1'};applyTheme();let el=overlay.querySelector('.reader-body76 .line-preview'),a=getComputedStyle(el,'::highlight(mj-reader76)'),o=getComputedStyle(el,'::highlight(mj-reader77-all)'),ref=document.createElement('span');ref.style.backgroundColor='var(--reader-find-active79)';overlay.append(ref);let expected=getComputedStyle(ref).backgroundColor;const p=paletteFor(k,m),soft=blend(p.bg,p.accent,.12);ref.style.backgroundColor=soft;let ordinary=getComputedStyle(ref).backgroundColor;ref.remove();const hex=c=>'#'+c.match(/\\d+/g).slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join(''),contrast=(a,b)=>{let x=luminance(hex(a)),y=luminance(hex(b));return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};return [a.backgroundColor,a.color,o.backgroundColor,o.color,expected,ordinary,contrast(a.backgroundColor,a.color),contrast(o.backgroundColor,o.color)]}""",[k,m]);print('theme',k,m,result,flush=True)
  assert result[0]==result[4] and result[2]==result[5] and result[2]!=result[0] and min(result[6:])>=4.5,result
  checks.append('theme '+k+' '+m)
 # Actual painted pixels, not only computed pseudo styles.
 ev("state.settings.themePreset='custom';state.settings.theme='dark';state.settings.customColors={...paletteClassic,accent:'#e46e9c',accentfg:'#17151a'};applyTheme();overlay.querySelector('.reader-scroll76').scrollTop=0")
 wait(160);im=Image.open(BytesIO(p.screenshot())).convert('RGB');strong=ev("blend(paletteClassic.bg,'#e46e9c',.30)");n=sum(1 for px in im.getdata() if px==tuple(bytes.fromhex(strong[1:])));soft=ev("blend(paletteClassic.bg,'#e46e9c',.12)");rgb=tuple(bytes.fromhex(soft[1:]));other=sum(1 for px in im.getdata() if px==rgb);assert n>10 and other>10,(n,other);print('PASS painted DIY current and ordinary colors',n,other,flush=True);checks.append('painted DIY both colors')
 # Check fallback without Highlight. Cross-node match should retain strong tag.
 ev("window.realHighlight77=window.Highlight;window.Highlight=undefined")
 search('fooBAR');ck('fallback cross rich nodes',count('1 / 1')+"&&overlay.querySelectorAll('mark.reader-match77.current77').length===2&&overlay.querySelector('.reader-body76 strong mark').textContent==='BAR'")
 search('记录');ck('fallback highlights all matches',count('1 / 4')+"&&overlay.querySelectorAll('mark.reader-match77').length===4&&overlay.querySelectorAll('mark.current77').length===1")
 p.locator('[data-step76="1"]').tap();ck('fallback next preserves semantic bold',"overlay.querySelector('.reader-body76 strong mark.current77')?.textContent==='记录'")
 p.locator('.reader-tools76 .clear58').tap();ck('fallback clear restores text and rich nesting',"!overlay.querySelector('mark.reader-match77')&&overlay.querySelector('.reader-body76 strong').textContent==='记录'&&JSON.stringify(state.entries)===before77")
 ev('()=>{window.Highlight=realHighlight77}');search('记录',20);p.locator('#readerFind76').tap();wait(220);ck('closing search cancels pending and clears',"overlay.querySelector('.reader-tools76').hidden&&!CSS.highlights.has('mj-reader76')&&!CSS.highlights.has('mj-reader77-all')")
 p.locator('#readerFind76').tap();wait(220);ck('reopening retained search term',count('1 / 4'))
 p.locator('#readerToc76').tap();ck('directory closes search and clears both',"overlay.querySelector('.reader-tools76').hidden&&!CSS.highlights.has('mj-reader76')&&!CSS.highlights.has('mj-reader77-all')")
 p.locator('#readerFind76').tap();p.locator('.reader-tools76 input').fill('记录');
 if ev("!overlay.querySelector('#next75').disabled"):
  p.locator('#next75').tap();wait(220);ck('record switch clears pending and keyword',"overlay.querySelector('.reader-tools76 input').value===''&&!CSS.highlights.has('mj-reader76')&&!CSS.highlights.has('mj-reader77-all')")
  p.locator('#prev75').tap()
 p.locator('#readerFind76').tap();search('记录');ev('closeModal()');ck('close releases both highlight registries',"!CSS.highlights.has('mj-reader76')&&!CSS.highlights.has('mj-reader77-all')&&readerDispose77===null")
 ev("read75();overlay.querySelector('#readerFind76').click();let f=overlay.querySelector('.reader-tools76 input');f.value='记录';f.dispatchEvent(new Event('input',{bubbles:true}));overlay.replaceChildren();");wait(240);ck('direct overlay removal cancels timer',"readerDispose77===null&&!CSS.highlights.has('mj-reader76')&&!CSS.highlights.has('mj-reader77-all')")
 # 4 languages × 3 scales: no overlap, clipping, or width overflow.
 for lang in ['zh-CN','zh-TW','en','ja']:
  for z in [70,100,140]:
   ev("([lang,z])=>{state.settings.language=lang;state.settings.uiZoom=z;applyTheme();read75();overlay.querySelector('#readerFind76').click()}",[lang,z]);wait(60)
   ck('reader geometry '+lang+' '+str(z),"(()=>{let r=overlay.querySelector('.reader76').getBoundingClientRect(),f=overlay.querySelector('.reader-tools76').getBoundingClientRect(),s=overlay.querySelector('.reader-scroll76').getBoundingClientRect();return f.bottom<=s.top+2&&s.height>100&&[...overlay.querySelectorAll('.reader-tools76 .searchbox,.reader-findnav77,.reader-meta76 .chip')].every(e=>{let b=e.getBoundingClientRect();return b.left>=r.left-2&&b.right<=r.right+2})})()")
   ev('closeModal()')
 ck('data unchanged throughout',"JSON.stringify(state.entries)===before77")
 # Blank metadata and a dense long record, followed by return to editor and lock.
 ev("state.settings.language='zh-CN';state.settings.uiZoom=100;applyTheme();current().group='';current().substances=[];current().tags=[];current().context={};current().symptom32='';current().body=Array.from({length:300},()=>('needle '.repeat(15)).trim()).join('\\n');editor();read75();overlay.querySelector('#readerFind76').click()")
 ck('empty metadata has no unused group or capsule',"!overlay.querySelector('.reader-group77,.reader-meta76 .subchips,.reader-other77')")
 search('needle',420);ck('dense long record 4500 matches',count('1 / 4500')+"&&CSS.highlights.get('mj-reader77-all').size===4499")
 p.locator('[data-step76="-1"]').tap();ck('dense record last match navigation',count('4500 / 4500'))
 p.locator('#readerEdit76').tap();wait(120);ck('return to editor clears search',"view==='editor'&&!overlay.querySelector('.reader76')&&!CSS.highlights.has('mj-reader76')&&!CSS.highlights.has('mj-reader77-all')")
 ev("read75();overlay.querySelector('#readerFind76').click()")
 search('needle',420);ev("security21.appLock39=true;security21.verifier='synthetic-lock-test';lockStartup39()")
 wait(150);ck('app lock releases search and reader',"startupLocked39&&!overlay.querySelector('.reader76')&&readerDispose77===null&&!CSS.highlights.has('mj-reader76')&&!CSS.highlights.has('mj-reader77-all')")
 assert not errors,errors
 print('TOTAL',len(checks),flush=True);b.close()
