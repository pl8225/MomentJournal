"""Synthetic browser regression for B19; never uses a real device or real user records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os
root=Path.cwd()
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
errors=[];checks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout;wait(200);ev(fixture);wait(200)
 def ck(name,js):
  assert ev(js),name
  checks.append(name);print('PASS',name,flush=True)
 ck('version 73','MJ_BUILD_CODE===73')
 ev("openEntry('r0');current().body='first line\\nsecond line\\nthird line';preview=true;editor();selectActive34(0);formatDialog27()");wait(250)
 ck('F02 plain state',"app.querySelector('[data-fmt27=plain]').getAttribute('aria-pressed')==='true'")
 ev("app.querySelector('[data-fmt27=bold]').click()")
 ck('F01 rich whole-row bold',"current().body.startsWith('**first line**')&&getComputedStyle(app.querySelector('.rich-edit28 strong')).fontWeight==='700'")
 ck('F02 actual bold state',"app.querySelector('[data-fmt27=bold]').getAttribute('aria-pressed')==='true'")
 ev("app.querySelector('[data-fmt27=bold]').click()")
 ck('F01 rich whole-row toggle off',"current().body.startsWith('first line')&&!app.querySelector('.rich-edit28 strong')")
 ev("app.querySelector('[data-fmt27=italic]').click();app.querySelector('[data-fmt27=h1]').click()")
 ck('F02 headings and italic',"['italic','h1'].every(k=>app.querySelector('[data-fmt27='+k+']').getAttribute('aria-pressed')==='true')&&app.querySelector('[data-fmt27=plain]').getAttribute('aria-pressed')==='false'")
 ev("app.querySelector('[data-fmt27=plain]').click();closeFormat29();current().body='first line\\nsecond line\\nthird line';preview=false;editor();selectActive34(0);formatDialog27();app.querySelector('[data-fmt27=bold]').click()")
 ck('F01 source whole-row bold',"current().body.startsWith('**first line**')")
 ev("closeFormat29();current().body='alpha beta gamma\\nsecond line\\nthird line';preview=true;editor();let f=app.querySelector('.rich-edit28');f.focus();let n=f.querySelector('.paragraph').firstChild,r=document.createRange();r.setStart(n,6);r.setEnd(n,10);getSelection().removeAllRanges();getSelection().addRange(r);richRemember28(f);formatDialog27();app.querySelector('[data-fmt27=bold]').click()")
 ck('F01 rich selected substring bold',"current().body.startsWith('alpha **beta** gamma')&&app.querySelector('.rich-edit28 strong')?.textContent==='beta'")
 ev("closeFormat29();preview=true;state.settings.vitalButtonA5='header';state.settings.lineVitalButton=true;editor();clearRowSelect34()")
 wait(150)
 heights="[...app.querySelectorAll('.journal-line')].map(r=>[r.getBoundingClientRect().height,r.querySelector('.row-head32').getBoundingClientRect().height])"
 normal=ev(heights);ev('toggleRow34(1)');wait(250);assert normal==ev(heights),(normal,ev(heights));checks.append('F04 row heights');print('PASS F04 row heights',normal,flush=True);ev('clearRowSelect34()')
 ev("selectActive34(0);selectActive34(1)")
 ck('F06 departed grip transparent',"getComputedStyle(app.querySelector('.journal-line[data-line=\"0\"] .grip32')).backgroundColor==='rgba(0, 0, 0, 0)'")
 ev("go('settings');openSettings55('editor','contextA4')");wait(250)
 ck('F07 preview gap 6',"(()=>{let c=app.querySelector('.a6-preview .compact-context'),a=c.querySelector('.context-summary'),b=c.querySelector('.symptom-btn32');return Math.abs(b.getBoundingClientRect().top-a.getBoundingClientRect().bottom-6)<.1})()")
 ev("openSettings55('editor','context')");wait(200)
 ck('F09 preview aligned',"(()=>{let a=[...app.querySelectorAll('.ctx54 .sample-chips73>.chip')].map(e=>e.getBoundingClientRect());return a.length===2&&Math.abs(a[0].top+a[0].height/2-a[1].top-a[1].height/2)<.5})()")
 ev("openSettings55('editor','substances')");wait(220)
 ck('F08 buttons inside card',"(()=>{let c=app.querySelector('.common-names19'),r=c.getBoundingClientRect();return [...c.querySelectorAll('[data-name-add],[data-name-save],.common-name-add19 input')].every(e=>e.getBoundingClientRect().right<=r.right+1&&e.getBoundingClientRect().left>=r.left-1)})()")
 ev("state.settings.rowDragHoldB5=350;window.tempGrip73=document.createElement('button');tempGrip73.className='grip56';app.append(tempGrip73);window.holdEvents73=0;tempGrip73.addEventListener('settingsdrag73',()=>holdEvents73++);window.fakeDown73=()=>tempGrip73.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:87,pointerType:'mouse',button:0,clientX:10,clientY:10}));window.fakeEnd73=()=>window.dispatchEvent(new PointerEvent('pointerup',{pointerId:87}));fakeDown73()")
 wait(100);ev('fakeEnd73()');wait(350);ck('F03 short contact no activation','holdEvents73===0');ev('fakeDown73()');wait(400);ck('F03 long press activates','holdEvents73===1');ev('fakeEnd73();tempGrip73.remove()')
 ck('F11 removed preference and default',"!state.settings.contextStickyB4&&!groups55.some(g=>g.id==='contextFadeTrial06')&&!app.querySelector('#contextStickyB4')")
 ev("go('home');state.groupPresets['group A']=[{id:'g1',name:'P1',cas:'',form:'',detail:'',note:''}];state.groupPresets['group B']=[{id:'g2',name:'P2',cas:'',form:'',detail:'',note:''}];state.groups=['group A','group B'];openEntry('r0');current().group='group A';current().substances=inheritedProfiles73('group A');window.presetsBefore73=JSON.stringify(state.groupPresets);editor();actions('addsub');document.getElementById('subName').value='LOCAL';actions('savesub')");wait(200)
 ck('F15 real add dialog isolated',"JSON.stringify(state.groupPresets)===presetsBefore73&&current().substances.some(x=>x.name==='LOCAL'&&x.origin73==='local')")
 ev("assignGroup();document.getElementById('assignGroup').value='group B';actions('saveassign')");wait(200)
 ck('F14 group switch replaces inherited, retains local',"current().group==='group B'&&current().substances.map(x=>x.name).join('/')==='P2/LOCAL'&&JSON.stringify(state.groupPresets)===presetsBefore73")
 ck('F14 persistence through sanitizer',"sanitize(JSON.parse(JSON.stringify(state))).entries.find(x=>x.id===current().id).substances.map(x=>x.origin73).join('/')==='group/local'")
 ev("actions('presetSave')")
 ck('F15 explicit save only',"state.groupPresets['group B'].map(x=>x.name).join('/')==='P2/LOCAL'&&state.groupPresets['group A'].length===1&&!state.groupPresets['group B'].some(x=>x.origin73)")
 ev("go('home');startScope44('group','group B')");wait(200)
 for typ,key in [('group','group B'),('sub','LOCAL')]:
  if typ=='sub':ev("startScope44('sub','LOCAL')");wait(180)
  ev("app.querySelector('.info-detail-b8 summary').click()")
  ck('F12 first expansion '+typ,"(()=>{let d=app.querySelector('.info-detail-b8'),c=d.querySelector('.info-detail-content73');return d.open&&d.dataset.built==='1'&&!!c._a57&&c.children.length>0})()")
  wait(350);ev("app.querySelector('.info-detail-b8 summary').click()");wait(350);ck('F12 close '+typ,"!app.querySelector('.info-detail-b8').open")
 ev("modal('Test header','<p>test</p>')");wait(180)
 ck('F13 close title center',"(()=>{let h=overlay.querySelector('.modal>.line>h2'),x=overlay.querySelector('.modal>.line>[data-act=close]');if(!h||!x)return false;let a=h.getBoundingClientRect(),b=x.getBoundingClientRect();return Math.abs(a.top+a.height/2-b.top-b.height/2)<1})()")
 assert not errors,errors
 print('PASS',len(checks),'B19 assertions',flush=True);b.close()
