import {fixture} from '../115/fixture.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
const rows=JSON.parse(readFileSync(new URL('ime-v120.json',import.meta.url)));
for(const hz of [60,90,120])test('V120 resize and independent scroll @'+hz,()=>{
 const bad=[];
 for(const row of rows){
  // Mode is inferred from V120 moves and visibility, not persisted in the export.
  const mode=row.off?'off':row.serial<=13?'center':'smart';
  const r=fixture(mode,row.rowTop,row.rowBottom-row.rowTop),ticks=[];
  function size(a,b){r.c.innerHeight=r.c.document.scrollingElement.clientHeight=a;r.resize(b)}
  size(row.inner,row.vh);r.emit('focusin');
  let i=0,count=0,done=0;
  for(let t=0;t<1200;t+=1000/hz){
   while(i<row.events.length&&row.events[i][0]<=t){
    const [,k,a,b]=row.events[i++];
    if(k==='size')size(a,b);else r.c.scrollY=a-row.y+600;
   }
   r.at(t);
   if(r.moves.length>count){ticks.push([Math.round(t),r.c.scrollY,r.c.window.visualViewport.height]);count=r.moves.length}
   if(!done&&r.trace.at(-1)?.stage==='finish')done=Math.round(t);
  }
  const b=r.row.getBoundingClientRect(),err=Math.abs((b.bottom+b.top)/2-294);
  console.log(JSON.stringify({hz,id:row.serial,mode,done,ticks,err,steps:r.steps}));
  if(mode==='off'){assert.equal(count,0);continue}
  if(r.steps.length>1||ticks.some(x=>x[2]===170)||!done||b.top<128||b.bottom>460||
     mode==='center'&&(err>2||ticks[0][0]<row.events.at(-1)[0])||
     row.finish>=730&&done>610)bad.push([row.serial,done,r.steps,err]);
 }
 assert.deepEqual(bad,[]);
});
test('split viewport plateau, orientation change and user interruption',()=>{
 const r=fixture('center',425,52);r.emit('focusin');r.c.innerHeight=462;r.resize(170);r.tick(192);
 assert.equal(r.moves.length,0);r.resize(462);r.tick(180);r.emit('wheel');const n=r.moves.length;
 r.c.innerWidth=800;r.resize(354);r.tick(500);assert.equal(r.moves.length,n);
 const s=fixture('smart',404,40);s.emit('focusin');s.c.innerWidth=600;s.c.innerHeight=380;s.resize(380);s.tick(700);
 assert.ok(s.row.getBoundingClientRect().bottom<=377);
});
