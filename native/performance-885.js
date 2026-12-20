// In-memory sampling only. Never retain a pointer event, element, function argument or user label.
const scopes885=['touch','routes','cache','editor','layout','save','heart','frames'];
let mode885='standard', scopesOn885=new Set(scopes885), label885='auto';
const enabled885=k=>mode885!=='target'||scopesOn885.has(k);
const deep885=k=>mode885!=='standard'&&enabled885(k);
const now885=()=>diagOffset57(performance.now());
const live885=()=>diagOn57&&!document.hidden&&!startupLocked39;
function channel885(limit){
 return {limit,data:[],dropped:0,add(x){if(this.data.length===limit){this.data.shift();this.dropped++}this.data.push(x)}};
}
// O(1) overwrite for large diagnostic channels; materialize ordered rows only on read/export.
function ring95(limit){const rows=[];let cursor=0;return {limit,dropped:0,get data(){return cursor?rows.slice(cursor).concat(rows.slice(0,cursor)):rows},add(x){if(rows.length<limit){rows.push(x);return}rows[cursor]=x;cursor=(cursor+1)%limit;this.dropped++}}}
function session885(){
 return {gestures:channel885(512),details:ring95(4096),focus125:ring95(768),slowDetails95:ring95(256),slowSpans95:ring95(256),segments:channel885(128),frames:ring95(12288),
  visits:new Set(),seq:0,segment:null,down:null,last:null,watched:new Set(),frame:0,until:0,prev:null,end:null};
}
let sample885=session885();
function segment885(reason){
 const s=sample885,t=now885();
 if(s.segment){
  for(const d of s.details.data)if(d.status==='waiting'){d.status='censored';d.durationMs=diagRound57(t-d.at)}
  s.segment.end=t;s.segment.stop=reason;s.segment=null;s.end=t}
 if(live885()&&['start','visible','label','monitor','clear'].includes(reason)){
  s.end=null;s.segment={id:++s.seq,start:t,reason,mode:mode885,monitor:diagFloat57,scopes:scopes885.filter(enabled885),label:label885};
  s.segments.add(s.segment);
 }
}
function detail885(scope,name,extra={}){
 if(!live885()||!deep885(scope))return;
 const row={at:now885(),scope,name,op:diagActive57?.r.id??null,segment:sample885.segment?.id,...extra};sample885.details.add(row);
 // Preserve focus boundaries separately when high-frequency probes roll over.
 if((name==='ime118'&&['focus','quiet'].includes(row.stage))||
    (name==='editor-locate117'&&!['write','external-pan','viewport'].includes(row.stage)))sample885.focus125.add(row);
 if(Number.isFinite(row.durationMs)&&row.durationMs>=24)sample885.slowDetails95.add(row);
}
function probeScope885(n){
 if(/backup|write|save|flush|finishRecord/i.test(n))return 'save';
 if(/capsule|floating|viewport/i.test(n))return 'heart';
 if(/swipe|selection/i.test(n))return 'touch';
 if(/editor|openRecord|returnFromRecord|markdown/i.test(n))return 'editor';
 if(/layout|geometry|bottom|scroll|rail|sticky/i.test(n))return 'layout';
 if(/route|home|list|cache|archive|visibleEntries/i.test(n))return 'cache';
 return 'routes';
}
function frame885(){
 const s=sample885,t=now885();s.frame=0;
 if(!live885()||t>s.until+1000){s.prev=null;return}
 if(s.prev!=null)s.frames.add({at:t,interval:diagRound57(t-s.prev),segment:s.segment?.id});
 s.prev=t;
 if(t<s.until)s.frame=requestAnimationFrame(frame885);else s.prev=null;
}
function window885(ms){
 if(!enabled885('frames')||!live885())return;
 const s=sample885;s.until=Math.max(s.until,now885()+ms);
 if(!s.frame){s.prev=now885();s.frame=requestAnimationFrame(()=>{s.prev=null;frame885()})}
}
function op885(r){
 const s=sample885;
 r.segment=s.segment?.id;r.mode=mode885;r.label=label885;r.monitor=diagFloat57;
 r.visit=s.visits.has(r.kind)?'repeat':'first';s.visits.add(r.kind);
 const g=s.down||s.last;
 if(g&&r.input&&r.start-(g.release??g.start)<800&&g.trusted===r.input.trusted)r.gesture=g.id;
 window885(500);
}
function pointer885(e){
 if(!live885()||!e.isPrimary)return;
 const s=sample885,t=now885(),dispatch=()=>diagRound57(Math.max(0,performance.now()-diagStamp57(e)));
 if(e.type==='pointerdown'){
  const target=diag88Target(e);s.last=null;
  if(s.down){s.down.end=t;s.down.status='interrupted';s.down=null}
  if(!target)return;
  const g={id:++s.seq,segment:s.segment?.id,start:t,route:diagView57(),target,trusted:e.isTrusted,mode:mode885,label:label885,monitor:diagFloat57,meta:diagMeta57(),downDelay:dispatch(),moves:0,status:'down'};
  s.gestures.add(g);s.down=g;window885(500);
 }else if(s.down){
  const g=s.down;
  if(e.type==='pointermove'){g.moves++;if(deep885('touch'))g.maxMoveDelay=Math.max(g.maxMoveDelay||0,dispatch());if(s.until<t+100)window885(400);return}
  s.last=g;s.down=null;g.upEvent??=diagOffset57(diagStamp57(e));g.release=t;g.upDelay=dispatch();g.cancelled=e.type!=='pointerup';
  if(g.returnStart==null){g.end=t;g.status=g.cancelled?'cancelled':'released'}
  window885(450);
 }
}
// V88's capture handlers may run before our pointerup observer. Use the event's timestamp
// for input origin and the handler clock for commit/return, regardless of listener order.
function mark885(name,e){
 if(!live885()||!enabled885('touch'))return;
 const g=sample885.down||sample885.last;if(!g)return;
 g[name]=now885();
 if(e)g.upEvent=diagOffset57(diagStamp57(e));
 diagPoint88('swipe:'+name);
}
function return885(a){
 if(!live885()||!enabled885('touch'))return;
 const s=sample885,g=s.down||s.last;if(!g)return;
 if(!a){g.animation='not-started';return}
 g.returnStart=now885();g.animation='running';g.status='returning';window885(650);
 const raf=requestAnimationFrame(()=>{g.returnRaf=now885()});
 const finish=reason=>{
  if(!s.watched.delete(finish))return;
  clearTimeout(timer);cancelAnimationFrame(raf);a.removeEventListener('finish',done);a.removeEventListener('cancel',cancel);
  g.end=now885();g.animation=g.status=reason;
  if(live885())event885('return:'+reason,g.id);
 };
 const done=()=>finish(a.effect?.target?.isConnected?'finished':'detached'),cancel=()=>finish('cancelled');
 if(s.watched.size>=32)s.watched.values().next().value('overflow');
 const timer=setTimeout(()=>finish(a.effect?.target?.isConnected?'timeout':'detached'),1800);
 s.watched.add(finish);a.addEventListener('finish',done);a.addEventListener('cancel',cancel);
}
function event885(name,id){
 if(diag88Events.length>=diag88EventsLimit){diag88Events.shift();diag88Dropped++}
 diag88Events.push({at:now885(),scope:diag88Scope(),event:name,gesture:id??null,op:diagActive57?.r.id??null,segment:sample885.segment?.id,sequence:selectionPointerSerial57,selecting:view==='editor'?rowMode34:recordSelectionView57()?multi32:null});
}
function stop885(reason){
 const s=sample885;
 cancelAnimationFrame(s.frame);s.frame=0;s.prev=null;s.until=0;
 if(s.down){s.down.end=now885();s.down.status=reason}
 for(const stop of [...s.watched])stop(reason);
 s.down=s.last=null;segment885(reason);
}
function routeAnimation885(e){
 if(!live885()||!(e.target instanceof Element)||!e.target.matches('#app>.shell,#app>.editor-shell,#app>.nav>.nav-slide43'))return;
 const r=diagActive57?.r||diagAnimation57;
 if(!r||now885()-r.start>2000)return;
 if(!r.css)r.css=[];
 if(r.css.length<16)r.css.push({type:e.type,at:now885(),part:e.target.matches('.nav-slide43')?'rail':'page'});
 else r.omittedCss=(r.omittedCss||0)+1;
}
// Only deep/editor-targeted sessions. Coordinates are CSS px except explicit
// Android Px values. Never export an argument, selector, URL or raw stack.
let stopIme118=null;
function observeIme118(){
 let frame=0,timer=0,serial=0,closed=false;
 let samples=0,lastSample=-Infinity,pending=false,deferred=null,stackTask=null;
 const undo=[],v=window.visualViewport;
 const live=()=>!closed&&live885()&&deep885('editor')&&view==='editor'&&!overlay.childElementCount;
 const field=()=>live()&&document.activeElement?.closest('.journal-line');
 const round=x=>Number.isFinite(x)?Math.round(x):null;
 function read(stage){
  const row=field();if(!row)return;
  const rect=row.getBoundingClientRect(),shell=row.closest('.editor-shell');
  if(!shell)return;
  const bar=shell.querySelector('.editbar')?.getBoundingClientRect();
  const dock=shell.querySelector('.dock46,.v12-toolbar')?.getBoundingClientRect();
  const area=safeArea115(row,viewport115(),Number(state.settings.uiZoom)/100||1);
  const active=document.activeElement;
  // A textarea mirror is only appropriate at rest. Do not create probes
  // while typing or move the selection to read it.
  const caret=area&&active.isContentEditable?caret115(active):
   area&&stage==='quiet'&&active.tagName==='TEXTAREA'&&rect.height>area.bottom-area.top?caret115(active):null;
  detail885('editor','ime118',{stage,serial,
   mode125:['smart','center','top','bottom','off'].includes(state.settings.editorLocateA2)?state.settings.editorLocateA2:null,
   rich125:!!active.isContentEditable,
   imeB_root:document.scrollingElement===document.documentElement?1:0,
   imeB_caretTop:round(caret?.top),imeB_caretBottom:round(caret?.bottom),
   imeB_neighbor:state.settings.editorNeighborA6?1:0,imeB_smooth:state.settings.editorSmoothA2?1:0,
   imeB_gap:round(state.settings.editorGapA2),imeB_zoom:round(state.settings.uiZoom),
   usableTop:round(area?.top),usableBottom:round(area?.bottom),
   rowVisible:area?rect.top>=area.top-1&&rect.bottom<=area.bottom+1:null,
   caretVisible:caret?caret.top>=area.top-1&&caret.bottom<=area.bottom+1:null,off:state.settings.editorLocateA2==='off',
   y:round(scrollY),inner:innerHeight,vh:round(v?.height),offset:round(v?.offsetTop),
   rowTop:round(rect.top),rowBottom:round(rect.bottom),shellTop:round(shell.getBoundingClientRect().top),
   header:round(bar?.bottom),dockTop:round(dock?.top),dockBottom:round(dock?.bottom),
   rootAnchor:getComputedStyle(document.scrollingElement).overflowAnchor==='none'?0:1});
 }
 function nativeWindow(stage){
  const session=sample885,token=serial;
  if(!field()||!window.MJSecurityNative?.safeInsets)return;
  const start=performance.now(),progress=stage==='insets-sample';
  if(pending){
   if(!progress||!deferred)deferred={stage,token,session};
   return;
  }
  if(progress){
   // Event-driven snapshots only. Bound bridge traffic and discard late replies.
   if(samples>=12||start-lastSample<40)return;
   lastSample=start;samples++;
  }
  pending=true;
  Promise.resolve().then(()=>field()&&session===sample885&&token===serial?window.MJSecurityNative.safeInsets():null).then(r=>{
   if(!field()||session!==sample885||token!==serial)return;
   const metrics={bridgeMs:round(performance.now()-start)};
   for(const key of ['parentBottomPx','parentHeightPx','webScrollPx','webHeightPx','decorHeightPx','ime','imeBottomPx','softInputMode','webY','decorY','density','top','bottom'])
    if(Number.isFinite(r?.[key])||typeof r?.[key]==='boolean')metrics[key]=r[key];
   for(const key of ['api','arm','seq','hits','rects','in','out','pad','height','dispatchAge','sizeAge','scrollAge','rectAge']){
    const name='imeB_'+key;if(Number.isFinite(r?.[name]))metrics[name]=r[name];
   }
   detail885('editor','ime118',{stage,serial,...metrics});
  }).catch(()=>{}).finally(()=>{
   pending=false;
   const q=deferred;deferred=null;
   if(q&&q.session===sample885&&q.token===serial)nativeWindow(q.stage);
  });
 }
 function queue(e){
  if(!field())return;
  if(!frame)frame=requestAnimationFrame(()=>{
   frame=0;read(e.type==='scroll'?'scroll':'layout');
   if(e.type!=='focus')nativeWindow('insets-sample');
  });
  clearTimeout(timer);timer=setTimeout(()=>{read('quiet');nativeWindow('insets-end')},135);
 }
 function end(){
  serial++;samples=0;deferred=null;stackTask=null;lastSample=-Infinity;clearTimeout(timer);cancelAnimationFrame(frame);frame=0;observer?.disconnect();
 }
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>queue({type:'layout'})):null;
 function focus(){
  end();const row=field();if(!row)return;
  read('focus');nativeWindow('insets-start');queue({type:'focus'});
  observer?.observe(row);
  for(const node of app.querySelectorAll('.editbar,.dock46,.v12-toolbar'))observer?.observe(node);
 }
 function listen(node,type,fn){
  node?.addEventListener(type,fn,true);undo.push(()=>node?.removeEventListener(type,fn,true));
 }
 listen(app,'focusin',focus);listen(app,'focusout',end);
 // No text, pointer positions, selection offsets, labels or raw stacks.
 for(const type of ['compositionstart','compositionend','scrollend','pointercancel','wheel']){
  listen(document,type,e=>{
   if(!field()||type==='scrollend'&&e.target!==document)return;
   detail885('editor','ime118',{stage:type,serial,y:round(scrollY)});
  });
 }
 const prop=Object.getOwnPropertyDescriptor(Element.prototype,'scrollTop');
 if(prop?.configurable&&prop.set){
  const set=function(value){
   if(this===document.scrollingElement&&field())detail885('editor','ime118',{stage:'scrollTop',serial,y:round(scrollY)});
   return Reflect.apply(prop.set,this,[value]);
  };
  Object.defineProperty(Element.prototype,'scrollTop',{...prop,set});
  undo.push(()=>{if(Object.getOwnPropertyDescriptor(Element.prototype,'scrollTop')?.set===set)Object.defineProperty(Element.prototype,'scrollTop',prop)});
 }
 listen(window,'pagehide',end);listen(document,'visibilitychange',end);
 for(const surface of [window,v])for(const type of ['resize','scroll'])listen(surface,type,queue);
 for(const [host,key] of [[window,'scrollTo'],[window,'scrollBy'],[Element.prototype,'scrollIntoView'],[window,'scroll'],[Element.prototype,'scroll'],[Element.prototype,'scrollBy'],[Element.prototype,'scrollTo']]){
  const original=host[key];if(typeof original!=='function')continue;
  const wrapped=function(...args){
   const track=(host===window||key==='scrollIntoView'||this===document.scrollingElement)&&field();
   if(track){
    const task=editorPosition115.writer;
    // The locator has one call site per interpolation. Keep all samples
    // but walk its stack only once. Unknown writers still get full probes.
    const stack=task&&task===stackTask?undefined:(new Error().stack||'').split('\n').slice(2,8)
     .map(line=>line.match(/:(\d+):(\d+)\)?$/)?.slice(1).map(Number)).filter(Boolean);
    if(task)stackTask=task;
    detail885('editor','ime118',{stage:key==='scroll'?'scroll-call':key,serial,task,stack,y:round(scrollY)});
   }
   const result=Reflect.apply(original,this,args);
   if(track)queue({type:'scroll'});
   return result;
  };
  host[key]=wrapped;undo.push(()=>{if(host[key]===wrapped)host[key]=original});
 }
 focus();
 return ()=>{closed=true;end();for(const f of undo)f()};
}
function listeners885(on){
 stopIme118?.();stopIme118=on&&deep885('editor')?observeIme118():null;
 if(!on||enabled885('layout')){
  for(const k of ['animationstart','animationend','animationcancel','transitionrun','transitioncancel','transitionend'])
   app[on?'addEventListener':'removeEventListener'](k,routeAnimation885,true);
 }
 if(on&&!enabled885('touch'))return;
 for(const k of ['pointerdown','pointermove','pointerup','pointercancel'])window[on?'addEventListener':'removeEventListener'](k,pointer885,{capture:true,passive:true});
}
const setBase885=diagSet57,clearBase885=diagClear57,reportBase885=diagReport57;
diagSet57=function(on){
 if(on===diagOn57)return;
 if(!on){listeners885(false);stop885('stop')}
 setBase885(on);
 if(diagOn57){segment885('start');listeners885(true)}
};
diagClear57=function(){
 stop885('clear-old');clearBase885();sample885=session885();if(diagOn57)segment885('clear');
};
document.addEventListener('visibilitychange',()=>{if(diagOn57){if(document.hidden)stop885('hidden');else segment885('visible')}});
function range885(data,limit,dropped){
 const time=x=>x?.at??x?.start??null;
 return {capacity:limit,kept:data.length,dropped,first:time(data[0]),last:time(data.at(-1))};
}
diagReport57=function(){
 const r=reportBase885(),s=sample885;
 r.schema='moment-journal.performance.v2';r.build='V125';r.clock='performance.now relative ms';
 r.capabilities.editorWindow='V125-IME-C';
 r.capabilities.animationEnd='CSS shell and owned WAAPI route finish; swipe WAAPI finish/cancel/detach/timeout; missing end unknown';
 r.sessionDurationMs=s.end??r.sessionDurationMs;
 r.buffers={operations:range885(r.operations,diagLimit57,diagDropped57),longTasks:range885(r.longTasks,diagTaskLimit57,diagTasksDropped57),background:range885(r.backgroundWork,diagWorkLimit58,diagWorkDropped58),events:range885(diag88Events,diag88EventsLimit,diag88Dropped)};
 for(const k of ['gestures','segments','frames','details','focus125','slowDetails95','slowSpans95']){
  const c=s[k],data=c.data.slice();if(k==='slowSpans95')data.sort((a,b)=>a.at-b.at);r[k]=data;r.buffers[k]=range885(data,c.limit,c.dropped);
 }
 r.policy={slowRetention95:'Independent rings; duplicates of slow probes/spans >=24ms, includes omitted slow spans. Not a complete call tree.',moves:'count and optional maximum dispatch delay only',frames:'active windows only; >24ms fixed threshold, not display FPS',spanLimit:diagSpanLimit57,cacheLimit:32,analysis:'retained data only'};
 r.analysis=analyse885(r);r.analysis.listScale95=listScale95(r);
 const intervals=r.frames.map(f=>f.interval).filter(x=>Number.isFinite(x)&&x>=4&&x<=50).sort((a,b)=>a-b);
 const baseline=intervals.length>=20?intervals[Math.floor(intervals.length*.25)]:null;
 r.analysis.callbackBudget93={baselineMs:baseline,method:'lower quartile of retained 4–50 ms callback intervals; not hardware refresh',sampleCount:intervals.length,aboveOneAndHalf:baseline===null?null:r.frames.filter(f=>f.interval>1.5*baseline).length,frameCount:r.frames.length};
 r.analysis.completeness93={omittedSpans:r.operations.reduce((n,o)=>n+(o.omittedSpans||0),0),operationsWithOmissions:r.operations.filter(o=>o.omittedSpans).map(o=>o.id),bufferDrops:Object.fromEntries(Object.entries(r.buffers).map(([k,v])=>[k,v.dropped]))};
 return r;
};