import {fixture} from '../115/fixture.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
const rows=JSON.parse(readFileSync(new URL('./ime-v119.json',import.meta.url)));
// Pre-write y and scroll samples other than echoes of a recorded write
// are absolute observations, not an attribution to Android. Never inject
// a V119 application write into a replay of the new controller.
function replay(row,mode,hz){
 const r=fixture(mode,row.rowTop,row.rowBottom-row.rowTop),offset=row.y-600;
 const size=(a,b)=>{r.c.innerHeight=a;r.c.document.scrollingElement.clientHeight=a;r.resize(b)};
 size(row.inner,row.vh);r.emit('focusin');
 const path=[];let i=0,w=0;
 for(let t=0;t<1300;t+=1000/hz){
  while(i<row.events.length&&row.events[i][0]<=t){
   const [,kind,a,b]=row.events[i++];
   if(kind==='size')size(a,b);
   if(kind==='observed')r.c.scrollY=a-offset;
  }
  r.at(t);
  if(w!==r.moves.length){path.push([Math.round(t),Math.round(r.c.scrollY+offset),r.c.window.visualViewport.height]);w=r.moves.length}
 }
 const box=r.row.getBoundingClientRect();
 return {steps:r.steps,path,top:box.top,bottom:box.bottom,finish:r.trace.at(-1)?.stage};
}
for(const hz of [60,90,120])test('V119 focus and viewport traces at '+hz+' Hz',()=>{
 const failures=[];
 for(const row of rows)for(const mode of row.off?['off','smart']:['center']){
  const r=replay(row,mode,hz);
  if(mode==='center'&&hz===120)console.log(row.serial,JSON.stringify(r));
  try{
   assert.ok(r.path.every(p=>p[2]===462));
   if(mode==='off')assert.deepEqual(r.path,[]);
   else if(mode==='center'){
    assert.ok(Math.abs((r.top+r.bottom)/2-294)<=1.5);
    assert.ok(r.steps.length<=1,'duplicate placement or reversal');
    if(row.reversals)assert.ok(r.steps.every(d=>d<0),'competing with ongoing pan');
   }else{
    assert.ok(r.top>=128&&r.bottom<=460);
    if(row.final!==row.y||row.rowTop>=129&&row.rowBottom<=459)assert.deepEqual(r.steps,[]);
   }
  }catch(e){failures.push([mode,row.serial,r.steps,e.message.slice(0,70)])}
 }
 assert.deepEqual(failures,[]);
});
test('continued downward avoidance yields even if pan starts after the first resize',()=>{
 const r=fixture('center',525,80);r.emit('focusin');r.resize(462);r.tick(70);
 for(const y of [605,613,640,700,780,835,885,915]){r.c.scrollY=y;r.tick(24)}
 assert.deepEqual(r.moves,[]);r.tick(500);assert.equal(r.steps.length,1);
 assert.ok(Math.abs(r.row.getBoundingClientRect().top-254)<1);
});
test('selection takes ownership; moving the caret alone does not cancel focus',()=>{
 for(const collapsed of [false,true]){
  const r=fixture('center',365,60);r.emit('focusin');r.resize(462);r.tick(32);
  r.field.contains=()=>true;r.c.getSelection=()=>({isCollapsed:collapsed,anchorNode:{},focusNode:{}});
  r.emit('selectionchange');r.tick(480);assert.equal(r.steps.length,collapsed?1:0);
 }
});
test('a simultaneous window shrink and doubled visual inset is not a closing keyboard',()=>{
 const r=fixture('center',400,64);r.emit('focusin');r.c.innerHeight=600;r.resize(446);r.tick(34);
 r.resize(600);r.tick(600);assert.ok(Math.abs(r.row.getBoundingClientRect().top+32-363)<1.5);
});

test('a combined resize and large pan cannot leave the whole row above the header while frames stall',()=>{
 const r=fixture('smart',245,62);r.emit('focusin');r.resize(620);
 r.c.scrollY+=210;r.resize(530);
 const b=r.row.getBoundingClientRect();assert.ok(b.top>=129);
 r.tick(30);r.resize(470);r.tick(500);assert.equal(r.moves.length,1);
});
