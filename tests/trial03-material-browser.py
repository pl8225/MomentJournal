"""Trial03 inherited B4 smoke and behavioral regressions on generated Android web payload; synthetic data."""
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

 # Inventory computed material tokens in representative real pages and dialogs.
 import json
 from collections import defaultdict
 audit=[]
 def inspect_surface(label,selector):
  r=page.evaluate("""sel=>{let el=[...document.querySelectorAll(sel)].find(e=>e.getClientRects().length&&!e.closest('[hidden]'));if(!el)return null;let c=getComputedStyle(el);return {bg:c.backgroundColor,image:c.backgroundImage,edge:c.borderTopColor,radius:c.borderTopLeftRadius,blur:c.backdropFilter,shadow:c.boxShadow}}""",selector)
  if r:audit.append({'surface':label,'style':r})
  return r
 def visit(cmd,pairs):
  page.evaluate(cmd);page.wait_for_timeout(75)
  for name,sel in pairs:inspect_surface(name,sel)
 for theme in ['dark','light']:
  for glass in [False,True]:
   audit.append({'theme':theme,'glass':glass})
   page.evaluate("x=>{state.settings.theme=x[0];state.settings.glass41=x[1];state.settings.uiZoom=100;state.settings.animations=false;applyTheme()}",[theme,glass])
   visit("go('home');renderHome()",[('record card','.entry'),('recent card','.recent-card35'),('search','.searchbox'),('nav','.nav'),('FAB','.home-fab20')])
   visit("entryMenu19('synthetic-0')",[('record menu','.modal'),('menu group','.record-action-group'),('menu item','.menuitem'),('modal close','.modal>.line>[data-act=close]')])
   assert page.locator('.modal .menuitem').count()>0
   icons=page.evaluate("""()=>[...document.querySelectorAll('.modal .menuitem>svg')].map(x=>{let c=getComputedStyle(x);return [c.width,c.height,c.strokeWidth,c.strokeLinecap,c.flexShrink]})""")
   assert icons and all(x[0]==x[1] and x[3]=='round' and x[4]=='0' for x in icons),icons
   assert page.evaluate("getComputedStyle(document.querySelector('.modal>.line>[data-act=close]')).backgroundColor==='rgba(0, 0, 0, 0)'")
   if glass:assert page.evaluate("getComputedStyle(document.querySelector('.record-action-group')).backdropFilter==='none'")
   visit("closeModal();go('calendar')",[('calendar cell','.day'),('calendar panel','.panel'),('calendar record','.entry')])
   visit("go('settings')",[('settings panel','.panel'),('settings navigation','.settings-nav'),('settings search','.searchbox')])
   visit("go('home');openEntry('synthetic-0');state.settings.contextStickyB4=true;state.settings.workLayout49='independent';state.settings.toolbarPosition='sticky-smart';current().body=Array.from({length:25},(_,i)=>'合成记录 '+i).join('\\n');editor();window.scrollTo(0,900)",[('editor header','.editbar'),('editor dock','.dock46'),('body','.line-editor'),('summary','.context-sticky-b4'),('toolbar tool','.dock46 .tool')])
   if glass:assert page.evaluate("getComputedStyle(document.querySelector('.dock46 .tool')).backdropFilter==='none'")
   visit("activeLine=0;vitalDialog(null)",[('measurement dialog','.modal'),('measurement card','.measure-card-b2'),('measurement track','.measure-track-b2')])
   visit("closeModal();usageDialog(null)",[('substance dialog','.modal'),('substance select','.modal .select-trigger'),('substance field','.modal input')])
   visit("closeModal();openTrend18()",[('heart broadcast dialog','.modal'),('heart trend','.hr-trend'),('heart badge','.ble-badge'),('heart stats','.hr-stat21')])
   page.evaluate('closeModal()')
   # The dedicated context settings must propagate to the new summary, without changing original card.
   page.evaluate("Object.assign(state.settings,{contextStickyB4:true,contextCustom54:true,contextRadius54:23,contextAlpha54:77,contextBorder54:false});applyTheme();editor();window.scrollTo(0,1000)");page.wait_for_timeout(100)
   r=inspect_surface('summary custom DIY','.context-sticky-b4');assert r and r['radius']=='23px' and r['edge']=='rgba(0, 0, 0, 0)',r
   print('PASS representative surface/icon audit',theme,glass,flush=True)
 # Inventory literal icon uses; fallback paths are explicitly reported, not silently treated as complete.
 names=sorted(set(re.findall(r"\bicon\(['\"]([A-Za-z0-9_-]+)['\"]\)",(root/'native/web-final.html').read_text())))
 missing=page.evaluate('names=>names.filter(n=>!Object.prototype.hasOwnProperty.call(paths,n))',names)
 print('ICON LITERAL INVENTORY',len(names),'missing',missing,flush=True)
 print('SURFACE AUDIT JSON',json.dumps(audit,ensure_ascii=False),flush=True)
 assert not errors,errors
 b.close()
