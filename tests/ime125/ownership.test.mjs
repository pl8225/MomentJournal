import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fixture} from '../115/fixture.mjs';
const rows=JSON.parse(readFileSync(new URL('./replay.json',import.meta.url)));
for(const hz of [60,90,120])for(const row of rows)test('V125 '+row.mode+' '+row.segment+'/'+row.serial+' @'+hz,()=>{
 const r=fixture(row.mode,row.top,row.height);
 const size=(inner,vh)=>{r.c.innerHeight=r.c.document.scrollingElement.clientHeight=inner;r.resize(vh)};
 size(row.inner,row.inner);r.c.state.settings.editorSmoothA2=false;r.emit('focusin');
 const end=row.events.at(-1)?.[0]??0;
 let k=0,n=0,min=1000;const path=[];
 for(let t=0;t<1000;t+=1000/hz){
  while(k<row.events.length&&row.events[k][0]<=t){
   const [,type,v,h]=row.events[k++];
   if(type==='size')size(v,h);
   else{r.c.scrollY=600+v-row.y;r.emit('scroll',{target:r.c.document})}
  }
  r.at(t);const box=r.row.getBoundingClientRect();
  min=Math.min(min,box.bottom-129);
  if(n!==r.moves.length){n=r.moves.length;path.push([Math.round(t),r.c.scrollY-600+row.y,r.c.window.visualViewport.height])}
 }
 const b=r.row.getBoundingClientRect();
 console.log(JSON.stringify({hz,id:row.segment+'/'+row.serial,mode:row.mode,min,top:b.top,path,end,steps:r.steps}));
 if(row.mode==='off'){
  assert.equal(n,0);assert.equal(b.top,41,'external-only trace must still reproduce the obstruction');return;
 }
 assert.ok(r.steps.length<=1,'do not spend two placements on one pan');
 assert.ok(path.every(([t,,h])=>t>=end&&h===462),'write during ongoing external displacement');
 assert.ok(b.top>=128&&b.bottom<=460);
 if(row.mode==='center')assert.ok(Math.abs((b.top+b.bottom)/2-294)<=2);
 else assert.ok(b.top<=166,'do not force the top alignment offset in smart mode');
});
test('composition interrupts an active centering trajectory, then resumes visibility only',()=>{
 const r=fixture('center',380,55);r.resize(462);r.emit('focusin');r.tick(115);
 r.emit('compositionstart');const count=r.moves.length;r.emit('input',{isComposing:true});r.tick(520);
 assert.equal(r.moves.length,count);r.emit('compositionend');r.tick(350);assert.equal(r.moves.length,count);
});
test('non-collapsed selection at click cannot recreate a cancelled task',()=>{
 const r=fixture('center',343,55);r.field.contains=()=>true;
 r.field.closest=s=>s==='[data-index]'?r.field:r.row;r.c.getSelection=()=>({isCollapsed:false,anchorNode:{},focusNode:{}});
 r.field.getBoundingClientRect=()=>r.row.getBoundingClientRect();
 r.emit('focusin');r.emit('selectionchange');r.emit('click');r.tick(500);assert.equal(r.moves.length,0);
});
test('off focus cancels a pending editor restoration even with no placement task',()=>{
 const r=fixture('off');const value=()=>r.c.getEpoch();
 // Use an injected getter only in the fixture to reproduce the renderer guard.
 const old=value();r.emit('focusin');assert.notEqual(old,value());r.tick(700);assert.deepEqual(r.moves,[]);
});
test('focus moving to another row cancels the original task and viewport watch',()=>{
 const r=fixture('center',380,50);r.emit('focusin');r.resize(462);r.tick(112);
 const second={...r.field,closest:()=>({...r.row,getBoundingClientRect:()=>({top:269,bottom:319,height:50,left:0,right:330})})};
 r.emit('focusout');r.c.document.activeElement=second;r.emit('focusin',{target:second});const n=r.moves.length;r.tick(500);
 assert.equal(r.moves.length,n);
});

test('a single resize and then a native pan do not fight over a partly visible lower row',()=>{
 const r=fixture('smart',410,90);r.emit('focusin');r.c.innerHeight=462;r.resize(462);r.tick(32);
 for(const y of [610,630,660,685]){r.c.scrollY=y;r.emit('scroll',{target:r.c.document});r.tick(16)}
 r.emit('scrollend',{target:r.c.document});r.tick(400);assert.equal(r.moves.length,0);
});
test('scrollend hands control back without another fixed wait',()=>{
 const r=fixture('smart',285,64);r.c.state.settings.editorSmoothA2=false;
 r.emit('focusin');r.c.innerHeight=462;r.resize(170);r.tick(32);r.resize(462);
 for(const y of [620,690,760,810,845]){r.c.scrollY=y;r.emit('scroll',{target:r.c.document});r.tick(16)}
 assert.equal(r.moves.length,0);r.emit('scrollend',{target:r.c.document});r.tick(16);
 assert.equal(r.steps.length,1);r.tick(500);assert.equal(r.steps.length,1);
});

for(const valid of [true,false])test('only a matching, current native layout may claim a clipped bottom row / '+valid,()=>{
 const r=fixture('center',573,62);r.c.window.devicePixelRatio=3;
 r.emit('focusin');r.c.innerHeight=462;r.resize(462);
 r.emit('editorFrame125',{height:1386,epoch:r.c.imeEpoch-(valid?0:1)});r.tick(32);
 assert.equal(r.moves.length>0,valid);
 if(valid)assert.ok(r.row.getBoundingClientRect().bottom<=460);
 r.tick(600);assert.equal(r.steps.length,1);
 assert.ok(r.moves.every((v,i)=>v>=(r.moves[i-1]??600)));
 assert.ok(Math.abs(r.row.getBoundingClientRect().top-263)<=2);
});
test('unmatched visual height or real external pan takes precedence over a native frame',()=>{
 const r=fixture('center',573,62);r.c.window.devicePixelRatio=3;
 r.emit('focusin');r.c.innerHeight=462;r.resize(170);
 r.emit('editorFrame125',{height:1386,epoch:r.c.imeEpoch});r.tick(32);
 assert.deepEqual(r.moves,[]);r.c.scrollY+=20;r.emit('scroll',{target:r.c.document});r.resize(462);
 r.tick(32);assert.deepEqual(r.moves,[]);
});

for(const [y,h] of [[573,63],[430,63],[105,63]])test('smart focus animates early visibility correction '+y,()=>{
 for(const [smooth,global] of [[true,true],[true,false],[false,true]]){
  const r=fixture('smart',y,h);r.c.state.settings.editorSmoothA2=smooth;r.c.motion20=()=>global;
  if(y===105)r.resize(462);
  r.emit('focusin');if(y!==105)r.resize(462);r.tick(700);
  const target=600+(y<129?y-129:y+h-459);
  assert.equal(r.steps.length,1);
  assert.equal(r.moves.at(-1),target);
  assert.equal(r.moves.length>1,smooth&&global);
  assert.ok(r.moves.every((v,i)=>(v-(r.moves[i-1]??600))*(target-600)>=0));
 }
});
test('smart motion releases ownership on drag',()=>{
 const r=fixture('smart',573,63);r.emit('focusin');r.resize(462);r.tick(55);
 assert.ok(r.moves.length&&r.c.scrollY<777);r.emit('touchmove');const n=r.moves.length;
 r.tick(500);assert.equal(r.moves.length,n);
});
