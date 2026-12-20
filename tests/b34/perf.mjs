/* Separate normal-speed timing: headless, no slow-motion, no demo waits. */
import { chromium } from 'playwright-core';import fs from 'node:fs';import path from 'node:path';
const source=process.env.APP_JS||'www/js/app-alpha1.js',label=process.env.APP_LABEL||source;
const mock=fs.readFileSync('tests/alpha3-browser.py','utf8').split("mock='''")[1].split("'''")[0];
let html=fs.readFileSync('www/index.html','utf8').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,'');
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:852},isMobile:true,hasTouch:true,locale:'zh-CN'});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.setContent(html);await p.addScriptTag({content:mock});await p.addScriptTag({content:fs.readFileSync(source,'utf8')});await p.waitForTimeout(300);
await p.evaluate(()=>{go('home');newDialog();const seed=JSON.parse(JSON.stringify(current()));go('home');state.entries=Array.from({length:80},(_,i)=>({...JSON.parse(JSON.stringify(seed)),id:'perf-'+i,title:'Synthetic perf '+i,date:day(new Date(Date.now()-i*86400000)),updated:Date.now()-i*1000}));query='';filter='all';groupFilter='all';state.settings.hrCap41=true;applyTheme();renderHome();});
await p.evaluate(()=>{window.__fastB34=null;if(typeof attachCapsuleFastV88==='function'){const original=attachCapsuleFastV88;window.__fastB34=0;attachCapsuleFastV88=function(){const result=original();if(result)window.__fastB34++;return result}}});
const measure=async active=>p.evaluate(async active=>{go('settings');await new Promise(r=>setTimeout(r,40));const t0=performance.now();go('home');const sync=performance.now()-t0;const t1=performance.now();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return {active,sync,frames:performance.now()-t1,hasCapsule:!!app.querySelector('#activeHrCapsule41')}},active);
const setSession=active=>p.evaluate(active=>{hrSession19=active?{id:'perf-live',entryId:'perf-0',start:Date.now(),points:[{t:Date.now(),v:72}]}:null;refreshCapsule41();go('home')},active);
for(const active of [true,false]){await setSession(active);for(let i=0;i<4;i++)await measure(active)}
const rows=[];for(const active of [false,true]){await p.evaluate(()=>go('home'));await setSession(active);for(let i=0;i<30;i++)rows.push(await measure(active))}
const q=(a,b)=>{const x=a.map(v=>v[b]).sort((m,n)=>m-n);return {median:+x[Math.floor(x.length/2)].toFixed(2),p95:+x[Math.floor(x.length*.95)].toFixed(2),max:+x.at(-1).toFixed(2)}};
const diagnostic=await p.evaluate(()=>({fastHits:window.__fastB34,cache:typeof capCacheV88!=='undefined'&&capCacheV88?{kind:capCacheV88.kind,anchor:capCacheV88.anchor,key:capCacheV88.key,connected:capCacheV88.node?.isConnected}:null,nowKey:typeof capKeyV88==='function'?capKeyV88():null}));
const out={label,headless:true,slowMo:0,records:80,note:'Synthetic JS route task and two rAF only; not Android/WebView frame time',active:{sync:q(rows.filter(x=>x.active),'sync'),frames:q(rows.filter(x=>x.active),'frames'),capsule:rows.filter(x=>x.active).every(x=>x.hasCapsule)},stopped:{sync:q(rows.filter(x=>!x.active),'sync'),frames:q(rows.filter(x=>!x.active),'frames'),capsule:rows.filter(x=>!x.active).every(x=>x.hasCapsule)},diagnostic,rows,errors:errs};
fs.mkdirSync('evidence/b34',{recursive:true});fs.writeFileSync(process.env.OUT_JSON||'evidence/b34/perf.json',JSON.stringify(out,null,2));console.log(JSON.stringify({active:out.active,stopped:out.stopped,errors:errs},null,2));await b.close();


