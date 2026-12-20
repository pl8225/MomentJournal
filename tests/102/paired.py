"""Compare identical desktop Chromium workload, V101 baseline vs B03 candidate. No native timing claims."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys,statistics
candidate=Path(__file__).resolve().parents[2];baseline=Path(sys.argv[1]);output=Path(sys.argv[2]);results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for root in [baseline,candidate]:
  mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0];fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
  p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
  version=ev('MJ_BUILD_CODE')
  ev('''()=>{const s=state.entries[0];state.entries=Array.from({length:573},(_,i)=>({...s,id:'test'+i,title:'Synthetic '+i+' mixed '.repeat(i%9),body:'Synthetic text '.repeat(1+i%20),tags:Array.from({length:i%4},(_,j)=>'tag'+j),favorite:i<14,date:day(new Date(Date.now()-(i%4)*86400000)),group:i<14?'Small':'Other',pinned32:false,created:Date.now()-i*1000,updated:Date.now()-i*1000}));state.groups=['Small','Other'];recent35=[];filter='all';groupFilter='all';groupMode=false;query='';month=new Date();selectedDate='';Object.assign(state.settings,{cardView:'grid',gridHeightTrial01:'waterfall',gridSingleTrial01:'full',uiZoom:100,virtualMode100:'prefer',glass41:true,glassRenderB9:'prism',recentEnabled37:false,motion62:true,dragAnim32:true,pinnedCollapsedTrial02:true});save();applyTheme();go('home');window.scrollTo(0,0)}''');wait(500)
  for layout in ['waterfall','row']:
   ev('mode=>{state.settings.gridHeightTrial01=mode;renderHome();window.scrollTo(0,0)}',layout);wait(450)
   for i in range(3):
    r=ev('''async()=>{const c=[...recordList95().querySelectorAll('.entry')].find(n=>{const r=n.getBoundingClientRect();return r.top>80&&r.top<600});if(!c)throw Error('no visible card');openEntry(c.dataset.open,c);await new Promise(r=>setTimeout(r,150));const t=performance.now();returnFromCardB10();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return {twoRafMs:Math.round((performance.now()-t)*10)/10,mount:recordList95().querySelectorAll('.entry').length,active:!!virtualActive98}}''');r.update(version=version,case=layout+' return',run=i+1);results.append(r);print(r,flush=True);output.write_text(json.dumps(results,indent=2));wait(350)
  ev("go('settings');mode885='deep';diagClear57();diagSet57(true)");wait(150)
  r=ev('''async()=>{let before=diagReport57().lifecycle96.scrollSampling101;for(let i=0;i<60;i++){document.dispatchEvent(new Event('scroll'));await new Promise(r=>setTimeout(r,8))}await new Promise(r=>setTimeout(r,250));let a=diagReport57().lifecycle96.scrollSampling101;return {raw:a.rawEvents-before.rawEvents,reads:a.positionReads-before.positionReads,discard:a.discardedEvents-before.discardedEvents,pending:a.pendingEvents}}''');r.update(version=version,case='paced scroll');results.append(r);print(r,flush=True);output.write_text(json.dumps(results,indent=2));assert not errors,errors;p.close()
 b.close()
