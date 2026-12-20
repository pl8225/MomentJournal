import {start,browser} from '../885/browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [, ,file,root='.']=process.argv,results=[];
try{
 const {run,page,wait,errors}=await start(root);
 await run(`
 window.sample118=(label,t)=>{
  const shell=app.querySelector(':scope>.editor-shell,:scope>.shell');
  const anchor=view==='editor'?shell.querySelector('.line-editor'):shell.querySelector('[data-open="'+testId+'"]');
  const cs=getComputedStyle(shell),rect=shell.getBoundingClientRect();
  const effects=shell.getAnimations().map(a=>[a.id||a.animationName,a.playState,Math.round(a.currentTime||0)]);
  return {label,t,y:scrollY,h:innerHeight,vh:visualViewport.height,vo:visualViewport.offsetTop,view,
   top:rect.top,card:anchor?.getBoundingClientRect().top,transform:cs.transform,opacity:+cs.opacity,effects,
   owner:typeof flights116==='undefined'?null:flights116.get(app)?.a.effect.target===shell,
   overlay:overlay.childElementCount};
 };
 window.collect118=(label,ms)=>new Promise(resolve=>{
  const at=performance.now(),rows=[sample118(label,0)];
  function tick(t){const dt=t-at;rows.push(sample118(label,dt));if(dt<ms)requestAnimationFrame(tick);else resolve(rows)}
  requestAnimationFrame(tick)
 });
 window.seed118=structuredClone(state.entries[0]);window.testId='';
 window.prepare118=(layout,count,glass,on=true)=>{
  Object.assign(state.settings,{animations:on,animationSpeed:240,motion62:true,glass41:glass,pageAnim32:true,respectReducedMotion:true,
   virtualMode100:'prefer',recentEnabled37:false,cardView:layout==='waterfall'?'grid':layout,gridHeightTrial01:layout==='waterfall'?'waterfall':'row',
   themePreset:glass?'classic':'ocean',uiZoom:100});
  state.entries=Array.from({length:count},(_,i)=>({...structuredClone(seed118),id:'row'+i,title:'Demo '+i,pinned32:false,body:'Row '.repeat(i%9+1),date:day(new Date(Date.now()-i*86400000)),updated:Date.now()-i*1000}));
  applyTheme();go('home');
 };
 window.pick118=()=>{
  const card=[...recordList95().querySelectorAll('.entry[data-open]')].find(c=>{const r=c.getBoundingClientRect();return r.top>110&&r.top<innerHeight-140});
  if(!card)throw Error('no visible anchor');
  testId=card.dataset.open;const before=sample118('before',0);card.click();return before;
 };
 `);
 for(const [layout,count,glass] of [['normal',30,true],['normal',572,true],['grid',572,false],['waterfall',572,true]]){
  await run('prepare118("'+layout+'",'+count+','+glass+')');await wait(440);
  await run('scrollTo({top:document.scrollingElement.scrollHeight*.49,behavior:"instant"})');await wait(480);
  for(let pass=0;pass<3;pass++){
   const {before,enter}=await run('const before=pick118();return collect118("enter",390).then(enter=>({before,enter}))');
   assert.equal(enter[0].view,'editor');
   const back=await run((pass===1?'document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}))':'app.querySelector(".editbar [data-act=back]").click()')+';return collect118("back",425)');
   const last=back.at(-1);
   const hit=await run('const c=app.querySelector(\'.entry[data-open="\'+testId+\'"]\'),b=c?.getBoundingClientRect();return !!b&&c.contains(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2))');
   const delta=last.card-before.card;
   const row={layout,count,glass,pass,delta,hit,before,enter,back};results.push(row);
   fs.writeFileSync(file,JSON.stringify(results));
   console.log(layout,count,pass,'error',delta.toFixed(2),'home Y',before.y,last.y,'enter',enter[0].opacity,enter[0].effects,'return',back[0].transform,'hit',hit);
  }
 }
 assert.deepEqual(errors,[]);
 for(const r of results){
  assert.ok(Math.abs(r.delta)<=2&&r.hit,'anchor '+r.delta);
  assert.ok(r.back.every(f=>f.card==null||Math.abs(f.card-r.before.card)<=3),'transient anchor drift '+r.layout);
  for(const seq of [r.enter,r.back]){
   assert.ok(seq.every(f=>f.transform==='none'&&!f.overlay),'shell must stay in layout coordinates');
   const last=seq.at(-1);
   assert.ok(seq[0].opacity<.94&&seq[0].effects.length===1&&seq[0].owner);
   assert.ok(seq.some(f=>f.opacity>seq[0].opacity+.01&&f.opacity<.99));
   assert.ok(seq.every((f,i)=>!i||f.opacity>=seq[i-1].opacity-.001));
   assert.ok(last.opacity===1&&!last.effects.length&&!last.owner);
  }
 }
}finally{await browser.close()}
