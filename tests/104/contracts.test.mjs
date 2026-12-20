import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
test('V104 official JSON matches embedded defaults, including compound fields and extras',()=>{
 const src=read('native/defaults-85.js');const embedded=vm.runInNewContext(src.slice(src.indexOf('const recommended85='),src.indexOf('const clonePreset104'))+';JSON.stringify({settings:recommended85,preferences:recommendedExtras104})');
 const file=JSON.parse(read('MomentJournal_Recommended_Preset.json'));const {ctxNotePosition125,...original}=file.settings;
 assert.equal(ctxNotePosition125,'auto');assert.equal(Object.keys(original).length,345);assert.deepEqual(JSON.parse(embedded),{settings:file.settings,preferences:file.preferences});
});
test('V104 remember settings position label change preserves session-only storage fence',()=>{
 const b=read('native/trial07-b15.js');assert.match(b,/tr\('记住设置页上次位置'\)/);assert.doesNotMatch(b,/仅本次运行|this session only/);assert.match(b,/ephemeralKeysB15\.has\(String\(key\)\)/);assert.match(b,/delete result.position;delete result.toolbar/);
});
