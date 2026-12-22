import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('../../native/reading-75.js',import.meta.url),'utf8');
function fixture(){
 const entry={id:'synthetic'};
 const state={focus:{},selection:3,scroll:0,pointerWrites:0,updates:0,remove:0};
 let fields=[],marks=[],events={};const count={textContent:''};
 const bar={querySelector:k=>k==='small'?count:null,querySelectorAll:()=>buttons,remove(){state.remove++}};
 const buttons=[{disabled:false},{disabled:false}];
 function field(row,value){
  const classes=new Set();
  const parent={classList:{add:c=>classes.add(c),remove:c=>classes.delete(c)}};
  return {dataset:{index:String(row)},tagName:'TEXTAREA',value,isConnected:true,
    closest:()=>parent,get classes(){return classes},
    focus(){state.pointerWrites++},setSelectionRange(){state.pointerWrites++}};
 }
 const ctx={
  UI_STRINGS:{},JA20:{},view:'editor',current:()=>entry,
  document:{createElement:()=>({}),head:{append:()=>{}},querySelectorAll:()=>marks},
  CSS:{highlights:{delete:()=>{}}},
  window:{scrollBy(){state.scroll++}},
  app:{querySelector:k=>k==='.matches75'?bar:k==='.find-trigger75'?{setAttribute(){}}:null,
   querySelectorAll:k=>k==='.found75'?fields.filter(f=>f.classes.has('found75')).map(f=>f.closest()):fields,
   addEventListener:(k,fn)=>{events[k]=fn}},
  tr:x=>x,
  syncHeader43:()=>{},syncDock46Now:()=>{},updateField:()=>state.updates++,queueMicrotask,
 };
 vm.createContext(ctx);vm.runInContext(source,ctx);
 function run(code){return vm.runInContext(code,ctx)}
 function set(...texts){fields=texts.map((t,i)=>field(i,t));return fields}
 function start(q){
  ctx.queryForTest=q;
  run("findSession75={id:'synthetic',query:queryForTest,term:queryForTest,index:-1,hits:[]};refreshFind75({reset:true})");
 }
 return {run,set,start,ctx,events,state,count,entry,buttons,get fields(){return fields}};
}
const tick=()=>new Promise(resolve=>queueMicrotask(resolve));

test('literal metacharacters, case-insensitive matches and order across fields',()=>{
 const f=fixture();f.set('a.b A.B axb','x a.b a+b','none');
 f.start('a.b');
 assert.equal(f.count.textContent,'1 / 3');
 assert.deepEqual(JSON.parse(f.run('JSON.stringify(findSession75.hits.map(({row,at,len})=>[row,at,len]))')),[[0,0,3],[0,4,3],[1,2,3]]);
 f.start('a+b');
 assert.equal(f.count.textContent,'1 / 1');
});
test('body edits keep anchor through offset movement and do not scroll or change selection',async()=>{
 const f=fixture();f.set('foo needle','needle second','end');
 f.start('needle');f.fields[0].value='prefix foo needle';
 f.events.input({isComposing:false,target:{closest:()=>true}});
 await tick();
 assert.equal(f.run('findSession75.hits[findSession75.index].at'),11);
 assert.equal(f.count.textContent,'1 / 2');
 assert.equal(f.state.pointerWrites,0);assert.equal(f.state.scroll,0);
 f.fields[0].value='deleted';f.events.input({target:{closest:()=>true}});
 await tick();
 assert.equal(f.run('findSession75.hits[findSession75.index].row'),1);
 assert.equal(f.count.textContent,'1 / 1');
});
test('zero hits retain active bar, then results return; explicit close clears',async()=>{
 const f=fixture();f.set('foo');f.start('foo');
 f.fields[0].value='bar';f.events.input({target:{closest:()=>true}});
 await tick();assert.equal(f.count.textContent,'0 / 0');
 assert.ok(f.buttons.every(x=>x.disabled));assert.equal(f.state.remove,0);
 f.fields[0].value='foo';f.events.input({target:{closest:()=>true}});await tick();
 assert.equal(f.count.textContent,'1 / 1');assert.ok(f.buttons.every(x=>!x.disabled));
 f.run('clearFind75()');assert.equal(f.run('findSession75'),null);assert.equal(f.state.remove,1);
});
test('rich composition intermediate input does not re-anchor; compositionend refreshes',async()=>{
 const f=fixture();f.set('foo');f.start('foo');f.fields[0].value='zzz';
 f.events.input({isComposing:true,target:{closest:()=>true}});await tick();
 assert.equal(f.count.textContent,'1 / 1');
 f.events.compositionend({target:{closest:()=>true}});await tick();
 assert.equal(f.count.textContent,'0 / 0');assert.equal(f.state.pointerWrites,0);
});
test('programmatic update and DOM re-render rebind actual field; old record cannot update session',async()=>{
 const f=fixture();const old=f.set('foo')[0];f.start('foo');
 old.isConnected=false;const replacement=f.set('xxfoo')[0];f.ctx.updateField('body','xxfoo');await tick();
 f.ctx.replacement=replacement;
 assert.equal(f.run('findSession75.hits[0].field===replacement'),true);
 assert.equal(f.run('findSession75.hits[0].at'),2);
 f.entry.id='another';f.set('foofoo');f.ctx.updateField('body','foofoo');await tick();
 assert.equal(f.run('sessionLive75()'),false);
 assert.equal(f.count.textContent,'1 / 1');
});

// Run the actual Markdown listener; this follows input -> replaceLine ->
// updateField('body') -> the find wrapper, which the simpler mock bypassed.
test('Markdown composition input through bindLines116 keeps committed match until compositionend',async()=>{
 const f=fixture(),field=f.set('foo')[0];f.start('foo');
 const html=readFileSync(new URL('../../native/web-final.html',import.meta.url),'utf8');
 const bind=html.slice(html.indexOf('function bindLines116('),html.indexOf('const settings26base='));
 const bodyEvents={};f.ctx.body={addEventListener:(type,listener)=>bodyEvents[type]=listener};
 Object.assign(field,{matches:()=>true,selectionStart:2,selectionEnd:2});
 f.ctx.markLine=()=>{};f.ctx.resizeLine=()=>{};
 f.ctx.replaceLine=(i,value)=>f.ctx.updateField('body',value);
 f.run(bind+';bindLines116(body,current())');
 field.value='候选';
 const e={type:'input',isComposing:true,target:field};
 f.events.compositionstart?.({target:field});f.events.input(e);bodyEvents.input(e);
 await tick();assert.equal(f.state.updates,1);
 assert.equal(f.count.textContent,'1 / 1','composition must not refresh via programmatic write wrapper');
 field.value='完成 foo foo!';f.events.compositionend({target:field});
 await tick();assert.equal(f.count.textContent,'1 / 2');assert.equal(f.state.pointerWrites,0);assert.equal(f.state.scroll,0);
});

test('rich search distinguishes visual block/BR boundary from inline formatting',()=>{
 const f=fixture();
 const txt=data=>({nodeType:3,data,length:data.length,textContent:data});
 const element=(tagName,...children)=>({nodeType:1,tagName,childNodes:children,textContent:children.map(n=>n.textContent).join('')});
 const rich=element('DIV',element('P',txt('foo')),element('P',txt('bar')),element('DIV',txt('abc'),element('BR'),txt('def')),element('DIV',txt('nee'),element('STRONG',txt('dle'))));
 rich.dataset={index:'0'};f.ctx.rich=rich;
 assert.equal(f.run("findHits75([rich],'foobar').length"),0);
 assert.equal(f.run("findHits75([rich],'abcdef').length"),0);
 assert.equal(f.run("findHits75([rich],'needle').length"),1);
 const hit=f.run("findHits75([rich],'needle')[0]");
 assert.equal(hit.text.slice(hit.at,hit.at+hit.len),'needle');
 f.ctx.Range=class {setStart(node,offset){this.start=[node.data,offset]}setEnd(node,offset){this.end=[node.data,offset]}};
 assert.deepEqual(JSON.parse(f.run("JSON.stringify(editorFindRange75(findHits75([rich],'needle')[0]))")),{start:['nee',0],end:['dle',3]});
});

test('actual openFind75 search input defers composition, Escape cancels IME instead of deleting session',()=>{
 const f=fixture();f.set('正文');
 function node(tagName){
  const n={tagName:tagName.toUpperCase(),children:[],dataset:{},className:'',value:'',
   attrs:{},classList:{add(){}},setAttribute(k,v){this.attrs[k]=v},
   append(...nodes){for(const child of nodes){this.children.push(child);child.parent=this}},
   before(child){const i=this.parent.children.indexOf(this);this.parent.children.splice(i,0,child);child.parent=this.parent},
   remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this)},
   focus(opts){this.focusOptions=opts},
   querySelector(sel){return this.children.find(x=>sel==='.matches75'?x.className==='matches75':sel==='.find-trigger75'?x.className.includes('find-trigger75'):sel==='small'?x.tagName==='SMALL':sel==='input'?x.tagName==='INPUT':false)||null},
   querySelectorAll(sel){return this.children.filter(x=>sel==='[data-find-step75]'&&x.dataset.findStep75!==undefined)}
  };return n
 }
 const header=node('div');header.append(node('button'));Object.defineProperty(header,'lastElementChild',{get:()=>header.children.at(-1)});
 f.ctx.document.createElement=node;f.ctx.overlay={children:[]};f.ctx.icon=()=>'';f.ctx.app.querySelector=sel=>sel==='.editor-shell>.editbar'?header:sel==='.matches75 input'?header.querySelector('.matches75')?.querySelector('input'):header.querySelector(sel);
 f.run('openFind75()');
 const bar=header.querySelector('.matches75'),input=bar.querySelector('input');
 assert.ok(input.focusOptions.preventScroll);
 let prevented=0;
 input.oncompositionstart?.();input.value='候选';input.oninput({isComposing:true});
 assert.equal(f.run('findSession75.query'),'');
 input.onkeydown({key:'Escape',isComposing:true,preventDefault(){prevented++}});
 assert.ok(f.run('sessionLive75()'));assert.equal(prevented,0);
 input.value='不存在';input.oncompositionend();assert.equal(f.run('findSession75.query'),'不存在');
 input.oninput({isComposing:false});assert.equal(bar.querySelector('small').textContent,'0 / 0');
 input.onkeydown({key:'Escape',isComposing:false,preventDefault(){prevented++}});
 assert.equal(prevented,1);assert.equal(f.run('findSession75'),null);assert.equal(header.querySelector('.matches75'),null);
});
