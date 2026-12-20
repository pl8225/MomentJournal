import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,page,errors,wait}=await start();
 await run(`state.entries[0].body=Array(120).fill('Test').join('\\n');Object.assign(state.settings,{gripA3:'4',animations:false});applyTheme();openEntry(state.entries[0].id)`);await wait(550);
 const grip=page.locator('.line-editor .grip-dots33').first();
 for(const z of [100,90,120]){
  await run(`state.settings.uiZoom=${z} ;applyTheme();editor()`);await wait(200);
  assert.equal(await grip.locator('i').count(),z===100?1:4);
  if(z!==100)continue;
  const a=await grip.screenshot();
  await grip.evaluate(n=>n.innerHTML='<i></i>'.repeat(4));
  const b=await grip.screenshot();
  const delta=await page.evaluate(async urls=>{
   const pixels=await Promise.all(urls.map(async url=>{
    const img=new Image();img.src=url;await img.decode();
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
    canvas.width=img.width;canvas.height=img.height;ctx.drawImage(img,0,0);
    return ctx.getImageData(0,0,img.width,img.height).data;
   }));
   const [x,y]=pixels;
   if(x.length!==y.length)return Infinity;
   return x.reduce((m,v,i)=>Math.max(m,Math.abs(v-y[i])),0);
  },[a,b].map(x=>'data:image/png;base64,'+x.toString('base64')));
  console.log(z,'maximum channel difference',delta);
  assert.ok(delta<=3);
  if(process.argv[2]){const fs=await import('node:fs');for(const [i,x] of [a,b].entries())fs.writeFileSync(process.argv[2]+'/checked-grip-'+z+'-'+i+'.png',x)}
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
