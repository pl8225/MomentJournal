import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../../native/'+f,import.meta.url),'utf8');
const w=read('web-final.html'),ui=read('alpha3-ui.js');
const part=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert.ok(i>=0&&j>i,a);return s.slice(i,j)};
const saves=part(w,'function flushWrite58()', 'function save(localRecord')+part(w,'function finish32(){','const open32base')+part(w,'function remember58(', '// A one-visit origin');
function session(){
 const c={entryId:'sample',view:'editor',record:{id:'sample',body:'demo'},state:{settings:{restorePos32:true,history32:true}},pos58:{},activeRange:{start:5},activeLine:3,contextOpen:false,window:{scrollY:120},
 diagOn57:true,diagActive57:{r:{}},enabled885:()=>true,clearFind75(){},lastSnapshot32:null,
 writePending58:false,writeTimer58:0,saved58Dirty:false,writeRetry58:0,clearTimeout(){},scheduleWrite58(){},markSaved58(){},
 writes:0,commits:0};
 c.current=()=>c.record;c.localStorage={setItem(k,v){assert.equal(k,'momentJournal.positions58');c.writes++;if(c.fail)throw Error('simulated');c.disk=JSON.parse(v)}};
 c.writeState58=()=>{c.commits++;return !c.reject};
 vm.runInNewContext(saves,c);return c;
}
test('read-only return stores one position, no journal commit, including go + finish',()=>{
 const c=session();c.remember58();c.finish32();c.finish32();
 assert.equal(c.commits,0);assert.equal(c.writes,1);assert.equal(c.diagActive57.r.saveConfirmed,true);
 assert.deepEqual(c.disk.sample,{i:3,a:5,y:120,context:false});
 c.activeRange.start++;c.finish32();assert.equal(c.disk.sample.a,6);assert.equal(c.commits,0);
});
test('pending edits and history snapshots still force persistence, failed commit stays dirty',()=>{
 const c=session();c.writePending58=true;c.reject=true;c.finish32();assert.equal(c.commits,1);assert.equal(c.writePending58,true);assert.equal(c.diagActive57.r.saveConfirmed,false);
 c.reject=false;c.finish32();assert.equal(c.commits,2);assert.equal(c.writePending58,false);
 c.lastSnapshot32={id:'sample',data:{}};c.historyChanged885=()=>true;c.recordVersion32=()=>true;
 c.finish32();assert.equal(c.commits,3);
});
test('position failure does not poison cache; old journal save path remains available',()=>{
 const c=session();c.fail=true;c.finish32();assert.equal(c.commits,1);assert.equal(c.pos58.sample,undefined);
 c.fail=false;assert.ok(c.remember58());assert.equal(c.disk.sample.y,120);
});
test('legacy position, bounded recency, backup import and restore-off',()=>{
 const c=session();c.pos58.sample={y:20,context:true};for(let i=0;i<149;i++)c.pos58['k'+i]={y:1};
 c.finish32();c.entryId='another';c.remember58();assert.equal(Object.keys(c.disk).length,150);assert.equal(c.disk.sample.y,120);
 c.mj22IsObj=x=>typeof x==='object'&&x!==null;
 vm.runInNewContext(part(w,'function mj22CleanExtras(', 'function mj22ApplyExtras('),c);
 const data=c.mj22CleanExtras({reading:{old:{y:23,context:true},...c.disk}});assert.equal(data.reading.sample.a,5);
 assert.equal(c.mj22CleanExtras({reading:{old:{y:23}}}).reading.old.y,23);
 c.state.settings.restorePos32=false;c.window.scrollY=200;c.finish32();assert.equal(c.writes,2);assert.equal(c.commits,0);
});
// Replay only viewport geometry, using the production guard, timers and scroll math.
function replay(mode='center',top=398){
 let now=0,id=0;const queue=new Map(),moves=[];
 function schedule(fn,delay){queue.set(++id,{fn,at:now+delay});return id}
 function tick(end){for(let i=0;i<100;i++){
  const next=[...queue.entries()].sort((a,b)=>a[1].at-b[1].at)[0];
  if(!next||next[1].at>end){now=end;return}
  now=next[1].at;queue.delete(next[0]);next[1].fn()
 }throw Error('timer loop')}
 const el={isConnected:true,closest:()=>({}),matches:()=>true};
 const c={performance:{now:()=>now},setTimeout:schedule,requestAnimationFrame:fn=>schedule(fn,16),clearTimeout:i=>queue.delete(i),cancelAnimationFrame:i=>queue.delete(i),
 view:'editor',current:()=>({id:'a'}),document:{activeElement:el,scrollingElement:{scrollHeight:3000,clientHeight:754}},scrollY:770,
 state:{settings:{editorLocateA2:mode,editorSmoothA2:true}},motion20:()=>true,
 window:{visualViewport:{height:754},scrollBy(o){moves.push(o.top);c.scrollY+=o.top},scrollTo(){}},
 locateTimerA2:0,locateUntilA2:0,locateFocusA2:null};
 vm.runInNewContext(part(ui,'let locateViewportHeight87=',"app.addEventListener('focusin',e=>{if(locateField104"),c);
 c.locateMeasure106=()=>{const h=c.window.visualViewport.height,y=top+770-c.scrollY,small=h<210;
 return {geometry:{height:h,offset:0},row:{},rect:small?{top:y+34,bottom:y+55,height:21}:{top:y,bottom:y+91,height:91},bounds:{top:126,bottom:h,a:140,b: h-14,z:1}}};
 c.locateRequest104(true);
 return {moves,tick,c,resize(t,h){tick(t);c.window.visualViewport.height=h;c.viewportChanged105('resize')}};
}
for(const mode of ['smart','center'])test('V112 short IME collapse: '+mode+' never reverses or scrolls using 170px',()=>{
 for(const [y,dt] of [[398,29],[413,34],[371,61],[452,20],[356,34]]){
 const r=replay(mode,y);r.resize(107,170);r.resize(107+dt,462);assert.deepEqual(r.moves,[]);r.tick(800);
 assert.ok(r.moves.every(x=>x>0));const top=y+770-r.c.scrollY;
 assert.ok(top>=126&&top+91<=462);if(mode==='center')assert.ok(Math.abs(top+45.5-294)<=2);
 }
});
test('persistent small window, normal keyboard, focus loss and close',()=>{
 const r=replay();r.resize(100,170);r.tick(210);assert.ok(r.moves[0]>0);
 const normal=replay();normal.resize(100,462);normal.tick(121);assert.ok(normal.moves[0]>0);
 for(const close of [true,false]){const s=replay();s.resize(100,170);s.tick(120);if(close)s.resize(130,754);else s.c.document.activeElement=null;s.tick(2000);assert.deepEqual(s.moves,[])}
});
test('live panel matches the full report on bounded and wrapped windows without sorting',()=>{
 const c={diagRound57:x=>x};
 vm.runInNewContext(part(read('panel-885.js'),'function panelFrames113','function controls885')+part(read('analysis-885.js'),'function stats885','function analyse885')+part(read('performance-885.js'),'function ring95','function session885'),c);
 const ring=c.ring95(5);
 for(const interval of [null,24,25,16.7,24.1,0,77,50,3]){
  if(interval!==null)ring.add({interval});
  const a=c.panelFrames113(ring.data),b=c.frames885(ring.data.map(i=>i.interval));
  assert.equal(a.n,b.n);assert.equal(a.slowRatio,b.slowRatio);
 }
});
