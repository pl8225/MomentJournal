/* V91: optional, passive, numeric/allowlisted interaction observations.
   No event/element references in reports, no text, raw IDs, input values or coordinates.
   Do not synthesize input or change guards. Unknown controls stay unknown. */
var traceEnabled91=false,traceAttached91=false,traceSeq91=0,traceActive91=null,traceLast91=null,traceRows91=[],traceDropped91=0,traceHead92=0,traceCost93={calls:0,totalMs:0,maxMs:0};
const traceLimit91=4096;
const traceActions91=new Set(['home','calendar','settings','prevmonth','nextmonth','choosemonth25','today','allmonth','calsort25','newday','new','back','close','preview','scrolltop35','entryinfo19','entryinfosave19','entryshare19','entryexport19','entrymenu19','history33','history32','version32','snap32','multi32','selectall32','batchmove32','batchexport32','groupLevelBack19','sort','groupmode','groups','homeMenu33','togglePinTrial02','advclear32','homebatch57','adv32','filters75','stats75']);
function traceAct91(a){const k=typeof a==='string'?a.split(':',1)[0]:'';return traceActions91.has(k)?k:'other-action'}
function traceTarget91(el){
 if(!(el instanceof Element))return 'unknown';
 // Never classify by labels, title, value or unrestricted attributes.
 if(el.closest('input[type=password],.security21,.approval63'))return 'protected-control';
 if(el.closest('.home56 .group-strip .select-shell:has(>select#groupFilter)>button.select-trigger'))return 'archive.group-select';
 if(el.closest('.select-pop .select-opt')&&popup?.trigger?.closest('.select-shell')?.querySelector('select#groupFilter'))return 'archive.group-option';
 if(el.closest('.home56 .recent-toggle56'))return 'archive.recent-toggle';
 if(el.closest('.home56 .filter-menu56'))return 'archive.filter-menu';
 if(el.closest('[data-fav]'))return 'record.favorite';
 if(el.closest('.entry-more19'))return 'record.more';
 if(el.closest('[data-day]'))return 'calendar.date';
 if(el.closest('button[data-filter]'))return 'archive.filter';
 const a=el.closest('[data-act]');if(a){const k=traceAct91(a.dataset.act);if(k!=='other-action')return 'action.'+k}
 if(el.closest('.v12-toolbar'))return 'editor.toolbar';
 if(el.closest('.settings-nav'))return 'settings.navigation';
 if(el.closest('.nav'))return 'navigation.other';
 if(el.closest('.journal-line'))return 'editor.row';
 if(el.closest(recordCards57))return 'record.card';
 if(el.closest('input,textarea,[contenteditable],select'))return 'input.control';
 if(el.closest('#overlay button,#overlay summary'))return 'modal.control';
 if(el.closest('.settings-shell button,.settings-shell summary'))return 'settings.control';
 if(el.closest('button,a,summary,[role=button],[data-act]'))return 'control.other';
 return 'unknown';
}
function traceLive91(){return traceEnabled91&&diagOn57&&!document.hidden&&!startupLocked39}
function tracePush91(row){if(traceRows91.length<traceLimit91){traceRows91.push(row);return}traceRows91[traceHead92]=row;traceHead92=(traceHead92+1)%traceLimit91;traceDropped91++}
function traceOrdered92(){return traceHead92?traceRows91.slice(traceHead92).concat(traceRows91.slice(0,traceHead92)):traceRows91.slice()}
function traceMark91(stage,target=null,extra=null){if(!traceLive91())return;try{const at=now885(),g=traceActive91||(traceLast91&&at-traceLast91.release<=1000?traceLast91:null);tracePush91({at,stage,target:target??g?.target??'unknown',gesture:g?.id??null,route:diagView57(),selecting:!!multi32,serial:selectionPointerSerial57,...(extra||{})})}catch{}}
function traceEvent91(e){if(!traceLive91())return; if(e.type==='pointermove')return traceEventCore93(e);const t=performance.now();try{return traceEventCore93(e)}finally{const d=performance.now()-t;traceCost93.calls++;traceCost93.totalMs+=d;traceCost93.maxMs=Math.max(traceCost93.maxMs,d)}}
function traceEventCore93(e){if(!traceLive91()||e.isPrimary===false)return;try{
 const kind=e.type;if(kind==='pointermove'&&!traceActive91)return;const t=now885();
 if(kind==='pointerdown'){
  if(!e.isTrusted||e.button!==0)return;
  if(traceActive91?.pid===e.pointerId&&traceActive91?.stamp===e.timeStamp)return;
  if(traceActive91)traceMark91('interrupted');
  traceLast91=null;traceActive91={id:++traceSeq91,pid:e.pointerId,stamp:e.timeStamp,target:traceTarget91(e.target),start:t,moves:0,last:t,maxGap:0,x:e.clientX,y:e.clientY,moved:false};
  traceMark91('down',traceActive91.target,{dispatchMs:diagRound57(Math.max(0,performance.now()-diagStamp57(e)))});return;
 }
 if(kind==='pointermove'){const g=traceActive91;if(g&&g.pid===e.pointerId){g.moves++;if(!g.moved){const dx=e.clientX-g.x,dy=e.clientY-g.y;g.moved=dx*dx+dy*dy>64}g.maxGap=Math.max(g.maxGap,t-g.last);g.last=t}return}
 if(kind==='pointerup'||kind==='pointercancel'){
  const g=traceActive91;if(!g||g.pid!==e.pointerId)return;
  traceMark91(kind==='pointerup'?'up':'cancel',traceTarget91(e.target),{holdMs:diagRound57(t-g.start),moves:g.moves,movedBeyondTap:g.moved||((e.clientX-g.x)**2+(e.clientY-g.y)**2>64),maxMoveGapMs:diagRound57(g.maxGap)});
  traceLast91={id:g.id,target:g.target,release:t};traceActive91=null;return;
 }
 if(kind==='click'){
  const g=traceLast91;if(g&&t-g.release>1000)traceLast91=null;
  const target=traceTarget91(e.target);traceMark91('click',target,{trusted:!!e.isTrusted});return;
 }
 traceMark91(kind,traceTarget91(e.target));
 }catch{}}
// Optional outcome sampling: observe only fixed categories, no IDs, labels or values in report.
function traceOutcomeClick93(e){if(!traceLive91())return;try{traceOutcome93(e,traceTarget91(e.target),(traceActive91||traceLast91)?.id??null)}catch{}}
function traceOutcome93(e,target,gesture){
 if(view!=='home'||!(e.target instanceof Element))return;
 const b=e.target.closest('button');if(!b)return;
 let read=null;
 if(target==='archive.group-select')read=()=>popup?.trigger===b;
 else if(target==='archive.recent-toggle')read=()=>!!state.settings.homeCollapsed56;
 else if(target==='archive.filter')read=()=>filter===b.dataset.filter;
 else if(target==='record.favorite')read=()=>state.entries.find(x=>x.id===b.dataset.fav)?.favorite;
 else if(['record.more','archive.filter-menu','action.homeMenu33','action.groups'].includes(target))read=()=>overlay.firstElementChild;
 else if(target==='action.groupmode')read=()=>groupMode;
 if(!read)return;
 const before=read(),serial=selectionPointerSerial57,session=diagStart57;
 setTimeout(()=>{if(!traceLive91()||selectionPointerSerial57!==serial||diagStart57!==session)return;try{const after=read();traceMark91('outcome-observed',target,{gesture,route:'home',outcome:after!==before?'changed':target==='archive.filter'&&after===true?'already-satisfied':'unchanged'})}catch{}});
}
// pointerdown already observed in serial-advancing window listener.
const traceEvents91=['pointermove','pointerup','pointercancel','gotpointercapture','lostpointercapture','click'];
function traceAttach91(on){if(on===traceAttached91)return;traceAttached91=on;for(const type of traceEvents91)window[on?'addEventListener':'removeEventListener'](type,traceEvent91,{capture:true,passive:true});app[on?'addEventListener':'removeEventListener']('click',traceOutcomeClick93,{capture:true,passive:true});if(!on){traceActive91=traceLast91=null;traceRailStats91=null}}
const traceSetBase91=diagSet57,traceClearBase91=diagClear57,traceReportBase91=diagReport57;
diagSet57=function(on){if(!on)traceAttach91(false);const r=traceSetBase91(on);if(traceLive91())traceAttach91(true);return r};
diagClear57=function(){const r=traceClearBase91();traceRows91=[];traceDropped91=traceSeq91=traceHead92=0;traceCost93={calls:0,totalMs:0,maxMs:0};traceActive91=traceLast91=null;traceRailStats91=null;return r};
document.addEventListener('visibilitychange',()=>{if(document.hidden)traceAttach91(false);else if(traceLive91())traceAttach91(true)});
// Action observation only; synchronous return is NOT proof of asynchronous success.
const traceActionBase91=actions;
actions=function(a){if(!traceLive91())return traceActionBase91.apply(this,arguments);const target='action.'+traceAct91(a),from=diagView57();traceMark91('action-start',target);let ok=false;try{const r=traceActionBase91.apply(this,arguments);ok=true;return r}finally{traceMark91(ok?'action-return':'action-throw',target,{routeChanged:from!==diagView57()})}};
function traceSummary91(rows){const targets={},stages={},groups=new Map();for(const r of rows){stages[r.stage]=(stages[r.stage]||0)+1;if(r.stage==='down')targets[r.target]=(targets[r.target]||0)+1;if(r.gesture!=null){const g=groups.get(r.gesture)||[];g.push(r);groups.set(r.gesture,g)}}const latestDown=rows.reduce((n,r)=>r.stage==='down'?Math.max(n,r.gesture||0):n,0),candidates=[],unclassifiedTaps=[];for(const [id,g] of groups){const d=g.find(x=>x.stage==='down'),u=g.find(x=>x.stage==='up');if(d&&u&&['control.other','action.other-action','unknown'].includes(d.target)&&d.target===u.target&&u.holdMs<=450&&(u.movedBeyondTap===false||(u.movedBeyondTap==null&&u.moves===0))&&latestDown>id&&g.some(x=>x.stage==='recovery-no-target')&&!g.some(x=>['click','app-click','cancel','recovery-execute','selection-execute','recovery-moved','interrupted'].includes(x.stage)))unclassifiedTaps.push({gesture:id,route:d.route,target:d.target});if(d&&u&&((d.target.startsWith('action.')&&d.target!=='action.other-action')||['calendar.date','record.card','record.favorite','record.more','archive.filter','archive.group-select','archive.recent-toggle','archive.filter-menu'].includes(d.target))&&d.target===u.target&&(u.movedBeyondTap===false||(u.movedBeyondTap==null&&u.moves===0))&&u.holdMs<=450&&!g.some(x=>['click','app-click','cancel','action-start','calendar-date-start','calendar-date-rendered','recovery-execute','selection-execute','interrupted','recovery-moved','same-ordinary-click-block','direct-click-block','selection-click-block'].includes(x.stage))&&latestDown>id)candidates.push({gesture:id,route:d.route,target:d.target});}return {targets,stages,possibleMissingClick:candidates,unclassifiedTaps,unknown:Object.entries(targets).filter(([k])=>['unknown','control.other','action.other-action','navigation.other','input.control','modal.control','settings.control'].includes(k)).reduce((n,[,v])=>n+v,0),known:Object.entries(targets).filter(([k])=>!['unknown','control.other','action.other-action','navigation.other','input.control','modal.control','settings.control'].includes(k)).reduce((n,[,v])=>n+v,0)}}
diagReport57=function(){const r=traceReportBase91(),rows=traceOrdered92();r.interaction91={schema:1,enabled:traceEnabled91,capacity:traceLimit91,dropped:traceDropped91,eventProbeCost93:{calls:traceCost93.calls,totalMs:diagRound57(traceCost93.totalMs),maxMs:diagRound57(traceCost93.maxMs),scope:"non-move trace handlers only; includes nested synchronous tracing"},rows,summary:{...traceSummary91(rows),incomplete:traceDropped91>0},notes:'Passive WebView observations only; no native input or async success guarantee. Unknown/missing events are clues only.'};r.analysis.operationOutcome91=r.operations.filter(o=>o.kind==='record:open').map(o=>({op:o.id,outcome:o.to==='editor'&&o.from!=='editor'?'editor-route-observed':'no-editor-transition'}));return r};

let traceRailStats91=null;
function traceRailBegin91(speed){if(!traceLive91())return;traceRailStats91={n:0,maxMs:0,totalMs:0,slow:0};traceMark91('rail-coast-start','editor.toolbar',{speed:diagRound57(Math.abs(speed))})}
function traceRailFrame91(dt){if(!traceLive91()||!traceRailStats91)return;const x=traceRailStats91;x.n++;x.totalMs+=dt;x.maxMs=Math.max(x.maxMs,dt);if(dt>24)x.slow++}
function traceRailEnd91(reason){const x=traceRailStats91;traceRailStats91=null;if(x&&traceLive91())traceMark91('rail-coast-stop','editor.toolbar',{reason,n:x.n,maxMs:diagRound57(x.maxMs),meanMs:x.n?diagRound57(x.totalMs/x.n):null,slow:x.slow})}
