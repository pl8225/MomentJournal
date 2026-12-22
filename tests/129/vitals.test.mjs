import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../../native/web-final.html',import.meta.url),'utf8');
const code=source.slice(source.indexOf('let measureB2=null;'),source.indexOf('const vitalBeforeB2='));
// The actual component source is executed against a deterministic DOM/PointerEvent fixture.
// This checks state transitions, not browser pointer capture delivery or Android IME.
function fixture(hrLow=100,hrHigh=102,spo2Low=95.5,spo2High=96){
 let now=0,activeElement=null,preview=null;const observers=[];
 const document={get activeElement(){return activeElement}};
 class El {
  constructor(dataset={}){this.dataset=dataset;this.handlers={};this.attrs={};this.style={};this.classList={toggle(){}};this.isConnected=true;this.width=150;this.value='';this.textContent='';this.captured=new Set();}
  addEventListener(name,handler){(this.handlers[name]??=[]).push(handler)}
  setAttribute(k,v){this.attrs[k]=v}
  setPointerCapture(id){this.captured.add(id)}
  hasPointerCapture(id){return this.captured.has(id)}
  releasePointerCapture(id){this.captured.delete(id)}
  getBoundingClientRect(){return {left:0,width:this.width,height:36}}
  focus(){activeElement=this;this.fire('focus')}
  blur(){if(activeElement===this){activeElement=null;this.fire('blur')}}
  select(){this.selectionStart=0;this.selectionEnd=this.value.length}
  fire(name,more={}){now+=16;const ev={button:0,isPrimary:true,pointerType:'touch',pointerId:1,clientX:0,clientY:0,target:this,cancelable:true,preventDefault(){this.defaultPrevented=true},...more};for(let f of this.handlers[name]??[])f(ev);return ev}
 }
 function makeNode(kind){
  const node=new El({metricB2:kind}),track=new El(),rail=new El(),fill=new El();
  const thumbs=['single','low','high'].map(k=>new El({thumbB2:k}));
  const modes=['single','range'].map(k=>new El({modeB2:k}));
  const nums=new El();nums.labels=[];
  Object.defineProperty(nums,'innerHTML',{set(markup){nums.labels=Array.from(markup.matchAll(/data-num-b2="([^"]+)"[^>]*>[\s\S]*?data-reading-b2="[^"]+"[^>]*?value="([^"]*)"/g),m=>{
   let l=new El({numB2:m[1]}),i=new El({readingB2:m[1]});i.value=m[2];l.querySelector=()=>i;i.closest=()=>l;l.input=i;return l;
  })}});
  nums.querySelectorAll=sel=>sel==='input'?nums.labels.map(l=>l.input):nums.labels;
  track.querySelector=()=>rail;track.querySelectorAll=()=>thumbs;
  node.querySelector=sel=>{if(sel==='.measure-nums-b2')return nums;if(sel==='[data-track-b2]')return track;if(sel==='.measure-line-b2')return rail;if(sel==='.measure-fill-b2')return fill;return nums.labels.find(l=>sel.includes('"'+l.dataset.numB2+'"'))?.input};
  node.querySelectorAll=sel=>sel==='[data-mode-b2]'?modes:sel==='[data-num-b2]'?nums.labels:thumbs;
  return {node,track,rail,fill,thumbs,modes,nums};
 }
 const nodes={hr:makeNode('hr'),spo:makeNode('spo')};const form=new El();for(const {node} of Object.values(nodes))node.closest=()=>form;
 const ctx=vm.createContext({document,performance:{now:()=>now},overlay:{querySelector:s=>s.includes('metric-b2')?nodes[s.includes('"hr"')?'hr':'spo'].node:null},ResizeObserver:class{constructor(fn){this.fn=fn;observers.push(this)}observe(){}disconnect(){}},state:{settings:{hrMin:50,hrMax:150,spoMin:80,spoMax:100}},tr:x=>x,esc:x=>x,icon:x=>'',numeric:(v,lo,hi)=>v===null||v===undefined||v===''||typeof v==='boolean'?null:Number.isFinite(+v)&&+v>=lo&&+v<=hi?+v:null});
 vm.runInContext(code,ctx);
 vm.runInContext(`measureB2={metrics:{hr:measureDraftB2({hrModeB2:'range',hrLow:${hrLow},hrHigh:${hrHigh}},'hr'),spo:measureDraftB2({spo2Low:${spo2Low},spo2High:${spo2High}},'spo')}};for(const m of Object.values(measureB2.metrics))mWireB2(m)`,ctx);
 const val=k=>vm.runInContext('measureB2.metrics.'+k,ctx);
 const visual=k=>vm.runInContext('mVisualB129(measureB2.metrics.'+k+',150)',ctx);
 return {nodes,ctx,val,visual,document,form,observers,advance:ms=>now+=ms}
}
function drag(f,k,which,deltas,cancel=false){let {track}=f.nodes[k],p=f.visual(k)[which];track.fire('pointerdown',{clientX:p});for(let dx of deltas)track.fire('pointermove',{clientX:p+dx});track.fire(cancel?'pointercancel':'pointerup',{clientX:p+(deltas.at(-1)??0)})}
test('close endpoint display separation is horizontal, real rail fill remains unchanged',()=>{
 const f=fixture(),p=f.visual('hr');assert.equal(p.high-p.low,15);const {fill,thumbs}=f.nodes.hr;assert.equal(fill.style.left,'50%');assert.equal(fill.style.width,'2%');assert.ok(parseFloat(thumbs[1].style.left)<50);
 for(let d of [0,12,15,18,26]){const ret=vm.runInContext(`mVisualB129({mode:'range',kind:'hr',lo:1,hi:350,low:'50',high:'${50+d}',min:50,max:150},100)`,f.ctx);assert.ok(ret.low>=0&&ret.high<=100);assert.ok(Math.abs(ret.high-ret.low-(d<=12?15:d<18?15+(d-12)**2/12:d))<1e-9)}
});
test('press/release on either endpoint does not change value; fine drag changes only selected high',()=>{
 const f=fixture(),m=f.val('hr');drag(f,'hr','high',[]);assert.deepEqual([m.low,m.high],['100','102']);drag(f,'hr','high',[3,8]);assert.equal(m.low,'100');assert.ok(+m.high>102&&+m.high<=106);
});
test('long same-direction drag progressively gains speed; reverse immediately returns to fine gain',()=>{
 const f=fixture();const r=vm.runInContext(`(()=>{const m={kind:'hr',mode:'single',lo:1,hi:350,min:0,max:150,single:'120'},g={k:'single',raw:120,origin:120,dir:0,distance:0,lastAt:0};let fine=mAdvanceB129(m,g,5,150,1),before=g.raw;for(let i=0;i<12;i++)mAdvanceB129(m,g,5,150,i*10+11);let coarseStart=g.raw;mAdvanceB129(m,g,5,150,150);let coarse=g.raw-coarseStart,reverseStart=g.raw;mAdvanceB129(m,g,-5,150,160);return {fine,coarse,reverse:reverseStart-g.raw,before}})()`,f.ctx);
 assert.equal(r.fine,121);assert.ok(r.coarse>4.5);assert.ok(r.reverse<2);
});
test('equal/overlapping endpoints select direction; cancelled/lost capture restores entire draft',()=>{
 const f=fixture(100,100),m=f.val('hr'),p=f.visual('hr'),x=(p.low+p.high)/2,t=f.nodes.hr.track;
 t.fire('pointerdown',{clientX:x});t.fire('pointermove',{clientX:x+8});t.fire('pointerup',{clientX:x+8});assert.equal(m.low,'100');assert.ok(+m.high>100);
 const old=[m.low,m.high,m.active];drag(f,'hr','high',[5,24,40],true);assert.deepEqual([m.low,m.high,m.active],old);
 const px=f.visual('hr').high;t.fire('pointerdown',{clientX:px});t.fire('pointermove',{clientX:px+50});t.fire('lostpointercapture');assert.deepEqual([m.low,m.high,m.active],old);
});
test('values outside the visible rail remain legal and are not truncated by pickup or relative drag',()=>{
 const f=fixture(200,210),m=f.val('hr');drag(f,'hr','low',[]);assert.deepEqual([m.low,m.high],['200','210']);drag(f,'hr','low',[-5,-12]);assert.ok(+m.low<200&&+m.low>150);assert.equal(m.high,'210');
});
test('single gesture on caption of other number focuses and selects actual input; direct edit preserved',()=>{
 const f=fixture(),m=f.val('hr'),l=f.nodes.hr.nums.labels[1],i=l.input;l.fire('pointerdown',{clientX:20});l.fire('pointerup',{clientX:20});assert.equal(f.document.activeElement,i);assert.equal(m.active,'high');assert.equal(i.selectionStart,0);assert.equal(i.selectionEnd,3);i.value='120';i.fire('input');assert.equal(m.high,'120');
 const before=l.fire('pointerdown',{target:i});assert.equal(before.defaultPrevented,undefined);
});
test('numeric box relative fine drag preserves fractional data, never activates input, and cancels safely',()=>{
 const f=fixture(),m=f.val('spo'),l=f.nodes.spo.nums.labels[0];l.fire('pointerdown',{clientX:30});l.fire('pointermove',{clientX:18});l.fire('pointerup',{clientX:18});assert.equal(m.low,'94.5');assert.equal(m.high,'96');assert.equal(f.document.activeElement,null);
 l.fire('pointerdown',{clientX:30});l.fire('pointermove',{clientX:7});l.fire('pointercancel');assert.equal(m.low,'94.5');
});
test('empty-rail tap still positions the closest endpoint once, superposed and inverted typed values respect bounds',()=>{
 const f=fixture(100,102),m=f.val('hr'),t=f.nodes.hr.track;t.fire('pointerdown',{clientX:140});assert.equal(m.high,'102');t.fire('pointerup',{clientX:140});assert.equal(m.high,'143');assert.equal(m.low,'100');
 vm.runInContext('mSetB2(measureB2.metrics.hr,"low",349)',f.ctx);assert.equal(m.low,m.high);
});
test('same travel has the same gain at different pointer-event sampling densities',()=>{
 const f=fixture(),result=vm.runInContext(`(()=>{const m={kind:'hr',mode:'single',lo:1,hi:350,min:0,max:150,single:'120'};let g=()=>({k:'single',raw:120,origin:120,dir:0,distance:0,lastAt:0}),a=g(),b=g();mAdvanceB129(m,a,60,150,100);for(let i=1;i<=60;i++)mAdvanceB129(m,b,1,150,i);return [a.raw,b.raw]})()`,f.ctx);
 assert.ok(Math.abs(result[0]-result[1])<1e-7,result)
});
test('second contact or vertical move cancels the number/track gesture without a draft change',()=>{
 const f=fixture(),m=f.val('hr'),t=f.nodes.hr.track,px=f.visual('hr').high;
 t.fire('pointerdown',{clientX:px});t.fire('pointermove',{clientX:px+20});t.fire('pointerdown',{pointerId:2,isPrimary:false,clientX:px});assert.equal(m.high,'102');
 let l=f.nodes.hr.nums.labels[0];l.fire('pointerdown',{clientX:10,clientY:10});l.fire('pointermove',{clientX:11,clientY:30});l.fire('pointerup',{clientX:11,clientY:30});assert.equal(m.low,'100');assert.equal(f.document.activeElement,null);
});

test('a second pointer on another card cancels the first card draft before further movement',()=>{
 const f=fixture(),m=f.val('hr'),t=f.nodes.hr.track,p=f.visual('hr').high;
 t.fire('pointerdown',{clientX:p});t.fire('pointermove',{clientX:p+20});assert.ok(+m.high>102);
 f.form.fire('pointerdown',{pointerId:2,isPrimary:false,target:f.nodes.spo.track});
 f.nodes.spo.track.fire('pointerdown',{pointerId:2,isPrimary:false});
 assert.equal(m.high,'102');t.fire('pointermove',{clientX:p+30});t.fire('pointerup',{clientX:p+30});assert.equal(m.high,'102');
});
test('a second pointer on another field cancels the numeric draft',()=>{
 const f=fixture(),m=f.val('spo'),l=f.nodes.spo.nums.labels[0];l.fire('pointerdown',{clientX:30});l.fire('pointermove',{clientX:18});assert.equal(m.low,'94.5');
 f.form.fire('pointerdown',{pointerId:2,isPrimary:false,target:f.nodes.hr.nums.labels[1]});
 assert.equal(m.low,'95.5');l.fire('pointerup',{clientX:18});assert.equal(m.low,'95.5');assert.equal(f.document.activeElement,null);
});
test('Home and End use each thumb’s advertised legal bounds, not the display rail',()=>{
 const f=fixture(),m=f.val('hr'),[_,low,high]=f.nodes.hr.thumbs;
 low.fire('keydown',{key:'Home'});assert.equal(m.low,'1');assert.equal(m.high,'102');
 low.fire('keydown',{key:'End'});assert.equal(m.low,'102');assert.equal(m.high,'102');
 high.fire('keydown',{key:'End'});assert.equal(m.high,'350');
 high.fire('keydown',{key:'Home'});assert.equal(m.high,'102');assert.equal(m.low,'102');
});
test('same-width observer delivery does not cancel a live number drag',()=>{
 const f=fixture(),m=f.val('spo'),l=f.nodes.spo.nums.labels[0];l.fire('pointerdown',{clientX:30});l.fire('pointermove',{clientX:18});assert.equal(m.low,'94.5');
 f.observers[1].fn();assert.equal(m.low,'94.5');l.fire('pointerup',{clientX:18});assert.equal(m.low,'94.5');
});
test('retired dialog cancel callback cannot overwrite the newly-opened metric DOM',()=>{
 const f=fixture(),t=f.nodes.hr.track,p=f.visual('hr').high;
 t.fire('pointerdown',{clientX:p});t.fire('pointermove',{clientX:p+20});
 vm.runInContext(`measureB2.metrics.hr=measureDraftB2({hrModeB2:'range',hrLow:80,hrHigh:84},'hr');mPaintB2(measureB2.metrics.hr,true)`,f.ctx);
 const fresh=f.nodes.hr.nums.labels[1].input;assert.equal(fresh.value,'84');
 t.fire('lostpointercapture');assert.equal(fresh.value,'84');assert.equal(f.val('hr').high,'84');
});
