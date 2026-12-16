import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8'),v=read('native/virtual-98.js'),w=read('native/web-final.html');
const threshold=vm.runInNewContext(v.slice(v.indexOf('function virtualThreshold103('),v.indexOf('// Eligibility for the destination'))+';virtualThreshold103');
const rows=Array.from({length:100},()=>({title:'x',tags:[],vitals:[],substances:[]})),complex=rows.map(()=>({title:'x'.repeat(60),tags:[1,2,3],vitals:[1,2,3,4]}));
test('V103 smart threshold is bounded, metadata-only, differs by layout and complexity',()=>{
 const s={virtualMode100:'smart',uiZoom:100,cardView:'normal'};
 assert.equal(threshold(rows,s,754).threshold,60);assert.ok(threshold(complex,s,754).threshold<60);
 assert.equal(threshold(rows,{...s,cardView:'compact'},754).threshold,80);
 assert.equal(threshold(rows,{...s,cardView:'grid',gridHeightTrial01:'waterfall'},754).threshold,40);
 assert.equal(threshold(rows,{...s,virtualMode100:'prefer'},754).threshold,30);
 assert.ok(threshold(rows,s,10000).threshold<=110);assert.ok(threshold(complex,s,10).threshold>=36);
 const guarded=rows.map(x=>({...x,get body(){throw Error('body may not be scanned')}}));assert.equal(threshold(guarded,s,754).threshold,60);
});
test('V103 numeric profiles are bounded, cleared and never persisted; anchor based on pre-write scroll',()=>{assert.match(v,/virtualProfiles103\.clear\(\)/);assert.match(v,/virtualProfiles103\.size>=64/);assert.match(v,/a\.size>48/);assert.match(v,/scrollBefore103\+correction\*p\.z/);assert.match(v,/profileHits103/);assert.match(v,/p\.profileMemo103\.has\(key\)/)});
test('V103 clear uses guarded confirm, not direct reset; automatic lock reset remains',()=>{const d=read('native/trial07-b3-diagnostics.js');assert.match(d,/\[data-perf-action=clear\]'\)\.onclick=confirmClearSampling103/);assert.match(v,/if\(!b\.isConnected\|\|startupLocked39\)return;b\.disabled=true;closeModal\(\);diagClear57\(\)/);assert.match(d,/lockStartup39=function\(\.\.\.a\).*diagClear57\(\)/)});
test('V103 reader isolation leaves rows mounted and turns off for precise search and contents',()=>{const s=read('native/trial07-b22.js');assert.match(s,/reader-isolation103.*content-visibility:auto/);assert.match(s,/classList\.toggle\('reader-isolation103',lines.length>=120\)/);assert.match(s,/readerFind76'\)\.onclick=.*classList\.remove\('reader-isolation103'\)/);assert.match(s,/readerToc76'\)\.onclick=.*classList\.remove\('reader-isolation103'\)/)});
test('V103 save cause booleans only and linked indices do not change persistence barrier',()=>{assert.match(w,/saveReason103=\{pendingBefore:!!pendingBefore103,positionChanged:positionChanged103,historySnapshot:!!historyChanged,pendingBeforeFlush:!!writePending58\}/);assert.match(w,/const saved=flushWrite58\(\)/);assert.match(w,/linkedRows103\(e,texts\).*rowHtml\(e,texts\[i\]\|\|'',i,linked\)/)});
