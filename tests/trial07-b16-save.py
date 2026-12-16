"""Synthetic native bridge tests; no real device, no personal records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,re,sys
root=Path.cwd();out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
results={};errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'));p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 def ck(n,v):
  results[n]=bool(v);print(n,v,flush=True);(out/'results.json').write_text(json.dumps(results,indent=2));assert v,n
 wait(100);ev(fixture);wait(150);ev("openEntry('r0');window.jobs68=[];ND260.saveJournalAsync68=a=>new Promise((resolve,reject)=>jobs68.push({a,resolve,reject}));window.finish68=(i,reply=true)=>{const j=jobs68[i],a=j.a,r=JSON.parse(db253.commitJournal68(a.session,a.sequence,a.expected,null,a.next));if(reply)j.resolve({status:r.value});return r.value};window.edit68=t=>{current().title=t;writePending58=true;scheduleWrite58(0)};window.diskTitle68=()=>JSON.parse(MJStore253.getItem('momentJournal.v1')).entries.find(x=>x.id==='r0').title;true")
 # Simulate a lost callback (neither resolve nor reject). The previous B14 test
 # simulates a rejection. Also check editor rerender while data is still pending.
 ev("edit68('first')");wait(100)
 ev("editor()")
 pending=ev("writePending58 && document.getElementById('saved').textContent!=='已保存'")
 ev("finish68(0,false);edit68('latest')");wait(8500)
 print('pending UI',pending,'durable',ev("diskTitle68()"),'dirty',ev("writePending58"))
 ck('missing reply reconciles latest edit',ev("diskTitle68()==='latest'&&!writePending58&&!flight68"))
 ck('pending rerender is not saved',pending)
 ev("jobs68[0].resolve({status:'committed'})");wait(50)
 ck('late resolution cannot regress ack',ev("mj25Disk===MJStore253.getItem('momentJournal.v1')&&diskTitle68()==='latest'"))
 ev("edit68('worker never ran')");wait(100)
 ev("window.realCommit70=db253.commitJournal68;db253.commitJournal68=()=>JSON.stringify({ok:false});flushWrite58()")
 ck('storage failure remains dirty',ev("writePending58&&saved58Dirty&&diskTitle68()==='latest'&&document.getElementById('saved').textContent==='保存失败'"))
 ev("db253.commitJournal68=realCommit70;flushWrite58()")
 ck('synchronous retry and stale sequence',ev("!writePending58&&diskTitle68()==='worker never ran'&&finish68(1)==='stale'"))
 ev("edit68('never callback')");wait(8600)
 ck('timeout before native write',ev("!writePending58&&diskTitle68()==='never callback'&&finish68(2)==='stale'"))
 ev("window.shorts72=0;db253.confirmJournal72=(s,q,e,n)=>{shorts72++;return db253.commitJournal68(s,q,e,n,n)};edit68('receipt')");wait(100)
 ev("jobs68[3].resolve({status:'committed',sequence:'wrong',session:jobs68[3].a.session})");wait(100)
 ck('incorrect acknowledgement triggers verified barrier',ev("shorts72===1&&diskTitle68()==='receipt'&&!writePending58&&finish68(3)==='stale'"))
 ev("edit68('race')");wait(100)
 ev("disk.set('momentJournal.v1',JSON.stringify({...state,entries:[]}));flushWrite58()")
 ck('foreign update never overwritten',ev("writePending58&&mj25Conflict&&JSON.parse(MJStore253.getItem('momentJournal.v1')).entries.length===0"))
 ck('no page errors',not errors);b.close()
