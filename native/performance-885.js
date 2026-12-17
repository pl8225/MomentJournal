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
 return {gestures:channel885(512),details:ring95(4096),slowDetails95:ring95(256),slowSpans95:ring95(256),segments:channel885(128),frames:ring95(12288),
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
 const row={at:now885(),scope,name,op:diagActive57?.r.id??null,segment:sample885.segment?.id,...extra};sample885.details.add(row);if(Number.isFinite(row.durationMs)&&row.durationMs>=24)sample885.slowDetails95.add(row);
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
function listeners885(on){
 if(enabled885('layout')){
  for(const k of ['animationstart','animationend','animationcancel','transitionrun','transitioncancel','transitionend'])
   app[on?'addEventListener':'removeEventListener'](k,routeAnimation885,true);
 }
 if(!enabled885('touch'))return;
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
 r.schema='moment-journal.performance.v2';r.build='V108-B09';r.cq107=window.MJCQ107?.status();r.cq108=window.MJCQ108?.status();r.clock='performance.now relative ms';
 r.capabilities.animationEnd='CSS shell events; swipe WAAPI finish/cancel/detach/timeout; missing end unknown';
 r.sessionDurationMs=s.end??r.sessionDurationMs;
 r.buffers={operations:range885(r.operations,diagLimit57,diagDropped57),longTasks:range885(r.longTasks,diagTaskLimit57,diagTasksDropped57),background:range885(r.backgroundWork,diagWorkLimit58,diagWorkDropped58),events:range885(diag88Events,diag88EventsLimit,diag88Dropped)};
 for(const k of ['gestures','segments','frames','details','slowDetails95','slowSpans95']){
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