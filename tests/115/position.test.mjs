import test from 'node:test';
import assert from 'node:assert/strict';
import {fixture} from './fixture.mjs';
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

test('117: center survives IME plateau and native pan during interpolation',()=>{
 for(const pan of [0,35]){
  const r=fixture('center',365,60);r.emit('focusin');r.resize(610);r.tick(108);
  r.c.scrollY+=pan;r.resize(500);r.tick(32);r.resize(450);r.tick(700);
  const b=r.row.getBoundingClientRect();assert.ok(Math.abs(b.top+30-288)<1,JSON.stringify(r.moves));
  assert.ok(r.moves.every((y,i)=>y>= (r.moves[i-1]??600)&&y<=707));
 }
});
test('117: native scroll alone cannot abandon a live centering request',()=>{
 const r=fixture('center',380,60);r.emit('focusin');r.resize(470);r.tick(150);r.c.scrollY+=26;r.tick(600);
 assert.ok(Math.abs(r.row.getBoundingClientRect().top+30-298)<1,JSON.stringify(r.moves));
});
test('117: visible smart row never moves for a clipped neighbor',()=>{
 const r=fixture('smart',140,40);r.c.state.settings.editorNeighborA6=true;
 r.row.previousElementSibling={matches:()=>true,getBoundingClientRect:()=>({top:65})};
 r.emit('focusin');r.resize(460);r.tick(500);assert.deepEqual(r.moves,[]);
});
test('117: off does not restore pre-render anchor or respond to resize',()=>{
 const r=fixture('off');const old=r.c.newRowAnchor104();r.c.scrollY+=60;r.c.newRowLocate104(old,1);
 r.emit('focusin');r.resize(470);r.tick(700);assert.deepEqual(r.moves,[]);
});
test('117: a pending center must not scroll during gradual close',()=>{
 const r=fixture('center',200);r.resize(470);r.emit('focusin');r.tick(32);
 for(const h of [500,580,660,754]){r.resize(h);r.tick(84)}
 r.tick(500);assert.deepEqual(r.moves,[]);
});
test('117: stale toolbar geometry cannot drive the next interpolated frame',()=>{
 const r=fixture('center',395,60);r.emit('focusin');r.resize(470);r.tick(144);
 r.c.insetA2.top=236;r.tick(700);
 assert.ok(Math.abs(r.row.getBoundingClientRect().top+30-353)<1,JSON.stringify(r.moves));
});

test('117: visual viewport pan changes center without stale motion',()=>{
 const r=fixture('center',360,40);r.resize(470);r.emit('focusin');r.tick(130);
 r.c.window.visualViewport.offsetTop=165;r.emit('scroll');r.tick(600);
 const b=r.row.getBoundingClientRect();assert.ok(Math.abs(b.top+20-400)<1);
});
test('117: later smaller keyboard viewport reuses only live focus intent',()=>{
 for(const cancel of [true,false]){
  const r=fixture('center',245,40);r.emit('focusin');r.resize(530);r.tick(500);
  const n=r.moves.length;if(cancel)r.emit('touchmove');
  r.resize(450);r.tick(500);
  if(cancel)assert.equal(r.moves.length,n);
  else assert.ok(Math.abs(r.row.getBoundingClientRect().top+20-288)<1);
 }
});
