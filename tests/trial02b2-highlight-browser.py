"""Trial02-B2 smoke and behavioral regressions on generated Android web payload; synthetic data."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import re,os
root=Path(__file__).resolve().parent.parent
p=root/'www'
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');page.set_default_timeout(5000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 html=(p/'index.html').read_text();html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',html,flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
 page.set_content(html);page.add_script_tag(content=mock);page.add_script_tag(content=(p/'js/app-alpha1.js').read_text());page.wait_for_timeout(250);assert not errors,errors
 page.evaluate("""(()=>{let base=Date.now();state=sanitize({version:9,settings:{...state.settings,cardView:'grid',homeRecent56:'compact',animations:true,expandAnim32:true,animationSpeed:180,commonNames:['示例别名']},entries:Array.from({length:7},(_,i)=>({id:'synthetic-'+i,title:i===0?'短置顶':i===1?'长置顶':'合成记录 '+i,body:i%2?'合成测试正文与较长内容。'.repeat(25):'短内容',date:day(new Date(base-i*86400000)),updated:base-i*100000,created:base-i*100000,tags:[],group:'A',favorite:i===0,pinned32:i<2,substances:[{id:'s'+i,name:'示例物质'}]}))});save();go('home');renderHome()})()""")
 page.wait_for_timeout(150)

 page.evaluate("openEntry('synthetic-0');current().body='alpha beta gamma';preview=true;editor();past=[];future=[];activeLine=0")
 def select(a,b):
  page.evaluate("([a,b])=>{let el=document.querySelector('.rich-edit28[data-index=\"0\"]');el.focus();restoreVisual29(el,{a,b});richRemember28(el);remember30();captureFormat29();}",[a,b])
 select(6,10);page.evaluate('formatDialog27()');print('FORMAT',page.locator('.inline-format29').count(),flush=True)
 button=page.locator('[data-fmt27=highlight]').first;box=button.bounding_box();page.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2);page.mouse.down();page.wait_for_timeout(550);page.mouse.up()
 assert page.locator('.highlight-palette-b2').is_visible(),errors
 page.locator('[data-hcolor-b2="#e2cb72"]').click();raw=page.evaluate('current().body');print('RAW',raw,flush=True);assert raw=='alpha <mark style="background-color:#e2cb72">beta</mark> gamma',raw
 assert page.evaluate("state.settings.highlightColorB2==='#e2cb72'")
 assert page.evaluate("document.querySelector('.rich-edit28 mark').style.backgroundColor==='rgb(226, 203, 114)'")
 select(7,9);page.evaluate("openHighlightPaletteB2(document.querySelector('.inline-format29'))");page.locator('[data-hclear-b2]').click();raw=page.evaluate('current().body');print('PARTIAL',raw,flush=True);assert 'alpha ' in raw and '<mark style="background-color:#e2cb72">b</mark>et<mark style="background-color:#e2cb72">a</mark>' in raw,raw
 page.evaluate('historyApply(false)');assert page.evaluate('current().body')=='alpha <mark style="background-color:#e2cb72">beta</mark> gamma'
 page.evaluate('historyApply(true)');assert page.evaluate('current().body')==raw
 page.evaluate("current().body='alpha **<span style=\"color:#334455\">beta</span>** gamma';preview=true;editor();activeLine=0")
 select(6,10);page.evaluate('if(!document.querySelector(".inline-format29"))formatDialog27();openHighlightPaletteB2(document.querySelector(\".inline-format29\"))');page.locator('#highlightCustomB2').fill('#1188aa');raw=page.evaluate('current().body');print('CUSTOM',raw,flush=True);assert '#1188aa' in raw and '#334455' in raw and 'beta' in raw and '**' in raw,raw
 result=page.evaluate("""async()=>{let env=await mj22Envelope('full-backup',mj22Snapshot()),got=await mj22Decode(JSON.parse(JSON.stringify(env))),e=got.state.entries.find(e=>e.id===current().id);return {body:e.body,color:got.state.settings.highlightColorB2}}""");assert result['body']==raw and result['color']=='#1188aa',result
 assert page.evaluate("richHtml28('<mark>old</mark>').includes('<mark>old</mark>')")
 assert page.evaluate("!richHtml28('<mark style=\"background-color:red;position:fixed\">x</mark>').includes('<mark style=')")
 assert page.evaluate("""()=>{let t='alpha <mark style="background-color:#1188aa">beta</mark> gamma';highlightForceB2='clear';let p=sourceHighlightB2(t,t.indexOf('beta')+1,t.indexOf('beta')+3,0,t.length);highlightForceB2=null;return p.text===t}""")
 # Whole row formatting and title formatting use the same safe color grammar.
 row=page.evaluate("""()=>{highlightForceB2='apply';let r=rowFormat47('whole **row**','highlight',false);highlightForceB2=null;return r}""");print('ROW',row,flush=True);assert '#1188aa' in row and '**row**' in row,row
 page.evaluate("selectTitle50();applyFormat27('highlight')");assert page.evaluate("current().titleStyle50.highlightColor==='#1188aa' && current().titleStyle50.highlight===true")
 assert page.evaluate("cleanTitleStyle50({highlight:true,highlightColor:'#1188aa'}).highlightColor==='#1188aa'")
 assert not errors,errors
 print('PASS highlight long-press, custom, partial clear, undo/redo, rich formatting, backup roundtrip and legacy mark',flush=True)
 b.close()
