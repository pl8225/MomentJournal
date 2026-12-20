// Perfetto UI-compatible Chrome Trace Event export. No network or persistence.
// Export only fixed event names and numeric timing data; never copy report objects/args.
const perfettoScopes109=new Set(['touch','routes','cache','editor','layout','save','heart','frames']);
const perfettoOps109=new Set(['nav:home','nav:calendar','nav:settings','record:open','record:back','record:mode','record:select','settings:detail']);
const perfettoLife109=new Set(['menu','page-scroll','toolbar-scroll','settings-nav-scroll','menu-scroll','toolbar-coast','nav-animation','sticky-change','editor-input','click','touch','pointer','route','editor','swipe']);
const perfettoSpan109=new Set(['editorRows','editorMount','editorSplit','editorSelection','railRead','railKey','railWrite','saveHistoryCompare','saveHistoryAdd','saveSerialize','saveBarrier','autoBackupStart','folderBackupStart','unifiedBackupStart','writeState','flushWrite','backupStatus','backupKeys','backupRead','actionHandler','go','render','renderHome','renderCalendar','renderSettings','visibleEntries','renderList','homeShellMarkup','homeListMount','settingsPositionWrite','headerLayout','stickyLayout','archiveLayout','navGeometry','routeScrollReset','bottomLayout','bottomAnimation','settingsStickyDetail','finishEditorMount','recordSelectionPaint','finishRecord','archiveViewLayout','rememberArchiveList','reuseArchiveList','captureRoute','takeRoute','openRecord','returnFromRecord']);
// Use two midpoint uncertainty intervals to constrain a stable monotonic offset.
// This is still an estimate; callback time is not display presentation time.
function perfettoClock110(a,b){const base=Number(a?.monoNs);if(!Number.isFinite(base)||!Number.isFinite(a?.jsMs)||!Number.isFinite(a?.rttMs)||a.rttMs<0)return null;let lo=a.jsMs-a.rttMs/2,hi=a.jsMs+a.rttMs/2,method='start-midpoint';if(b&&Number.isFinite(Number(b.monoNs))&&Number(b.monoNs)>=base&&Number.isFinite(b.jsMs)&&Number.isFinite(b.rttMs)&&b.rttMs>=0){const center=b.jsMs-(Number(b.monoNs)-base)/1e6,l=center-b.rttMs/2,h=center+b.rttMs/2;if(Math.max(lo,l)<=Math.min(hi,h)){lo=Math.max(lo,l);hi=Math.min(hi,h);method='intersected-anchor-bounds'}}return {base,jsMs:(lo+hi)/2,uncertaintyMs:(hi-lo)/2,method}}
function nativeQuality115(sessions,evicted=0){
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const q={evictedSessions:count(evicted),timedOutSessions:0,bufferDrops:0,callbackDrops:0,rows:0,validTotal:0,validGpu:0};
 for(const {stop} of sessions){
  if(!stop)continue;
  q.timedOutSessions+=Number(stop.timedOut===true);
  q.bufferDrops+=count(stop.dropped);q.callbackDrops+=count(stop.callbackDrops);
  for(const f of stop.frames||[]){
   q.rows++;
   if(Number.isFinite(f.totalNs)&&f.totalNs>=0)q.validTotal++;
   if(Number.isFinite(f.gpuNs)&&f.gpuNs>=0)q.validGpu++;
  }
 }
 return q;
}
function perfettoTimeline109(report,nativeSessions=[]){
 const traceEvents=[],limit=60000;let omitted=0;
 const tracks={1:'Operations (JS)',2:'Long tasks (JS)',3:'Active rAF intervals (not display FPS)',4:'Interaction lifecycle (JS)',5:'Editor positioning (JS)',6:'Sampling segments',7:'Background work (JS)',8:'Native correlation anchors',9:'App window frame metrics (callback time)',10:'Other probes (JS)'};
 const add=e=>{if(traceEvents.length<limit)traceEvents.push(e);else omitted++};
 const us=x=>Math.round(x*1000),valid=x=>Number.isFinite(x)&&x>=0&&x<=1e10;
 const slice=(tid,name,start,duration)=>{if(valid(start)&&valid(duration)&&duration>0)add({name,cat:'MJ',ph:'X',pid:109,tid,ts:us(start),dur:us(duration)});};
 const instant=(tid,name,at)=>{if(valid(at))add({name,cat:'MJ',ph:'i',s:'t',pid:109,tid,ts:us(at)})};
 const count=(tid,name,at,value)=>{if(valid(at)&&valid(value))add({name,cat:'MJ',ph:'C',pid:109,tid,ts:us(at),args:{value:Math.round(value*100)/100}})};
 const track=(tid,name)=>add({name:'thread_name',ph:'M',pid:109,tid,args:{name}});
 add({name:'process_name',ph:'M',pid:109,tid:0,args:{name:'Moment Journal sampled timeline (relative clock)'}});
 for(const [id,name] of Object.entries(tracks))track(+id,name);
 for(const r of report.operations||[]){slice(1,perfettoOps109.has(r.kind)?r.kind:'operation',r.start,r.end-r.start);for(const s of r.spans||[]){const depth=Math.min(12,Math.max(0,Number.isInteger(s.depth)?s.depth:0)),tid=100+depth; if(!tracks[tid]){tracks[tid]=true;track(tid,'JS measured spans depth '+depth)}slice(tid,perfettoSpan109.has(s.name)?s.name:'measured span',s.start,s.durationMs);}}
 for(const r of report.longTasks||[])slice(2,'Long task',r.start,r.durationMs);
 for(const r of report.frames||[])count(3,'rAF interval ms',r.at,r.interval);
 for(const r of report.lifecycle96?.rows||[])slice(4,perfettoLife109.has(r.kind)?r.kind:'interaction',r.start,r.durationMs);
 for(const r of report.details||[]){const editor=/^editor-locate11[567]$/.test(r.name)||r.name==='editor-locate106',tid=editor?5:10;const scope=perfettoScopes109.has(r.scope)?r.scope:'other';if(editor){const allowed=['guard','move','finish','start','check','cancel','summary','verify','settle','placement','observe','keyboard-close','append'];const name='editor locate '+(allowed.includes(r.stage)?r.stage:'event');instant(tid,name,r.at);for(const k of ['hiddenPx','occludedMs','guardMoves','placementMoves','observedReversals','appReversals','maxHiddenPx','observedFullMs','fullEpisodes','durationMs'])count(tid,k,r.at,r[k]);}else if(valid(r.durationMs)&&r.durationMs>0)slice(tid,scope+' probe',r.at,r.durationMs);else instant(tid,scope+' probe',r.at);}
 for(const r of report.segments||[])slice(6,'Sampling segment',r.start,r.end-r.start);
 for(const r of report.backgroundWork||[])slice(7,perfettoSpan109.has(r.name)?r.name:'background work',r.start,r.durationMs);
 for(const session of nativeSessions){const a=session.start,b=session.stop;for(const point of [a,b])if(point){instant(8,/^MJ109\.[a-f0-9]{16}\.(start|stop)$/.test(point.marker)?point.marker:'Native clock anchor',point.jsMs);count(8,'Bridge roundtrip ms',point.jsMs,point.rttMs)}if(!a||!b)continue;const clock=perfettoClock110(a,b);if(!clock)continue;for(const f of b.frames||[]){const t=clock.jsMs+(Number(f.observedMonoNs)-clock.base)/1e6;if(!valid(t))continue;for(const [key,name] of [['totalNs','Total'],['layoutNs','Layout'],['drawNs','Draw'],['syncNs','Sync'],['swapNs','Swap'],['gpuNs','GPU']])if(Number.isFinite(f[key])&&f[key]>=0)count(9,name+' duration ms',t,f[key]/1e6);}}
 return {traceEvents,displayTimeUnit:'ms',metadata:{format:'Chrome Trace Event JSON; Perfetto-compatible',build:'V124',clock:'relative JS performance.now; native callback time estimated using bounded bridge anchors, not display presentation',omittedEvents:omitted,nativeQuality:nativeQuality115(nativeSessions,report.perfetto109?.droppedSessions),nativeClockEstimates:nativeSessions.map(s=>perfettoClock110(s.start,s.stop)).filter(Boolean).map(({jsMs,uncertaintyMs,method})=>({jsMs,uncertaintyMs,method})),nativeAnchors:nativeSessions.flatMap(s=>[s.start,s.stop].filter(Boolean).map(a=>({marker:a.marker,bootNs:a.bootNs,monoNs:a.monoNs,jsMs:a.jsMs,rttMs:a.rttMs,traceEnabled:a.traceEnabled}))),sourceBufferDrops:Object.fromEntries(Object.entries(report.buffers||{}).filter(([,v])=>Number.isFinite(v.dropped)).map(([k,v])=>[k,v.dropped]))}};
}
// Native window metrics: explicit, session-only. Serialize bridge commands and fence stale completions.
let perfettoSummaryCache109=null;
function perfettoSummary109(){
 const key=perfettoResults109.at(-1);
 if(perfettoSummaryCache109?.key===key&&perfettoSummaryCache109?.length===perfettoResults109.length)return perfettoSummaryCache109;
 const q=nativeQuality115(perfettoResults109,perfettoDropped109);
 const frames=perfettoResults109.flatMap(s=>s.stop.frames);
 const p95=field=>{
  const xs=frames.map(f=>f[field]).filter(x=>Number.isFinite(x)&&x>=0).sort((a,b)=>a-b);
  return xs.length?xs[Math.ceil(xs.length*.95)-1]/1e6:null;
 };
 return perfettoSummaryCache109={key,length:perfettoResults109.length,count:q.rows,p95:p95('totalNs'),gpu:p95('gpuNs'),
  drops:q.bufferDrops+q.callbackDrops,partial:!!(q.evictedSessions||q.timedOutSessions||q.bufferDrops||q.callbackDrops||q.rows!==q.validTotal)};
}
let perfettoEnabled109=false,perfettoGeneration109=0,perfettoQueue109=Promise.resolve(),perfettoActive109=null,perfettoResults109=[],perfettoStatus109='idle',perfettoDropped109=0;
function perfettoBridge109(){return window.MJPerfettoNative||null}
function perfettoEnqueue109(fn){perfettoQueue109=perfettoQueue109.then(fn,fn).catch(()=>{});return perfettoQueue109}
function perfettoPaint109(){const p=app.querySelector('.perf-panel57');p?.paint885?.()}
function perfettoAnchor109(result,t0,t1,origin){return {marker:result.marker,bootNs:result.bootNs,monoNs:result.monoNs,traceEnabled:result.traceEnabled===true,jsMs:(t0+t1)/2-origin,rttMs:t1-t0}}
function perfettoStart109(){const bridge=perfettoBridge109();if(!perfettoEnabled109||!bridge||!diagOn57||document.hidden||startupLocked39||perfettoActive109)return;
 const id=Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>x.toString(16).padStart(2,'0')).join(''),gen=perfettoGeneration109;
 const session={id,origin:diagStart57,start:null};perfettoActive109=session;perfettoStatus109='starting';
 perfettoEnqueue109(async()=>{if(gen!==perfettoGeneration109)return;try{const t0=performance.now(),r=await bridge.start({token:id}),t1=performance.now();if(gen!==perfettoGeneration109)return;session.start=perfettoAnchor109(r,t0,t1,session.origin);if(perfettoActive109===session)perfettoStatus109='active';}catch{if(gen===perfettoGeneration109&&perfettoActive109===session){perfettoActive109=null;perfettoStatus109='unavailable'}}finally{perfettoPaint109()}});
}
function perfettoStop109(){const session=perfettoActive109,bridge=perfettoBridge109();if(!session||!bridge)return;perfettoActive109=null;perfettoStatus109='stopping';const gen=perfettoGeneration109;
 perfettoEnqueue109(async()=>{if(gen!==perfettoGeneration109)return;if(!session.start){if(!perfettoActive109)perfettoStatus109='unavailable';perfettoPaint109();return}try{const t0=performance.now(),r=await bridge.stop({token:session.id}),t1=performance.now();if(gen!==perfettoGeneration109||startupLocked39||document.hidden)return;const stop={...perfettoAnchor109(r,t0,t1,session.origin),frames:r.frames||[],dropped:r.dropped||0,callbackDrops:r.callbackDrops||0,timedOut:r.timedOut===true};if(perfettoResults109.length>=4){perfettoResults109.shift();perfettoDropped109++}perfettoResults109.push({start:session.start,stop});if(!perfettoActive109)perfettoStatus109='ready';}catch{if(gen===perfettoGeneration109&&!perfettoActive109)perfettoStatus109='unavailable'}finally{perfettoPaint109()}});
}
function perfettoDiscard109(all){perfettoGeneration109++;perfettoActive109=null;perfettoStatus109='idle';if(all){perfettoResults109=[];perfettoSummaryCache109=null;perfettoDropped109=0;perfettoEnabled109=false}const b=perfettoBridge109();if(b)perfettoEnqueue109(()=>b.discard({}));}
const perfettoSetBase109=diagSet57;diagSet57=function(on){const was=diagOn57,r=perfettoSetBase109(on);if(!was&&diagOn57)perfettoStart109();if(was&&!diagOn57)perfettoStop109();return r};
const perfettoClearBase109=diagClear57;diagClear57=function(){perfettoDiscard109(true);return perfettoClearBase109()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)perfettoDiscard109(false);else{perfettoStart109();perfettoPaint109()}});
const perfettoReportBase109=diagReport57;diagReport57=function(){const r=perfettoReportBase109();r.perfetto109={schema:1,status:perfettoStatus109,enabled:perfettoEnabled109,nativeSessions:perfettoResults109.slice(),droppedSessions:perfettoDropped109,policy:'App window FrameMetrics callback observations; max 120 seconds per native capture, 4096 rows per session, no system trace readback. Native marker and bridge midpoint anchors are estimates. Export system trace separately using Android System Tracing or ADB.'};return r};
words75([
 ['Perfetto 性能追踪','Perfetto tracing','Perfetto 效能追蹤','Perfetto トレース'],['原生窗口采样','Native window sampling','原生視窗取樣','ネイティブ画面計測'],['导出 Perfetto 时间线','Export Perfetto timeline','匯出 Perfetto 時間線','Perfetto タイムラインを出力'],['导出系统追踪配置','Export system trace config','匯出系統追蹤設定','システムトレース設定を出力'],['系统追踪需要 Android 系统追踪或 ADB；应用内时间线不包含系统调度或实际显示帧。','System tracing requires Android System Tracing or ADB. The app timeline has no OS scheduling or presented frames.','系統追蹤需要 Android 系統追蹤或 ADB；應用內時間線不包含系統排程或實際顯示影格。','システム計測には Android システムトレースまたは ADB が必要です。アプリ内データには OS スケジューリングや表示フレームは含まれません。'],['开启后随采样开始和停止，最多120秒；可能增加采样开销。','Follows sampling start/stop, up to 120 seconds; may add overhead.','開啟後隨取樣開始和停止，最多120秒；可能增加取樣開銷。','計測開始・停止に連動、最大120秒。追加負荷があります。'],['原生采样准备中','Starting native sampling','原生取樣準備中','ネイティブ計測準備中'],['原生采样已启动','Native sampling started','原生取樣已啟動','ネイティブ計測開始済み'],['正在整理原生采样','Finalizing native samples','正在整理原生取樣','ネイティブ計測整理中'],['原生采样已就绪','Native samples ready','原生取樣已就緒','ネイティブ計測準備完了'],['原生采样不可用','Native sampling unavailable','原生取樣不可用','ネイティブ計測不可'],['原生帧耗时 P95','Native frame duration P95','原生影格耗時 P95','ネイティブフレーム所要時間 P95'],['原生采样丢弃','Native samples dropped','原生取樣捨棄','ネイティブ計測欠損'],['系统追踪文件可能含设备及其他应用信息，请勿公开分享。','System traces may contain device and other app information. Do not share publicly.','系統追蹤檔案可能含裝置及其他應用資訊，請勿公開分享。','システムトレースには端末や他アプリの情報が含まれる場合があります。公開共有しないでください。']
]);
const perfettoControlsBase109=controls885;controls885=function(p){perfettoControlsBase109(p);const card=perfCard89(p,'Perfetto 性能追踪'),toggle=perfNode89('button','secondary perf-toggle57',null,card);toggle.type='button';toggle.dataset.perfetto109='native';perfText89('span','','原生窗口采样',toggle);const b=perfNode89('b','',null,toggle);perfNote89(card,'开启后随采样开始和停止，最多120秒；可能增加采样开销。');const status=perfNode89('p','muted perf-note89',null,card);const exp=perfNode89('button','secondary',null,card);exp.type='button';exp.dataset.perfetto109='export';exp.textContent=tr('导出 Perfetto 时间线');const cfg=perfNode89('button','secondary',null,card);cfg.type='button';cfg.textContent=tr('导出系统追踪配置');perfNote89(card,'系统追踪需要 Android 系统追踪或 ADB；应用内时间线不包含系统调度或实际显示帧。');perfNote89(card,'系统追踪文件可能含设备及其他应用信息，请勿公开分享。');
 const base=p.paint885;p.paint885=function(){base();toggle.disabled=diagOn57||!perfettoBridge109()||perfettoStatus109==='stopping';toggle.setAttribute('aria-pressed',String(perfettoEnabled109));b.textContent=tr(perfettoEnabled109?'已开启':'已关闭');const labels={idle:'未开始采样',starting:'原生采样准备中',active:'原生采样已启动',stopping:'正在整理原生采样',ready:'原生采样已就绪',unavailable:'原生采样不可用'};const summary=perfettoSummary109();status.textContent=tr(perfettoBridge109()?labels[perfettoStatus109]:'未支持')+' · '+summary.count+(summary.p95!==null?' · '+tr('原生帧耗时 P95')+' '+summary.p95.toFixed(2)+' ms · '+tr('原生采样丢弃')+' '+summary.drops:'');exp.disabled=diagOn57||perfettoStatus109==='stopping'||perfettoStatus109==='starting';};
 toggle.onclick=()=>{if(!toggle.disabled){perfettoEnabled109=!perfettoEnabled109;p.paint885()}};
 exp.onclick=()=>{if(diagOn57||startupLocked39||document.hidden||exp.disabled)return;const report=diagReport57(),trace=perfettoTimeline109(report,perfettoResults109);rawExport21('MomentJournal-Perfetto-V'+MJ_BUILD_CODE+'.json','application/json',JSON.stringify(trace))};
 cfg.onclick=()=>{if(startupLocked39||document.hidden)return;rawExport21('MomentJournal-SystemTrace-V'+MJ_BUILD_CODE+'.pbtxt','text/plain',perfettoConfig109)};p.paint885();
};
