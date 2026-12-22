import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../../native/modal-ime-129.js',import.meta.url),'utf8');
const g=vm.runInNewContext(src.slice(0,src.indexOf('const modalIme129'))+';({modalGeometry129,modalPlacement129,modalOccluded129})');
test('known double-inset trajectory is held at actual layout height, not 170',()=>{
 assert.equal(g.modalGeometry129(754,754,754,0,0).height,754);
 assert.equal(g.modalGeometry129(754,462,170,0,0).height,462);
 assert.equal(g.modalGeometry129(754,462,462,0,0).height,462);
 assert.equal(g.modalGeometry129(754,754,754,0,0).height,754);
});
test('a persistent legitimate small viewport is eventually honored, no indefinite freeze',()=>{
 assert.equal(g.modalGeometry129(754,462,170,0,249).height,462);
 assert.equal(g.modalGeometry129(754,462,170,0,250).height,170);
 assert.equal(g.modalGeometry129(754,754,462,0,0).height,462);
 assert.equal(g.modalGeometry129(754,754,462,12,0).height,462);
});
test('panned visual viewport still constrains an input dialog, but pinch zoom does not initiate IME avoidance',()=>{
 const pan=g.modalGeometry129(754,754,462,292,0);
 const viewport={reference:754,height:pan.height,top:292,scale:1};
 assert.equal(viewport.height,462);
 assert.equal(g.modalOccluded129(viewport,true,false),true);
 assert.equal(g.modalPlacement129(80,viewport.top,viewport.top+viewport.height,200,12).paddingTop,12);
 assert.equal(g.modalOccluded129(viewport,false,false),false);
 assert.equal(g.modalOccluded129({...viewport,scale:1.5},true,false),false);
 assert.equal(g.modalOccluded129({reference:754,height:754,top:0,scale:1},true,true),false);
 assert.equal(g.modalOccluded129({reference:754,height:462,top:0,scale:1},false,true),true);
});
test('centered dialog anchor stays when it fits; taller dialog is constrained before reposition',()=>{
 const visible=g.modalPlacement129(80,0,462,200,12);
 assert.equal(visible.paddingTop,80);assert.equal(visible.maxHeight,438);
 const clipped=g.modalPlacement129(300,0,462,200,12);
 assert.equal(clipped.paddingTop,250);
 const tall=g.modalPlacement129(80,0,462,600,12);
 assert.equal(tall.maxHeight,438);assert.equal(tall.paddingTop,12);
 const closed=g.modalPlacement129(80,0,754,600,12);
 assert.equal(closed.paddingTop,80);
});
test('usage, backup and export use same normalized snapshot on the common viewport frame',()=>{
 const root=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
 assert.match(src,/syncUsageViewportTrial02\(g\);sizeModalB12\(g\);sizeBackupB13\(g\)/);
 for(const [file,fn] of [['native/web-final.html','syncUsageViewportTrial02'],['native/trial06-b12.js','sizeModalB12'],['native/trial06-b13.js','sizeBackupB13']]){
  const t=root(file);
  assert.match(t,new RegExp('function '+fn+'\\(g\\)'));assert.ok(t.includes('modalIme129.geometry()'));
  assert.doesNotMatch(t,new RegExp("addEventListener\\('resize',"+fn+"[,)]"));
 }
});
test('blank gestures require both initial and final blank hits from the same entry',()=>{
 const full=readFileSync(new URL('../../native/mood-128.js',import.meta.url),'utf8');
 const code=full.slice(full.indexOf('function blankEditorTap129'),full.indexOf('function moodUI128'));
 const callbacks={};let cleared=0,entry={id:'a'};
 const app={contains:()=>true,querySelector:()=>({})},body={closest:()=>null};
 const blank={closest:s=>s==='.editor-shell'?{}:null},grip={closest:s=>s.includes('button')&&!s.includes('undo128')?{}:null};
 const fakeClick=()=>({target:blank,clientX:100,clientY:100});
 const sandbox={window:{addEventListener:(n,cb)=>callbacks[n]=cb},document:{body,documentElement:{}},app,view:'editor',overlay:{children:[]},current:()=>entry,rowMode34:false,wholeRow38:null,clearRowSelect34:()=>cleared++,clearSingle55(){},formatState32(){},Math};
 vm.runInNewContext(code,sandbox);
 callbacks.pointerdown({target:grip,isPrimary:true,clientX:100,clientY:100});callbacks.click(fakeClick());assert.equal(cleared,0);
 callbacks.pointerdown({target:blank,isPrimary:true,clientX:100,clientY:100});entry={id:'b'};callbacks.click(fakeClick());assert.equal(cleared,0);
 callbacks.pointerdown({target:blank,isPrimary:true,clientX:100,clientY:100});callbacks.click(fakeClick());assert.equal(cleared,1);
});
test('new actual intake initializes oral route; existing route untouched',()=>{
 const html=readFileSync(new URL('../../native/web-final.html',import.meta.url),'utf8');
 const m=html.match(/let route=(u\?\(u\.route\|\|''\):'口服'),routeChoice=/);
 assert.ok(m);const run=u=>vm.runInNewContext(m[1],{u});
 assert.equal(run(null),'口服');assert.equal(run({route:''}),'');assert.equal(run({route:'custom'}),'custom');
});

function gripBridge129(){
 const src=readFileSync(new URL('../../native/web-final.html',import.meta.url),'utf8');
 const code=src.slice(src.indexOf('let gripPress129=null;'),src.indexOf('function paintDrag35'));
 const appEvents={},windowEvents={},started=[];
 let now=0,entry={id:'a'};
 vm.runInNewContext(code,{app:{addEventListener:(n,cb)=>appEvents[n]=cb},window:{addEventListener:(n,cb)=>windowEvents[n]=cb},
  current:()=>entry,performance:{now:()=>now},drag32:null,startRowDragB5:h=>started.push(h),Math});
 function pointer(h,id=12){appEvents.pointerdown({target:{closest:()=>h},pointerType:'touch',isPrimary:true,pointerId:id,clientX:100,clientY:100})}
 function touch(h){appEvents.touchstart({target:{closest:()=>h},touches:[{}],changedTouches:[{clientX:100,clientY:100,identifier:0}]})}
 return {pointer,touch,started,windowEvents,setTime:x=>now=x,setEntry:x=>entry={id:x}};
}
test('grip hit is stable in both directions across pointerdown and touchstart',()=>{
 const a={isConnected:true},b={isConnected:true};
 const nonGrip=gripBridge129();nonGrip.pointer(null);nonGrip.touch(b);assert.deepEqual(nonGrip.started,[]);
 const retargeted=gripBridge129();retargeted.pointer(a);retargeted.touch(b);assert.deepEqual(retargeted.started,[a]);
 const removed=gripBridge129();removed.pointer({isConnected:false});removed.touch(b);assert.deepEqual(removed.started,[]);
});
test('cancel, release, blur clear stale grip capture; standalone touch keeps fallback',()=>{
 const a={isConnected:true},b={isConnected:true};
 for(const event of ['pointercancel','pointerup','blur']){
  const bridge=gripBridge129();bridge.pointer(a);bridge.windowEvents[event]({pointerId:12});bridge.touch(b);assert.deepEqual(bridge.started,[b]);
 }
 const independent=gripBridge129();independent.pointer(a);independent.windowEvents.pointercancel({pointerId:99});independent.touch(b);assert.deepEqual(independent.started,[a]);
 const standalone=gripBridge129();standalone.touch(b);assert.deepEqual(standalone.started,[b]);
});
