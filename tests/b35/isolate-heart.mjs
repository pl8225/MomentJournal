/* Diagnostic only; never ships a disabled UI path. Headless Chromium, mock bridge,
 * 80 synthetic records, six interleaved conditions. No BLE device. */
import {chromium} from 'playwright-core';import fs from 'node:fs';
const html=fs.readFileSync('www/index.html','utf8').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^" ]+"><\/script>/g,'');
const mock=fs.readFileSync('tests/alpha3-browser.py','utf8').split("mock='''")[1].split("'''")[0];
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--no-sandbox']});
try{const p=await b.newPage({viewport:{width:393,height:852},isMobile:true,hasTouch:true,locale:'zh-CN'});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
await p.setContent(html);await p.addScriptTag({content:mock});await p.addScriptTag({content:fs.readFileSync('www/js/app-alpha1.js','utf8')});await p.waitForTimeout(300);
await p.evaluate(()=>{go('home');newDialog();const seed=JSON.parse(JSON.stringify(current()));go('home');state.entries=Array.from({length:80},(_,i)=>({...JSON.parse(JSON.stringify(seed)),id:'isolated-'+i,title:'Synthetic isolation '+i,date:day(new Date(Date.now()-i*86400000)),updated:Date.now()-i*1000}));query='';filter='all';groupFilter='all';window.isolation88={cap:updateCapValue41,floating:scheduleFloatingLayout20,glass:state.settings.glass41};state.settings.hrCap41=true;applyTheme();renderHome()});
const cases=['stopped','active','no-capsule','no-value-write','no-floating-schedule','glass-off'];const rows=[];
const step=async mode=>p.evaluate(async mode=>{
 go('settings');await new Promise(r=>setTimeout(r,30));const orig=window.isolation88;updateCapValue41=orig.cap;scheduleFloatingLayout20=orig.floating;
 const active=mode!=='stopped';hrSession19=active?{id:'isolated-live',entryId:'isolated-0',start:Date.now(),points:[{t:Date.now(),v:72}]}:null;state.settings.hrCap41=mode!=='no-capsule';state.settings.glass41=mode==='glass-off'?false:orig.glass;applyTheme();
 if(mode==='no-value-write')updateCapValue41=()=>{};
 if(mode==='no-floating-schedule'){if(floatingFrame20){cancelAnimationFrame(floatingFrame20);floatingFrame20=0}scheduleFloatingLayout20=()=>{}}
 const start=performance.now();go('home');const sync=performance.now()-start;const t=performance.now();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const frames=performance.now()-t;
 const result={mode,sync,frames,total:sync+frames,capsule:!!app.querySelector('#activeHrCapsule41')};updateCapValue41=orig.cap;scheduleFloatingLayout20=orig.floating;return result;
},mode);
for(const mode of cases)await step(mode);for(let i=0;i<12;i++)for(let j=0;j<cases.length;j++)rows.push(await step(cases[(j+i)%cases.length]));
const stat=(a,k)=>{let x=a.map(v=>v[k]).sort((x,y)=>x-y);return {median:+((x[Math.floor((x.length-1)/2)]+x[Math.ceil((x.length-1)/2)])/2).toFixed(2),p95:+x[Math.ceil(x.length*.95)-1].toFixed(2)}};
const summary=Object.fromEntries(cases.map(mode=>{const a=rows.filter(x=>x.mode===mode);return[mode,{n:a.length,sync:stat(a,'sync'),frames:stat(a,'frames'),total:stat(a,'total'),capsule:a.every(x=>x.capsule)}]}));
fs.mkdirSync('evidence/b35',{recursive:true});fs.writeFileSync('evidence/b35/heart-isolation.json',JSON.stringify({note:'Test-only disabled paths; synthetic route + two rAF, not Android frame time, no BLE hardware. Conditions rotate; test is diagnostic, not proof of root cause.',originalGlass:await p.evaluate(()=>window.isolation88.glass),summary,rows,errors},null,2));console.log(JSON.stringify({summary,errors},null,2));if(errors.length)process.exitCode=1;
}finally{await b.close()}
