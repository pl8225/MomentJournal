"""Simulated visualViewport transitions, not real Android IME."""
import sys,os,json
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'b31'))
from browser85 import *
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p,e=boot(b);wait=p.wait_for_timeout
 def ck(n,s):
  assert not errors,errors
  assert e(s),n
  passed.append(n);print('PASS',n,flush=True)
 e("state.groups=Array.from({length:20},(_,i)=>'Group '+i);go('home');window.scrollTo(0,0)");wait(200)
 e("document.querySelector('#groupFilter').closest('.select-shell').querySelector('.select-trigger').click()");wait(220)
 ck('search picker opens',"!!popup?.menu.querySelector('input[type=search]')")
 p.locator('.select-pop input[type=search]').tap();wait(70)
 e("window.origVV87=window.visualViewport.height;window.fakeHeight87=origVV87;Object.defineProperty(window.visualViewport,'height',{configurable:true,get:()=>fakeHeight87});window.viewport87=h=>{fakeHeight87=h;visualViewport.dispatchEvent(new Event('resize'))};viewport87(490)");wait(420)
 print('picker geometry',e("[scrollY,popup.trigger.getBoundingClientRect().toJSON(),popup.menu.getBoundingClientRect().toJSON()]"),flush=True)
 ck('picker focus and stable top',"scrollY===0&&popup.menu.contains(document.activeElement)")
 ck('picker remains adjacent and visible',"(()=>{let a=popup.trigger.getBoundingClientRect(),m=popup.menu.getBoundingClientRect();return Math.min(Math.abs(m.top-a.bottom),Math.abs(m.bottom-a.top))<16&&m.bottom<=fakeHeight87+2})()")
 for i in range(3):
  e('viewport87(origVV87)');wait(180);e('viewport87(490)');wait(180)
 ck('repeat shrink and expand stable',"scrollY===0&&popup.menu.contains(document.activeElement)")
 e("viewport87(origVV87);closeSelect();go('home');newDialog();current().body=Array.from({length:45},(_,i)=>'Line '+i).join('\\n');editor();state.settings.editorLocateA2='center';state.settings.editorSmoothA2=false")
 wait(300)
 print('editable',e("[app.querySelectorAll('.journal-line').length,app.querySelector('.journal-line [contenteditable],.journal-line textarea')?.outerHTML.slice(0,180)]"),flush=True)
 e("window.locCalls87=[];window.origBy87=window.scrollBy;window.scrollBy=(...args)=>{locCalls87.push(args);return origBy87(...args)};let row87=app.querySelectorAll('.journal-line')[12];row87.querySelector('textarea,[contenteditable]').focus({preventScroll:true});viewport87(490)");wait(420)
 ck('keyboard opening triggers locate',"locCalls87.length>0")
 e("locCalls87.length=0;viewport87(origVV87)");wait(420)
 ck('keyboard closing no second locate',"locCalls87.length===0&&locateClosing87&&locateTimerA2===0")
 e("let field87=app.querySelectorAll('.journal-line')[20].querySelector('textarea,[contenteditable]');field87.focus({preventScroll:true});viewport87(490);viewport87(origVV87)");wait(420)
 ck('rapid close cancels queued locate',"locCalls87.length===0&&locateTimerA2===0")
 Path('evidence/b33/ime.json').write_text(json.dumps(passed,indent=2));print('TOTAL',len(passed));b.close()
