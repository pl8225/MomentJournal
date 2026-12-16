/* B45 opt-in session-only virtual-list candidate. No persistent record cache,
 * no change to storage, authentication, record scope or business actions. */
let virtualEnabled98=false,virtualBuild98=false,virtualPending98=null,virtualActive98=null,virtualFrame98=0,virtualSeq98=0,virtualOrigin98=null;
const virtualStyle98=document.createElement('style');virtualStyle98.textContent=`
#app .list>.virtual-spacer98{box-sizing:border-box;min-height:0;min-width:0;padding:0;border:0;pointer-events:none;overflow-anchor:none;flex:none}
#app .list:has(>.virtual-spacer98){overflow-anchor:none}
#app .list>.virtual-top98{margin-bottom:calc(-1 * var(--card-gap54,var(--gap32,12px)))}
#app .list>.virtual-bottom98{margin-top:calc(-1 * var(--card-gap54,var(--gap32,12px)))}
`;document.head.append(virtualStyle98);
function virtualEligible98(list){return virtualEnabled98&&virtualBuild98&&!startupLocked39&&!document.hidden&&['home','calendar'].includes(view)&&state.settings.cardView==='normal'&&Number(state.settings.uiZoom)===100&&list.length>=60&&list.length<=2000&&(view==='calendar'||(!groupMode&&!scope44&&!query.trim()&&!Object.values(adv32).some(Boolean)))&&!state.settings.homeHidden56?.includes('records')}
function virtualPrefix98(p){p.prefix=[0];for(let i=0;i<p.rows.length;i++)p.prefix.push(p.prefix[i]+p.rows[i].height)}
function virtualIndex98(prefix,y){let lo=0,hi=prefix.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(prefix[m]<=y)lo=m;else hi=m-1}return Math.min(prefix.length-2,Math.max(0,lo))}
function virtualCard98(p,i){const r=p.rows[i],old=groupedRender56;groupedRender56=p.route==='home'&&p.group;try{return (r.label?`<div class="daylabel" data-virtual-label98="${i}">${esc(niceDay(r.entry.date))}</div>`:'')+card(r.entry).replace(/^<article /,`<article data-virtual-row98="${i}" `)}finally{groupedRender56=old}}
const virtualListBase98=renderList;renderList=function(list,group=true){
 if(!virtualEligible98(list))return virtualListBase98.apply(this,arguments);
 const pins=view==='home'?list.filter(e=>e.pinned32):[],rest=view==='home'?list.filter(e=>!e.pinned32):list;
 if(rest.length<30||pins.length>40)return virtualListBase98.apply(this,arguments);
 const p={id:++virtualSeq98,route:view,group:!!group,rows:rest.map((entry,i)=>({entry,label:!!group&&(i===0||rest[i-1].date!==entry.date),height:160+(group&&(i===0||rest[i-1].date!==entry.date)?36:0)})),start:0,end:Math.min(rest.length,24),nodes:new Map(),created:0,removed:0,updates:0,correction:0};virtualPrefix98(p);virtualPending98=p;
 const pinned=pins.length?pinnedArchiveMarkup(pins.length,pins.map(card).join('')):'';
 return pinned+`<div aria-hidden="true" class="virtual-spacer98 virtual-top98" data-virtual98="${p.id}" style="height:0px"></div>`+Array.from({length:p.end},(_,i)=>virtualCard98(p,i)).join('')+`<div aria-hidden="true" class="virtual-spacer98 virtual-bottom98" style="height:${p.prefix.at(-1)-p.prefix[p.end]}px"></div>`;
};
function virtualStop98(){if(virtualFrame98)cancelAnimationFrame(virtualFrame98);virtualFrame98=0;virtualActive98=null;virtualPending98=null}
function virtualNote98(p,kind,extra={}){if(diagOn57&&deep885('layout'))detail885('layout',kind,{route:p.route,logicalCards:p.rows.length+p.pins,mountedCards:p.list.querySelectorAll('.entry').length,windowStart:p.start,windowEnd:p.end,created:p.created,removed:p.removed,...extra})}
function virtualBind98(){const p=virtualPending98;virtualPending98=null;if(!p)return;const list=recordList95(),top=list?.querySelector(`:scope>.virtual-top98[data-virtual98="${p.id}"]`),bottom=list?.querySelector(':scope>.virtual-bottom98');if(!top||!bottom)return;
 p.list=list;p.top=top;p.bottom=bottom;p.pins=list.querySelectorAll('.pin-wrap-trial02 .entry').length;
 for(let i=p.start;i<p.end;i++){const c=list.querySelector(`[data-virtual-row98="${i}"]`),l=list.querySelector(`[data-virtual-label98="${i}"]`);if(!c)throw Error('virtual row missing');p.nodes.set(i,l?[l,c]:[c]);p.created++}virtualActive98=p;virtualNote98(p,'virtual-mount98');virtualQueue98()}
function virtualQueue98(){if(!virtualActive98||virtualFrame98||startupLocked39||document.hidden)return;virtualFrame98=requestAnimationFrame(()=>{virtualFrame98=0;try{virtualUpdate98()}catch{virtualFail98()}})}
function virtualFail98(){const y=scrollY;virtualEnabled98=false;virtualStop98();archiveReturn=null;clearRoutePagesT7B2('virtual-fallback');if(recordSelectionView57()){render();window.scrollTo({top:y,behavior:'instant'});toast('虚拟列表实验已回退')}}
function virtualUpdate98(){const p=virtualActive98;if(!p||!p.list.isConnected||view!==p.route||recordList95()!==p.list||!p.top.isConnected||!p.bottom.isConnected){virtualStop98();return}if(homeGesture57?.locked||floatingDrag20||p.list.contains(document.activeElement)&&document.activeElement?.matches('input:not([type=checkbox]),textarea,[contenteditable=true]'))return;
 const t=performance.now(),base=p.top.getBoundingClientRect().top,gap=parseFloat(getComputedStyle(p.list).rowGap)||0,oldY=Math.max(0,-base),anchor=virtualIndex98(p.prefix,oldY);let changed=false;
 // Read only mounted rows in one phase, then write spacers once. Include the grid gap.
 for(const [i,ns] of p.nodes){const h=ns.at(-1).getBoundingClientRect().bottom-ns[0].getBoundingClientRect().top+gap;if(h>gap)p.rows[i].measured=true;if(h>gap&&Math.abs(p.rows[i].height-h)>.25){p.rows[i].height=h;p.rows[i].measured=true;changed=true}}
 const prior=p.prefix[anchor];if(changed)virtualPrefix98(p);
 const correction=oldY>0&&anchor>=p.start&&anchor<p.end?p.prefix[anchor]-prior:0;
 const y=Math.max(0,oldY+correction),vh=innerHeight,start=Math.max(0,virtualIndex98(p.prefix,Math.max(0,y-vh*1.25))-1),end=Math.min(p.rows.length,Math.max(start+8,virtualIndex98(p.prefix,y+vh*2.5)+2));
 // Do not remove an actively swiped/animating card. Existing gesture code owns it.
 let a=start,b=end;for(const [i,ns] of p.nodes)if(ns.at(-1).matches('.swipe57,.swipe-paint64')||ns.at(-1).contains(document.activeElement)){if(Math.abs(i-start)<80){a=Math.min(a,i);b=Math.max(b,i+1)}}
 if(a!==p.start||b!==p.end){
  for(const [i,ns] of p.nodes)if(i<a||i>=b){ns.forEach(n=>n.remove());p.nodes.delete(i);p.removed++}
  let cursor=p.top.nextSibling;for(let i=a;i<b;i++){let ns=p.nodes.get(i);if(!ns){const tpl=document.createElement('template');tpl.innerHTML=virtualCard98(p,i);ns=[...tpl.content.children];p.nodes.set(i,ns);p.created++;for(const n of ns)localize(n)}for(const n of ns){if(n!==cursor)p.list.insertBefore(n,cursor||p.bottom);cursor=n.nextSibling}}
  p.start=a;p.end=b;p.updates++;paintRecordSelection57();changed=true;
 }
 if(changed){p.top.style.height=p.prefix[p.start]+'px';p.bottom.style.height=Math.max(0,p.prefix.at(-1)-p.prefix[p.end])+'px';if(Math.abs(correction)>.5){p.correction+=Math.abs(correction);window.scrollBy(0,correction)}virtualNote98(p,'virtual-window98',{durationMs:diagRound57(performance.now()-t),anchorCorrectionPx:diagRound57(correction),unmeasuredRows:p.rows.filter(r=>!r.measured).length});if(p.nodes.size&&p.updates<100000)virtualQueue98()}
 if(p.restoreAnchor){const a=p.restoreAnchor,c=p.nodes.get(a.index)?.at(-1);if(c?.isConnected){const error=c.getBoundingClientRect().top-a.top;if(Math.abs(error)>.5)window.scrollBy({top:error,behavior:'instant'})}else{const dest=scrollY+p.top.getBoundingClientRect().top+p.prefix[a.index]-a.top;window.scrollTo({top:Math.max(0,dest),behavior:'instant'})}if(--a.attempts>0)virtualQueue98();else p.restoreAnchor=null}
}
const virtualScopeBase98=archiveScope94;archiveScope94=function(list){return !list?.querySelector(':scope>.virtual-top98')&&virtualScopeBase98(list)};
const virtualObserveBase98=archiveObserve94;archiveObserve94=function(...a){if(recordList95()?.querySelector(':scope>.virtual-top98')){archiveDisconnect94();return}return virtualObserveBase98.apply(this,a)};
const virtualRememberBase98=rememberArchiveList;rememberArchiveList=function(...a){if(virtualActive98?.list.isConnected){archiveReturn=null;return}return virtualRememberBase98.apply(this,a)};
const virtualCaptureBase98=captureRouteT7B2;captureRouteT7B2=function(kind){if(virtualActive98?.list.isConnected){routePagesT7B2.delete(kind);return}return virtualCaptureBase98(kind)};
function virtualRender98(fn,self,args){virtualStop98();const prior=virtualBuild98,oldScope=railScope885;virtualBuild98=true;if(!oldScope&&state.settings.nav32==='d')railScope885={size:[innerWidth,innerHeight,devicePixelRatio],light:matchMedia('(prefers-color-scheme: light)').matches,stable:!document.activeElement?.matches('input,textarea,[contenteditable=true]')&&stableViewport885()};try{const r=fn.apply(self,args);try{virtualBind98()}catch{virtualFail98()}return r}finally{railScope885=oldScope;virtualBuild98=prior;virtualPending98=null}}
const virtualHomeBase98=renderHome;renderHome=function(...a){return virtualRender98(virtualHomeBase98,this,a)};
const virtualCalBase98=renderCalendar;renderCalendar=function(...a){return virtualRender98(virtualCalBase98,this,a)};
// Detached routes hold no virtual data or pending callback. Search direct rebuilds keep legacy list.
const virtualGoBase98=go;go=function(...a){const r=virtualGoBase98.apply(this,a);if(virtualActive98&&!virtualActive98.list.isConnected)virtualStop98();return r};
const virtualOpenBase98=openEntry;openEntry=function(...a){const p=virtualActive98,src=a[1];virtualOrigin98=p&&src?.isConnected&&p.list.contains(src)&&src.hasAttribute('data-virtual-row98')?{id:a[0],route:p.route,index:Number(src.dataset.virtualRow98),top:src.getBoundingClientRect().top}:null;const r=virtualOpenBase98.apply(this,a);virtualStop98();return r};
const virtualBackBase98=returnFromCardB10;returnFromCardB10=function(...a){const o=view==='editor'&&virtualOrigin98?.id===entryId?virtualOrigin98:null;virtualOrigin98=null;const r=virtualBackBase98.apply(this,a),p=virtualActive98;if(!o||!p||o.route!==p.route||!p.list.isConnected)return r;const i=p.rows.findIndex(row=>row.entry.id===o.id);if(i<0||Math.abs(i-o.index)>3)return r;const base=scrollY+p.top.getBoundingClientRect().top;window.scrollTo({top:Math.max(0,base+p.prefix[i]-o.top),behavior:'instant'});p.restoreAnchor={index:i,top:o.top,attempts:5};virtualUpdate98();virtualQueue98();return r};
const virtualLockBase98=lockStartup39;lockStartup39=function(...a){virtualStop98();virtualOrigin98=null;virtualEnabled98=false;return virtualLockBase98.apply(this,a)};
for(const e of ['pointerdown','wheel'])window.addEventListener(e,()=>{if(virtualActive98)virtualActive98.restoreAnchor=null},{capture:true,passive:true});
window.addEventListener('scroll',virtualQueue98,{passive:true});window.addEventListener('pointerup',virtualQueue98,{passive:true});window.addEventListener('pointercancel',virtualQueue98,{passive:true});window.addEventListener('resize',virtualQueue98,{passive:true});window.addEventListener('pagehide',()=>{virtualStop98();virtualOrigin98=null});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(virtualFrame98)cancelAnimationFrame(virtualFrame98);virtualFrame98=0}else virtualQueue98()});
function setVirtual98(on){virtualOrigin98=null;virtualEnabled98=!!on;clearRoutePagesT7B2('virtual-toggle');archiveReturn=null;virtualStop98();if(recordSelectionView57())render();if(diagOn57)segment885('virtual-toggle')}
const virtualControlsBase98=controls885;controls885=function(p){virtualControlsBase98(p);const host=p.querySelector('.perf-advanced89')||p;const b=document.createElement('button');b.type='button';b.className='secondary';b.dataset.virtualToggle98='';const paint=()=>{b.textContent=tr('虚拟列表实验')+' · '+tr(virtualEnabled98?'已开启':'已关闭');b.setAttribute('aria-pressed',String(virtualEnabled98))};b.onclick=()=>{setVirtual98(!virtualEnabled98);paint()};paint();host.append(b);const note=document.createElement('p');note.className='muted perf-note89';note.textContent='B45 实验：仅本次解锁会话生效，标准大列表；锁定、重启后关闭。关闭可恢复原列表。';host.append(note)};
Object.assign(UI_STRINGS,{'虚拟列表实验':['Virtual list experiment','虛擬列表實驗']});JA20['虚拟列表实验']='仮想リスト実験';
const virtualMetaBase98=diagMeta57;diagMeta57=function(){const m=virtualMetaBase98();m.virtualEnabled98=virtualEnabled98;const p=virtualActive98;if(p?.list.isConnected){m.virtualLogicalCards98=p.rows.length+p.pins;m.virtualMountedCards98=p.list.querySelectorAll('.entry').length}return m};
const virtualReportBase98=diagReport57;diagReport57=function(){const r=virtualReportBase98();r.longTaskSession98={...diagLongAll98,totalMs:diagRound57(diagLongAll98.totalMs),maxMs:diagRound57(diagLongAll98.maxMs),longest:diagLongTop98.slice(),policy:'all observed tasks in sampling-active windows; longest entries duplicate retained ring; no claim of tasks outside observation'};r.virtual98={enabled:virtualEnabled98,policy:'session-only opt-in; estimated offscreen heights corrected from mounted rows; normal flat lists only; not actual display presentation'};return r};
