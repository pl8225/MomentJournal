import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src=fs.readFileSync(new URL('../../native/interaction-91.js',import.meta.url),'utf8');
const code=src.slice(src.indexOf('function traceSummary91('),src.indexOf('diagReport57=function(){const r=traceReportBase91'));
const summary=rows=>JSON.parse(JSON.stringify(vm.runInNewContext(code+'\ntraceSummary91(rows)',{rows})));
const down=(id,target='calendar.date')=>({stage:'down',gesture:id,target,route:'calendar'});
const up=(id,target='calendar.date')=>({stage:'up',gesture:id,target,holdMs:40,moves:0});
test('V91 detects a completed eligible missing-click candidate, not the last open sequence',()=>{assert.deepEqual(summary([down(1),up(1),down(2),up(2)]).possibleMissingClick,[{gesture:1,route:'calendar',target:'calendar.date'}])});
test('V91 observed app click or calendar action prevents missing-click false positive',()=>{for(const stage of ['click','app-click','calendar-date-start','calendar-date-rendered','action-start','recovery-execute'])assert.equal(summary([down(1),up(1),{stage,gesture:1},down(2)]).possibleMissingClick.length,0)});
test('V91 cancellation, movement, or different hit target is not counted as missing click',()=>{for(const rows of [[down(1),up(1),{stage:'cancel',gesture:1}],[down(1),{...up(1),moves:1}],[down(1),up(1,'action.nextmonth')]])assert.equal(summary([...rows,down(2)]).possibleMissingClick.length,0)});
test('V91 generic and unknown controls remain explicitly uncertain',()=>{const s=summary([down(1,'control.other'),up(1,'control.other'),down(2,'unknown'),up(2,'unknown'),down(3)]);assert.equal(s.known,1);assert.equal(s.unknown,2);assert.equal(s.possibleMissingClick.length,0)});
test('V91 cloud workflow uses scoped original signing, manual or test branch trigger, and verified artifacts',()=>{const wf=fs.readFileSync(new URL('../../.github/workflows/android.yml',import.meta.url),'utf8');const sh=fs.readFileSync(new URL('../../scripts/build-gh-v132.sh',import.meta.url),'utf8');assert.match(wf,/workflow_dispatch:/);assert.match(wf,/secrets\.MJ_ORIGINAL_DEBUG_KEYSTORE_B64/);assert.doesNotMatch(wf,/pull_request:/);assert.match(sh,/Original signing certificate mismatch/);assert.match(sh,/apksigner.*verify/);assert.match(sh,/verify-build-88\.mjs verify/);assert.match(sh,/mjVaultLab=false -PmjVaultAuthLab=false/);assert.match(wf,/SIGNER_V132\.txt/)});
test('V97 allows slight movement but not a real drag in missing-click analysis',()=>{assert.equal(summary([down(1),{...up(1),moves:3,movedBeyondTap:false},down(2)]).possibleMissingClick.length,1);assert.equal(summary([down(1),{...up(1),moves:3,movedBeyondTap:true},down(2)]).possibleMissingClick.length,0)});
test('V97 bounded circular buffer reports rows in chronological order',()=>{const code=src.slice(src.indexOf('var traceEnabled91'),src.indexOf('function traceMark91'));const r=vm.runInNewContext(code+';for(let i=0;i<4300;i++)tracePush91(i);[traceRows91.length,traceDropped91,traceOrdered92()[0],traceOrdered92().at(-1)]');assert.deepEqual(Array.from(r),[4096,204,204,4299])});
test('V97 trace pointerdown is sampled once in serial advancing handler',()=>{assert.doesNotMatch(src.match(/const traceEvents91=\[[^\]]*\]/)[0],/pointerdown/);const w=fs.readFileSync(new URL('../../native/web-final.html',import.meta.url),'utf8');assert.match(w,/if\(ev.isPrimary\)selectionPointerSerial57\+\+;\s*if\(traceLive91\(\)\)traceEvent91\(ev\)/)});
test('V97 cloud SDK and generated source normalization before sealing',()=>{const w=fs.readFileSync(new URL('../../.github/workflows/android.yml',import.meta.url),'utf8');assert.match(w,/android-actions\/setup-android@v4/);assert.ok(w.indexOf('cap sync android')<w.indexOf('verify-build-88.mjs stamp'));assert.ok(w.indexOf('verify-build-88.mjs stamp')<w.indexOf('npm test'));assert.match(w,/branches: \['test\/v132'\]/);assert.doesNotMatch(w,/^\s*tags:/m)});

test('V97 recognizes archive direct-handler controls in missing-click analysis',()=>{for(const target of ['archive.group-select','archive.recent-toggle','archive.filter-menu','action.homeMenu33'])assert.equal(summary([down(1,target),up(1,target),down(2)]).possibleMissingClick.length,1)});
test('V97 retains unknown recovery misses separately without asserting click loss',()=>{const target='control.other',a=summary([down(1,target),{stage:'recovery-no-target',gesture:1},up(1,target),down(2)]);assert.equal(a.possibleMissingClick.length,0);assert.equal(a.unclassifiedTaps.length,1);const b=summary([down(1,target),{stage:'recovery-no-target',gesture:1},up(1,target),{stage:'app-click',gesture:1},down(2)]);assert.equal(b.unclassifiedTaps.length,0)});
test('V97 archive geometry only uses stable same-nav same-zoom snapshot',()=>{const w=fs.readFileSync(new URL('../../native/web-final.html',import.meta.url),'utf8');const fn=w.slice(w.indexOf('function useArchiveGeometry93'),w.indexOf('const bottomResize329'));const ctx={view:'home',archiveGeometry93:{},state:{settings:{uiZoom:100}},nav:{classList:{contains:()=>false}}};ctx.bottomSnapshot93={nav:ctx.nav,v:{z:1},reserve:40};const run=()=>vm.runInNewContext('function recordSelectionView57(){return view==="home"||view==="calendar"}\n'+fn+';!!useArchiveGeometry93(nav)',ctx);assert.equal(run(),true);ctx.view='calendar';assert.equal(run(),true);ctx.view='settings';assert.equal(run(),false);ctx.view='home';ctx.state.settings.uiZoom=110;assert.equal(run(),false);ctx.state.settings.uiZoom=100;ctx.bottomSnapshot93.reserve=null;assert.equal(run(),false);ctx.bottomSnapshot93.reserve=40;ctx.archiveGeometry93=null;assert.equal(run(),false)});

test('Original package rejects extra signers, debug flags and unrelated archive content',async()=>{
 const {verifyEntries,verifyOriginal}=await import('../../scripts/release-policy.mjs');
 const b="package: name='com.qneruck.momentjournal' versionCode='132' versionName='1.28.0'";
 const s='Signer #1 certificate SHA-256 digest: d74868f7242a1fdb915eb672bd4fc196bbf9f73cd49ad73fdbfdeb57d90c6023';
 verifyOriginal(b,s);
 for(const pair of [[b,s+'\n'+s.replace('#1','#2')],[b,s.slice(0,-1)],[b+'\napplication-debuggable',s],[b.replace("versionCode='132'","versionCode='121'"),s]])assert.throws(()=>verifyOriginal(...pair));
 verifyEntries(['classes.dex','assets/public/index.html']);
 for(const n of ['assets/test/debug.json','../x','assets/.env','a.jks','x.sqlite','nested/local.properties','a.pem','assets/log.tmp'])assert.throws(()=>verifyEntries([n]));
 const workflow=fs.readFileSync(new URL('../../.github/workflows/android.yml',import.meta.url),'utf8');
 const checks=workflow.indexOf('node tests/preflight/recycle.mjs'),sign=workflow.indexOf('bash scripts/build-gh-v132.sh');
 assert.ok(checks>0&&checks<sign&&sign<workflow.indexOf('actions/upload-artifact'));
});
