// CFG-001 / CFG-002 real-DOM smoke test driven through Edge headless + CDP.
// Serves the generated www payload with the same native mocks the Python browser tests use,
// then checks the dependency rows, search reveal and the settings-import core in a live page.
import {readFileSync,createReadStream,mkdtempSync,rmSync} from 'node:fs';
import {createServer} from 'node:http';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url));
const www=join(root,'www');
const edgeCandidates=[process.env.EDGE_PATH,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean);
const edge=edgeCandidates.find(p=>{try{return readFileSync(p)}catch{return false}});
if(!edge){console.log('SKIP: no Edge/Chrome executable found for the DOM smoke test');process.exit(0)}

const mock=`Object.defineProperty(window,'localStorage',{value:{length:0,key:()=>null,getItem:()=>null}});window.MJAndroidNative=true;window.MJDataNative={backupFolderInfo:async()=>({available:true,name:'TestBackups'}),listFolderBackups:async()=>({rows:[]}),writeFolderBackup:async({content})=>{window.savedFolder=content;return {id:'test',name:'test'}},chooseBackupFolder:async()=>({available:true}),exportFile:async()=>({cancelled:false})};window.MJSecurityNative={addListener:async()=>({}),appearance:async()=>{},protectRecents:async()=>{},safeInsets:async()=>({top:24,bottom:0}),available:async()=>({available:true}),authenticate:async()=>({verified:true})};let disk=new Map();const ok=v=>JSON.stringify({ok:true,value:v});window.MJEncryptedStore253={initialize:()=>ok(true),getItem:k=>ok(disk.get(k)??null),setItem:(k,v)=>{disk.set(k,v);return ok(true)},removeItem:k=>{disk.delete(k);return ok(true)},listKeys:()=>ok([...disk.keys()]),integrity:()=>ok(true),listBackups:()=>ok([])};`;

let html=readFileSync(join(www,'index.html'),'utf8');
html=html.replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,'');
html=html.replace('</body>','<script src="/mock.js"></script><script src="/app.js"></script></body>');
const appJs=readFileSync(join(www,'js','app-alpha1.js'),'utf8');

const server=createServer((req,res)=>{
 if(req.url==='/mock.js'){res.writeHead(200,{'content-type':'text/javascript'});res.end(mock);return}
 if(req.url==='/app.js'){res.writeHead(200,{'content-type':'text/javascript'});res.end(appJs);return}
 res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(html);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const port=server.address().port;
const profile=mkdtempSync(join(tmpdir(),'mj-cfg-smoke-'));
const child=spawn(edge,['--headless=new',`--remote-debugging-port=9333`,`--user-data-dir=${profile}`,'--no-first-run','--no-default-browser-check','--disable-gpu','--window-size=393,852','about:blank'],{stdio:'ignore'});
process.on('exit',()=>{try{child.kill()}catch{};try{server.close()}catch{}});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws,targets;
for(let i=0;i<60;i++){try{targets=await (await fetch('http://127.0.0.1:9333/json/list')).json();if(targets?.length)break}catch{}await sleep(250)}
assert.ok(targets?.length,'Edge CDP endpoint did not start');
const target=targets.find(t=>t.type==='page')||targets[0];
ws=new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
let seq=0;const pending=new Map();const errors=[];
ws.onmessage=ev=>{const m=JSON.parse(ev.data);if(m.id&&pending.has(m.id)){const {res,rej}=pending.get(m.id);pending.delete(m.id);m.error?rej(Error(m.error.message)):res(m.result)}else if(m.method==='Runtime.exceptionThrown'){errors.push(m.params.exceptionDetails?.exception?.description||m.params.exceptionDetails?.text||'exception')}};
const send=(method,params={})=>new Promise((res,rej)=>{const id=++seq;pending.set(id,{res,rej});ws.send(JSON.stringify({id,method,params}))});
await send('Page.enable');await send('Runtime.enable');
const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true,userGesture:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});
let booted=false;
for(let i=0;i<80;i++){try{booted=await evaluate("typeof applySettingsImport==='function' && typeof syncDeps==='function' && !!document.querySelector('#app')?.children.length");if(booted)break}catch{}await sleep(200)}
assert.ok(booted,'page did not boot: '+errors.join(' | '));

const results={};
await evaluate("go('settings')");await sleep(350);
results.deps=await evaluate(`(()=>{let q=k=>document.querySelector('[data-pref49="'+k+'"],[data-pref41="'+k+'"],[data-range32="'+k+'"],[id="'+k+'"]');let row=k=>q(k)?.closest('.pref32,.setting');let fab=row('fab20'),style=row('fabStyle20'),reset=document.getElementById('settingsFabReset20'),glass=row('glassOpacity41');return {fab:!!fab,style:!!style,reset:!!reset,glass:!!glass,styleHidden:style?.hidden,resetHidden:reset?.hidden,glassHidden:glass?.hidden,styleValue:q('fabStyle20')?.value}})()`);
assert.ok(results.deps.fab&&results.deps.style&&results.deps.reset&&results.deps.glass,'dependency rows missing: '+JSON.stringify(results.deps));
assert.equal(results.deps.styleHidden,false,'FAB on -> style visible');
assert.equal(results.deps.resetHidden,false,'FAB on -> reset position visible');

results.afterOff=await evaluate(`(()=>{let q=k=>document.querySelector('[data-pref49="'+k+'"],[data-pref41="'+k+'"],[data-range32="'+k+'"],[id="'+k+'"]');let row=k=>q(k)?.closest('.pref32,.setting');let x=q('fab20');x.checked=false;x.dispatchEvent(new Event('change',{bubbles:true}));let g=q('glass41');g.checked=false;g.dispatchEvent(new Event('change',{bubbles:true}));return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r({fab:state.settings.fab20,glass:state.settings.glass41,styleHidden:row('fabStyle20').hidden,resetHidden:document.getElementById('settingsFabReset20').hidden,glassHidden:row('glassOpacity41').hidden,glassBlurHidden:row('glassBlur41').hidden,styleValue:q('fabStyle20').value}))))})()`);
assert.equal(results.afterOff.fab,false);assert.equal(results.afterOff.glass,false);
assert.equal(results.afterOff.styleHidden,true,'FAB off -> style row hidden');
assert.equal(results.afterOff.resetHidden,true,'FAB off -> reset position hidden');
assert.equal(results.afterOff.glassHidden,true,'glass off -> opacity row hidden');
assert.equal(results.afterOff.glassBlurHidden,true,'glass off -> blur row hidden');
assert.equal(results.afterOff.styleValue,results.deps.styleValue,'hidden row keeps its control value');

results.afterOn=await evaluate(`(()=>{let q=k=>document.querySelector('[data-pref49="'+k+'"],[data-pref41="'+k+'"],[data-range32="'+k+'"],[id="'+k+'"]');let row=k=>q(k)?.closest('.pref32,.setting');let x=q('fab20');x.checked=true;x.dispatchEvent(new Event('change',{bubbles:true}));let g=q('glass41');g.checked=true;g.dispatchEvent(new Event('change',{bubbles:true}));return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r({styleHidden:row('fabStyle20').hidden,resetHidden:document.getElementById('settingsFabReset20').hidden,glassHidden:row('glassOpacity41').hidden}))))})()`);
assert.equal(results.afterOn.styleHidden,false);assert.equal(results.afterOn.resetHidden,false);assert.equal(results.afterOn.glassHidden,false);

results.search=await evaluate(`(()=>{let q=k=>document.querySelector('[data-pref49="'+k+'"],[data-pref41="'+k+'"],[data-range32="'+k+'"],[id="'+k+'"]');let x=q('fab20');x.checked=false;x.dispatchEvent(new Event('change',{bubbles:true}));field55.value='样式';field55.dispatchEvent(new Event('input',{bubbles:true}));return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r({styleHidden:q('fabStyle20')?.closest('.pref32,.setting')?.hidden,hits:[...document.querySelectorAll('.settings-hit38')].map(b=>b.textContent.trim()).filter(Boolean).slice(0,5)}))))})()`);
assert.equal(results.search.styleHidden,false,'search reveals the hidden style row: '+JSON.stringify(results.search));
field: {
 await evaluate(`field55.value='';field55.dispatchEvent(new Event('input',{bubbles:true}))`);await sleep(150);
}

results.importCore=await evaluate(`(()=>{let before={entries:state.entries.length,groups:state.groups.length,trash:state.trash.length,screenSecure:state.settings.screenSecure,commonNames:JSON.stringify(state.settings.commonNames),security21:JSON.stringify(security21)};let r=applySettingsImport({fabStyle20:'extended',glassOpacity41:70,backup32:false,passwordHash:'x',commonNames:['z'],fab20:'bad',radius32:'bad',noSuchKey:1},{mode:'replace'});let t=applySettingsImport({theme:'system',radius32:8,fabStyle20:'solid'},{mode:'replace',scope:'theme'});let m=applySettingsImport({fabStyle20:'extended',backup32:false},{mode:'merge'});return {applied:r.applied.slice().sort(),skipped:r.skipped.length,fab20:r.settings.fab20,fabStyle20:r.settings.fabStyle20,glassOpacity:r.settings.glassOpacity41,radius32:r.settings.radius32,backup32:r.settings.backup32,screenSecure:r.settings.screenSecure,commonNames:JSON.stringify(r.settings.commonNames),noSuchKey:Object.hasOwn(r.settings,'noSuchKey'),entries:r.settings.entries===undefined,themeRadius:t.settings.radius32,themeFab:t.settings.fabStyle20,theme:state.settings.theme,mergeApplied:m.applied.slice().sort(),before,guard:JSON.stringify(security21)}})()`);
assert.deepEqual(results.importCore.applied,['fabStyle20','glassOpacity41'].sort());
assert.ok(results.importCore.skipped>=5,'invalid/protected keys counted as skipped: '+results.importCore.skipped);
assert.equal(results.importCore.fab20,true,'replace resets missing allowlisted key to default');
assert.equal(results.importCore.fabStyle20,'extended');
assert.equal(results.importCore.glassOpacity,70);
assert.equal(results.importCore.radius32,defaultRadius());
assert.equal(results.importCore.noSuchKey,false);
assert.equal(results.importCore.themeRadius,8,'theme import applies theme keys');
assert.equal(results.importCore.screenSecure,results.importCore.before.screenSecure);
assert.equal(results.importCore.commonNames,results.importCore.before.commonNames);
assert.equal(results.importCore.guard,results.importCore.before.security21);

results.dialog=await evaluate(`(()=>{mj22ConfigPreview({config:'prefs',raw:{format:'moment-journal-settings',version:1,settings:{fabStyle20:'extended',backup32:false,commonNames:['x']}}},'test-settings.json');let root=document.querySelector('.modal');return {merge:!!document.getElementById('mj22CfgMerge'),replace:!!document.getElementById('mj22CfgReplace'),text:root?root.textContent:''}})()`);
assert.ok(results.dialog.merge&&results.dialog.replace,'import dialog must offer merge and replace');
assert.ok(results.dialog.text.includes('不影响记录与安全配置'),'dialog states the scope: '+results.dialog.text.slice(0,120));
await evaluate('closeModal()');
results.mergeCommit=await evaluate(`(async()=>{go('settings');mj22ConfigPreview({config:'prefs',raw:{format:'moment-journal-settings',version:1,settings:{fabStyle20:'extended',glassOpacity41:70,backup32:false,passwordHash:'x'}}},'merge.json');document.getElementById('mj22CfgMerge').click();await new Promise(r=>setTimeout(r,900));return {fabStyle20:state.settings.fabStyle20,glassOpacity41:state.settings.glassOpacity41,backup32:state.settings.backup32,entries:state.entries.length,modal:!!document.querySelector('.modal'),toast:document.querySelector('.toast')?.textContent||''}})()`);
assert.equal(results.mergeCommit.fabStyle20,'extended','merge commit persists the allowlisted value');
assert.equal(results.mergeCommit.glassOpacity41,70,'merge commit persists the numeric value');
assert.equal(results.mergeCommit.backup32,false,'merge commit leaves excluded keys untouched');
assert.equal(results.mergeCommit.entries,0,'merge commit does not touch records');
results.replaceCommit=await evaluate(`(async()=>{go('settings');mj22ConfigPreview({config:'prefs',raw:{format:'MomentJournalPreferences',version:1,settings:{fabStyle20:'solid',passwordHash:'x',commonNames:['z']}}},'replace.json');document.getElementById('mj22CfgReplace').click();await new Promise(r=>setTimeout(r,900));return {fabStyle20:state.settings.fabStyle20,glassOpacity41:state.settings.glassOpacity41,glass41:state.settings.glass41,theme:state.settings.theme,backup32:state.settings.backup32,passwordHash:state.settings.passwordHash,entries:state.entries.length,toast:document.querySelector('.toast')?.textContent||''}})()`);
assert.equal(results.replaceCommit.fabStyle20,'solid','replace applies the valid input');
assert.equal(results.replaceCommit.glassOpacity41,82,'replace restores allowlisted keys missing from the file');
assert.equal(results.replaceCommit.glass41,false,'replace resets allowlisted toggles to defaults');
assert.equal(results.replaceCommit.entries,0,'replace commit keeps records');
await evaluate("go('home')");await sleep(150);
results.errors=errors.slice(0,5);
assert.equal(errors.length,0,'page errors: '+errors.join(' | '));
console.log('CFG DOM smoke: PASS');
console.log(JSON.stringify(results,null,1));
ws.close();child.kill();server.close();
for(let i=0;i<10;i++){try{rmSync(profile,{recursive:true,force:true});break}catch{await sleep(200)}}
process.exit(0);

function stateStyleDefault(v){return v===undefined?'':v}
function defaultRadius(){return 16}
