"""Settings cold mount and navigation correctness; native data and permissions mocked."""
import sys,os,re,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent;www=Path(sys.argv[1]);mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
res=[];errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for mode in ['overview','directory','hybrid','classic']:
  p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(100)
  p.evaluate('''mode=>{state.settings.settingsMode56=mode;state.settings.rememberSettings42=false;state.settings.animations=false;state.settings.cardPad54=27;state.settings.language='zh-CN';save();applyTheme();go('settings')}''',mode)
  p.wait_for_timeout(100)
  x=p.evaluate('''()=>{let ctl=sh55.querySelector('[data-pref49=cardPad54]'),row=ctl.closest('.pref32,.setting'),reset=row.querySelector('.reset-one58');return {controls:sh55.querySelectorAll('input,select').length,groups:groups55.length,dirty:row.hasAttribute('data-dirty49'),resetVisible:reset.style.visibility,resetEnabled:!reset.disabled,pad:ctl.value,resetCount:sh55.querySelectorAll('.reset-one58').length,groupUnique:new Set(groups55.map(x=>x.id)).size}}''')
  assert x['dirty'] and x['resetVisible']=='visible' and x['resetEnabled'] and x['pad']=='27',x
  p.evaluate("field55.value='卡片内边距';search55()")
  assert '卡片内边距' in p.locator('.settings-results38').inner_text()
  p.evaluate("modified58=true;filterModified58();field55.value='卡片内边距';search55()")
  assert '卡片内边距' in p.locator('.settings-results38').inner_text()
  p.evaluate("let g=groups55.find(g=>g.nodes.some(n=>n.querySelector('[data-pref49=cardPad54]')));openSettings55(g.sec,g.id)")
  p.evaluate("sh55.querySelector('[data-pref49=cardPad54]').closest('.pref32,.setting').querySelector('.reset-one58').click()")
  assert p.evaluate("state.settings.cardPad54===defaults().settings.cardPad54")
  p.evaluate("modified58=false;filterModified58();go('home');go('calendar');go('settings')")
  assert p.evaluate("+sh55.querySelector('[data-pref49=cardPad54]').value===state.settings.cardPad54")
  res.append(dict(mode=mode,**x,passed=True));p.close()
 b.close()
print(json.dumps({'settings':res,'errors':errors},ensure_ascii=False,indent=2));assert not errors,errors
