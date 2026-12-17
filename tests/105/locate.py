"""Chromium with mock native storage; viewport resize is simulated, not Android IME."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));js=(root/'www/js/app-alpha1.js').read_text();results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=js);p.wait_for_timeout(250);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
 def record(case,detail=None):
  assert not errors,errors;results.append({'case':case,'detail':detail});print('PASS',case,detail,flush=True);Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
 ev('''()=>{window.originalHeight104=visualViewport.height;window.fakeHeight104=originalHeight104;Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>fakeHeight104});window.resize104=h=>{fakeHeight104=h;visualViewport.dispatchEvent(new Event('resize'))};window.scrollLog104=[];const original=window.scrollBy;window.scrollBy=(...a)=>{scrollLog104.push(a);return original(...a)};window.geometry104=i=>{let row=app.querySelector('.journal-line[data-line="'+i+'"]'),r=row.getBoundingClientRect(),b=locateBounds104(row);return {y:scrollY,top:r.top,bottom:r.bottom,height:r.height,b,focused:row.contains(document.activeElement),visible:!!b&&r.top>=b.top-3&&r.bottom<=b.bottom+3}};window.focus104=i=>app.querySelector('.journal-line[data-line="'+i+'"] :is(textarea,[contenteditable])').focus({preventScroll:true});window.seed104=(mode,format,zoom,glass,toolbar,rows=45)=>{document.activeElement?.blur();resize104(originalHeight104);const e=state.entries[0];e.body=Array.from({length:rows},(_,i)=>'Synthetic row '+i).join('\\n');e.mode=format;e.editorMode=format;e.vitals=[];e.usages=[];Object.assign(state.settings,{editorLocateA2:mode,editorSmoothA2:false,uiZoom:zoom,glass41:glass,toolbarPosition:toolbar,defaultEditorMode:format,scrollNew49:true,animations:false});applyTheme();openEntry(e.id);window.scrollTo(0,0);scrollLog104.length=0};}''')
 for format in ['rich','markdown']:
  for mode in ['smart','center','top','bottom']:
   ev('a=>seed104(a[0],a[1],100,true,"sticky-smart")',[mode,format]);wait(150)
   ev('focus104(17);resize104(470)');wait(480);g=ev('geometry104(17)');assert g['visible'] and g['focused'],(mode,format,g);record(format+' '+mode+' simulated IME',g)
 for zoom,glass,toolbar in [(85,False,'sticky-smart'),(120,True,'sticky-top'),(100,True,'sticky-bottom'),(100,False,'above')]:
  ev('a=>seed104("center","rich",...a)',[zoom,glass,toolbar]);wait(160);ev('focus104(20);resize104(460)');wait(480);g=ev('geometry104(20)');assert g['visible'],(zoom,glass,toolbar,g);record('layout '+str((zoom,glass,toolbar)),g)
 ev('seed104("center","rich",100,true,"sticky-smart");focus104(14);resize104(470)');wait(480);ev('scrollLog104.length=0;resize104(originalHeight104)');wait(550);assert ev('scrollLog104.length===0&&locateClosing87&&locateTimerA2===0');record('keyboard close cancels positioning')
 ev('seed104("center","rich",100,true,"sticky-smart");focus104(10);resize104(470);focus104(25)');wait(480);g=ev('geometry104(25)');assert g['visible'] and g['focused'];record('rapid focus change uses latest row',g)
 ev('seed104("center","rich",100,true,"sticky-smart");state.settings.editorSmoothA2=true;state.settings.animations=true;state.settings.motion62=true;applyTheme();focus104(18);resize104(470)');wait(950);g=ev('geometry104(18)');assert g['visible'] and g['focused'];record('animated center settles visible',g)
 ev('seed104("smart","rich",100,true,"sticky-smart");window.scrollTo(0,1400)');wait(200);g=ev('geometry104(19)');assert g['visible'],g;ev('focus104(19)');wait(450);g2=ev('geometry104(19)');assert g2['visible'] and abs(g2['y']-g['y'])<=2,(g,g2);record('already-visible smart row stays still',g2)
 ev('seed104("off","rich",100,true,"sticky-smart");focus104(20);resize104(470)');wait(480);assert ev('scrollLog104.length===0');record('off mode no active scroll')
 ev('seed104("center","rich",100,true,"sticky-smart",12);window.scrollTo(0,document.scrollingElement.scrollHeight)');wait(150)
 for i in range(12,18):
  before=ev('app.querySelector(".add-line").getBoundingClientRect().top');p.locator('.add-line').tap();wait(160);g=ev('geometry104('+str(i)+')');after=ev('app.querySelector(".add-line").getBoundingClientRect().top');assert g['visible'] and not g['focused'],(i,g,before,after);assert abs(after-before)<15,(i,before,after);record('append '+str(i),{'buttonBefore':before,'buttonAfter':after,'row':g})
 ev('seed104("center","markdown",100,true,"sticky-smart",1)');wait(150);before=ev('scrollY');pre=ev('app.querySelector(".add-line").getBoundingClientRect().toJSON()');ev('actions("newline")');wait(150);post=ev('app.querySelector(".add-line").getBoundingClientRect().toJSON()');assert ev('scrollY')==before,(before,ev('scrollY'),pre,post);record('short list append no unnecessary scroll')
 ev('seed104("center","markdown",100,true,"sticky-smart",12);state.settings.scrollNew49=false;scrollLog104.length=0;actions("newline")');wait(200);assert ev('scrollLog104.length===0');record('disabled new-row location no active scroll')
 # Nonmonotonic viewport geometry during the first focus.
 for mode in ['smart','center']:
  ev('m=>seed104(m,"rich",100,true,"sticky-smart")',mode);wait(180)
  ev('focus104(17);resize104(500)');wait(45);ev('resize104(503)');wait(45);ev('resize104(470)');wait(650)
  g=ev('geometry104(17)');assert g['visible'] and g['focused'] and not ev('locateClosing87'),g;record('first focus IME rebound '+mode,g)
 ev('seed104("center","rich",100,true,"sticky-smart");focus104(18);resize104(470)');wait(430)
 ev("""()=>{window.fakeOffset105=0;Object.defineProperty(visualViewport,'offsetTop',{configurable:true,get:()=>fakeOffset105});window.scrollTo(0,scrollY+280);fakeOffset105=25;visualViewport.dispatchEvent(new Event('scroll'))}""");wait(600)
 g=ev('geometry104(18)');assert g['visible'] and g['focused'],g;record('late viewport offset and pan',g)
 ev('fakeOffset105=0;visualViewport.dispatchEvent(new Event("scroll"));seed104("center","rich",100,true,"sticky-smart");focus104(18);resize104(470)');wait(80);ev('app.dispatchEvent(new Event("touchmove"));scrollLog104.length=0');wait(500);assert ev('!locateTask105&&scrollLog104.length===0');record('manual touch cancels task')
 ev('seed104("center","rich",100,true,"sticky-smart",12);state.settings.animations=true;state.settings.motion62=true;applyTheme();window.scrollTo(0,document.scrollingElement.scrollHeight)');wait(400)
 for i in range(12,16):
  before=ev('app.querySelector(".add-line").getBoundingClientRect().top');p.locator('.add-line').tap();wait(45)
  anim=ev('i=>app.querySelector(`.journal-line[data-line="${i}"]`).getAnimations().map(a=>({id:a.id,state:a.playState}))',i);after=ev('app.querySelector(".add-line").getBoundingClientRect().top');assert any(a['id']=='append105' and a['state']=='running' for a in anim),(i,anim);assert abs(after-before)<15,(before,after);record('animated append '+str(i),{'before':before,'after':after,'animations':anim})
 wait(500);g=ev('geometry104(15)');assert g['visible'] and not g['focused'];assert ev('appendAnimations105.length===0');record('animated append settled',g)
 ev('state.settings.animations=false;actions("newline")');wait(50);assert ev('!appendAnimations105.length');record('append respects animation off')
 # Actual browser touch on the first editor field, then nonmonotonic simulated IME.
 ev('seed104("center","rich",100,true,"sticky-smart");state.settings.editorSmoothA2=true;state.settings.animations=true;state.settings.motion62=true;applyTheme();window.scrollTo(0,1100)');wait(400)
 p.locator('.journal-line[data-line="17"] :is(textarea,[contenteditable])').tap();ev('resize104(500)');wait(45);ev('resize104(503)');wait(45);ev('resize104(470)');wait(950)
 g=ev('geometry104(17)');assert g['visible'] and g['focused'] and not ev('locateClosing87'),g;record('actual touch first focus with animated positioning',g)
 b.close()
