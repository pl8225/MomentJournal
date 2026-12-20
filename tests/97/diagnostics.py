"""Real Chromium touch/group interaction; native mock, no physical device claims."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(300);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
 ev('''()=>{const s=state.entries[0];state.entries=Array.from({length:60},(_,i)=>({...s,id:'test'+i,title:'Synthetic private witness '+i,body:'Synthetic text '.repeat(1+i%12),date:day(),group:i<2?'Small':'Other',pinned32:false,created:Date.now()-i*1000,updated:Date.now()-i*1000}));state.groups=['Small','Other'];recent35=[];filter='all';groupFilter='all';groupMode=false;query='';Object.assign(state.settings,{cardView:'normal',glass41:true,glassRenderB9:'prism',recentEnabled37:false});save();applyTheme();go('home');window.scrollTo(0,0)}''');wait(1000);ev("mode885='deep';traceEnabled91=true;diagClear57();diagSet57(true)")
 for option in ['g:Small','all']:
  p.locator('.home56 .group-strip .select-trigger').first.tap();wait(350)
  # actual dropdown markup generated from select options
  opts=ev("[...popup.menu.querySelectorAll('.select-opt')].map(e=>({v:e.dataset.value,t:e.textContent.trim()}))")
  idx=ev("Array.from(document.querySelector('#groupFilter').options).findIndex(o=>o.value==="+json.dumps(option)+")")
  assert idx>=0 and idx<len(opts),(idx,opts)
  p.locator('.select-pop .select-opt').nth(idx).tap();wait(950)
 r=ev('diagReport57()');rows=[x for x in r['lifecycle96']['rows'] if x['kind']=='group-change'];assert len(rows)==2 and rows[-1]['afterCards']==60 and rows[-1]['afterMarked']==60,rows
 assert any(o['id']==rows[-1]['operationId97'] and o['spans'] for o in r['operations']),r['operations'];assert any(x.get('target')=='archive.group-option' for x in r['lifecycle96']['rows']),rows
 print('PASS actual dropdown 2 -> 60 early marks and operation linkage',rows,flush=True)
 ev('window.scrollTo(0,0)');wait(300);cdp=p.context.new_cdp_session(p)
 def touch(t,x=0,y=0):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y}] if t not in ('touchEnd','touchCancel') else []})
 touch('touchStart',175,600)
 for j in range(1,9):touch('touchMove',175,600-40*j);wait(22)
 touch('touchEnd');wait(1300)
 assert ev('scrollY')>0
 r=ev('diagReport57()');scroll=[x for x in r['lifecycle96']['rows'] if x['kind']=='page-scroll'];assert any((x.get('observedDistancePx') or 0)>0 and x.get('eventCount97',0)>1 for x in scroll),scroll
 assert all(x['durationMs']>=0 for x in scroll),scroll
 assert r['lifecycle96']['cost']['byHandler97'];assert 'Synthetic private witness' not in json.dumps(r);assert not errors,errors
 print('PASS physical scroll event distances, duration, cost attribution',scroll,flush=True)
 Path(sys.argv[1]).write_text(json.dumps({'groups':rows,'scroll':scroll,'cost':r['lifecycle96']['cost'],'operations':[o for o in r['operations'] if o['kind']=='archive:group-change']},indent=2));b.close()
