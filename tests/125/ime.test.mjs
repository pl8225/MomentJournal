import {fixture} from '../115/fixture.mjs';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const rows=JSON.parse(readFileSync(new URL('./ime.json',import.meta.url)));
for(const row of rows)for(const hz of [60,90,120])test('numeric focus '+row.serial+' @'+hz,()=>{
 const mode=({95:'smart',105:'smart',123:'off',169:'top',183:'top'})[row.serial];
 const r=fixture(mode,row.rowTop,row.height);
 if(mode==='smart'){
  r.c.state.settings.editorNeighborA6=true;
  r.row.previousElementSibling={matches:()=>true,getBoundingClientRect:()=>({top:r.row.getBoundingClientRect().top-100})};
 }
 const size=(a,b)=>{r.c.innerHeight=r.c.document.scrollingElement.clientHeight=a;r.resize(b)};
 size(row.inner,row.inner);if(row.serial===169)r.c.insetA2.top=121;
 r.emit('focusin');
 let i=0,n=0,end=0,full=0;const path=[];
 for(let t=0;t<1100;t+=1000/hz){
  while(i<row.events.length&&row.events[i][0]<=t){
   const [,k,a,b]=row.events[i++];
   if(k==='size')size(a,b);else r.c.scrollY=600+a-row.y;
  }
  if(row.serial===169&&t>=95)r.c.insetA2.top=126;
  r.at(t);
  if(!end&&r.trace.at(-1)?.stage==='finish')end=Math.round(t);
  if(r.moves.length!==n){path.push([Math.round(t),Math.round(r.c.scrollY-600+row.y),r.c.window.visualViewport.height]);n=r.moves.length}
  if(r.row.getBoundingClientRect().bottom<129)full+=1000/hz;
 }
 const b=r.row.getBoundingClientRect();
 console.log(JSON.stringify({serial:row.serial,hz,mode,steps:r.steps,path,end,full:Math.round(full),top:b.top}));
 if(mode==='off'){assert.equal(n,0);return}
 assert.ok(end&&b.top>=128&&b.bottom<=460);
 assert.ok(path.every(p=>p[2]===462));
 assert.ok(r.steps.length<=1);
 if(mode==='top')assert.ok(Math.abs(b.top-201)<=2);
 assert.ok(full<=40);
});
