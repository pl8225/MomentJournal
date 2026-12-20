import {browser,start} from '../885/browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
try{
 const {run,errors,wait,page}=await start(process.argv[2]||'.');
 const result=await run(`
  ND260.saveJournalAsync68=()=>{throw Error('unexpected async save')};
  if(!nativeAsync68())throw Error('mock lacks journal CAS');
  const e=state.entries[0],k='momentJournal.v1';e.favorite=false;e.date=day();e.updated=Date.now();
  state.settings.cardView='normal';state.settings.calendarSort='updated';filter='all';
  go('home');if(!save())throw Error('fixture seed');
  const real=db253.commitJournal68;
  window.receipts120=[];window.fail120=false;
  db253.commitJournal68=function(...args){
   receipts120.push([Number(args[1]),args[2]===MJStore253.getItem(k)]);
   if(fail120)return JSON.stringify({ok:false});
   return real.apply(this,args);
  };
  window.card120=()=>app.querySelector('[data-fav="'+CSS.escape(e.id)+'"]');
  window.read120=()=>JSON.parse(MJStore253.getItem(k)).entries.find(x=>x.id===e.id).favorite;
  window.check120=()=>[e.favorite,read120(),card120()?.classList.contains('on')];
  const rows=[];
  for(let i=0;i<5;i++){
   if(!card120())throw Error('missing favorite button');
   card120().click();rows.push(check120())
  }
  return {rows,calls:receipts120.slice()}
 `);
 console.log(result);
 assert.equal(result.calls.length,5);assert.ok(result.calls.every(([n,b],i)=>b&&(!i||n>result.calls[i-1][0])));
 result.rows.forEach((a,i)=>assert.deepEqual(a,Array(3).fill(i%2===0)));
 await run("go('calendar')");await wait(390);
 assert.deepEqual(await run("return check120()"),[true,true,true]);
 const back=await run(`card120().click();const a=check120();go('home');return a`);
 assert.deepEqual(back,[false,false,false]);await wait(360);
 const failed=await run(`fail120=true;card120().click();
  const failed={state:check120(),dirty:saved58Dirty,pending:writePending58};
  fail120=false;const retry=flushWrite58();
  const restored=sanitize(JSON.parse(MJStore253.getItem('momentJournal.v1')));
  return {failed,retry,readback:restored.entries.find(e=>e.id===state.entries[0].id).favorite,calls:receipts120.length}`);
 console.log(failed);
 assert.deepEqual(failed,{failed:{state:[false,false,false],dirty:true,pending:true},retry:true,readback:false,calls:8});
 // Cold boot the actual bundle with only the mock disk carried across.
 const seed=await run("card120().click();return {disk:[...disk],id:state.entries[0].id}");
 const root=process.argv[2]||'.';
 await page.goto('about:blank');
 await page.setContent(fs.readFileSync(root+'/www/index.html','utf8').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,''));
 await page.addScriptTag({content:fs.readFileSync('tests/alpha3-browser.py','utf8').split("mock='''")[1].split("'''")[0]});
 await page.evaluate(seed=>{for(const pair of seed.disk)disk.set(...pair);window.testKey120=seed.id},seed);
 await page.addScriptTag({content:fs.readFileSync(root+'/www/js/app-alpha1.js','utf8')});
 await wait(450);
 assert.ok(await run('return state.entries.find(e=>e.id===testKey120)?.favorite'));
 console.log('PASS cold bundle reload from mock store');
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
