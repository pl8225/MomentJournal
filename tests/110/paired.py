"""Same Chromium workload on two prepared trees. Timing is desktop, not Android."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys,statistics
out=Path(sys.argv[1]);trees=[Path(x) for x in sys.argv[2:]];results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for root in trees:
  mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0];fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0];html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));js=(root/'www/js/app-alpha1.js').read_text();p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True);p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=js);p.wait_for_timeout(200);ev=p.evaluate;ev(fixture)
  ev('''()=>{const seed=state.entries[0];state.entries=Array.from({length:557},(_,i)=>({...seed,id:'test'+i,title:'Synthetic '+i,body:'text '.repeat(i%15+1),tags:[],pinned32:false}));Object.assign(state.settings,{cardView:'normal',virtualMode100:'prefer',recentEnabled37:false});filter='all';query='';groupMode=false;groupFilter='all';applyTheme();go('home');setVirtual98(true)}''');p.wait_for_timeout(300)
  ev('''()=>{window.ins110=0;window.rows110=0;const old=Node.prototype.insertBefore;Node.prototype.insertBefore=function(n,r){if(this===virtualActive98?.list){ins110++;rows110+=n.nodeType===11?n.childElementCount:1}return old.call(this,n,r)};window.up110=[];const update=virtualUpdate98;virtualUpdate98=function(){const t=performance.now();try{return update()}finally{up110.push(performance.now()-t)}}}''')
  for q in [.15,.45,.8,.25,.65,0]:
   ev('q=>scrollTo(0,(document.scrollingElement.scrollHeight-innerHeight)*q)',q);p.wait_for_timeout(150)
  result=ev('''()=>({version:MJ_BUILD_CODE,insertBefore:ins110,nodesInserted:rows110,updates:up110})''');results.append(result);print(result['version'],result['insertBefore'],result['nodesInserted'],len(result['updates']),flush=True);p.close()
 b.close()
out.write_text(json.dumps(results,indent=2))
