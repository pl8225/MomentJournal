import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const code=readFileSync(process.env.MJ_POSITION_SOURCE||new URL('../../native/editor-position-115.js',import.meta.url),'utf8');
export function fixture(mode='center',y=395,height=90){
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
 c.window.MJSecurityNative={addListener:on,editorIme125:v=>{c.imeEpoch=v.epoch}};
 vm.runInNewContext(code,c);c.getEpoch=()=>vm.runInContext('locateGeneration104',c);
 const emit=(k,e={})=>{for(const f of events[k]||[])f({type:k,target:field,...e})};
 function at(time){now=time;const run=[...queue.values()];queue.clear();run.forEach(f=>f(now))}
 function tick(ms){const until=now+ms;while(now+16<=until){now+=16;const run=[...queue.values()];queue.clear();run.forEach(f=>f(now))}now=until}
 return {c,field,row,shell,tick,at,emit,moves,steps,trace,resize(h){visualViewport.height=h;emit('resize')}};
}
