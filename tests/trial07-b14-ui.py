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
 ev("edit68('first')");wait(90);ck('typing queued not yet durable',ev("jobs68.length===1&&diskTitle68()!=='first'&&writePending58"));ev('finish68(0)');wait(50);ck('ack durable',ev("diskTitle68()==='first'&&!writePending58&&!flight68"))
 ev("edit68('second')");wait(90);ev("edit68('first');flushWrite58()");ck('ABA sync barrier',ev("diskTitle68()==='first'&&finish68(1)==='stale'"));wait(50);ck('late stale ignored',ev("diskTitle68()==='first'&&!mj25Conflict&&!flight68"))
 ev("edit68('third')");wait(90);ck('worker commits before callback',ev("finish68(2,false)==='committed'&&diskTitle68()==='third'"));ev("edit68('fourth');flushWrite58();jobs68[2].resolve({status:'committed'})");wait(50);ck('barrier accepts known pending',ev("diskTitle68()==='fourth'&&!mj25Conflict&&!flight68"))
 ev("edit68('fifth')");wait(90);ev("finish68(3,false);jobs68[3].reject(Error('lost reply'))");wait(100);ck('lost reply reconciled',ev("diskTitle68()==='fifth'&&!mj25Conflict&&!flight68&&!writePending58"))
 ev("edit68('sixth')");wait(90);ev("jobs68[4].reject(Error('before commit'))");wait(100);ck('failed worker sync retry',ev("diskTitle68()==='sixth'&&!mj25Conflict&&!flight68"))
 ck('CAS rejects whole batch',ev("{const a='momentJournal.v1',b=secKey21,x=MJStore253.getItem(a),y=MJStore253.getItem(b);let failed=false;try{atomicWrite68([{key:a,expected:x,next:x+' '},{key:b,expected:'invalid',next:'{}'}])}catch{failed=true}failed&&MJStore253.getItem(a)===x&&MJStore253.getItem(b)===y}"))
 ev("modal('测试弹窗','<p>原弹窗</p>');window.confirmResult68=null;void confirmInline68('确认恢复备份','测试').then(v=>confirmResult68=v)");wait(180);ck('confirm stacked',ev("overlay.children.length===2&&overlay.firstElementChild.querySelector('.modal').inert&&Number(getComputedStyle(confirmActive68.back).zIndex)>Number(getComputedStyle(overlay.firstElementChild).zIndex)"));p.screenshot(path=out/'confirm.png');p.locator('[data-confirm68=no]').last.tap();wait(50);ck('cancel keeps original modal',ev("confirmResult68===false&&overlay.children.length===1&&!overlay.querySelector('.modal').inert"))
 ev("void confirmInline68('确认恢复备份','测试').then(v=>confirmResult68=v)");wait(180);p.locator('[data-confirm68=yes]').tap();wait(50);ck('accept keeps original modal',ev("confirmResult68===true&&overlay.children.length===1"));ev("void confirmInline68('确认恢复备份','测试').then(v=>confirmResult68=v);requestDismiss65()");wait(50);ck('back cancels confirmation only',ev("confirmResult68===false&&overlay.children.length===1"))
 ev("closeModal();go('home');window.testShell68=document.createElement('div');testShell68.className='list';testShell68.innerHTML='<div class=entry></div><div class=entry></div>';app.append(testShell68);swipePaint68(testShell68.children[0],true);swipePaint68(testShell68.children[1],true)")
 ck('shared swipe shell marked',ev("testShell68.hasAttribute('data-swipe-shell68')&&swipeShellCount68.get(testShell68)===2"));ev("swipePaint68(testShell68.children[0],false)");ck('overlap retains shell',ev("testShell68.hasAttribute('data-swipe-shell68')&&swipeShellCount68.get(testShell68)===1"));ev("swipePaint68(testShell68.children[1],false)");ck('swipe clears shell',ev("!testShell68.hasAttribute('data-swipe-shell68')&&!testShell68.querySelector('.swipe-paint64')"));ev('testShell68.remove()')
 ev("window.migrationCalls68=[];ND260.finishFolderMigration68=async a=>migrationCalls68.push(a);window.testToken68='a'.repeat(64);window.testSource68={treeToken:testToken68,sha256:'b'.repeat(64)};window.testWritten68={id:'replacement',treeToken:testToken68,sha256:'c'.repeat(64)}")
 ck('folder verify binds both hashes',ev("async()=>{await finishMigration68({id:'source'},testSource68,testWritten68,testWritten68);let a=migrationCalls68[0];return a.sourceId==='source'&&a.targetId==='replacement'&&a.treeToken===testToken68&&a.sourceHash===testSource68.sha256&&a.targetHash===testWritten68.sha256}"))
 ck('changed folder or replacement refuses deletion',ev("async()=>{let failures=0;for(let v of [{...testWritten68,treeToken:'d'.repeat(64)},{...testWritten68,sha256:'e'.repeat(64)}]){try{await finishMigration68({id:'source'},testSource68,testWritten68,v)}catch{failures++}}return failures===2&&migrationCalls68.length===1}"))
 ck('no page errors',not errors);b.close()
