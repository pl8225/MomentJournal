"""Desktop Chromium trusted navigation and synthetic-data geometry probe."""
import sys,os,re,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent;www=Path(sys.argv[1]);strict='--strict' in sys.argv
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
res=[];errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for i in range(3):
  p=b.new_page(viewport={'width':411,'height':868},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
  p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(150)
  p.evaluate('''()=>{let d=day(),t=Date.now();state=sanitize({version:9,settings:{...state.settings,language:'zh-CN',animations:true,settingsMotion56:true,pageAnim32:true,rememberSettings42:true,settingsMode56:'overview',cardView:'normal',sort:'updated'},entries:Array.from({length:150},(_,i)=>({id:'r'+i,title:'合成记录 '+i,date:d,updated:t-i*1000,created:t-i*1000,body:'普通测试正文',tags:[],group:''}))});applyTheme();go('home');renderHome();window.oldList=app.querySelector('#entries');window.armed=false;window.stats={};for(const k of ['addReset58','renderList']){let f=eval(k);let wrapped=function(...a){stats[k]=(stats[k]||0)+1;return f.apply(this,a)};eval(k+'=wrapped')};document.addEventListener('click',e=>{if(!window.armed||!e.isTrusted)return;let t=performance.now();window.armed=false;window.tapProbe={};queueMicrotask(()=>tapProbe.sync=performance.now()-t);requestAnimationFrame(()=>{tapProbe.raf1=performance.now()-t;requestAnimationFrame(()=>{tapProbe.raf2=performance.now()-t;tapProbe.done=true})})},true)}''')
  p.wait_for_timeout(220)
  def tap(name,sel):
   p.evaluate('window.stats={};window.armed=true;window.tapProbe=null');p.locator(sel).first.click(force=True);p.wait_for_function('tapProbe?.done===true');res.append(dict(repeat=i,name=name,**p.evaluate('({view,...tapProbe,stats,controls:app.querySelectorAll(".settings-shell input,.settings-shell select").length,listReused:app.querySelector("#entries")===oldList})')));p.wait_for_timeout(220)
  tap('settings-cold','.nav [data-act=settings]');p.evaluate('window.settingsShell=sh55')
  tap('settings-category','.overview-categories56 button');p.evaluate('rootSettings56()')
  tap('home-from-settings','.nav [data-act=home]');tap('calendar','.nav [data-act=calendar]');tap('home-from-calendar','.nav [data-act=home]');tap('settings-warm','.nav [data-act=settings]');assert p.evaluate('sh55===settingsShell')
  p.evaluate("state.settings.cardView='compact';save();go('home')");assert p.locator('#entries.view-compact').count()==1
  p.evaluate("go('calendar');state.entries.find(x=>x.id==='r0').title='更新后';save();go('home')");assert '更新后' in p.locator('#entries [data-open=r0] h3').inner_text()
  p.close()
 b.close()
print(json.dumps({'routes':res,'errors':errors},ensure_ascii=False,indent=2));assert not errors,errors
if strict:assert all(x['listReused'] for x in res if x['name'].startswith('home-from')),res
