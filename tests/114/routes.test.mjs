import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=f=>readFileSync(new URL('../../native/'+f,import.meta.url),'utf8');
const v=read('virtual-98.js'),reset=read('trial07-b6.js');
const cut=(a,b)=>{let i=v.indexOf(a),j=v.indexOf(b,i);assert.ok(i>=0&&j>i);return v.slice(i,j)};
const logic=cut('function virtualDestination101','function virtualGridSection101')+cut('function returnIndex114','const virtualListBase98')+
reset.slice(reset.indexOf('function routeResetScrollT7B6()'),reset.indexOf('\n}',reset.indexOf('function routeResetScrollT7B6()'))+2);
function fixture(n=572,grid=false){
 const list={isConnected:true},moves=[],p={route:'home',z:1,grid,start:0,end:grid?12:24,nodes:new Map(),list,rows:Array.from({length:n},(_,i)=>({height:160,items:[{id:'e'+i},...(grid?[{id:'s'+i}]:[])]}))};
 const c={virtualActive98:p,virtualEnabled98:true,view:'home',startupLocked39:false,document:{hidden:false},recordList95:()=>list,navSwitchB12:false,navPositionsB12:new Map(),archiveReturn:null,routePagesT7B2:new Map(),window:{scrollBy:x=>moves.push(x.top),scrollTo:(_,y)=>moves.push(y)},virtualQueue98(){},virtualNote98(){},CSS:{escape:x=>x},returning114:null};
 vm.runInNewContext(logic,c);c.virtualPrefix98(p);return {c,p,moves};
}
test('empty route cache does not filter or sort either destination; candidates retain policy checks',()=>{
 const {c}=fixture();assert.equal(c.virtualDestination101('home'),false);assert.equal(c.virtualDestination101('calendar'),false);
 let checks=0;c.virtualPolicy101=()=>{checks++;return null};c.visibleEntries=()=>[];c.calendarEntries32=()=>[];
 c.archiveReturn={list:{}};assert.equal(c.virtualDestination101('home'),true);c.routePagesT7B2.set('calendar',{});assert.equal(c.virtualDestination101('calendar'),true);assert.equal(checks,2);
});
test('initial rows are bounded by viewport and preserve full spacer height',()=>{
 const {p,c}=fixture(56);c.initialWindow114(p,null,754);assert.equal(p.start,0);assert.equal(p.end,12);
 const total=p.prefix[p.start]+p.rows.slice(p.start,p.end).reduce((n,r)=>n+r.height,0)+(p.prefix.at(-1)-p.prefix[p.end]);assert.equal(total,56*160);
});
test('first, middle, end, grid and zoom: the correct card is in the first window and scrolls once',()=>{
 for(const grid of [true,false])for(const index of [0,1,450,571])for(const z of [.7,1,1.5]){
 const {p,c,moves}=fixture(572,grid);p.z=z;
 const id=(grid?'s':'e')+index,o=c.returning114={id,index,top:185,route:'home'};
 c.initialWindow114(p,o,754);assert.ok(p.start<=index&&index<p.end);assert.ok(p.end-p.start<=(grid?18:32));
 const card={isConnected:true,dataset:{open:id},getBoundingClientRect:()=>({top:505})};
 p.nodes.set(index,[grid?{querySelector:()=>card}:card]);c.routeResetScrollT7B6();
 assert.deepEqual(moves,[320]);assert.equal(o.restored114,true);assert.equal(p.restoreAnchor.id,id);
 }
});
test('reordered, deleted, mismatched route and waterfall use original path; nearby moves follow ID',()=>{
 for(const change of [{index:1},{id:'none'},{route:'calendar'},{masonry:true},{top:NaN}]){
 const {c,p,moves}=fixture();p.masonry=!!change.masonry;
 const o=c.returning114={id:'e100',index:100,top:125,route:'home',...change};
 c.initialWindow114(p,o,754);assert.equal(p.returnIndex114,undefined);c.routeResetScrollT7B6();assert.deepEqual(moves,[0]);
 }
 const {c,p}=fixture();c.initialWindow114(p,{id:'e102',index:100,top:120,route:'home'},754);assert.equal(p.returnIndex114,102);
});
test('lock, hidden window, stale DOM, wrong card and tab restoration never scroll to a stale anchor',()=>{
 for(const k of ['lock','hidden','detached','replaced','wrong','nav']){
 const {p,c,moves}=fixture();c.returning114={id:'e8',index:8,top:185,route:'home'};p.returnIndex114=8;
 p.nodes.set(8,[{isConnected:true,dataset:{open:k==='wrong'?'other':'e8'}}]);
 if(k==='lock')c.startupLocked39=true;if(k==='hidden')c.document.hidden=true;if(k==='detached')p.list.isConnected=false;
 if(k==='replaced')c.recordList95=()=>({});if(k==='nav'){c.navSwitchB12=true;c.navPositionsB12.set('home',230);c.returning114=null}
 c.routeResetScrollT7B6();assert.deepEqual(moves,k==='nav'?[]:[0]);assert.equal(p.restoreAnchor,undefined);
 }
});
test('real renderList builds nonzero spacers, not the first page, and binds grouped nodes in one pass',()=>{
 const {c}=fixture();const rows=Array.from({length:572},(_,i)=>({id:'e'+i,date:i,tags:[]}));
 Object.assign(c,{state:{settings:{cardView:'normal',uiZoom:100}},query:'',innerHeight:754,railScope885:null,virtualSeq98:0,virtualPending98:null,virtualEligible98:()=>true,virtualHeightKeyFor99:()=>1,virtualHeights99:new Map(),virtualEstimate103:()=>null,virtualRowKey99:()=>'',groupedRender56:false,card:e=>'<article data-open="'+e.id+'"></article>',niceDay:x=>x,esc:x=>x,virtualTrack99(){},renderList(){}});
 c.returning114={route:'home',top:100,id:'e400',index:400};
 vm.runInNewContext(cut('function virtualCard98','// Only live for the current')+cut('const virtualListBase98','function virtualStop98')+cut('function virtualBind98','function virtualQueue98'),c);
 const html=c.renderList(rows),p=c.virtualPending98;
 assert.match(html,/data-open="e400"/);assert.doesNotMatch(html,/data-open="e0"/);assert.ok(html.includes('height:'+p.prefix[p.start]+'px'));assert.ok(p.prefix[p.start]>0);
 let scans=0;const nodes=[...html.matchAll(/data-virtual-(row|label)98="(\d+)"/g)].map(([,type,i])=>({dataset:{[type==='row'?'virtualRow98':'virtualLabel98']:i}}));
 c.recordList95=()=>({querySelector:()=>({}),querySelectorAll:q=>{if(q.includes('pin-wrap'))return [];scans++;return nodes}});
 c.virtualBind98();assert.equal(scans,1);assert.equal(p.nodes.size,p.end-p.start);assert.equal(p.nodes.get(400).length,2);
});
