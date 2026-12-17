import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const a=read('native/alpha3-ui.js'),w=read('native/web-final.html');
const delta=vm.runInNewContext(a.slice(a.indexOf('function locateDelta104('),a.indexOf('function locateMove104('))+';locateDelta104');
const bounds={top:150,bottom:470,a:186,b:434};const rect=(top,bottom)=>({top,bottom,height:bottom-top});
test('V104 positioning uses usable viewport and preserves fully visible smart rows',()=>{
 assert.equal(delta(rect(200,260),bounds,'smart'),0);
 assert.equal(delta(rect(20,80),bounds,'smart'),-166);
 assert.equal(delta(rect(460,520),bounds,'smart'),86);
 assert.equal(delta(rect(200,260),bounds,'center'),-80);
 assert.equal(delta(rect(200,260),bounds,'top'),14);
 assert.equal(delta(rect(200,260),bounds,'bottom'),-174);
});
test('V104 oversized rows do not get blindly centered',()=>{
 assert.equal(delta(rect(0,1000),bounds,'center'),0);
 assert.ok(delta(rect(600,1500),bounds,'center')>0);
 assert.ok(delta(rect(-900,20),bounds,'center')<0);
 assert.equal(delta(rect(150,450),bounds,'smart'),-2);
});
test('V104 shared geometry, bounded corrections, cancel and no forced focusing on append',()=>{
 assert.match(a,/const id=\+\+locateGeneration104/);assert.match(a,/t.el===document.activeElement&&t.el.isConnected/);
 assert.match(a,/state.settings.editorLocateA2!=='off'/);assert.match(a,/locateVerify104=setTimeout/);
 assert.match(a,/innerHeight-parseFloat\(cs.bottom\)\*z-r.height/);
 assert.match(w,/const anchor=newRowAnchor104\(\).*newRowLocate104\(anchor,index\)/);
 assert.doesNotMatch(a.slice(a.indexOf('function newRowLocate104'),a.indexOf('const renderA3Final')),/\.focus\(/);
});
test('V104 official JSON matches embedded defaults, including compound fields and extras',()=>{
 const src=read('native/defaults-85.js');const embedded=vm.runInNewContext(src.slice(src.indexOf('const recommended85='),src.indexOf('const clonePreset104'))+';JSON.stringify({settings:recommended85,preferences:recommendedExtras104})');
 const file=JSON.parse(read('MomentJournal_Recommended_Preset.json'));assert.equal(Object.keys(file.settings).length,344);assert.deepEqual(JSON.parse(embedded),{settings:file.settings,preferences:file.preferences});
});
test('V104 remember settings position label change preserves session-only storage fence',()=>{
 const b=read('native/trial07-b15.js');assert.match(b,/tr\('记住设置页上次位置'\)/);assert.doesNotMatch(b,/仅本次运行|this session only/);assert.match(b,/ephemeralKeysB15\.has\(String\(key\)\)/);assert.match(b,/delete result.position;delete result.toolbar/);
});
