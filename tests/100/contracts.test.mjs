import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
test('V103 direct filter and search replacement share virtual build lifecycle',()=>{
 const s=read('native/web-final.html'),v=read('native/virtual-98.js');
 assert.match(s,/function filterHome25\(value\).*replaceList100\(list,entries,state\.settings\.sort==='date'\)/);
 assert.match(s,/function scheduleSearch58\(f\).*replaceList100\(entries,l,state\.settings\.sort==='date'\)/);
 assert.match(v,/function replaceList100\(list,entries,group\).*archiveDisconnect94\(\);clearFlatT7\(list\);virtualRender98/);
 assert.match(v,/takeRouteT7B2=function\(kind\)\{if\(virtualDestination101\(kind\)/);
});
test('V103 rendering preference defaults smart, validates enum, restores only through startup/unlock, and clears runtime on lock',()=>{
 const s=read('native/web-final.html'),v=read('native/virtual-98.js');
 assert.match(s,/virtualMode100:'smart'/);
 assert.match(s,/base\.settings\.virtualMode100=\['full','smart','prefer'\]\.includes\(st\.virtualMode100\)\?st\.virtualMode100:st\.virtualMode100==null\?'smart':'full'/);
 assert.match(v,/lockStartup39=function\(\.\.\.a\)\{virtualStop98\(\);clearVirtualHeights99\(\);virtualOrigin98=null;virtualEnabled98=false/);
 assert.match(v,/finishUnlock252=function\(lock\)\{if\(startupLocked39&&lock\?\.isConnected&&!document\.hidden\)virtualEnabled98=/);
 assert.match(v,/if\(!save\(\)\)\{state\.settings\.virtualMode100=old;select.value=old;toast/);
});
test('V103 new release identity and original-signed artifact align',()=>{
 const wf=read('.github/workflows/android.yml'),sh=read('scripts/build-gh-v103.sh'),g=read('android/app/build.gradle');
 assert.match(wf,/tags: \['v103-\*'\]/);
 assert.match(wf,/name: MomentJournal-V103-B04-original-signed/);
 assert.match(g,/versionCode 103/);assert.match(g,/versionName "1\.26\.0-alpha\.8\.fix\.4"/);
 assert.match(sh,/versionCode='103' versionName='1\.26\.0-alpha\.8\.fix\.4-trial08-b04-v103'/);
 assert.match(sh,/d74868f7242a1fdb915eb672bd4fc196bbf9f73cd49ad73fdbfdeb57d90c6023/);
});

test('V103 layout and probe guards retain fallback and reject virtual DOM in legacy cache',()=>{const v=read('native/virtual-98.js'),l=read('native/lifecycle-96.js');assert.match(v,/virtualHasDOM101\(recordList95\(\)\)/);assert.match(v,/gridHeightTrial01!=='row'/);assert.match(v,/virtualLogical101/);assert.match(l,/lifeScrollBatch101/);assert.match(l,/scrollSampling101/);assert.match(read('native/performance-885.js'),/r\.build='V103-B04'/);});
