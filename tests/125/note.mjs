import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,page,wait,errors}=await start();
 const saved=await run(`const pick=x=>[x.ctxNoteFontA6,x.ctxNoteIconA6,x.ctxNoteHeightA6,x.ctxNotePosition125,x.ctxNoteFilled123];
 const s={ctxNoteFontA6:13,ctxNoteIconA6:16,ctxNoteHeightA6:34,ctxNotePosition125:'right',ctxNoteFilled123:'dot'};
 return [defaults().settings,recommended85,optsA4({}),readJournal85({entries:[],settings:{}}).settings,readJournal85(JSON.parse(JSON.stringify({entries:[],settings:s}))).settings].map(pick)`);
 console.log(saved);
 for(const a of saved.slice(0,4))assert.deepEqual(a,[12,15,26,'auto','theme']);
 assert.deepEqual(saved.at(-1),[13,16,34,'right','dot']);
 await run(`state.entries[0].context={food:'A',place:'B'};openEntry(state.entries[0].id);
 window.chip125=b=>{
 const label=b.querySelector('.note-label123'),ico=b.querySelector('svg'),dot=b.querySelector('span.note-dot123'),r=b.getBoundingClientRect();
 const inside=[label,ico,dot].filter(Boolean).every(n=>{const x=n.getBoundingClientRect();return x.left>=r.left-1&&x.right<=r.right+1&&x.top>=r.top-1&&x.bottom<=r.bottom+1});
 return [label.clientWidth,inside,!!dot,parseFloat(getComputedStyle(b).fontSize),parseFloat(getComputedStyle(ico).width),parseFloat(getComputedStyle(b).height),label.textContent.slice(0,16),label.scrollWidth>label.clientWidth+1,Math.round(r.left),Math.round(r.right),Math.round(r.top)]}`);
 await wait(480);
 let count=0;
 for(const [width,language,zoom,glass] of [[361,'zh-CN',100,true],[320,'en',115,false],[360,'ja',90,true],[350,'zh-TW',100,false]]){
  await page.setViewportSize({width,height:760});
  for(const style of ['theme','preview','dot'])for(const pos of ['auto','left','right'])for(const filled of [false,true]){
   const sizes=zoom===100?[12,15,26]:[14,19,31];
   const x=await run(`Object.assign(state.settings,{ctxNoteA3:'pill',language:'${language}',uiZoom:${zoom},glass41:${glass},ctxNotePosition125:'${pos}',ctxNoteFilled123:'${style}',ctxNoteFontA6:${sizes[0]},ctxNoteIconA6:${sizes[1]},ctxNoteHeightA6:${sizes[2]}});
    const entry=current();entry.symptom32=${filled?"'X'.repeat(250)+'\\nSECOND'":"'   '"};
    applyTheme();editor();
    const b=app.querySelector('.symptom-btn32'),r=b.closest('.compact-context').getBoundingClientRect(),c=app.querySelector('.context-chip58')?.getBoundingClientRect();
    overlay.innerHTML='<div class="reader-meta76">'+readerMeta77(entry)+'</div>';
    const sb=overlay.querySelector('.reader-note123 summary'),info=sb?chip125(sb):null;
    overlay.replaceChildren();
    return [chip125(b),info,b.dataset.align125,Math.round(r.left),Math.round(r.right),c&&Math.round(c.top)]`);
   const [a,b,k,l,r,top]=x;
   console.log(width,language,pos,style,filled,JSON.stringify(x));
   assert.equal(k,pos==='auto'?'inline':pos);
   if(!filled)assert.equal(b,null);else assert.ok(b);
   for(const z of [a,b].filter(Boolean)){
    assert.ok(z[0]>0&&z[1]);assert.equal(z[2],filled&&style==='dot');assert.ok(z.slice(3,6).every((v,i)=>Math.abs(v-sizes[i])<0.025),'CSS layout rounding');
    assert.equal(z[6].startsWith('XXX'),filled&&style==='preview');assert.equal(z[7],filled&&style==='preview')
   }
   assert.ok(a[8]>=l&&a[9]<=r);if(pos==='right')assert.ok(a[9]>r-30);
   if(pos==='auto'&&width===361&&style==='dot'&&filled)assert.ok(Math.abs(a[10]-top)<6);
   count++
  }
 }
 await run(`Object.assign(state.settings,{ctxNoteA3:'pill',language:'zh-CN',uiZoom:100,ctxNotePosition125:'auto',ctxNoteFilled123:'dot',glass41:true});applyTheme();editor()`);
 await wait(450);
 if(process.argv[2])await page.screenshot({path:process.argv[2]+'/note.png'});
 for(let i=0;i<2;i++){
  await page.locator('#app .context-disclosure').first().click();await wait(440);
  assert.equal(await page.locator('#app .symptom-btn32').count(),1)
 }
 await page.locator('#app .symptom-btn32').click();await wait(400);
 assert.equal(await page.locator('#symptomInput32').count(),1);
 await page.locator('#symptomInput32').fill('');await page.locator('[data-act=symptomsave32]').click();await wait(450);
 assert.equal(await run(`return current().symptom32===''&&!app.querySelector('.symptom-btn32 .note-dot123')`),true);
 assert.ok(await run(`state.settings.ctxNoteA3='row';applyTheme();editor();return !!app.querySelector('.compact-context>.symptom-btn32 .a6-note-arrow')`));
 assert.deepEqual(errors,[]);console.log('PASS note layouts',count);
}finally{await browser.close()}
