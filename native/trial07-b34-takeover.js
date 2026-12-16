/* V88 ChatGPT continuation. Opt-in numerical telemetry, integrated into the
 * existing performance panel and export. No text, record IDs, DOM references,
 * coordinates, heart-rate values or persisted logs. */
const diag88EventsLimit=4096;
let diag88Events=[],diag88Dropped=0,diag88Buckets=Object.create(null),diag88Undo=[],diag88Listeners=[];
function diag88Scope(){return (['home','calendar','editor','settings'].includes(view)?view:'other')+':'+(hrSession19?'active':'stopped')}
function diagPoint88(name){
 if(!diagOn57||document.hidden||startupLocked39)return;
 if(name.endsWith('-resize')){detail885('layout',name);return}
 if(enabled885('touch'))event885(name,(sample885.down||sample885.last)?.id);
}
function diag88Measure(name,fn,self,args){if(!diagOn57||document.hidden||startupLocked39)return fn.apply(self,args);const scope=diag88Scope(),t=performance.now();try{return fn.apply(self,args)}finally{const key=scope+':'+name,v=performance.now()-t,b=diag88Buckets[key]||(diag88Buckets[key]={calls:0,totalMs:0,maxMs:0});b.calls++;b.totalMs+=v;b.maxMs=Math.max(b.maxMs,v);
 if(mode885!=='standard'&&name!=='swipe-paint')detail885(probeScope885(name),name,{durationMs:diagRound57(v),route:diagView57(),gesture:((g)=>g&&g.route===diagView57()&&now885()-(g.release??g.start)<650?g.id:null)(sample885.down||sample885.last)})}}
function diag88Target(e){const el=e.target;if(!(el instanceof Element))return null;if(el.closest('[data-select-item87]'))return el.closest('.trash-list19')?'trash':'heart-archive';if(el.closest('.journal-line'))return 'row';if(el.closest(recordCards57))return 'record';if(el.closest('.nav'))return 'nav';return null}
function diag88Attach(){if(diag88Undo.length)return;
 const wrap=(name,get,set)=>{if(!enabled885(probeScope885(name)))return;const old=get();const fn=function(...args){return diag88Measure(name,old,this,args)};set(fn);diag88Undo.push(()=>{if(get()===fn)set(old)})};
 wrap('floating-layout',()=>layoutFloatingControls20,v=>layoutFloatingControls20=v);
 wrap('bottom-viewport',()=>syncBottomViewport329,v=>syncBottomViewport329=v);
 wrap('viewport-read',()=>floatingViewport20,v=>floatingViewport20=v);
 wrap('capsule-refresh',()=>refreshCapsule41,v=>refreshCapsule41=v);
 wrap('capsule-key',()=>capLayoutKey87,v=>capLayoutKey87=v);
 wrap('capsule-value',()=>updateCapValue41,v=>updateCapValue41=v);
 wrap('capsule-fast-attach',()=>attachCapsuleFastV88,v=>attachCapsuleFastV88=v);
 wrap('archive-selection-paint',()=>paintRecordSelection57,v=>paintRecordSelection57=v);
 wrap('row-selection-paint',()=>paintRowSelect34,v=>paintRowSelect34=v);
 wrap('swipe-paint',()=>paintSwipe71,v=>paintSwipe71=v);
 if(!enabled885('touch'))return;
 for(const kind of ['pointerdown','pointerup','pointercancel','click','lostpointercapture','focusin']){
  const fn=e=>{if(!diagOn57||document.hidden||startupLocked39)return;const target=diag88Target(e);if(!target)return;diagPoint88(kind+':'+target)};
  // Register capture listener on document; consumed events are explicitly
  // logged in the guard/commit branches in web-final.html.
  document.addEventListener(kind,fn,true);diag88Listeners.push([kind,fn]);
 }
}
function diag88Detach(){for(const undo of diag88Undo.reverse())undo();diag88Undo=[];for(const [kind,fn] of diag88Listeners)document.removeEventListener(kind,fn,true);diag88Listeners=[]}
const diagSetBefore88=diagSet57;diagSet57=function(on){if(!on)diag88Detach();const r=diagSetBefore88(on);if(diagOn57)diag88Attach();return r};
const diagClearBefore88=diagClear57;diagClear57=function(){const r=diagClearBefore88();diag88Events=[];diag88Dropped=0;diag88Buckets=Object.create(null);return r};
const diagMetaBefore88=diagMeta57;diagMeta57=function(){return {...diagMetaBefore88(),heartRecording:!!hrSession19}};
const diagReportBefore88=diagReport57;diagReport57=function(){const report=diagReportBefore88();return {...report,specializedV88:{schema:1,notes:'JS-side timings; active/stopped is recording state only, not heart data. Aggregate spans may overlap.',events:diag88Events.slice(),dropped:diag88Dropped,metrics:Object.fromEntries(Object.entries(diag88Buckets).map(([k,v])=>[k,{calls:v.calls,totalMs:diagRound57(v.totalMs),maxMs:diagRound57(v.maxMs)}]))}}};

UI_STRINGS['触摸与心率布局采样']=['Touch and heart layout sampling','觸摸與心率佈局取樣'];JA20['触摸与心率布局采样']='タッチと心拍レイアウトの計測';
const diagRefreshBefore88=diagRefreshUI57;diagRefreshUI57=function(){diagRefreshBefore88();const p=app.querySelector('.perf-panel57');if(!p)return;let note=p.querySelector('[data-specialized88]');if(!note){note=document.createElement('p');note.className='muted';note.dataset.specialized88='true';p.append(note)}note.textContent=tr('触摸与心率布局采样')+' · '+diag88Events.length+' / '+Object.values(diag88Buckets).reduce((n,b)=>n+b.calls,0)};
