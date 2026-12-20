// Fixed settings, deterministic scroll offsets and alternation. No content is exported.
import {start,browser} from '../885/browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [out,mode='quick',base='../MomentJournal-V124']=process.argv.slice(2);
const data=[],quick=mode==='quick';
const configs=[[30,'compact','off',0],[59,'normal','prism',0],[300,'grid','quality',4],
 [1000,'waterfall','prism',8],[1000,'waterfall','off',8],[1000,'waterfall','quality',0],
 [300,'normal','quality',0],[300,'normal','off',4]];
try{
 for(const [trial,root] of (quick?['.']:[base,'.','.',base,base,'.']).entries()){
  const {run,wait,cdp,page,errors}=await start(root);
  await cdp.send('Performance.enable');
  const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(a=>[a.name,a.value]));
  await run(`window.seed121=structuredClone(state.entries[0]);window.slow121=[];
   new PerformanceObserver(l=>slow121.push(...l.getEntries().map(e=>[e.startTime,e.duration]))).observe({type:'longtask'});
   window.plan121=([n,layout,glass,pins])=>{
    Object.assign(state.settings,{glass41:glass!=='off',glassRenderB9:glass==='off'?'prism':glass,cardView:layout==='waterfall'?'grid':layout,gridHeightTrial01:layout==='waterfall'?'waterfall':'row',motion62:true,animationSpeed:240,animations:true,virtualMode100:'prefer',recentEnabled37:false});
    const t=Date.UTC(2025,2,1);
    state.entries=Array.from({length:n},(_,i)=>({...structuredClone(seed121),id:'r'+i,group:i%3?'':'A',pinned32:i<pins,updated:t-i*30000,date:day(new Date(t-i*86400000)),title:'Demo '+i,body:'中文 ABC 🙂 '.repeat(i%14+1)}));
    applyTheme();go('home')
   };
   window.writes121=()=>{const t=performance.now(),writes=[];
    const stop=new MutationObserver(list=>{for(const m of list)if(m.target.matches?.('.grid-section-trial01,.entry,.virtual-spacer98'))writes.push(m.attributeName)});
    stop.observe(app,{attributes:true,subtree:true,attributeFilter:['style','class']});
    return {t,writes,stop}};
   window.sample121=async action=>{
    slow121.length=0;const {t,writes,stop}=writes121();const y=scrollY;
    if(action==='scroll')scrollTo(0,0);else go(action);
    const sync=performance.now()-t,times=[],positions=[],first=()=>new Promise(ok=>requestAnimationFrame(()=>ok(performance.now()-t)));
    for(let i=0;i<(action==='scroll'?42:3);i++){
     times.push(await first());
     if(action==='scroll'){positions.push(scrollY);scrollTo({top:Math.min(i,41-i)*161,behavior:'instant'})}
    }
    stop.disconnect();return {sync,times,positions,writes:writes.length,y,route:view,virtual:!!virtualActive98,mounted:virtualActive98?.nodes.size,created:virtualActive98?.created};
   }`);
  for(const cfg of (quick?[configs[1],configs[3]]:configs)){
   const [n,layout,glass,pins]=cfg;
   await run('plan121('+JSON.stringify(cfg)+')');await wait(420);
   for(const op of (mode==='full'?['calendar','home',...(n===59?['settings','home']:[]),'scroll']:mode==='gpu'?['scroll']:mode==='route'&&n===59?['calendar','home','settings','home']:quick?['calendar','home','scroll']:['calendar','home'])){
    const a=await metrics(),r=await run('return sample121("'+op+'")');await wait(140);const b=await metrics();
    const extra=await run('return {long:slow121.slice(),nodes:app.querySelectorAll(".entry").length,reason:virtualReason100}');
    const perf={};for(const k of ['LayoutCount','RecalcStyleCount','LayoutDuration','RecalcStyleDuration','TaskDuration','JSHeapUsedSize'])perf[k]=b[k]-a[k];
    data.push({trial,v:root==='.'?125:124,n,layout,glass,pins,op,...r,...extra,perf});fs.writeFileSync(out,JSON.stringify(data));
    assert.equal(r.route,op==='scroll'?'home':op);if(op!=='calendar'&&op!=='settings')assert.ok(extra.nodes>0);
    if(op==='scroll')assert.ok(Math.max(...r.positions)>300);
    await wait(210);
   }
   if(quick){
    const ok=await run(`query="Demo 19";renderHome();const list=recordList95();
     const match=[...list.querySelectorAll('[data-open]')].every(x=>state.entries.find(e=>e.id===x.dataset.open)?.title.includes("Demo 19")||x.closest('.pin-wrap-trial02'));
     query="";renderHome();return match`);assert.ok(ok);
   }
  }
  console.log(trial,root,data.length);assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close()}