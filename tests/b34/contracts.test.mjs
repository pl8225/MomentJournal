import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../../'+p,import.meta.url),'utf8');
test('B34 selection setting is mounted in the classic renderer and searchable',()=>{
 const b=read('native/trial07-b33.js'),s=read('native/settings-75.js');
 assert.match(b,/function mountSelection87\(\)/);
 assert.match(b,/querySelector\('#settings-motion'\)\|\|sh55\.querySelector\('\.settings-section'\)/);
 assert.match(b,/groups55\.push\(\{sec:'motion',id:'selection87'/);
 for(const k of ['勾选','多选','复选框','选中样式'])assert.ok(s.includes(k));
});
test('B34 approved SVG icons use the shared renderer',()=>{
 const b=read('native/trial07-b34.js');
 for(const k of ['sparkles88','listDots88','grip9_88'])assert.ok(b.includes(k));
 assert.match(b,/\{motion:'sparkles88',rowbarA3:'listDots88',rowDragB5:'grip9_88'\}/);
 assert.match(b,/<circle cx="6" cy="6"/);
});
test('B34 swipe guard belongs to the same pointer, not a time lock',()=>{
 const w=read('native/web-final.html'),b=read('native/trial07-b33.js');
 assert.equal((w.match(/swipedCards57\.set\(/g)||[]).length,1);
 assert.match(w,/swipedCards57\.set\(g\.card,\{serial:selectionPointerSerial57\}\)/);
 assert.match(w,/guard\.serial===selectionPointerSerial57/);
 assert.doesNotMatch(w,/performance\.now\(\)\+\d+\)\)\{\s*swipedCards57/);
 assert.match(w,/if\(ev\.isPrimary\)selectionPointerSerial57\+\+/);
 assert.match(w,/const extra=target\.closest\('\[data-select-item87\]'\)/);
});
test('B34 modal selection shares sweep feedback and updates the changed card',()=>{
 const w=read('native/web-final.html'),b=read('native/trial07-b33.js');
 assert.match(w,/:root :is\(#app,#overlay\) \.swipe-track70/);
 assert.match(b,/function paintModalSelection87\(m,changedId\)/);
 assert.match(b,/if\(!all&&c\.dataset\.id87!==changedId\)continue/);
 assert.match(b,/toggleModalSelection87=function|function toggleModalSelection87/);
});
test('B34 active capsule cache keeps the existing full-placement fallback',()=>{
 const b=read('native/trial07-b34.js');
 assert.match(b,/capCacheV88/);
 assert.match(b,/attachCapsuleFastV88\(\)/);
 assert.match(b,/capFinal87\(\)/);
 assert.match(b,/captureCapsuleV88\(\)/);
});
