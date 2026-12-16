"""B17 candidate browser UI tests; synthetic bridge/data, no Android or real credentials."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys,re,json
root=Path.cwd();out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
errors=[];passed=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'));p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 wait(150);ev(fixture);wait(220)
 def check(label,expression):
  result=ev(expression);assert result,(label,result);passed.append(label);print('PASS',label,flush=True)
 check('default modes and invalid enum rejection',"[opts57({}).archiveSwipeStyle71,opts57({}).calendarSwipeStyle71,opts57({}).editorSwipeStyle71].join('/')==='sweep/sweep/shift'&&!cfgValueOk('editorSwipeStyle71','invalid',defaults().settings)")
 ev("go('settings');openSettings55('editor','homeMulti57')");wait(280)
 check('three settings present',"['archiveSwipeStyle71','calendarSwipeStyle71','editorSwipeStyle71'].every(k=>!!app.querySelector('[data-pref49='+k+']'))")
 for k,v in [('archiveSwipeStyle71','shift'),('calendarSwipeStyle71','sweep'),('editorSwipeStyle71','sweep')]:
  ev("([k,v])=>{const x=app.querySelector('[data-pref49='+k+']');x.value=v;x.dispatchEvent(new Event('change',{bubbles:true}))}",[k,v]);wait(50)
 check('independent preference changes',"state.settings.archiveSwipeStyle71==='shift'&&state.settings.calendarSwipeStyle71==='sweep'&&state.settings.editorSwipeStyle71==='sweep'")
 ev("flushWrite58();go('home');exitRecordSelection57();state.settings.homeSwipe57=true;state.settings.homeSwipeDist57=45;state.settings.homeSwipeDir57='both';state.settings.motion62=true;state.settings.dragAnim32=true;renderHome();applyTheme()");wait(350)
 a=p.locator('#entries .entry[data-open=r0]').first
 ev("window.scrollBy({top:app.querySelector('#entries .entry[data-open=r0]').getBoundingClientRect().top-120,behavior:'instant'})");wait(120)
 r=a.bounding_box();x=r['x']+65;y=r['y']+38
 p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+25,y);p.mouse.move(x+100,y,steps=5);wait(60)
 check('old archive whole-card movement',"homeGesture57?.style71==='shift'&&homeGesture57.indicator70===homeGesture57.card&&Math.abs(new DOMMatrixReadOnly(getComputedStyle(homeGesture57.card).transform).m41)>10&&!homeGesture57.card.querySelector('.swipe-track70')")
 p.mouse.up();check('old archive selection',"chosen32.has('r0')");wait(400)
 ev("exitRecordSelection57();state.settings.archiveSwipeStyle71='sweep';renderHome()");wait(300)
 r=a.bounding_box();x=r['x']+65;y=r['y']+38
 p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+20,y);p.mouse.move(x+30,y,steps=3);wait(40)
 check('sweep light partial opacity',"(()=>{let l=homeGesture57?.indicator70?._light71;return l&&+l.style.opacity>0&&+l.style.opacity<.84})()")
 p.mouse.move(x+110,y,steps=4);wait(40)
 check('sweep remains fixed',"homeGesture57.style71==='sweep'&&getComputedStyle(homeGesture57.card).transform==='none'&&+homeGesture57.indicator70._light71.style.opacity===.84")
 p.mouse.up();check('light has fade animation',"!!returningCards57.get(app.querySelector('#entries .entry[data-open=r0]'))?.light71")
 p.wait_for_function("!app.querySelector('.swipe-track70')",timeout=3000)
 check('light cleanup',"!app.querySelector('.swipe-track70')")
 ev("exitRecordSelection57();go('calendar');month=new Date(state.entries[0].date+'T12:00:00');renderCalendar()")
 wait(350)
 # Ensure a rendered calendar card is used. View state, not archive preference, chooses mode.
 ev("state.settings.archiveSwipeStyle71='shift';state.settings.calendarSwipeStyle71='sweep';window.cal71=app.querySelector('.entry[data-open]')")
 check('calendar has a record card',"!!cal71")
 ev("cal71.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:71,isPrimary:true,button:0,clientX:40,clientY:100}));window.dispatchEvent(new PointerEvent('pointermove',{pointerId:71,isPrimary:true,clientX:100,clientY:100,cancelable:true}))")
 check('calendar independent sweep',"homeGesture57?.style71==='sweep'&&homeGesture57.indicator70!==cal71")
 ev("endHome57({pointerId:71,type:'pointercancel'});go('home');openEntry('r0');current().body='line one\\nline two\\nline three';preview=true;editor();state.settings.editorSwipeStyle71='sweep'");wait(350)
 ev("window.row71=app.querySelector('.journal-line[data-line=\"0\"]');row71.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'touch',pointerId:72,isPrimary:true,button:0,clientX:40,clientY:100}));window.dispatchEvent(new PointerEvent('pointermove',{pointerId:72,isPrimary:true,clientX:105,clientY:100,cancelable:true}))")
 check('editor internal sweep',"swipe34?.sweep&&!!row71.querySelector('.swipe-track70')&&getComputedStyle(row71).transform==='none'")
 ev("endSwipe34({pointerId:72,type:'pointerup',clientX:105})")
 check('editor selects same row',"rowSelected34.has(0)");wait(450)
 ev("clearRowSelect34();state.settings.editorSwipeStyle71='shift';row71.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'touch',pointerId:73,isPrimary:true,button:0,clientX:40,clientY:100}));window.dispatchEvent(new PointerEvent('pointermove',{pointerId:73,isPrimary:true,clientX:95,clientY:100,cancelable:true}))")
 check('editor legacy shift',"swipe34&&!swipe34.sweep&&row71.style.transform.startsWith('translateX')&&!row71.querySelector('.swipe-track70')")
 ev("endSwipe34({pointerId:73,type:'pointercancel',clientX:95})")
 check('editor cancel does not select',"!rowSelected34.size&&!row71.style.transform")
 for mode in ['shift','sweep']:
  for rich in (True,False):
   result=ev("""([mode,rich])=>{
    clearRowSelect34();state.settings.editorSwipeStyle71=mode;preview=rich;editor();
    const field=app.querySelector('.journal-line .rich-edit28,.journal-line .line-input');
    const row=field.closest('.journal-line');
    const fire=(type,x)=>field.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,pointerType:'touch',pointerId:73,isPrimary:true,button:0,clientX:x,clientY:40}));
    fire('pointerdown',12);fire('pointermove',32);field.focus();
    const blocked=document.activeElement!==field;
    const glow=swipe34?.indicator?._glow72;
    const a=Number(glow?.style.opacity);fire('pointermove',75);const b=Number(glow?.style.opacity);
    fire('pointermove',24);const c=Number(glow?.style.opacity);fire('pointermove',80);fire('pointerup',80);
    field.focus();const multi=rowMode34&&document.activeElement!==field;
    fire('pointerdown',12);fire('pointerup',12);field.click();
    const toggled=!rowMode34;clearRowSelect34();
    fire('pointerdown',12);fire('pointerup',12);field.focus();
    return [blocked,multi,toggled,document.activeElement===field,mode==='shift'||(a>0&&a<b&&c<a)];
   }""",[mode,rich])
   print('field',mode,rich,result);assert all(result)
 ev("go('settings');openSettings55('editor','highlightB3');state.settings.highlightOpacityB3=27;state.settings.highlightInkB3='matching';applyTheme()");wait(260)
 check('highlight named samples',"[...app.querySelectorAll('.highlight-samples71 mark')].map(n=>n.textContent).join('/')==='主题默认/红色/黄色/绿色/蓝色'")
 check('highlight default shares rendering and contrast',"(()=>{let sample=app.querySelector('.highlight-samples71 mark'),d=document.createElement('div');d.className='line-preview';d.innerHTML='<mark>test</mark>';app.append(d);const a=getComputedStyle(sample),z=getComputedStyle(d.firstChild),ok=a.backgroundColor===z.backgroundColor&&a.color===z.color&&a.backgroundColor!=='rgb(255, 255, 0)'&&a.whiteSpace==='nowrap';d.remove();return ok})()")
 p.screenshot(path=out/'highlight.png')
 # Construct a V1-shaped ciphertext (NOT valid authenticated ciphertext) and show that basic validation does not claim decryption.
 ev("window.fake71={format:'MomentJournalEncrypted',version:1,kdf:'PBKDF2-SHA256',iterations:rounds21,cipher:'AES-256-GCM',salt:b6421(new Uint8Array(16)),iv:b6421(new Uint8Array(12)),data:b6421(new Uint8Array(40))};window.text71=JSON.stringify(fake71);window.set71=(key,data)=>MJStore253.setItem(key,JSON.stringify({at:1780000000000,data}));set71(MJ22_AUTO,text71);mj22LocalBackup()")
 wait(220)
 ev("window.parent71=backupSessionB13.root;window.parentGuard71=context63(parent71);backupSessionB13.nodes.get('local:auto').querySelector('.b13-row-toggle').click()")
 check('distinct decrypt names',"!!parent71.querySelector('[data-act=\"mj25local:decrypt:auto\"]')&&parent71.textContent.includes('解密原备份')&&parent71.textContent.includes('导出解密副本')")
 ev("checkBackupA4('mj25local:checkA4:auto')");wait(80)
 check('basic encrypted check without password',"!overlay.querySelector('#pass21')&&!!overlay.querySelector('#deepCheck71')&&overlay.textContent.includes('基础结构检查通过')&&overlay.textContent.includes('未验证密码、认证标签或可恢复性')")
 check('covered parent authorization rejected',"(()=>{try{parentGuard71();return false}catch{return parent71.isConnected&&parent71.parentElement.inert}})()")
 p.screenshot(path=out/'basic-integrity.png')
 ev("document.getElementById('deepCheck71').click()");wait(100)
 check('deep check uses existing password UI',"!!overlay.querySelector('#pass21')")
 ev("document.getElementById('pass21').value='wrong-synthetic';document.getElementById('passGo21').click()");wait(180)
 check('failed deep check stays child',"!!overlay.querySelector('#pass21')&&!!overlay.querySelector('#passError21').textContent")
 ev("closeModal()");wait(150)
 check('pop one layer', "overlay.childElementCount===2&&!!overlay.querySelector('#deepCheck71')&&parent71.parentElement.inert")
 ev("closeModal()")
 check('stale guard remains invalid',"(()=>{try{parentGuard71();return false}catch{return !parent71.parentElement.inert}})()")
 check('return uses original parent and restores row',"backupSessionB13.root===parent71&&backupSessionB13.root.isConnected&&backupSessionB13.expanded==='local:auto'&&!overlay.querySelector('#pass21')&&mj24ReadLocal(MJ22_AUTO).obj.data===text71")
 ev("window.prev71=backupSessionB13.root;backupFilterA3.local='enc';backupSortA3.local='old';paintBackupListB13(backupSessionB13);passDialog21('test','test',async()=>{})")
 ev("closeModal();modal('next child','<p>next</p>')");wait(100)
 check('synchronous next modal not overwritten',"overlay.textContent.includes('next child')&&backupSessionB13.root.parentElement.inert")
 ev("closeModal()");wait(160)
 check('filter and sort restored',"backupSessionB13.root===prev71&&backupFilterA3.local==='enc'&&backupSortA3.local==='old'&&backupSessionB13.expanded==='local:auto'")
 ev("set71(MJ22_AUTO,JSON.stringify({...fake71,salt:'bad'}));checkBackupA4('mj25local:checkA4:auto')");wait(80)
 check('malformed ciphertext envelope rejected without password',"overlay.textContent.includes('校验失败')&&!overlay.querySelector('#deepCheck71')")
 ev("closeModal()");wait(120)
 ev("async()=>{window.env71=await mj22Envelope('full-backup',mj22Snapshot());set71(MJ22_AUTO,JSON.stringify(env71));backupFilterA3.local='all';mj22LocalBackup()}")
 ev("checkBackupA4('mj25local:checkA4:auto')");wait(100)
 check('plain full backup checksum',"overlay.textContent.includes('完整性校验通过')&&!overlay.querySelector('#pass21')")
 ev("closeModal()");wait(120);ev("closeModal()");wait(80)
 ev("window.MJDataNative.listFolderBackups=async()=>({rows:[{id:'f71',name:'synthetic.json',size:500,at:1780000000000}]});window.MJDataNative.readFolderBackup=async()=>({content:text71,sha256:'same-synthetic'});folderListA2()")
 wait(200);ev("backupSessionB13.nodes.get('folder:f71').querySelector('.b13-row-toggle').click();checkBackupA4('folderA2:checkA4:0')");wait(120)
 check('folder encrypted basic check',"!!overlay.querySelector('#deepCheck71')&&!overlay.querySelector('#pass21')")
 ev("closeModal()");wait(220)
 check('folder return restores row after load',"backupSessionB13.kind==='folder'&&!backupSessionB13.loading&&backupSessionB13.expanded==='folder:f71'")
 ev("window.MJDataNative.listFolderBackups=async()=>({rows:Array.from({length:25},(_,i)=>({id:'f'+i,name:'synthetic-'+i+'.json',size:500,at:1780000000000+i*60000}))});folderListA2()")
 wait(400)
 ev("backupSessionB13.nodes.get('folder:f13').querySelector('.b13-row-toggle').click()")
 wait(260)
 ev("window.scroll71=backupSessionB13.list.parentElement;scroll71.scrollTop=420;window.top71=scroll71.scrollTop;passDialog21('test','test',async()=>{})")
 check('scroll position nonzero before child',"top71>100")
 ev("closeModal()");wait(360)
 check('folder scroll and expanded row restored',"backupSessionB13.expanded==='folder:f13'&&Math.abs(backupSessionB13.list.parentElement.scrollTop-top71)<=2")
 ev("passDialog21('test','test',async()=>{});window.dispatchEvent(new Event('pagehide'));closeModal()");wait(100)
 check('pagehide prevents stale return',"!overlay.querySelector('.modal')&&!backupSessionB13?.root.isConnected")
 assert not errors,errors
 (out/'results.json').write_text(json.dumps(passed,ensure_ascii=False,indent=2));b.close()
