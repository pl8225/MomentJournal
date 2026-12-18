import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const code=readFileSync(new URL('../../native/editor-position-115.js',import.meta.url),'utf8');
function fixture(mode='center',y=395,height=90){
 let now=0,id=0;const queue=new Map(),events={},moves=[],steps=[],trace=[];
 const on=(k,f)=>{(events[k]??=[]).push(f)};
 const shell={querySelectorAll:()=>[]};
 const row={isConnected:true,closest:s=>s==='.editor-shell'?shell:null,parentElement:{querySelector:()=>null},
  getBoundingClientRect:()=>({top:y+600-c.scrollY,bottom:y+600-c.scrollY+height,left:0,right:350,height})};
 const field={isConnected:true,isContentEditable:true,matches:()=>true,closest:()=>row,getBoundingClientRect:()=>row.getBoundingClientRect()};
 const visualViewport={height:754,offsetTop:0,addEventListener:on};
 const c={performance:{now:()=>now},window:{visualViewport,addEventListener:on,scrollTo:({top})=>{moves.push(top);c.scrollY=top}},
 document:{addEventListener:on,activeElement:field,scrollingElement:{clientHeight:754,scrollHeight:5000}},app:{addEventListener:on,querySelector:s=>s.includes('journal-line')?row:null},
 innerWidth:361,innerHeight:754,scrollY:600,insetA2:{top:126,bottom:0},view:'editor',startupLocked39:false,
 state:{settings:{editorLocateA2:mode,editorGapA2:36,editorTopGapA6:72,editorSmoothA2:true,uiZoom:100}},
 syncDock46Now(){},motion20:()=>true,requestAnimationFrame:f=>{queue.set(++id,f);return id},cancelAnimationFrame:k=>queue.delete(k),
 detail885:(_,n,x)=>{trace.push(x);if(x.stage==='move')steps.push(x.delta)},getSelection:()=>null};
 vm.runInNewContext(code,c);
 const emit=(k,e={})=>{for(const f of events[k]||[])f({target:field,...e})};
 function tick(ms){const until=now+ms;while(now+16<=until){now+=16;const run=[...queue.values()];queue.clear();run.forEach(f=>f(now))}now=until}
 return {c,field,row,shell,tick,emit,moves,steps,trace,resize(h){visualViewport.height=h;emit('resize')}};
}
for(const mode of ['center','smart','top','bottom'])test('IME geometry replay / '+mode,()=>{
 for(const [y,lag] of [[398,29],[413,34],[371,61],[452,20],[356,34]]){
 const r=fixture(mode,y);r.emit('focusin');r.tick(138);r.resize(170);r.tick(lag);
 assert.equal(r.moves.length,0);r.resize(462);r.tick(800);
 assert.ok(r.steps.length<=1,JSON.stringify(r.steps));const b=r.row.getBoundingClientRect();
 assert.ok(b.top>=126&&b.bottom<=462);if(mode==='center')assert.ok(Math.abs((b.top+b.bottom)/2-294)<1);
 if(mode==='top')assert.equal(b.top,201);if(mode==='bottom')assert.equal(b.bottom,423);
 }
});
test('manual drag, wheel, detached field, lock and page exit cancel in-flight motion',()=>{
 for(const action of ['pointerdown','wheel','detach','lock','pagehide']){
 const r=fixture('center',620);r.emit('focusin');r.tick(267);assert.ok(r.moves.length);
 if(action==='detach')r.field.isConnected=false;else if(action==='lock')r.c.startupLocked39=true;else r.emit(action);
 const n=r.moves.length;r.tick(700);assert.equal(r.moves.length,n);
 }
});
test('stable tiny window eventually moves; closing IME cancels a collapse',()=>{
 const a=fixture('smart',410,24);a.emit('focusin');a.resize(170);a.tick(450);assert.equal(a.steps.length,1);
 const b=fixture();b.emit('focusin');b.resize(170);b.tick(50);b.resize(754);b.tick(900);assert.equal(b.steps.length,0);
});
test('off mode and fully visible smart rows do not scroll',()=>{
 for(const mode of ['off','smart']){const r=fixture(mode,240);r.emit('focusin');r.resize(462);r.tick(700);assert.equal(r.moves.length,0)}
});
test('long rich text uses the insertion point, not the block center',()=>{
 const r=fixture('center',100,1700),anchor={};r.field.contains=()=>true;
 r.c.getSelection=()=>({focusNode:anchor,focusOffset:0});r.c.document.createRange=()=>({setStart(){},collapse(){},getBoundingClientRect:()=>({height:22,top:525+600-r.c.scrollY,bottom:547+600-r.c.scrollY})});
 r.emit('focusin');r.resize(462);r.tick(800);assert.deepEqual(r.steps,[242]);
});
test('append animates without calling focus; motion-off scrolls once',()=>{
 for(const motion of [true,false]){const r=fixture('center',820);let n=0;r.row.animate=()=>n++;r.c.motion20=()=>motion;
 r.c.newRowLocate104(r.c.newRowAnchor104(),2);r.tick(700);assert.equal(n,Number(motion));assert.equal(r.steps.length,1);assert.equal(r.moves.length>1,motion)}
});
test('composing never re-centers; input protects visibility only',()=>{
 const r=fixture('center',300);r.emit('compositionstart');r.emit('input');r.tick(400);r.emit('compositionend');r.tick(300);assert.equal(r.moves.length,0);
});
test('a late keyboard can still move an obscured smart row',()=>{
 const r=fixture('smart',470);r.emit('focusin');r.tick(325);assert.equal(r.moves.length,0);r.resize(462);r.tick(550);assert.equal(r.steps.length,1);
});
test('sticky toolbars, safety gaps and an optional neighbor fit inside the final viewport',()=>{
 const r=fixture('smart',120);r.c.getComputedStyle=()=>({position:'sticky',top:'126px',bottom:'auto'});
 r.shell.querySelectorAll=()=>[{matches:()=>false,getBoundingClientRect:()=>({height:50,left:0,right:350,top:126,bottom:176})}];
 r.c.state.settings.editorNeighborA6=true;r.row.previousElementSibling={matches:()=>true,getBoundingClientRect:()=>({top:r.row.getBoundingClientRect().top-52})};
 r.emit('focusin');r.resize(462);r.tick(650);assert.ok(r.row.getBoundingClientRect().top-52>=179);
});
test('Markdown long line uses a temporary caret probe and removes it before drawing',()=>{
 const r=fixture('center',80,1400);let removed=0;
 Object.assign(r.field,{tagName:'TEXTAREA',isContentEditable:false,value:'abc',selectionStart:1,selectionEnd:1,offsetWidth:300,scrollTop:0,
 getBoundingClientRect:()=>({top:80+600-r.c.scrollY,bottom:1480+600-r.c.scrollY,width:300})});
 r.c.getComputedStyle=()=>({});r.c.document.body={append(){}};
 r.c.document.createElement=k=>({style:{},append(){},setAttribute(){},remove(){removed++},getBoundingClientRect:()=>k==='div'?{width:300,top:0}:{top:450,height:20}});
 r.emit('focusin');r.resize(462);r.tick(700);assert.deepEqual(r.steps,[246]);assert.ok(removed>=1);
 assert.ok(!JSON.stringify(r.trace).includes('abc'));
});
