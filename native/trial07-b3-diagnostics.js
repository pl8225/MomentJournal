/* Trial07 B3: opt-in, bounded, memory-only diagnostic telemetry.
   No raw events, DOM references, text, record identifiers, paths, or persistence in reports.
   rAF and event timestamps are JS-side proxies, never display/presentation timestamps. */
const diagLimit57=256,diagSpanLimit57=96,diagTaskLimit57=256;
const diagRoutes57=new Set(['home','calendar','settings','editor']);
const diagDetails57=new Set(['backup','theme','glass','interface','size','motion','security','editing','layout','cards','calendar','bottom','settingsnav','viewLayoutB9','config','perfT7B3','renderMode101']);
const diagChoice57=(v,a)=>a.includes(v)?v:'other';
const diagView57=()=>diagRoutes57.has(view)?view:'other';
const diagRound57=v=>Math.round(v*100)/100;
let diagOn57=false,diagFloat57=false,diagStart57=0,diagSeq57=0,diagDropped57=0,diagTasksDropped57=0,diagRows57=[],diagTasks57=[],diagActive57=null,diagGesture57=null,diagRelease57=null,diagObserver57=null,diagLongSupport57=null,diagMonitorFrame57=0,diagMonitorEl57=null,diagLastFrame57=0,diagFrameWindow57=[],diagMonitorAt57=0,diagHooks57=[],diagAnimation57=null;
function diagNow57(){return performance.now()}
function diagStamp57(e){let n=diagNow57(),t=Number(e.timeStamp);return Number.isFinite(t)&&t>=0&&t<=n+1&&n-t<10000?t:n}
function diagOffset57(t){return diagRound57(t-diagStart57)}
function diagMeta57(){let s=state.settings;return {totalRecords:state.entries.length,groupMode:!!groupMode,pinnedCollapsed:!!s.pinnedCollapsedTrial02,groupSelection:groupFilter==='all'?'all':'filtered',searchActive:!!query.trim(),layout:diagChoice57(s.cardView,['normal','compact','large','grid']),gridHeight:diagChoice57(s.gridHeightTrial01,['row','waterfall','fixed']),uiZoom:Number.isFinite(Number(s.uiZoom))?Number(s.uiZoom):null,glass:s.glass41?diagChoice57(s.glassRenderB9,['quality','balanced','performance','prism']):'off',animations:!!s.animations,motion62:!!s.motion62,mainAnimation:!!s.pageAnim32,settingsMode:diagChoice57(s.settingsMode56,['overview','directory','classic']),viewport:[innerWidth,innerHeight],dpr:devicePixelRatio};}
function diagPush57(arr,value,max,which){if(arr.length>=max){arr.shift();if(which==='rows')diagDropped57++;else diagTasksDropped57++}arr.push(value)}
function diagKind57(el){if(!(el instanceof Element)||!app.contains(el)||el.closest('.perf-panel57'))return null;
 const nav=el.closest('.nav [data-act]');if(nav&&['home','calendar','settings'].includes(nav.dataset.act))return 'nav:'+nav.dataset.act;
 const act=el.closest('[data-act]')?.dataset.act;if(act==='back'&&view==='editor')return 'record:back';if(act==='preview'&&view==='editor')return 'record:mode';
 if(el.closest('[data-open]')&&!el.closest('[data-act],[data-fav]'))return multi32&&recordSelectionView57()?'record:select':'record:open';
 if(view==='settings'&&el.closest('.settings-list55 button,.quick-grid56 button,.directory56 button,.settings-hit38,.settings-nav button,.settings-detail55 button,.settings-return56 button'))return 'settings:detail';
 return null;
}
function diagDown57(e){if(!diagOn57||document.hidden||!e.isPrimary||e.button!==0)return;const kind=diagKind57(e.target);diagRelease57=null;diagGesture57=kind?{kind,from:diagView57(),pointerId:e.pointerId,down:diagStamp57(e),downObserved:diagNow57(),pointer:diagChoice57(e.pointerType,['touch','mouse','pen'])}:null}
function diagUp57(e){let g=diagGesture57;if(!g||e.pointerId!==g.pointerId)return;diagGesture57=null;const kind=diagKind57(e.target);diagRelease57=kind===g.kind&&diagView57()===g.from?{...g,up:diagStamp57(e),upObserved:diagNow57()}:null}
function diagCancel57(e){if(diagGesture57?.pointerId===e.pointerId)diagGesture57=null;diagRelease57=null}
function diagStartOp57(kind,source,click=null,gesture=null){if(!diagOn57||document.hidden||startupLocked39)return null;
 if(mode885==='target'&&!['routes','layout','cache','frames'].some(enabled885)&&!(kind.startsWith('record:')&&(enabled885('editor')||enabled885('save'))))return null;
 if(diagActive57)diagFinish57(diagActive57,'superseded');diagAnimation57=null;const t=diagNow57(),r={id:++diagSeq57,kind,source,from:diagView57(),to:null,detail:null,meta:diagMeta57(),start:diagOffset57(t),input:null,spans:[],omittedSpans:0,cache:[],archiveQueryCounts:[],renderedCards:null,archiveCards:null,firstRaf:null,secondRaf:null,animationEnd:null,status:'pending',visitTiming:visitTimingT7B5(kind)};
 if(click){const c=diagStamp57(click);r.input={trusted:!!click.isTrusted,click:diagOffset57(c),clickObserved:diagOffset57(t),clickDispatchMs:diagRound57(Math.max(0,t-c)),pointer:gesture?.pointer??null,down:gesture?diagOffset57(gesture.down):null,up:gesture?diagOffset57(gesture.up):null,downDispatchMs:gesture?diagRound57(Math.max(0,gesture.downObserved-gesture.down)):null,upDispatchMs:gesture?diagRound57(Math.max(0,gesture.upObserved-gesture.up)):null,holdMs:gesture?diagRound57(Math.max(0,gesture.up-gesture.down)):null,releaseToClickMs:gesture?diagRound57(Math.max(0,c-gesture.up)):null};}
 const op={r,t,stack:[],frame:0,timer:0};diagActive57=op;op885(r);
 op.frame=requestAnimationFrame(()=>{if(diagActive57!==op)return;r.firstRaf=diagOffset57(diagNow57());op.frame=requestAnimationFrame(()=>{if(diagActive57!==op)return;r.secondRaf=diagOffset57(diagNow57());diagFinish57(op,'complete')})});
 op.timer=setTimeout(()=>{if(diagActive57===op)diagFinish57(op,'frame-timeout')},1600);return op;
}
// Sample only after operation timing is closed. Observations never feed layout.
function sampleWindow70(r){
 if(!diagOn57||document.hidden||startupLocked39||!(/^(nav:|settings:)/.test(r.kind)))return;
 const header=app.querySelector('.shell .brand,.shell header,.shell .top');
 const sample=r.window70={events:insetEvents70,topDp:insetA2.top,
  safeCss:parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--safeTopA2')),
  paddingCss:parseFloat(getComputedStyle(app).paddingTop),appY:app.getBoundingClientRect().top,
  headerY:header?.getBoundingClientRect().top??null,scrollY,scale:devicePixelRatio};
 const epoch=foreground63,seq=diagSeq57;
 window.MJSecurityNative?.safeInsets?.().then(value=>{
  if(!diagOn57||epoch!==foreground63||seq!==diagSeq57||document.hidden||startupLocked39)return;
  for(const key of ['top','bottom','webY','decorY','barsTop','statusTop','cutoutTop','density','statusArgb','focus','ime','refreshRateHz']){
   if(Number.isFinite(value?.[key])||typeof value?.[key]==='boolean')sample[key]=value[key];
  }
 }).catch(()=>{});
}
function diagFinish57(op,status){if(diagActive57!==op)return;diagActive57=null;cancelAnimationFrame(op.frame);clearTimeout(op.timer);let r=op.r;r.status=status;r.to=diagView57();r.detail=r.to==='settings'?(diagDetails57.has(detail55)?detail55:detail55?'other':'root'):null;r.end=diagOffset57(diagNow57());
 if(deep885('layout'))sampleWindow70(r);
 if(r.to==='home'||r.to==='calendar'){r.renderedCards=app.querySelectorAll('.entry[data-open]').length;if(r.to==='home')r.archiveCards=app.querySelectorAll('#entries .entry[data-open]').length;const list=recordList95();r.destinationList95={cards:list?.querySelectorAll('.entry').length??0,marked:list?.querySelectorAll('.entry[data-t7-block]').length??0,cache:!!list?.classList.contains('t7-flat-cache')};const p=virtualActive98;if(p?.list===list&&list?.isConnected)r.destinationVirtual99={active:true,logical:virtualLogical101(p),mounted:list.querySelectorAll('.entry').length,estimateHits:p.estimateHits99,masonry102:!!p.masonry};else r.destinationVirtual99={active:false,enabled:virtualEnabled98,reason:virtualReason100};}
 r.startToFirstRafMs=r.firstRaf==null?null:diagRound57(r.firstRaf-r.start);r.clickToFirstRafMs=r.firstRaf==null||r.input?.click==null?null:diagRound57(r.firstRaf-r.input.click);r.downToFirstRafMs=r.firstRaf==null||r.input?.down==null?null:diagRound57(r.firstRaf-r.input.down);r.releaseToFirstRafMs=r.firstRaf==null||r.input?.up==null?null:diagRound57(r.firstRaf-r.input.up);
 r.firstToSecondRafMs=r.secondRaf==null||r.firstRaf==null?null:diagRound57(r.secondRaf-r.firstRaf);
 // Exclusive time excludes nested measured children. Uninstrumented code is included in the parent.
 for(const s of r.spans){s.selfMs=diagRound57(Math.max(0,s.durationMs-s.childMs));delete s.childMs}
 diagPush57(diagRows57,r,diagLimit57,'rows');if(status==='complete')diagAnimation57=r;
}
function diagClick57(e){if(!diagOn57||document.hidden||startupLocked39)return;const kind=diagKind57(e.target);if(!kind)return;let g=diagRelease57;diagRelease57=null;diagGesture57=null;const c=diagStamp57(e);if(!e.isTrusted||!g||g.kind!==kind||g.from!==diagView57()||c-g.up<-.5||c-g.up>1000)g=null;diagStartOp57(kind,e.isTrusted?'trusted-click':'synthetic-click',e,g)}
function diagAnimEnd57(e){if(!diagOn57||!enabled885('layout')||!(e.target instanceof Element)||!e.target.matches('#app>.shell,#app>.editor-shell')||!['mjT7RouteEnter','mj18-enter','mjRoute62','mjEditor62','mjEditorEnter64'].includes(e.animationName))return;const r=diagActive57?.r||diagAnimation57;if(r&&r.to!==null&&r.to!==diagView57())return;if(r)r.animationEnd=diagOffset57(diagNow57())}
function diagCache57(layer,result){const r=diagActive57?.r;if(!diagOn57||!enabled885('cache'))return;if(r&&r.cache.length>=32)r.omittedCache=(r.omittedCache||0)+1;if(r&&r.cache.length<32)r.cache.push({layer,result,at:diagOffset57(diagNow57())})}
// Capture a fixed label, never function arguments or exceptions. Hooks attach only during sampling.
function diagWrap57(name,old,rootKind=null,after=null){return function(...args){if(!diagOn57||document.hidden||startupLocked39)return old.apply(this,args);let op=diagActive57;if(!op&&rootKind){const kind=rootKind(args);if(kind)op=diagStartOp57(kind,'programmatic')}
 if(!op||!enabled885(probeScope885(name)))return old.apply(this,args);const r=op.r,t=diagNow57(),parent=op.stack.at(-1),s={name,start:diagOffset57(t),durationMs:0,childMs:0,depth:op.stack.length,parent:parent?.index??null,index:r.spans.length};let kept=r.spans.length<diagSpanLimit57;if(kept)r.spans.push(s);else r.omittedSpans++;op.stack.push(s);let value;
 try{value=old.apply(this,args);return value}finally{let elapsed=diagNow57()-t;s.durationMs=diagRound57(elapsed);op.stack.pop();if(parent)parent.childMs+=elapsed;if(elapsed>=24&&deep885(probeScope885(name)))sample885.slowSpans95.add({at:s.start,op:r.id,segment:r.segment,scope:probeScope885(name),name,durationMs:s.durationMs,selfMs:diagRound57(Math.max(0,elapsed-s.childMs)),depth:s.depth,parentName:parent?.name??null,omitted:!kept});if(after&&diagActive57===op){try{after(value,r,args)}catch{}}}
 }}
function diagHook57(name,get,set,rootKind=null,after=null){if(!rootKind&&!enabled885(probeScope885(name)))return;const old=get(),wrapped=diagWrap57(name,old,rootKind,after);set(wrapped);diagHooks57.push(()=>{if(get()===wrapped)set(old)})}
// Independent bounded synchronous spans also when no navigation is active.
// Async functions measure only work until they return their Promise, not wall-clock completion.
let diagWork58=[],diagWorkDropped58=0;const diagWorkLimit58=256;
function diagWorkHook58(name,get,set){if(!enabled885('save'))return;
 const old=get();const wrapped=function(...args){
  if(!diagOn57||document.hidden||startupLocked39)return old.apply(this,args);
  const start=diagNow57(),op=diagActive57?.r.id??null;
  try{return old.apply(this,args)}finally{const duration=diagNow57()-start;if(duration>=2){
   if(diagWork58.length>=diagWorkLimit58){diagWork58.shift();diagWorkDropped58++}
   diagWork58.push({name,start:diagOffset57(start),durationMs:diagRound57(duration),operationId:op});
  }}
 };set(wrapped);diagHooks57.push(()=>{if(get()===wrapped)set(old)})
}
function diagAttachHooks57(){
 if(deep885('editor')){
  diagHook57('editorRows',()=>editorRows705,v=>editorRows705=v,null,(x,r,a)=>{r.lines=a[1].length;r.characters=a[0].body.length;r.format=preview?'rich':'source'});
  diagHook57('editorMount',()=>editorMount885,v=>editorMount885=v);
  diagHook57('editorSplit',()=>lineText,v=>lineText=v);
  diagHook57('editorSelection',()=>markLine,v=>markLine=v);
 }
 if(deep885('layout')){
  diagHook57('railRead',()=>railReadT7B7,v=>railReadT7B7=v);
  diagHook57('railKey',()=>railKeyT7B7,v=>railKeyT7B7=v);
  diagHook57('railWrite',()=>railWrite885,v=>railWrite885=v);
 }
 if(deep885('save')){
  diagHook57('saveHistoryCompare',()=>historyChanged885,v=>historyChanged885=v);
  diagHook57('saveHistoryAdd',()=>recordVersion32,v=>recordVersion32=v);
  diagHook57('saveSerialize',()=>serialize885,v=>serialize885=v);
  diagHook57('saveBarrier',()=>writeState58,v=>writeState58=v);
 }
 diagWorkHook58('autoBackupStart',()=>mj24Auto,v=>mj24Auto=v);
 diagWorkHook58('folderBackupStart',()=>folderWriteA2,v=>folderWriteA2=v);
 diagWorkHook58('unifiedBackupStart',()=>runBackupA7,v=>runBackupA7=v);
 diagWorkHook58('writeState',()=>writeState58,v=>writeState58=v);
 diagWorkHook58('flushWrite',()=>flushWrite58,v=>flushWrite58=v);
 diagWorkHook58('backupStatus',()=>mj24Status,v=>mj24Status=v);
 diagWorkHook58('backupKeys',()=>mj25Keys,v=>mj25Keys=v);
 diagWorkHook58('backupRead',()=>mj24ReadLocal,v=>mj24ReadLocal=v);

 diagHook57('actionHandler',()=>actions,v=>actions=v);
 diagHook57('go',()=>go,v=>go=v,a=>['home','calendar','settings'].includes(a[0])?'nav:'+a[0]:null);
 diagHook57('render',()=>render,v=>render=v);
 diagHook57('renderHome',()=>renderHome,v=>renderHome=v);
 diagHook57('renderCalendar',()=>renderCalendar,v=>renderCalendar=v);
 diagHook57('renderSettings',()=>renderSettings,v=>renderSettings=v,null,()=>diagCache57('settings-shell',reusedSettingsA5?'hit':'rebuild'));
 diagHook57('visibleEntries',()=>visibleEntries,v=>visibleEntries=v,null,(x,r)=>{if(Array.isArray(x)&&r.archiveQueryCounts.length<16)r.archiveQueryCounts.push({count:x.length,view:diagView57(),at:diagOffset57(diagNow57())})});
 diagHook57('renderList',()=>renderList,v=>renderList=v);
 diagHook57('homeShellMarkup',()=>homeShellMarkupT7B4,v=>homeShellMarkupT7B4=v);
 diagHook57('homeListMount',()=>homeListMountT7B4,v=>homeListMountT7B4=v);
 diagHook57('settingsPositionWrite',()=>persistPositionT7B4,v=>persistPositionT7B4=v);
 diagHook57('headerLayout',()=>syncHeader43,v=>syncHeader43=v);
 diagHook57('stickyLayout',()=>syncSticky42,v=>syncSticky42=v);
 diagHook57('archiveLayout',()=>applyHome56,v=>applyHome56=v);
 diagHook57('navGeometry',()=>bottomSnapshot43,v=>bottomSnapshot43=v);
 diagHook57('routeScrollReset',()=>routeResetScrollT7B6,v=>routeResetScrollT7B6=v);
 diagHook57('bottomLayout',()=>syncBottom44,v=>syncBottom44=v);
 diagHook57('bottomAnimation',()=>animateBottom43,v=>animateBottom43=v);
 diagHook57('settingsStickyDetail',()=>syncSettingsDetailB4,v=>syncSettingsDetailB4=v);
 diagHook57('finishEditorMount',()=>finishEditorMountB2,v=>finishEditorMountB2=v);
 diagHook57('recordSelectionPaint',()=>paintRecordSelection57,v=>paintRecordSelection57=v);
 diagHook57('finishRecord',()=>finish32,v=>finish32=v);
 diagHook57('archiveViewLayout',()=>applyViewLayoutB9,v=>applyViewLayoutB9=v);

 diagHook57('rememberArchiveList',()=>rememberArchiveList,v=>rememberArchiveList=v);
 diagHook57('reuseArchiveList',()=>reuseArchiveList,v=>reuseArchiveList=v,null,x=>diagCache57('archive-list',x?'hit':'miss'));
 diagHook57('captureRoute',()=>captureRouteT7B2,v=>captureRouteT7B2=v);
 diagHook57('takeRoute',()=>takeRouteT7B2,v=>takeRouteT7B2=v);
 diagHook57('mountRoute',()=>mountRouteT7B2,v=>mountRouteT7B2=v,null,()=>diagCache57('page-shell','mounted'));
 diagHook57('openSettingsDetail',()=>openSettings55,v=>openSettings55=v,()=> 'settings:detail');
 diagHook57('showSettings',()=>showSettings55,v=>showSettings55=v);
 diagHook57('rootSettings',()=>rootSettings56,v=>rootSettings56=v,()=> 'settings:root');
 diagHook57('filterModifiedSettings',()=>filterModified58,v=>filterModified58=v);
 diagHook57('markSettingsDefaults',()=>markPrefs49,v=>markPrefs49=v);
 diagHook57('addResetButtons',()=>addReset58,v=>addReset58=v);
 diagHook57('enhanceSelects',()=>enhanceSelects,v=>enhanceSelects=v);
 diagHook57('settingsCacheKey',()=>cacheKeyA5,v=>cacheKeyA5=v);
 diagHook57('captureSettingsPosition',()=>captureSettings42,v=>captureSettings42=v);
 diagHook57('openRecord',()=>openEntry,v=>openEntry=v,()=> 'record:open');
 diagHook57('editor',()=>editor,v=>editor=v,null,(_,r)=>{
  r.characters=current()?.body?.length;r.format=preview?'rich':'source';
  if(deep885('editor'))r.nodes=app.querySelector('.line-editor')?.childElementCount;
 });
 diagHook57('returnFromRecord',()=>returnFromCardB10,v=>returnFromCardB10=v,()=>view==='editor'?'record:back':null);
 diagHook57('applyTheme',()=>applyTheme,v=>applyTheme=v);
 diagHook57('mountScrollTop',()=>mountScrollTop37,v=>mountScrollTop37=v);
 diagHook57('syncFloatingControls',()=>syncFab20,v=>syncFab20=v);
 diagHook57('layoutGrid',()=>layoutGridTrial01,v=>layoutGridTrial01=v);
 diagHook57('scheduleBackupOverview',()=>paintDataB12,v=>paintDataB12=v);
 diagHook57('backupStatus',()=>mj24Status,v=>mj24Status=v);
 diagHook57('backupKeys',()=>mj25Keys,v=>mj25Keys=v);
 diagHook57('readBackup',()=>mj24ReadLocal,v=>mj24ReadLocal=v);
}
// B1 deferred overview has a lexical old-function alias, so mark its actual execution explicitly.
function diagDeferredBackup57(run){if(!diagOn57||!enabled885('save')||document.hidden||startupLocked39)return run();const prior=diagActive57;if(prior)return diagWrap57('backupOverviewWork',run)();const op=diagStartOp57('backup:overview','deferred');return op?diagWrap57('backupOverviewWork',run)():run()}
let diagLongAll98={count:0,totalMs:0,maxMs:0,above100:0,above500:0,above1000:0},diagLongTop98=[];
function diagLong57(list){for(const e of list.getEntries()){if(e.startTime<diagStart57)continue;const x={start:diagOffset57(e.startTime),durationMs:diagRound57(e.duration)},s=diagLongAll98;s.count++;s.totalMs+=e.duration;s.maxMs=Math.max(s.maxMs,e.duration);if(e.duration>=100)s.above100++;if(e.duration>=500)s.above500++;if(e.duration>=1000)s.above1000++;if(diagLongTop98.length<32||x.durationMs>diagLongTop98.at(-1).durationMs){diagLongTop98.push(x);diagLongTop98.sort((a,b)=>b.durationMs-a.durationMs);if(diagLongTop98.length>32)diagLongTop98.pop()}for(const r of [...diagRows57,...(diagActive57?[diagActive57.r]:[])]){const end=r.end??diagOffset57(diagNow57()),overlap=Math.min(end,x.start+x.durationMs)-Math.max(r.start,x.start);if(overlap>0){const a=r.observedLongTasks99??={count:0,overlapMs:0,maxTaskMs:0};a.count++;a.overlapMs=diagRound57(a.overlapMs+overlap);a.maxTaskMs=Math.max(a.maxTaskMs,x.durationMs)}}diagPush57(diagTasks57,x,diagTaskLimit57,'tasks')}}
function diagObserve57(){if(!enabled885('frames'))return;if(!diagOn57||document.hidden||diagObserver57||!diagLongSupport57)return;try{diagObserver57=new PerformanceObserver(diagLong57);diagObserver57.observe({type:'longtask',buffered:false})}catch{diagObserver57=null;diagLongSupport57=false}}
function diagStopObserve57(){if(diagObserver57){diagLong57({getEntries:()=>diagObserver57.takeRecords()});diagObserver57.disconnect();diagObserver57=null}}
const diagListeners57=[['pointerdown',diagDown57],['pointerup',diagUp57],['pointercancel',diagCancel57],['click',diagClick57],['animationend',diagAnimEnd57]];
function diagSet57(on){if(on===diagOn57)return;if(on){if(startupLocked39||document.hidden)return;if(!sample885.segments.data.length&&!diagRows57.length&&!diagTasks57.length&&!diagWork58.length){diagStart57=diagNow57();diagSeq57=diagDropped57=diagTasksDropped57=0}diagOn57=true;diagAttachHooks57();for(const [event,fn] of diagListeners57)window.addEventListener(event,fn,true);diagLongSupport57=typeof PerformanceObserver==='function'&&PerformanceObserver.supportedEntryTypes?.includes('longtask')===true;diagObserve57()}
 else{if(diagActive57)diagFinish57(diagActive57,'stopped');diagOn57=false;for(const [event,fn] of diagListeners57)window.removeEventListener(event,fn,true);for(const undo of diagHooks57.reverse())undo();diagHooks57=[];diagStopObserve57();diagGesture57=diagRelease57=diagAnimation57=null;diagFloat57=false;diagMonitorStop57()}}
function diagClear57(){lastSampleAtT7B5=null;if(diagActive57){cancelAnimationFrame(diagActive57.frame);clearTimeout(diagActive57.timer);diagActive57=null}diagRows57=[];diagTasks57=[];diagLongAll98={count:0,totalMs:0,maxMs:0,above100:0,above500:0,above1000:0};diagLongTop98=[];diagWork58=[];diagWorkDropped58=0;diagStart57=diagNow57();diagSeq57=diagDropped57=diagTasksDropped57=0;diagGesture57=diagRelease57=diagAnimation57=null;diagObserver57?.takeRecords();diagFrameWindow57=[];diagLastFrame57=0}
function diagMonitorStop57(){cancelAnimationFrame(diagMonitorFrame57);diagMonitorFrame57=0;diagMonitorEl57?.remove();diagMonitorEl57=null;diagFrameWindow57=[];diagLastFrame57=diagMonitorAt57=0}
function diagMonitorTick57(t){if(!diagFloat57||document.hidden||startupLocked39){diagMonitorStop57();return}if(diagLastFrame57){diagFrameWindow57.push(t-diagLastFrame57);if(diagFrameWindow57.length>90)diagFrameWindow57.shift()}diagLastFrame57=t;if(t-diagMonitorAt57>=500){diagMonitorAt57=t;let a=diagFrameWindow57,avg=a.length?stats885(a).p50:0;diagMonitorEl57.textContent='rAF '+(avg?(1000/avg).toFixed(0):'—')+' /s · '+(avg?avg.toFixed(1):'—')+' ms · LT '+diagTasks57.length}diagMonitorFrame57=requestAnimationFrame(diagMonitorTick57)}
function diagMonitorStart57(){if(!diagFloat57||diagMonitorFrame57||document.hidden||startupLocked39)return;diagMonitorEl57=document.createElement('div');diagMonitorEl57.className='perf-monitor57';diagMonitorEl57.setAttribute('aria-hidden','true');diagMonitorEl57.textContent='rAF — /s · LT 0';document.body.append(diagMonitorEl57);diagMonitorFrame57=requestAnimationFrame(diagMonitorTick57)}
function diagReport57(){if(diagObserver57)diagLong57({getEntries:()=>diagObserver57.takeRecords()});return {schema:'moment-journal.performance.v1',versionCode:MJ_BUILD_CODE,sessionDurationMs:diagRound57(Math.max(0,diagStart57?diagNow57()-diagStart57:0)),limits:{operations:diagLimit57,spansPerOperation:diagSpanLimit57,longTasks:diagTaskLimit57,backgroundWork:diagWorkLimit58},dropped:{operations:diagDropped57,longTasks:diagTasksDropped57,backgroundWork:diagWorkDropped58},capabilities:{pointerEvents:typeof PointerEvent==='function',longTasks:diagLongSupport57,animationEnd:'CSS main shell only',frameTiming:'requestAnimationFrame callbacks, not actual presentation'},operations:diagRows57,longTasks:diagTasks57,backgroundWork:diagWork58}}
function diagStats57(){let a=diagRows57.filter(r=>r.status==='complete'&&r.clickToFirstRafMs!=null&&r.source==='trusted-click').map(r=>r.clickToFirstRafMs).sort((a,b)=>a-b);return {avg:a.length?(stats885(a).p50).toFixed(1)+' ms':'—',p95:a.length?a[Math.ceil(a.length*.95)-1].toFixed(1)+' ms':'—'}}
// Background: stop observing pending interactions; keep numeric history for export unless actual app lock occurs.
document.addEventListener('visibilitychange',()=>{if(!diagOn57){if(document.hidden)diagMonitorStop57();else diagMonitorStart57();return}if(document.hidden){if(diagActive57)diagFinish57(diagActive57,'background');diagGesture57=diagRelease57=diagAnimation57=null;diagMonitorStop57();diagStopObserve57()}else{diagObserve57();diagMonitorStart57()}});
window.addEventListener('pagehide',()=>{if(diagOn57)diagSet57(false);diagFloat57=false;diagMonitorStop57();diagClear57()});
const diagLockBase57=lockStartup39;lockStartup39=function(...a){if(diagOn57)diagSet57(false);diagFloat57=false;diagMonitorStop57();diagClear57();return diagLockBase57(...a)};
// UI: independent diagnostic group in 通用与关于, no new persisted settings or backup fields.
const diagStrings57={
 '性能采样':['Performance sampling','效能採樣','パフォーマンス計測'], '悬浮性能监视器':['Floating performance monitor','浮動效能監視器','フローティングモニター'], '已采集操作':['Operations','已採集操作','操作数'], '长任务':['Long tasks','長任務','長いタスク'], '平均响应':['Mean response','平均回應','平均応答'], 'P95响应':['P95 response','P95 回應','P95 応答'], '刷新采样统计':['Refresh statistics','重新整理採樣統計','統計を更新'], '查看采样记录':['View performance records','檢視採樣記錄','計測記録を見る'], '导出性能采样':['Export performance samples','匯出效能採樣','パフォーマンス計測をエクスポート'], '清空采样记录':['Clear samples','清空採樣記錄','計測記録を消去'], '仅在本次运行中采样；关闭后保留数字报告，锁定应用或退出时清空。':['Samples are memory-only for this run. Stop retains numeric results; locking or exiting clears them.','僅在本次執行中採樣；關閉後保留數字報告，鎖定應用程式或退出時清空。','この実行中のみ計測。停止後は数値を保持し、ロックまたは終了で消去します。'], '报告不包含日记内容、标识或密码。帧回调不是实际屏幕显示时间。':['No journal text, identifiers or passwords. Frame callbacks are not screen presentation times.','報告不包含日記內容、識別碼或密碼。影格回呼並非實際顯示時間。','日記本文・識別子・パスワードは含みません。フレームコールバックは画面表示時刻ではありません。'], '未支持':['Unsupported','不支援','未対応'], '无采样记录':['No samples','無採樣記錄','計測記録なし'], '已开启':['On','已開啟','オン'], '已关闭':['Off','已關閉','オフ'], '帧回调估计（开启监视器会增加少量开销）':['Frame callback estimate (monitor adds overhead)','影格回呼估計（開啟監視器會增加少量開銷）','フレーム推定（モニターは追加負荷あり）']};
for(const [k,v] of Object.entries(diagStrings57)){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
const diagCss57=document.createElement('style');diagCss57.textContent=`.perf-panel57 .perf-controls57{display:grid;gap:8px}.perf-panel57 .perf-toggle57{display:flex;justify-content:space-between;align-items:center;gap:8px;text-align:start;width:100%}.perf-panel57 .perf-toggle57[aria-pressed=true] b{color:var(--accent)}.perf-stats57{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}.perf-stats57>div{border:1px solid var(--border);border-radius:10px;padding:10px;min-width:0}.perf-stats57 strong,.perf-stats57 small{display:block;overflow-wrap:anywhere}.perf-stats57 small{color:var(--muted)}.perf-stats57 strong{font-variant-numeric:tabular-nums;margin-top:4px}.perf-monitor57{position:fixed;z-index:65;top:calc(var(--safe-top,0px) + 6px);right:8px;padding:4px 8px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--fg);pointer-events:none;font-size:11px;max-width:90vw;font-variant-numeric:tabular-nums}.perf-records57{max-height:52vh;overflow:auto;overflow-wrap:anywhere}.perf-records57 p{font-variant-numeric:tabular-nums;white-space:pre-line}.perf-panel57 .perf-actions57{display:grid;gap:6px}`;document.head.append(diagCss57);
function diagRefreshUI57(){let p=app.querySelector('.perf-panel57');if(!p)return;p.paint885?.();let stats=diagStats57();const set=(sel,v)=>{let el=p.querySelector(sel);if(el&&el.textContent!==String(v))el.textContent=String(v)};for(const [key,on] of [['sampling',diagOn57],['monitor',diagFloat57]]){const b=p.querySelector('[data-perf-toggle="'+key+'"]');b.setAttribute('aria-pressed',String(on));set('[data-perf-toggle="'+key+'"] b',tr(on?'已开启':'已关闭'))}set('[data-perf-stat=operations]',diagRows57.length);set('[data-perf-stat=longtasks]',diagLongSupport57===null?'—':diagLongSupport57?diagTasks57.length:tr('未支持'));set('[data-perf-stat=avg]',stats.avg);set('[data-perf-stat=p95]',stats.p95)}
function diagRecordsUI57(){openModal32(tr('查看采样记录'),'<div class="perf-records57"></div>');const box=overlay.querySelector('.perf-records57');if(!box)return;if(!diagRows57.length){box.textContent=tr('无采样记录');return}for(const r of diagRows57.slice(-20).reverse()){const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');s.textContent='#'+r.id+' '+r.from+' → '+r.to+' · '+(r.clickToFirstRafMs??r.startToFirstRafMs??'—')+' ms';p.textContent=[r.kind+' / '+r.status,'hold: '+(r.input?.holdMs??'—')+' ms','release → click: '+(r.input?.releaseToClickMs??'—')+' ms','rAF1 → rAF2: '+(r.firstToSecondRafMs??'—')+' ms',...r.spans.filter(x=>x.depth===0).map(x=>x.name+': '+x.durationMs+' ms'),...r.cache.map(x=>x.layer+': '+x.result)].join('\n');d.append(s,p);box.append(d)}}
const diagSetupBase57=setupGroups55;setupGroups55=function(){diagSetupBase57();const sec=sh55.querySelector('#settings-about');if(!sec)return;const p=document.createElement('div');p.className='panel perf-panel57';p.innerHTML=`<p class="muted">${esc(tr('仅在本次运行中采样；关闭后保留数字报告，锁定应用或退出时清空。'))}</p><div class="perf-controls57">${[['sampling','性能采样'],['monitor','悬浮性能监视器']].map(([k,t])=>`<button type="button" class="secondary perf-toggle57" data-perf-toggle="${k}" aria-pressed="false"><span>${esc(tr(t))}</span><b>${esc(tr('已关闭'))}</b></button>`).join('')}</div><p class="muted">${esc(tr('帧回调估计（开启监视器会增加少量开销）'))}</p><div class="perf-stats57">${[['operations','已采集操作'],['longtasks','长任务'],['avg','点击中位数'],['p95','P95响应']].map(([k,t])=>`<div><small>${esc(tr(t))}</small><strong data-perf-stat="${k}">—</strong></div>`).join('')}</div><div class="perf-actions57">${[['refresh','刷新采样统计'],['records','查看采样记录'],['export','导出性能采样'],['clear','清空采样记录']].map(([k,t])=>`<button type="button" class="secondary" data-perf-action="${k}">${esc(tr(t))}</button>`).join('')}</div><p class="muted">${esc(tr('报告不包含日记内容、标识或密码。帧回调不是实际屏幕显示时间。'))}</p>`;controls885(p);sec.append(p);let nodes=[...p.children];nodes.forEach(n=>n.dataset.group55='perfT7B3');groups55.push({sec:'about',id:'perfT7B3',title:'性能采样',p,nodes,adv:[]});p.querySelector('[data-perf-toggle=sampling]').onclick=()=>{diagSet57(!diagOn57);diagRefreshUI57()};p.querySelector('[data-perf-toggle=monitor]').onclick=()=>{diagFloat57=!diagFloat57;if(diagOn57)segment885('monitor');if(diagFloat57)diagMonitorStart57();else diagMonitorStop57();if(typeof saveDiagConfig94==='function'&&!saveDiagConfig94())toast(tr('无法保存下次启动采样设置'));diagRefreshUI57()};p.querySelector('[data-perf-action=refresh]').onclick=diagRefreshUI57;p.querySelector('[data-perf-action=records]').onclick=diagRecordsUI57;p.querySelector('[data-perf-action=export]').onclick=()=>exportPerformance67();p.querySelector('[data-perf-action=clear]').onclick=()=>{diagClear57();diagRefreshUI57()};diagRefreshUI57()};
const diagShowBase57=showSettings55;showSettings55=function(...a){let r=diagShowBase57(...a);if(detail55==='perfT7B3'||state.settings.settingsMode56==='classic')diagRefreshUI57();return r};

function exportPerformance67(){
 if(startupLocked39||document.hidden)return;
 const report=diagReport57();
 rawExport21(`MomentJournal-Performance-V${MJ_BUILD_CODE}.json`,'application/json',JSON.stringify(report,null,2));
}
