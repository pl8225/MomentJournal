import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const v=read('native/virtual-98.js'),l=read('native/lifecycle-96.js');
test('B03 estimated masonry placements stay non-overlapping with stable columns and a full tail',()=>{
 const f=vm.runInNewContext(v.slice(v.indexOf('function virtualMasonryPlace102('),v.indexOf('function virtualMasonryCard102('))+';virtualMasonryPlace102');
 const p={rows:Array.from({length:573},(_,i)=>({height:100+(i%17)*13})),fullLast102:true};f(p,12,true);const columns=p.rows.map(r=>r.column102);p.rows[1].height+=200;p.rows[42].height-=40;f(p,12);assert.deepEqual(p.rows.map(r=>r.column102),columns);let ends=[0,0];for(const r of p.rows){if(r.column102==='full'){assert.equal(r.top102,Math.max(...ends));ends=[r.top102+r.height,r.top102+r.height]}else{assert.equal(r.top102,ends[r.column102]);ends[r.column102]=r.top102+r.height}}assert.equal(p.height102,Math.max(...ends)-12);
});
test('B04 both adaptive modes permit masonry and legacy layout excludes virtual section',()=>{assert.match(v,/gridHeightTrial01==='waterfall'&&\['smart','prefer'\]\.includes\(s.virtualMode100\)/);assert.match(read('native/web-final.html'),/waterfall'&&!s.hasAttribute\('data-virtual-masonry102'\)/);assert.match(v,/p\.masonry\?p\.rows\[i\]\.top102/);assert.match(v,/virtualMasonryUpdate102\(p\)/)});
test('B03 observer measurements and bounded grid overscan retain fallback',()=>{assert.match(v,/e\.borderBoxSize\?\.\[0\]\?\.blockSize/);assert.match(v,/p\.observer99\?sizes\.reduce/);assert.match(v,/p\.grid\?1\.8:2\.5/)});
test('B03 paced scroll sampling counts raw events and cancels timer on detach',()=>{assert.match(l,/setTimeout\(lifeScrollDrain101,32\)/);assert.match(l,/lifeScrollRaw101\+\+/);assert.match(l,/scroll-geometry102/);assert.match(l,/if\(!on\)\{if\(lifeScrollTimer102\)clearTimeout/);assert.match(l,/discardedEvents:lifeScrollDiscard101/)});
