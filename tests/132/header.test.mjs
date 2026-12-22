import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const html=read('native/web-final.html'), find=read('native/reading-75.js'), mood=read('native/mood-128.js');
function snippet(s,a,b){const begin=s.indexOf(a),end=s.indexOf(b,begin);assert.ok(begin>=0&&end>begin);return s.slice(begin,end)}
test('autosave and live pulse cannot add a row; only explicit search occupies a new row',()=>{
 const editor=snippet(html,'function editorV12()','editor=editorV12;');
 assert.match(editor,/<div class="editbar"><div class="editor-controls132">/);
 assert.match(editor,/<div class="editor-controls132">\$\{btn\('back','返回','back'\)\}<div class="editor-actions132">.*?<\/div>\$\{btn\('more','更多','more'\)\}<span [^>]*id="saved" class="save"/);
 assert.match(find,/\.editor-actions132\{[^}]*overflow-x:auto[^}]*scrollbar-width:none/);
 assert.match(find,/\.editor-controls132 \.undo128>\.iconbtn\{[^}]*min-inline-size:var\(--editor-touch132\)/);
 assert.match(find,/\.editor-controls132 \.iconbtn,#app \.editor-controls132 \.undo128>\.iconbtn\{inline-size:calc\(32px \/ var\(--card-zoom21,1\)\)/);
 assert.match(find,/\.editbar\.find-header75\{flex-flow:column nowrap;align-items:stretch\}/);
 assert.match(find,/\.editor-controls132\{[^}]*flex-flow:row nowrap/);
 assert.match(find,/\.editor-controls132 #saved\{[^}]*position:absolute[^}]*pointer-events:none/);
 assert.match(find,/\.live-hr b\{min-inline-size:3ch;/);
 assert.match(mood,/#saved\[data-dirty128="true"\]\{[^}]*color:var\(--danger\)/);
 const mount=snippet(find,'function mountFind75()','function navigate75');
 assert.match(mount,/if\(!sessionLive75\(\)\)return;[\s\S]*?bar\.className='matches75'[\s\S]*?header\.append\(bar\)/);
 assert.match(mount,/header\.querySelector\(\x27\.editor-actions132\x27\)/);
 assert.match(mount,/controls\.querySelector\('\[data-act="more"\]'\)/);
});
test('real save path still reports pending, acknowledges success and leaves failure dirty/retryable',()=>{
 const value={nodeType:3,data:'已保存'},label={id:'saved',dataset:{dirty128:'false'},firstChild:value},entry={id:'synthetic',body:'旧内容'};
 let timer,ms,writeOk=true,calls=0;
 const ctx=vm.createContext({document:{getElementById:()=>label},tr:x=>x,current:()=>entry,loadError:false,archiveReturn:null,
  writeState58(){calls++;return writeOk},setTimeout(fn,delay){timer=fn;ms=delay;return 1},clearTimeout(){}});
 vm.runInContext(snippet(html,'let writeTimer58','function writeState58')+'\n'+snippet(html,'function updateField(key,value)','function formatPreview'),ctx);
 ctx.updateField('body','合成输入');assert.equal(calls,0);assert.equal(ms,280);assert.equal(value.data,'保存中…');assert.equal(label.dataset.dirty128,'true');
 timer();assert.equal(calls,1);assert.equal(value.data,'已保存');assert.equal(label.dataset.dirty128,'false');
 writeOk=false;ctx.updateField('body','合成失败用例');timer();assert.equal(calls,2);assert.equal(value.data,'保存失败');assert.equal(label.dataset.dirty128,'true');assert.equal(ms,1000);
 writeOk=true;timer();assert.equal(calls,3);assert.equal(value.data,'已保存');assert.equal(label.dataset.dirty128,'false');
});
