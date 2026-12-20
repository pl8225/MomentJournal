// Pure retained-window analysis. Invoked explicitly from the panel or export only.
function stats885(values){
 const a=values.filter(Number.isFinite).sort((a,b)=>a-b),n=a.length;
 return {n,missing:values.length-n,insufficient:n<5,p50:n?diagRound57((a[(n-1)>>1]+a[n>>1])/2):null,p95:n?a[Math.ceil(n*.95)-1]:null,max:n?a[n-1]:null};
}
function frames885(values){
 const s=stats885(values);s.slow=values.filter(n=>n>24).length;s.slowRatio=s.n?s.slow/s.n:null;return s;
}
function analyse885(report){
 const {operations,gestures,longTasks,frames,segments,buffers}=report;
 const groups=new Map(),rules={},functions={},cache={},byKind=new Map();
 const supported=report.capabilities.longTasks;
 const intervals=(a,b)=>frames.filter(f=>f.at>a&&f.at<=b).map(f=>f.interval);
 const overlap=(a,b)=>longTasks.filter(t=>t.start<b&&t.start+t.durationMs>a);
 const flag=(name,id)=>{(rules[name]??=[]).push(id)};
 const samples=[],cuts=Object.entries(buffers).filter(([k])=>!k.startsWith('slow')).reduce((n,[,b])=>n+b.dropped,0);
 let omitted=0;
 for(const x of [...operations,...gestures]){
  const gesture=x.target!=null,segment=segments.find(s=>s.id===x.segment),m=x.meta;
  const clock=gesture?'release→returnRAF':x.input?'click→RAF':'entry→RAF';
  const kind=gesture?(x.axis?'swipe:':'input:')+x.target:x.kind;
  const source=gesture?(x.trusted?'trusted':'synthetic'):x.source;
  const release=x.upEvent??x.release;
  const delta=t=>Number.isFinite(t)&&Number.isFinite(release)?diagRound57(t-release):null;
  const value=gesture?delta(x.returnRaf):x.status!=='complete'?null:x.input?x.clickToFirstRafMs:x.startToFirstRafMs;
  const end=x.end??report.sessionDurationMs,start=gesture?x.start:(x.input?.click??x.start);
  const countLT=enabled=>supported&&enabled?overlap(start,end).length:null;
  const hasFrames=segment?.scopes.includes('frames'),lt=countLT(hasFrames);
  const item={id:x.id,type:gesture?'gesture':'operation',value,lt,intervals:hasFrames?intervals(start,end):[]};
  if(gesture){
   item.commit=delta(x.commit);item.returnStart=delta(x.returnStart);item.finish=x.animation==='finished'?delta(x.end):null;
   item.releaseLT=hasFrames&&supported&&release!=null?overlap(release,end).length:null;
   if(item.releaseLT)flag('releaseLT',x.id);
   if(x.axis&&x.animation!=='finished'&&x.animation!=='not-started')flag('interrupted',x.id);
  }else{
   omitted+=x.omittedSpans+(x.omittedCache||0)+(x.omittedCss||0);
   for(const span of x.spans){
    const b=functions[span.name]??={calls:0,inclusiveMs:0,selfMs:0,maxMs:0};
    b.calls++;b.inclusiveMs=diagRound57(b.inclusiveMs+span.durationMs);b.selfMs=diagRound57(b.selfMs+span.selfMs);b.maxMs=Math.max(b.maxMs,span.durationMs);
   }
   for(const e of x.cache){const key=e.layer+'/'+e.result;cache[key]=(cache[key]||0)+1}
   const shell=x.cache.find(e=>e.layer==='page-shell:home');
   if(shell){item.hit=x.cache.some(e=>e.layer==='page-shell'&&e.result==='mounted');if(!item.hit)flag('shellMiss',x.id)}
   if(x.spans.filter(s=>s.name==='bottomLayout').length>1)flag('repeatLayout',x.id);
   if(x.kind==='record:open'&&value>80)flag('editorTail',x.id);
  }
  if(Math.max(x.downDelay||0,x.upDelay||0,x.input?.clickDispatchMs||0)>32)flag(gesture?'touchDelay':'clickDelay',x.id);
  samples.push(item);
  const key={kind,source,clock,mode:x.mode,scopes:segment?.scopes.join('+')??'lost',monitor:x.monitor,label:x.label,
   route:gesture?x.route:x.from,visit:x.visit??'-',heart:m.heartRecording,glass:m.glass,motion:[m.animations,m.motion62,m.mainAnimation].join('/'),
   size:x.characters==null?'-':x.characters<1000?'S':x.characters<10000?'M':'L',format:x.format??'-',edited:x.contentEdited??'-',
   display:[...m.viewport,m.dpr,m.uiZoom,m.layout,m.gridHeight,m.settingsMode,m.totalRecords,m.groupSelection,m.groupMode,m.pinnedCollapsed,m.searchActive].join('/'),
   outcome:gesture?(x.cancelled?'cancel':x.commit!=null?'commit':x.axis?'revert':'tap'):'-'};
  const put=(map,k)=>{const str=JSON.stringify(k);if(!map.has(str))map.set(str,{key:k,items:[]});map.get(str).items.push(item)};
  put(groups,key);put(byKind,{kind,source,clock});
 }
 function summarize({key,items},id){
  const timings=field=>stats885(items.map(x=>x[field]));
  const hits=items.filter(x=>x.hit!=null),withLT=items.filter(x=>x.lt!=null);
  return {id,key,total:items.length,response:timings('value'),commit:timings('commit'),returnStart:timings('returnStart'),finish:timings('finish'),
   longTaskOverlaps:withLT.reduce((n,x)=>n+x.lt,0),measuredLT:withLT.length,overlapRate:withLT.length?withLT.filter(x=>x.lt).length/withLT.length:null,
   frames:frames885(items.flatMap(x=>x.intervals)),shellHits:hits.filter(x=>x.hit).length,shellChecks:hits.length,
   ids:items.map(x=>x.id)};
 }
 const cohorts=[...groups.values()].map(summarize),comparisons=[];
 for(const axis of ['heart','glass','visit','size','edited','route','label']){
  const seen=new Map();
  for(const c of cohorts){
   const key={...c.key};if(axis==='route'&&key.kind!=='swipe:record'||key.scopes==='lost')continue;
   delete key[axis];const k=JSON.stringify(key),ref=seen.get(k);
   if(!ref){seen.set(k,c);continue}
   const diff=f=>Number.isFinite(f(c))&&Number.isFinite(f(ref))?diagRound57(f(c)-f(ref)):null;
   comparisons.push({axis,from:ref.id,to:c.id,deltaP50:diff(g=>g.response.p50),deltaP95:diff(g=>g.response.p95),deltaMax:diff(g=>g.response.max),
    deltaSlow:diff(g=>g.frames.slowRatio),deltaOverlap:diff(g=>g.overlapRate),deltaHit:diff(g=>g.shellChecks?g.shellHits/g.shellChecks:null),
    insufficient:c.response.insufficient||ref.response.insufficient});
  }
 }
 return {interaction90:interactionAnalysis90(report),cuts,omitted,functions,cache,frames:frames885(frames.map(f=>f.interval)),rules,overview:[...byKind.values()].map(summarize),cohorts,comparisons,
  links:samples.map(({intervals,...item})=>({...item,frames:frames885(intervals)}))};
}
// V90 supplemental evidence only. Preserve original cohorts, timing statistics,
// rules and v2 schema; no inference of an unobserved business action.
function interactionAnalysis90(report){
 const events=report.specializedV88?.events||[],gestures=report.gestures||[],ops=report.operations||[];
 const missingClick=[],cancelledReturn=[],unknownReturn=[],syntheticLinks=[];
 const byGesture=new Map(),bySequence=new Map();
 for(const e of events){if(e.gesture!=null){if(!byGesture.has(e.gesture))byGesture.set(e.gesture,[]);byGesture.get(e.gesture).push(e)}if(e.sequence!=null){if(!bySequence.has(e.sequence))bySequence.set(e.sequence,[]);bySequence.get(e.sequence).push(e)}}
 const get=g=>byGesture.get(g.id)||[];
 for(let i=0;i<gestures.length;i++){
  const g=gestures[i],ev=get(g);
  if(g.axis&&g.animation==='cancelled')cancelledReturn.push(g.id);
  else if(g.axis&&(g.returnStart!=null||g.animation!=null)&&!['finished','not-started','cancelled'].includes(g.animation))unknownReturn.push(g.id);
  const next=gestures[i+1];
  if(!next||!g.trusted||!['home','calendar'].includes(g.route)||g.target!=='record'||!g.axis||g.commit==null)continue;
  const commit=ev.find(e=>e.event==='swipe:commit'&&e.selecting===false);
  if(!commit||!next.trusted||next.axis||next.cancelled||next.status!=='released'||next.route!==g.route||next.segment!==g.segment||!['nav','record'].includes(next.target)||next.moves>2||!Number.isFinite(next.release)||next.release-next.start>450||next.start<commit.at)continue;
  const ne=get(next),down=ne.find(e=>e.event==='pointerdown:'+next.target&&e.selecting===false),up=ne.find(e=>e.event==='pointerup:'+next.target&&e.selecting===false);
  if(!down||!up||down.sequence!==commit.sequence+1||up.sequence!==down.sequence)continue;
  const seq=bySequence.get(down.sequence)||[];
  if(seq.some(e=>e.event.startsWith('click:')||e.event==='fresh-ordinary-tap'||e.event==='fresh-selection-tap'||e.event==='fresh-ordinary-button90'||e.event.startsWith('pointercancel:')))continue;
  if(ops.some(o=>o.gesture===next.id))continue;
  // Require later input evidence: a report stopped immediately after up has no complete observation window.
  if(!gestures[i+2]||gestures[i+2].start<next.release+80)continue;
  missingClick.push({swipe:g.id,tap:next.id,route:next.route,target:next.target});
 }
 for(const o of ops){if(o.source!=='synthetic-click')continue;const e=events.find(e=>e.op===o.id&&e.event.startsWith('click:'));const g=e&&gestures.find(g=>g.id===e.gesture&&g.trusted&&g.segment===o.segment);if(g)syntheticLinks.push({operation:o.id,gesture:g.id,evidence:'captured-click'});else {const mark=events.find(e=>e.event==='fresh-ordinary-button90'&&e.segment===o.segment&&e.at<=o.start&&o.start-e.at<50);const g2=mark&&gestures.find(g=>g.id===mark.gesture&&g.trusted);if(g2)syntheticLinks.push({operation:o.id,gesture:g2.id,evidence:'explicit-recovery'})}}
 return {missingClick,cancelledReturn,unknownReturn,syntheticLinks,retainedOnly:true,incomplete:!!(report.buffers?.events?.dropped||report.buffers?.gestures?.dropped)};
}

// Counts are recorded at pointerdown, not database size. Compare only matching route/visual settings.
function listScale95(report){
 const groups=new Map();
 for(const g of report.gestures){const m=g.meta||{},n=m.listMountedCards95??m.archiveMountedCards94;if(!['home','calendar'].includes(g.route)||g.target!=='record'||!Number.isInteger(n)||g.commit==null||!Number.isFinite(g.returnStart)||!Number.isFinite(g.returnRaf)||!Number.isFinite(g.end)||g.end<g.returnStart||g.returnRaf>g.end)continue;
  const seg=report.segments.find(x=>x.id===g.segment),hasFrames=!!seg?.scopes.includes('frames'),hasTasks=!!report.capabilities.longTasks;const key={route:g.route,cards:n,marked:m.listIsolatedCards95??m.archiveIsolatedCards94??null,cache:m.listFlatCache95??m.archiveFlatCache94??null,layout:m.layout,glass:m.glass,motion:[m.animations,m.motion62,m.mainAnimation],zoom:m.uiZoom,viewport:m.viewport,monitor:g.monitor,mode:g.mode,segment:g.segment,hasFrames,hasTasks};const k=JSON.stringify(key);if(!groups.has(k))groups.set(k,{key,ids:[],starts:[],frames:new Set(),tasks:new Set(),outcomes:{}});const c=groups.get(k);c.ids.push(g.id);const outcome=['finished','cancelled','detached','timeout'].includes(g.animation)?g.animation:'other';c.outcomes[outcome]=(c.outcomes[outcome]||0)+1;c.starts.push(g.returnRaf-g.returnStart);if(hasFrames)for(let i=0;i<report.frames.length;i++){const f=report.frames[i];if(f.segment===g.segment&&f.at>g.returnStart&&f.at<=g.end)c.frames.add(i)}if(hasTasks)for(let i=0;i<report.longTasks.length;i++){const t=report.longTasks[i];if(t.start>=g.returnStart&&t.start<g.end)c.tasks.add(i)}
 }
 return [...groups.values()].map(c=>({key:c.key,ids:c.ids,outcomes:c.outcomes,returnStartToRaf:stats885(c.starts),returnFrames:frames885([...c.frames].map(i=>report.frames[i].interval)),longTasksStarted:c.key.hasTasks?c.tasks.size:null,retainedFramesIncomplete:(report.buffers.frames?.dropped??0)>0,retainedTasksIncomplete:(report.buffers.longTasks?.dropped??0)>0}));
}
