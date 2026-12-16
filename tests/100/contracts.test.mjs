import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
test('V100 direct filter and search replacement share virtual build lifecycle',()=>{
 const s=read('native/web-final.html'),v=read('native/virtual-98.js');
 assert.match(s,/function filterHome25\(value\).*replaceList100\(list,entries,state\.settings\.sort==='date'\)/);
 assert.match(s,/function scheduleSearch58\(f\).*replaceList100\(entries,l,state\.settings\.sort==='date'\)/);
 assert.match(v,/function replaceList100\(list,entries,group\).*archiveDisconnect94\(\);clearFlatT7\(list\);virtualRender98/);
 assert.match(v,/takeRouteT7B2=function\(kind\)\{if\(virtualEnabled98&&\['home','calendar'\]\.includes\(kind\)\)/);
});
test('V100 rendering preference defaults full, validates enum, restores only through startup/unlock, and clears runtime on lock',()=>{
 const s=read('native/web-final.html'),v=read('native/virtual-98.js');
 assert.match(s,/virtualMode100:'full'/);
 assert.match(s,/base\.settings\.virtualMode100=\['full','smart','prefer'\]\.includes\(st\.virtualMode100\)\?st\.virtualMode100:'full'/);
 assert.match(v,/lockStartup39=function\(\.\.\.a\)\{virtualStop98\(\);clearVirtualHeights99\(\);virtualOrigin98=null;virtualEnabled98=false/);
 assert.match(v,/finishUnlock252=function\(lock\)\{if\(startupLocked39&&lock\?\.isConnected&&!document\.hidden\)virtualEnabled98=/);
 assert.match(v,/if\(!save\(\)\)\{state\.settings\.virtualMode100=old;toast/);
});
test('V100 new release identity and original-signed artifact align',()=>{
 const wf=read('.github/workflows/android.yml'),sh=read('scripts/build-gh-v100.sh'),g=read('android/app/build.gradle');
 assert.match(wf,/tags: \['v100-\*'\]/);
 assert.match(wf,/name: MomentJournal-V100-B01-original-signed/);
 assert.match(g,/versionCode 100/);assert.match(g,/versionName "1\.26\.0-alpha\.8\.fix\.1"/);
 assert.match(sh,/versionCode='100' versionName='1\.26\.0-alpha\.8\.fix\.1-trial08-b01-v100'/);
 assert.match(sh,/d74868f7242a1fdb915eb672bd4fc196bbf9f73cd49ad73fdbfdeb57d90c6023/);
});
