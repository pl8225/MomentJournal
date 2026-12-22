import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import test from 'node:test';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const mood=read('native/mood-128.js'),core=read('native/mood-core128.js'),web=read('native/web-final.html');
const slice=(s,a,b)=>{const n=s.indexOf(a),m=s.indexOf(b,n+1);assert.ok(n>=0&&m>n);return s.slice(n,m)};
const plain=x=>JSON.parse(JSON.stringify(x));
function commitFixture(linked=true,from='calendar'){
 const item={id:'old-id',date:'2026-01-01',time:'08:00',line:linked?2:null,daily:false,score:2,tags:['平静'],activities:[],energy:'',note:'',updated:1};
 const untouched={...item,id:'other-id',score:0};
 const j={id:'entry',updated:10,moods128:[item,untouched]},state={entries:[j],moods128:linked?[]:[item,untouched]};
 const box=linked?j:state;
 const owner=from==='editor'?j:null;
 const draft={...item,id:'rendered-index',score:0,note:'changed',date:'2026-01-02'};
 const refs=new Map([['rendered-index',{owner:linked?j:null,item}]]);
 const calls=[];let ok=true;let saved;
 const ctx=vm.createContext({state,owner,refs,draft,root:from==='calendar'?{}:null,sel:item.date,past:['past'],future:['future'],historyBase:'history',Date,id:()=> 'new-id',
 save(){calls.push('save');saved=plain(state);return ok},close(){calls.push('close')},index(){calls.push('index')},draw(){calls.push('draw')},moodRefresh128(){calls.push('refresh-owner')},historyButtons(){calls.push('history-buttons')},toast(t){calls.push(t)}});
 vm.runInContext(core,ctx);
 vm.runInContext(slice(mood,'function commit(remove){','function act(d){'),ctx);
 return {ctx,state,box,item,untouched,calls,setOK(v){ok=v},getSaved(){return saved}};
}
test('F05b actual commit edits a linked or independent log, keeps zero, updates date, and rebuilds calendar after successful save',()=>{
 for(const linked of [true,false]){
  const x=commitFixture(linked);
  x.ctx.commit(false);
  assert.equal(x.box.moods128.length,2);
  const changed=x.box.moods128.find(v=>v.id==='old-id');
  assert.equal(changed.score,0);assert.equal(changed.date,'2026-01-02');
  assert.equal(changed.line,linked?2:null);assert.equal(changed.note,'changed');
  assert.equal(x.box.moods128.find(v=>v.id==='other-id'),x.untouched);
  assert.equal(linked?x.state.moods128.length:x.state.entries[0].moods128.length,linked?0:2);
  assert.deepEqual(x.calls,['save','close','index','draw','心情已记录']);
  assert.equal(x.ctx.sel,'2026-01-02');
  const saved=linked?x.getSaved().entries[0].moods128:x.getSaved().moods128;
  assert.equal(saved.find(v=>v.id==='old-id').score,0);
 }
});
test('F05b actual failed save restores entry and refuses optimistic calendar redraw, retry preserves id; delete touches only selected log',()=>{
 const x=commitFixture();
 const before=JSON.stringify(x.state);const original=x.box.moods128;
 x.setOK(false);x.ctx.commit(false);
 assert.equal(JSON.stringify(x.state),before);assert.equal(x.box.moods128,original);
 assert.deepEqual(x.calls,['save','心情保存失败，请重试']);
 x.setOK(true);x.ctx.commit(false);assert.equal(x.box.moods128.length,2);
 const y=commitFixture();y.ctx.commit(true);
 assert.deepEqual(plain(y.box.moods128),[plain(y.untouched)]);
 assert.deepEqual(y.calls,['save','close','index','draw','心情已删除']);
});
test('F05b stale linked object is not rewritten as a standalone mood and stale item cannot overwrite newer data',()=>{
 const x=commitFixture();x.state.entries=[];x.ctx.commit(false);
 assert.deepEqual(x.calls,[]);assert.equal(x.state.moods128.length,0);
 const y=commitFixture();const fresh={...y.item,score:10};
 y.box.moods128=[fresh,y.untouched];y.ctx.commit(false);
 assert.deepEqual(y.calls,['记录已变化，请重新打开']);
 assert.equal(y.box.moods128[0],fresh);
});
function usageFixture(){
 let rendered='',title='',n=0;
 const fields=new Map(),fresh=k=>({value:'',checked:false,addEventListener(){},classList:{toggle(){}}});
 const doc={getElementById:k=>fields.get(k)||null};
 const modal=(t,h)=>{title=t;rendered=h;fields.clear();
  for(const m of h.matchAll(/<input\b([^>]*)>/g)){const a=m[1],id=a.match(/\bid="([^"]+)"/)?.[1];if(!id)continue;const f=fresh(id);f.value=a.match(/\bvalue="([^"]*)"/)?.[1]||'';f.checked=/\bchecked\b/.test(a);fields.set(id,f)}
  for(const s of h.matchAll(/<select\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)){const f=fresh(s[1]);const opts=[...s[2].matchAll(/<option\b[^>]*\bvalue="([^"]*)"([^>]*)>/g)];f.value=(opts.find(o=>/\bselected\b/.test(o[2]))||opts[0])?.[1]||'';fields.set(s[1],f)}
  for(const k of ['routeCustomField','siteFields','usageSiteCustom25','unitCustomField','doseErrorFields','errorHighField','errorLabel'])fields.set(k,fresh(k));
 };
 const esc=x=>String(x);
 const ctx=vm.createContext({current:()=>({substances:[]}),activeLine:1,id:()=> 'new-'+(++n),modal,document:doc,overlay:{querySelector:()=>({classList:{add(){}}})},esc,tr:s=>s});
 vm.runInContext(slice(web,'function cleanText(v,','function cleanUsage(x)')+slice(web,'function cleanUsage(x)','\nfunction ')+slice(web,'const routeNames=','\nconst extra13=')+ '\n'+slice(web,'const val=k=>',';\n')+';',ctx);
 return {ctx,fields,getTitle:()=>title,getHtml:()=>rendered};
}
test('F06 actual usageDialog and readUsageForm round-trip new default and every prior route without altering source records',()=>{
 const x=usageFixture();
 x.ctx.usageDialog(null);x.fields.get('usageName').value='合成';
 assert.equal(x.fields.get('usageRouteChoice').value,'口服');
 assert.equal(x.ctx.readUsageForm().route,'口服');
 for(const route of ['', '未知方式','口服','肌肉注射','舌下']){
  const sample={id:'old-id',line:2,name:'合成',route,doseUnit:'',amount:'',site:route==='肌肉注射'?'合成部位':'',side:route==='肌肉注射'?'左侧':''};
  const before=JSON.stringify(sample);x.ctx.usageDialog(sample);
  const saved=x.ctx.readUsageForm();
  assert.equal(saved.route,route);assert.equal(saved.id,sample.id);assert.equal(saved.line,2);assert.equal(saved.site,sample.site);assert.equal(saved.side,sample.side);assert.equal(JSON.stringify(sample),before);
 }
});
test('F02 mood heat fill wins over record-calendar mark=dot/none rules, without overriding selected days',()=>{
 // Static CSS cascade regression for the concrete overlapping selectors; no layout/pixel claim.
 const heat=mood.match(/([^{}\n]*\.calcell\.heat\.has:not\(\.sel\))\{background:color-mix\(in srgb,var\(--accent\) var\(--alpha\),transparent\)\}/)?.[1];
 assert.ok(heat);
 assert.match(heat,/#app .*\.mcal128|#app \.mcal128/);
 const spec=s=>[(s.match(/#[\w-]+/g)||[]).length,(s.match(/\.[\w-]+|\[[^\]]*\]|:root/g)||[]).length];
 const beats=(a,b)=>{const A=spec(a),B=spec(b);return A[0]>B[0]||A[0]===B[0]&&A[1]>B[1]};
 for(const mark of ['dot','none']){
  const record=web.match(new RegExp('(:root\\[data-cal-mark54='+mark+'\\] \\.calendar \\.calcell\\.has:not\\(\\.sel\\))\\{background:transparent\\}'))?.[1];
  assert.ok(record);assert.ok(beats(heat,record),heat+' must beat '+record);
 }
 assert.ok(heat.includes(':not(.sel)'));
});
