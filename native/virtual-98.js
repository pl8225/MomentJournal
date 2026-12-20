/* Alpha 8 B03 adaptive virtual-list candidate. No persistent record cache,
 * no change to storage, authentication, record scope or business actions. */
let virtualEnabled98=state.settings.virtualMode100!=='full'&&['smart','prefer'].includes(state.settings.virtualMode100),virtualBuild98=false,virtualPending98=null,virtualActive98=null,virtualFrame98=0,virtualSeq98=0,virtualOrigin98=null;
// B46: numeric measurements reused as provisional estimates, bounded and never persisted.
const virtualHeights99=new Map(),virtualGeometry101=new Map(),virtualProfiles103=new Map();let virtualGeometrySeq101=0,virtualModeSeen101=state.settings.virtualMode100;
function clearVirtualHeights99(){virtualHeights99.clear();virtualGeometry101.clear();virtualProfiles103.clear();virtualDecision103=null}
function virtualHeightKeyFor99(){const key=calendarSizeKey95();if(!virtualGeometry101.has(key)){if(virtualGeometry101.size>=8){virtualGeometry101.clear();virtualHeights99.clear();virtualProfiles103.clear()}virtualGeometry101.set(key,++virtualGeometrySeq101)}return virtualGeometry101.get(key)}
function virtualRowKey99(p,r){return JSON.stringify([p.route,p.layoutKey,p.grid,p.masonry&&p.fullLast102&&r===p.rows.at(-1),r.items.map(e=>[e.id,e.updated??null,e.date]),r.label])}
function virtualProfileKey103(p,r){
 // Route and layout are immutable for this mount. Preserve label value and
 // cell count in the profile, and keep all keys scoped to this list.
 const keys=p.keys121??=new Map(),full=p.masonry&&r.column102==='full';
 const shape=r.items.length+':'+typeof r.label+':'+r.label+':'+full;
 if(!keys.has(shape))keys.set(shape,JSON.stringify([p.route,p.layoutKey,p.grid,p.masonry,r.items.length,r.label,full]));
 return keys.get(shape);
}
function virtualEstimate103(p,r){const key=virtualProfileKey103(p,r);if(p.profileMemo103.has(key))return p.profileMemo103.get(key);const a=virtualProfiles103.get(key),v=a&&a.size>=4?[...a.values()].sort((x,y)=>x-y):null,h=v?v[Math.floor(v.length/2)]:null;p.profileMemo103.set(key,h);return h}
function rememberVirtualHeight99(p,r){if(p.search)return;const pk=virtualProfileKey103(p,r);let a=virtualProfiles103.get(pk);if(!a){if(virtualProfiles103.size>=64)virtualProfiles103.delete(virtualProfiles103.keys().next().value);a=new Map();virtualProfiles103.set(pk,a)}a.delete(r.entry.id);a.set(r.entry.id,r.height);while(a.size>48)a.delete(a.keys().next().value);const key=virtualRowKey99(p,r);virtualHeights99.delete(key);virtualHeights99.set(key,r.height);while(virtualHeights99.size>4096)virtualHeights99.delete(virtualHeights99.keys().next().value)}
const virtualStyle98=document.createElement('style');virtualStyle98.textContent=`
#app .list>.virtual-spacer98{box-sizing:border-box;min-height:0;min-width:0;padding:0;border:0;pointer-events:none;overflow-anchor:none;flex:none}
#app .list:has(>.virtual-spacer98){overflow-anchor:none}
#app .list>.virtual-top98{margin-bottom:calc(-1 * var(--card-gap54,var(--gap32,12px)))}
#app .list>.virtual-bottom98{margin-top:calc(-1 * var(--card-gap54,var(--gap32,12px)))}
:root #app .grid-section-trial01[data-virtual-masonry102]{display:block;position:relative;overflow-anchor:none}
:root #app .grid-section-trial01[data-virtual-masonry102]>.entry.grid-card-trial01{position:absolute;--grid-pad-b3:min(var(--padding54,var(--gap32,12px)),max(4px,calc((100cqi - var(--card-gap54,var(--gap32,12px)))*.04)))}
:root #app .grid-section-trial01[data-virtual-masonry102]>.entry.grid-card-trial01[data-column-trial01=full]{--grid-pad-b3:min(var(--padding54,var(--gap32,12px)),max(4px,8cqi))}
:root #app .list:has(>[data-virtual-masonry102])>.virtual-top98{height:0!important;margin-bottom:calc(-1 * var(--card-gap54,var(--gap32,12px)))}
:root #app .list:has(>[data-virtual-masonry102])>.virtual-bottom98{height:0!important;margin-top:calc(-1 * var(--card-gap54,var(--gap32,12px)))}
`;document.head.append(virtualStyle98);
let virtualReason100='not-built',virtualDecision103=null;
function virtualThreshold103(list,s,viewportHeight){
 const mode=s.virtualMode100;if(mode==='prefer')return {threshold:30,base:30,complexity:0,viewportFactor:1};
 const base=({normal:60,compact:80,large:45,grid:s.gridHeightTrial01==='waterfall'?40:50})[s.cardView]||60;
 // Bounded, metadata-only estimate. Never render or traverse record bodies to decide.
 const n=Math.min(12,list.length);let score=0;
 for(let i=0;i<n;i++){const e=list[Math.floor(i*list.length/n)];score+=Math.min(3,(String(e.title||'').length>28?1:0)+((e.tags?.length||0)>2?1:0)+((e.vitals?.length||0)+(e.substances?.length||0)>3?1:0))}
 const complexity=n?score/n:0,viewportFactor=Math.max(.85,Math.min(1.25,viewportHeight/754/(Number(s.uiZoom)/100||1)));
 return {threshold:Math.max(36,Math.min(110,Math.round(base*viewportFactor/(1+complexity*.18)))),base,complexity:Math.round(complexity*100)/100,viewportFactor:Math.round(viewportFactor*100)/100};
}
// Eligibility for the destination is independent of the active DOM and build flag.
function virtualPolicy101(list,route=view,threshold114=null){
 if(!virtualEnabled98)return 'disabled';if(startupLocked39||document.hidden)return 'locked-or-hidden';if(!['home','calendar'].includes(route))return 'route';
 const s=state.settings,z=Number(s.uiZoom)/100;
 if(!['normal','compact','large','grid'].includes(s.cardView)||!Number.isFinite(z)||z<.7||z>1.5)return 'layout';
 if(s.cardView==='grid'&&s.gridHeightTrial01!=='row'&&!(s.gridHeightTrial01==='waterfall'&&['smart','prefer'].includes(s.virtualMode100)&&typeof ResizeObserver==='function'))return 'grid-height';
 const decision=threshold114||virtualThreshold103(list,s,railScope885?.size[1]??innerHeight);if(list.length<decision.threshold||list.length>2000)return 'size';
 if(route==='home'&&(groupMode||scope44||Object.values(adv32).some(Boolean)))return 'complex-filter';
 if(route==='home'&&s.homeHidden56?.includes('records'))return 'hidden-records';
 if(route==='calendar'&&calendarInfoB8)return 'calendar-info';
 const pins=route==='home'?list.filter(e=>e.pinned32).length:0;
 if(pins>40||list.length-pins<30)return 'pinned-scope';return null;
}
function virtualBlock100(list,decision){return !virtualBuild98?'outside-build':virtualPolicy101(list,view,decision)}
function virtualEligible98(list){const threshold=virtualThreshold103(list,state.settings,railScope885?.size[1]??innerHeight);virtualReason100=virtualBlock100(list,threshold)||'eligible';virtualDecision103={...threshold,count:list.length,layout:state.settings.cardView,gridHeight:state.settings.gridHeightTrial01,mode:state.settings.virtualMode100,reason:virtualReason100};return virtualReason100==='eligible'}
function virtualDestination101(kind){
 // No shell/list to reuse: do not sort all records or read viewport geometry just to reject an empty cache.
 if(!virtualEnabled98||(!routePagesT7B2.has(kind)&&!(kind==='home'&&archiveReturn)))return false;
 const list=kind==='home'?visibleEntries():kind==='calendar'?calendarEntries32():[];return !virtualPolicy101(list,kind)}
function virtualHasDOM101(node){return !!node?.querySelector('.virtual-top98')}
function virtualLogical101(p){return p.logical}
function virtualPrefix98(p,start=0){
 // ResizeObserver only invalidates sums after the first changed row.
 if(!start||p.prefix?.length!==p.rows.length+1){p.prefix=[0];start=0}
 for(let i=start;i<p.rows.length;i++)p.prefix[i+1]=p.prefix[i]+p.rows[i].height;
}
function virtualIndex98(prefix,y){let lo=0,hi=prefix.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(prefix[m]<=y)lo=m;else hi=m-1}return Math.min(prefix.length-2,Math.max(0,lo))}
function virtualGridSection101(items,attrs=''){const prefs=gridPrefsTrial01(state.settings);return `<div class="grid-section-trial01" data-height-trial01="row" data-single-trial01="${prefs.gridSingleTrial01}" data-dates-trial01="${prefs.gridDatesTrial01}" ${attrs}>${items.map(gridCardTrial01).join('')}</div>`}
function virtualCard98(p,i){const r=p.rows[i],old=groupedRender56;groupedRender56=p.route==='home'&&p.group&&!p.grid;try{return p.grid?virtualGridSection101(r.items,`data-virtual-row98="${i}"`):(r.label?`<div class="daylabel" data-virtual-label98="${i}">${esc(niceDay(r.entry.date))}</div>`:'')+card(r.entry).replace(/^<article /,`<article data-virtual-row98="${i}" `)}finally{groupedRender56=old}}
// Only live for the current synchronous return. No detached page or record cache.
let returning114=null;
function returnIndex114(p,o){
 if(!o||o.route!==p.route||!Number.isInteger(o.index)||!Number.isFinite(o.top))return -1;
 for(let i=Math.max(0,o.index-3);i<=Math.min(p.rows.length-1,o.index+3);i++)
  if(p.rows[i].items.some(e=>e.id===o.id))return i;
 return -1;
}
function initialWindow114(p,o,height){
 if(p.masonry||!Number.isFinite(height)||height<=0)return;
 const n=p.rows.length,vh=height/p.z,i=returnIndex114(p,o);
 // On a deep return, seed the actual card plus overscan, not the first 24 rows.
 // Leave unrelated deep tab restores and large reorders on the existing path.
 if(i<0&&(o||navSwitchB12&&navPositionsB12.get(p.route)>0))return;
 if(i>=0)p.returnIndex114=i;
 const y=i<0?0:Math.max(0,p.prefix[i]-o.top/p.z);
 const start=Math.max(0,virtualIndex98(p.prefix,Math.max(0,y-vh)) - 1);
 const end=Math.min(n,virtualIndex98(p.prefix,y+vh*2.15)+2);
 const minRows=p.grid?7:10,cap=p.grid?18:32;
 p.start=i<0?0:Math.min(i,start);
 p.end=Math.min(n,Math.max(p.start+minRows,end,i+1));
 if(p.end-p.start>cap && i>=0){
  p.start=Math.max(0,Math.min(i-Math.floor(cap/3),n-cap));
  p.end=Math.min(n,p.start+cap);
 }else if(i<0)p.end=Math.min(p.end,p.grid?12:24);
}
function restoreVirtual114(){
 const p=virtualActive98,o=returning114,i=p?.returnIndex114;
 if(!o||!Number.isInteger(i)||p.route!==view||o.route!==view||startupLocked39||document.hidden||!p.list.isConnected||recordList95()!==p.list)return false;
 const node=p.nodes.get(i)?.at(-1);
 const card=p.grid?node?.querySelector('.entry[data-open="'+CSS.escape(o.id)+'"]'):node;
 if(!card?.isConnected||card.dataset.open!==o.id)return false;
 const delta=card.getBoundingClientRect().top-o.top;
 if(!Number.isFinite(delta))return false;
 if(Math.abs(delta)>.5)window.scrollBy({top:delta,behavior:'instant'});
 p.restoreAnchor={index:i,id:o.id,top:o.top,attempts:5};
 o.restored114=true;
 virtualNote98(p,'virtual-return114',{anchored:true,initialRows:p.end-p.start});
 virtualQueue98();return true;
}
const virtualListBase98=renderList;renderList=function(list,group=true){
 if(!virtualEligible98(list))return virtualListBase98.apply(this,arguments);
 const pins=view==='home'?list.filter(e=>e.pinned32):[],rest=view==='home'?list.filter(e=>!e.pinned32):list;
 const layout=state.settings.cardView,grid=layout==='grid',masonry=grid&&state.settings.gridHeightTrial01==='waterfall',z=Number(state.settings.uiZoom)/100,layoutKey=virtualHeightKeyFor99(),estimate=({normal:160,compact:100,large:235,grid:210})[layout];
 const rows=masonry?rest.map(entry=>({entry,items:[entry],label:false,height:estimate})):grid?Array.from({length:Math.ceil(rest.length/2)},(_,i)=>({items:rest.slice(i*2,i*2+2),entry:rest[i*2],label:false,height:estimate})):rest.map((entry,i)=>({entry,items:[entry],label:!!group&&(i===0||rest[i-1].date!==entry.date),height:estimate+(group&&(i===0||rest[i-1].date!==entry.date)?36:0)}));
 const p={id:++virtualSeq98,route:view,group:!!group,grid,masonry,z,layoutKey,search:view==='home'&&!!query.trim(),logical:list.length,rows,start:0,end:Math.min(rows.length,masonry?24:grid?12:24),nodes:new Map(),created:0,removed:0,updates:0,correction:0,dirty99:new Set(),estimateHits99:0};
 p.fullLast102=masonry&&state.settings.gridSingleTrial01==='full'&&p.rows.length%2===1;p.profileHits103=0;p.profileMemo103=new Map();for(const row of p.rows){const h=p.search?null:virtualHeights99.get(virtualRowKey99(p,row));if(Number.isFinite(h)&&h>0){row.height=h;p.estimateHits99++}else if(!p.search&&!(p.fullLast102&&row===p.rows.at(-1))){const predicted=virtualEstimate103(p,row);if(Number.isFinite(predicted)&&predicted>0){row.height=predicted;p.profileHits103++}}}virtualPrefix98(p);initialWindow114(p,returning114,railScope885?.size[1]??innerHeight);virtualPending98=p;
 const pinned=pins.length?pinnedArchiveMarkup(pins.length,grid?(masonry?virtualMasonryPins102(pins):virtualGridSection101(pins)):pins.map(card).join('')):'';
 const normalLabel=grid&&pins.length?`<div class="daylabel grid-label-trial01">${esc(tr('普通记录'))}</div>`:'';
 if(masonry)return pinned+normalLabel+virtualMasonryMarkup102(p);
 return pinned+normalLabel+`<div aria-hidden="true" class="virtual-spacer98 virtual-top98" data-virtual98="${p.id}" style="height:${p.prefix[p.start]}px"></div>`+Array.from({length:p.end-p.start},(_,i)=>virtualCard98(p,p.start+i)).join('')+`<div aria-hidden="true" class="virtual-spacer98 virtual-bottom98" style="height:${p.prefix.at(-1)-p.prefix[p.end]}px"></div>`;
};
function virtualStop98(){if(virtualFrame98)cancelAnimationFrame(virtualFrame98);virtualActive98?.observer99?.disconnect();virtualFrame98=0;virtualActive98=null;virtualPending98=null}
// A window shift changes no global selection, pin, toolbar or FAB state.
function virtualTrack99(p,i,ns){
 if(multi32)for(const node of ns){
  if(node.matches('.entry[data-open]'))paintVirtualCardAstra(node);
  else for(const card of node.querySelectorAll('.entry[data-open]'))paintVirtualCardAstra(card);
 }
 p.dirty99.add(i);for(const n of ns)if(p.observer99){try{p.observer99.observe(n,{box:'border-box'})}catch{p.observer99.observe(n)}}}
function virtualUntrack99(p,i,ns){p.dirty99.delete(i);for(const n of ns)p.observer99?.unobserve(n)}
function virtualNote98(p,kind,extra={}){if(diagOn57&&deep885('layout'))detail885('layout',kind,{route:p.route,logicalCards:virtualLogical101(p),mountedCards:p.list.querySelectorAll('.entry').length,windowStart:p.start,windowEnd:p.end,created:p.created,removed:p.removed,...extra})}
// Masonry uses provisional per-card height and fixed column assignments for the
// mounted session. Only active cards enter DOM; offscreen positions are numeric.
function virtualMasonryPins102(items){const prefs=gridPrefsTrial01(state.settings);return `<div class="grid-section-trial01" data-height-trial01="waterfall" data-single-trial01="${prefs.gridSingleTrial01}" data-dates-trial01="${prefs.gridDatesTrial01}">${items.map(gridCardTrial01).join('')}</div>`}
// Column membership stays fixed when measured heights replace estimates.
// Keep row indices, never DOM, in geometric order for viewport queries.
function visibleAstra(p,lo,hi){
 const result=[];
 for(const column of p.columnsAstra){
  let a=0,b=column.length;
  while(a<b){
   const mid=(a+b)>>>1,row=p.rows[column[mid]];
   if(row.top102+row.height<lo)a=mid+1;else b=mid;
  }
  for(;a<column.length&&p.rows[column[a]].top102<=hi;a++)result.push(column[a]);
 }
 return result;
}
function virtualMasonryPlace102(p,gap,assign=false){let ends=[0,0];
 if(assign||!p.columnsAstra)p.columnsAstra=[[],[],[]];
 const index=!p.columnsAstra.some(c=>c.length);
for(let i=0;i<p.rows.length;i++){const r=p.rows[i],full=p.fullLast102&&i===p.rows.length-1;if(assign||r.column102==null)r.column102=full?'full':ends[0]<=ends[1]?0:1;const c=r.column102;if(index)p.columnsAstra[c==='full'?2:c].push(i);r.top102=c==='full'?Math.max(...ends):ends[c];const end=r.top102+Math.max(1,r.height-gap)+gap;if(c==='full')ends=[end,end];else ends[c]=end}p.height102=Math.max(0,Math.max(...ends)-gap)}
function virtualMasonryCard102(p,i){const r=p.rows[i];return gridCardTrial01(r.entry).replace(/^<article /,`<article data-virtual-row98="${i}" data-column-trial01="${r.column102}" `)}
function virtualMasonryPaint102(p,i,n){const r=p.rows[i],top=r.top102+'px';if(n.style.getPropertyValue('--grid-top-trial01')!==top)n.style.setProperty('--grid-top-trial01',top)}
function virtualMasonryMarkup102(p){const prefs=gridPrefsTrial01(state.settings);p.fullLast102=prefs.gridSingleTrial01==='full'&&p.rows.length%2===1;virtualMasonryPlace102(p,12,true);return `<div aria-hidden="true" class="virtual-spacer98 virtual-top98" data-virtual98="${p.id}" style="height:0px"></div><div class="grid-section-trial01" data-height-trial01="waterfall" data-single-trial01="${prefs.gridSingleTrial01}" data-dates-trial01="${prefs.gridDatesTrial01}" data-ready-trial01 data-virtual-masonry102 style="--grid-section-height-trial01:${p.height102}px">${Array.from({length:p.end},(_,i)=>virtualMasonryCard102(p,i)).join('')}</div><div aria-hidden="true" class="virtual-spacer98 virtual-bottom98" style="height:0px"></div>`}
function virtualMasonryUpdate102(p){const t=performance.now(),scrollBefore103=scrollY,base=p.section102.getBoundingClientRect().top,gap=parseFloat(getComputedStyle(p.list).rowGap)||0,y=Math.max(0,-base/p.z),vh=innerHeight/p.z;let anchor=-1,anchorTop=-Infinity;for(const [i] of p.nodes){const r=p.rows[i];if(r.top102<=y&&r.top102+r.height>y&&r.top102>anchorTop){anchor=i;anchorTop=r.top102}}
 let changed=p.lastGap99!==gap,measured=0;for(const i of p.dirty99){const n=p.nodes.get(i)?.[0];if(!n)continue;const h=p.sizes102?.get(n);if(!Number.isFinite(h)||h<=0)continue;const v=h+gap,r=p.rows[i];measured++;r.measured=true;if(Math.abs(v-r.height)>.25){r.height=v;changed=true}rememberVirtualHeight99(p,r)}p.dirty99.clear();p.lastGap99=gap;if(changed)virtualMasonryPlace102(p,gap);
 const correction=anchor>=0&&!p.restoreAnchor&&y>0?p.rows[anchor].top102-anchorTop:0,at=Math.max(0,y+correction),lo=Math.max(0,at-vh*1.25),hi=at+vh*2.5,needed=visibleAstra(p,lo,hi);if(!needed.length&&p.rows.length)needed.push(p.rows.length-1);const keep=new Set(needed);for(const [i,ns] of p.nodes)if(!keep.has(i)&&(ns[0].matches('.swipe57,.swipe-paint64')||ns[0].contains(document.activeElement)))keep.add(i);
 let mutated=false;for(const [i,ns] of p.nodes)if(!keep.has(i)){virtualUntrack99(p,i,ns);ns[0].remove();p.nodes.delete(i);p.removed++;mutated=true}
 // Retained cards are already in logical order. Build entering runs off-tree
 // and attach each run once. Never move a retained swipe or focused node.
 if(keep.size!==p.nodes.size){
  const order=[...keep].sort((a,b)=>a-b),tpl=document.createElement('template');
  for(let j=0;j<order.length;){
   if(p.nodes.has(order[j])){j++;continue}
   const added=[];
   while(j<order.length&&!p.nodes.has(order[j]))added.push(order[j++]);
   // One inert parse per adjacent range. Preserve retained nodes and their gestures.
   tpl.innerHTML=added.map(i=>virtualMasonryCard102(p,i)).join('');
   const fragment=tpl.content;
   let n=fragment.firstElementChild;
   for(const i of added){
    if(!n||Number(n.dataset.virtualRow98)!==i)throw Error('Invalid virtual card order');
    localize(n);virtualMasonryPaint102(p,i,n);
    p.nodes.set(i,[n]);p.created++;mutated=true;n=n.nextElementSibling;
   }
   p.section102.insertBefore(fragment,p.nodes.get(order[j])?.[0]??null);
   for(const i of added)virtualTrack99(p,i,p.nodes.get(i));
  }
 }
 if(changed)for(const [i,ns] of p.nodes)virtualMasonryPaint102(p,i,ns[0]);
 p.start=Math.min(...keep);p.end=Math.max(...keep)+1;if(changed)setVar52(p.section102,'--grid-section-height-trial01',p.height102+'px');const beforeScroll103=scrollBefore103;if(Math.abs(correction)>.5){const desired=Math.max(0,scrollBefore103+correction*p.z);window.scrollTo({top:desired,behavior:'instant'})}if((changed||mutated)&&diagOn57&&deep885('layout'))virtualNote98(p,'virtual-window98',{durationMs:diagRound57(performance.now()-t),anchorCorrectionPx:diagRound57(correction),measuredRows99:measured,unmeasuredRows:p.rows.filter(r=>!r.measured).length,estimateHits99:p.estimateHits99,overscanExtraPx99:0,masonry102:true,anchorAppliedPx103:diagRound57(scrollY-beforeScroll103),profileHits103:p.profileHits103});
 if(p.restoreAnchor){const a=p.restoreAnchor,target=p.nodes.get(a.index)?.[0];if(target?.isConnected){const error=target.getBoundingClientRect().top-a.top;if(Math.abs(error)>.5)window.scrollBy({top:error,behavior:'instant'})}else window.scrollTo({top:Math.max(0,scrollY+base+p.rows[a.index].top102*p.z-a.top),behavior:'instant'});if(--a.attempts>0)virtualQueue98();else p.restoreAnchor=null}}
function virtualBind98(){const p=virtualPending98;virtualPending98=null;if(!p)return;const list=recordList95(),top=list?.querySelector(`:scope>.virtual-top98[data-virtual98="${p.id}"]`),bottom=list?.querySelector(':scope>.virtual-bottom98');if(!top||!bottom)throw Error('virtual spacer missing');
 p.list=list;p.top=top;p.bottom=bottom;p.section102=p.masonry?list.querySelector('[data-virtual-masonry102]'):null;p.sizes102=new WeakMap();p.pins=list.querySelectorAll('.pin-wrap-trial02 .entry').length;p.observer99=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{if(virtualActive98!==p)return;for(const e of entries){const i=Number(e.target.dataset.virtualRow98??e.target.dataset.virtualLabel98);if(Number.isInteger(i)&&p.nodes.has(i)){const size=e.borderBoxSize?.[0]?.blockSize??e.borderBoxSize?.blockSize;const h=Number.isFinite(size)?size:e.target.getBoundingClientRect().height/p.z;if(Number.isFinite(h)&&h>0)p.sizes102.set(e.target,h);p.dirty99.add(i)}}virtualQueue98()}):null;
 // One scan instead of two selector scans for every initially mounted row.
 const mounted=new Map(),labels=new Map();
 for(const n of list.querySelectorAll('[data-virtual-row98],[data-virtual-label98]')){
  if(n.dataset.virtualRow98!==undefined)mounted.set(Number(n.dataset.virtualRow98),n);
  else labels.set(Number(n.dataset.virtualLabel98),n);
 }
 virtualActive98=p;for(let i=p.start;i<p.end;i++){const c=mounted.get(i),l=labels.get(i);if(!c)throw Error('virtual row missing');const ns=l?[l,c]:[c];p.nodes.set(i,ns);if(p.masonry)virtualMasonryPaint102(p,i,c);virtualTrack99(p,i,ns);p.created++}virtualNote98(p,'virtual-mount98',{estimateHits99:p.estimateHits99,profileHits103:p.profileHits103});virtualQueue98()}
function virtualQueue98(){if(!virtualActive98||virtualFrame98||startupLocked39||document.hidden)return;virtualFrame98=requestAnimationFrame(()=>{virtualFrame98=0;try{virtualUpdate98()}catch{virtualFail98()}})}
function virtualFail98(){const y=scrollY;virtualEnabled98=false;virtualReason100='runtime-fallback';virtualStop98();clearVirtualHeights99();virtualOrigin98=null;archiveReturn=null;clearRoutePagesT7B2('virtual-fallback');if(recordSelectionView57()){render();window.scrollTo({top:y,behavior:'instant'});toast('虚拟列表实验已回退')}virtualReason100='runtime-fallback'}
function virtualUpdate98(){const p=virtualActive98;if(!p||!p.list.isConnected||view!==p.route||recordList95()!==p.list||!p.top.isConnected||!p.bottom.isConnected){virtualStop98();return}if(homeGesture57?.locked||floatingDrag20||p.list.contains(document.activeElement)&&document.activeElement?.matches('input:not([type=checkbox]),textarea,[contenteditable=true]'))return;if(p.masonry){virtualMasonryUpdate102(p);return}
 const t=performance.now(),scrollBefore103=scrollY,base=p.top.getBoundingClientRect().top,gap=parseFloat(getComputedStyle(p.list).rowGap)||0,oldY=Math.max(0,-base/p.z),anchor=virtualIndex98(p.prefix,oldY);let changed=false;
 // Read only mounted rows in one phase, then write spacers once. Include the grid gap.
 let measured99=0,firstChanged125=p.rows.length;const dirty=p.observer99&&p.lastGap99===gap?[...p.dirty99]:[...p.nodes.keys()];p.lastGap99=gap;p.dirty99.clear();for(const i of dirty){const ns=p.nodes.get(i);if(!ns)continue;const sizes=ns.map(n=>p.sizes102.get(n));if(p.observer99&&!sizes.every(Number.isFinite))continue;const h=p.observer99?sizes.reduce((a,b)=>a+b,0)+gap*ns.length:(ns.at(-1).getBoundingClientRect().bottom-ns[0].getBoundingClientRect().top)/p.z+gap;measured99++;if(h>gap){p.rows[i].measured=true;if(Math.abs(p.rows[i].height-h)>.25){p.rows[i].height=h;firstChanged125=Math.min(firstChanged125,i);changed=true}rememberVirtualHeight99(p,p.rows[i])}}
 const prior=p.prefix[anchor];if(changed)virtualPrefix98(p,firstChanged125);
 const correction=!p.restoreAnchor&&oldY>0&&anchor>=p.start&&anchor<p.end?p.prefix[anchor]-prior:0;
 const y=Math.max(0,oldY+correction),vh=innerHeight/p.z,dt=Math.max(16,t-(p.lastAt99??t)),speed=dt<250?(oldY-(p.lastY99??oldY))/dt:0;p.lastAt99=t;p.lastY99=oldY;const extra=Math.min(vh*(p.grid?.65:1.5),Math.abs(speed)*100),ahead=speed>0?extra:0,behind=speed<0?extra:0,start=Math.max(0,virtualIndex98(p.prefix,Math.max(0,y-vh*1.25-behind))-1),end=Math.min(p.rows.length,Math.max(start+8,virtualIndex98(p.prefix,y+vh*(p.grid?1.8:2.5)+ahead)+2));
 // Do not remove an actively swiped/animating card. Existing gesture code owns it.
 let a=start,b=end;for(const [i,ns] of p.nodes)if((i<start||i>=end)&&(ns.at(-1).matches('.swipe57,.swipe-paint64')||ns.at(-1).querySelector('.swipe57,.swipe-paint64')||ns.at(-1).contains(document.activeElement))){if(Math.abs(i-start)<80){a=Math.min(a,i);b=Math.max(b,i+1)}}
 if(a!==p.start||b!==p.end){
  for(const [i,ns] of p.nodes)if(i<a||i>=b){virtualUntrack99(p,i,ns);ns.forEach(n=>n.remove());p.nodes.delete(i);p.removed++}
  let cursor=p.top.nextSibling;const template=document.createElement('template');
  // Batch contiguous new rows into one insertion. Existing mounted nodes retain identity.
  for(let i=a;i<b;){let ns=p.nodes.get(i);if(ns){for(const n of ns){if(n!==cursor)p.list.insertBefore(n,cursor||p.bottom);cursor=n.nextSibling}i++;continue}
   const fragment=document.createDocumentFragment(),added=[];while(i<b&&!p.nodes.has(i)){template.innerHTML=virtualCard98(p,i);ns=[...template.content.children];p.nodes.set(i,ns);p.created++;for(const n of ns){localize(n);fragment.append(n)}added.push([i,ns]);i++}p.list.insertBefore(fragment,cursor||p.bottom);for(const [index,nodes] of added)virtualTrack99(p,index,nodes);
  }
  p.start=a;p.end=b;p.updates++;changed=true;
 }
 if(changed){setVar52(p.top,'height',p.prefix[p.start]+'px');setVar52(p.bottom,'height',Math.max(0,p.prefix.at(-1)-p.prefix[p.end])+'px');if(Math.abs(correction)>.5){p.correction+=Math.abs(correction);window.scrollTo({top:Math.max(0,scrollBefore103+correction*p.z),behavior:'instant'})}if(diagOn57&&deep885('layout'))virtualNote98(p,'virtual-window98',{durationMs:diagRound57(performance.now()-t),anchorCorrectionPx:diagRound57(correction),unmeasuredRows:p.rows.filter(r=>!r.measured).length,measuredRows99:measured99,estimateHits99:p.estimateHits99,overscanExtraPx99:diagRound57(extra)});if(p.nodes.size&&p.updates<100000)virtualQueue98()}
 if(p.restoreAnchor){const a=p.restoreAnchor,c=p.nodes.get(a.index)?.at(-1);const target=p.grid?c?.querySelector(`.entry[data-open="${CSS.escape(a.id)}"]`):c;if(target?.isConnected){const error=target.getBoundingClientRect().top-a.top;if(Math.abs(error)>.5)window.scrollBy({top:error,behavior:'instant'})}else{const dest=scrollY+p.top.getBoundingClientRect().top+p.prefix[a.index]*p.z-a.top;window.scrollTo({top:Math.max(0,dest),behavior:'instant'})}if(--a.attempts>0)virtualQueue98();else p.restoreAnchor=null}
}
const virtualScopeBase98=archiveScope94;archiveScope94=function(list){return !list?.querySelector(':scope>.virtual-top98')&&virtualScopeBase98(list)};
const virtualObserveBase98=archiveObserve94;archiveObserve94=function(...a){if(recordList95()?.querySelector(':scope>.virtual-top98')){archiveDisconnect94();return}return virtualObserveBase98.apply(this,a)};
// Cache guard: never capture a virtual shell or reuse a full shell for an eligible destination.
// Legacy cache eligibility/key checks remain authoritative for all fallback layouts.
const virtualRememberBase98=rememberArchiveList;rememberArchiveList=function(...a){if(virtualHasDOM101(recordList95())){archiveReturn=null;return}return virtualRememberBase98.apply(this,a)};
const virtualCaptureBase98=captureRouteT7B2;captureRouteT7B2=function(kind){if(virtualHasDOM101(recordList95())){routePagesT7B2.delete(kind);return}return virtualCaptureBase98(kind)};
const virtualTakeBase100=takeRouteT7B2;takeRouteT7B2=function(kind){if(virtualDestination101(kind)||virtualHasDOM101(routePagesT7B2.get(kind)?.shell)||virtualHasDOM101(archiveReturn?.ticket885?.shell)){routePagesT7B2.delete(kind);return null}return virtualTakeBase100(kind)};
const virtualReuseBase100=reuseArchiveList;reuseArchiveList=function(...a){if(archiveReturn&&(virtualDestination101('home')||virtualHasDOM101(archiveReturn.list))){archiveReturn=null;return null}return virtualReuseBase100.apply(this,a)};
function replaceList100(list,entries,group){if(!virtualEnabled98&&!virtualActive98){list.innerHTML=renderList(entries,group);return}archiveReturn=null;clearRoutePagesT7B2('virtual-direct-list');archiveDisconnect94();clearFlatT7(list);virtualRender98(()=>{list.innerHTML=renderList(entries,group)},null,[]);if(!virtualActive98)archiveObserve94()}
function syncVirtualPreference101(){if(virtualModeSeen101!==state.settings.virtualMode100){virtualModeSeen101=state.settings.virtualMode100;virtualEnabled98=!startupLocked39&&['smart','prefer'].includes(virtualModeSeen101);virtualStop98();clearVirtualHeights99();archiveReturn=null;clearRoutePagesT7B2('virtual-preference-change')}}
function virtualRender98(fn,self,args){syncVirtualPreference101();virtualStop98();const prior=virtualBuild98,oldScope=railScope885;virtualBuild98=true;if(!oldScope&&state.settings.nav32==='d')railScope885={size:[innerWidth,innerHeight,devicePixelRatio],light:matchMedia('(prefers-color-scheme: light)').matches,stable:!document.activeElement?.matches('input,textarea,[contenteditable=true]')&&stableViewport885()};try{const r=fn.apply(self,args);try{virtualBind98()}catch{virtualFail98()}return r}finally{railScope885=oldScope;virtualBuild98=prior;virtualPending98=null}}
const virtualThemeBase101=applyTheme;applyTheme=function(...a){syncVirtualPreference101();return virtualThemeBase101.apply(this,a)};
const virtualHomeBase98=renderHome;renderHome=function(...a){return virtualRender98(virtualHomeBase98,this,a)};
const virtualCalBase98=renderCalendar;renderCalendar=function(...a){return virtualRender98(virtualCalBase98,this,a)};
// Detached routes hold no virtual data or pending callback. Search fallback restores virtual mode when cleared.
const virtualGoBase98=go;go=function(...a){const r=virtualGoBase98.apply(this,a);if(virtualActive98&&!virtualActive98.list.isConnected)virtualStop98();return r};
const virtualOpenBase98=openEntry;openEntry=function(...a){const p=virtualActive98,src=a[1];virtualOrigin98=p&&src?.isConnected&&p.list.contains(src)&&src.closest('[data-virtual-row98]')?{id:a[0],route:p.route,index:Number(src.closest('[data-virtual-row98]').dataset.virtualRow98),top:src.getBoundingClientRect().top}:null;const r=virtualOpenBase98.apply(this,a);virtualStop98();return r};
const virtualBackBase98=returnFromCardB10;returnFromCardB10=function(...a){const o=view==='editor'&&virtualOrigin98?.id===entryId?virtualOrigin98:null;virtualOrigin98=null;
 const prior=returning114;returning114=o;
 let r;try{r=virtualBackBase98.apply(this,a)}finally{returning114=prior}
 const p=virtualActive98;
 if(!o||o.restored114||!p||o.route!==p.route||!p.list.isConnected)return r;
 const i=returnIndex114(p,o);if(i<0)return r;const base=scrollY+(p.masonry?p.section102:p.top).getBoundingClientRect().top;window.scrollTo({top:Math.max(0,base+(p.masonry?p.rows[i].top102:p.prefix[i])*p.z-o.top),behavior:'instant'});p.restoreAnchor={index:i,id:o.id,top:o.top,attempts:5};virtualUpdate98();virtualQueue98();return r};
const virtualLockBase98=lockStartup39;lockStartup39=function(...a){virtualStop98();clearVirtualHeights99();virtualOrigin98=null;virtualEnabled98=false;returning114=null;return virtualLockBase98.apply(this,a)};
const virtualUnlockBase100=finishUnlock252;finishUnlock252=function(lock){if(startupLocked39&&lock?.isConnected&&!document.hidden)virtualEnabled98=['smart','prefer'].includes(state.settings.virtualMode100);return virtualUnlockBase100.apply(this,arguments)};
for(const e of ['pointerdown','wheel'])window.addEventListener(e,()=>{if(virtualActive98)virtualActive98.restoreAnchor=null},{capture:true,passive:true});
window.addEventListener('scroll',virtualQueue98,{passive:true});window.addEventListener('pointerup',virtualQueue98,{passive:true});window.addEventListener('pointercancel',virtualQueue98,{passive:true});window.addEventListener('resize',()=>{clearVirtualHeights99();if(virtualActive98){virtualActive98.layoutKey=virtualHeightKeyFor99();for(const i of virtualActive98.nodes.keys())virtualActive98.dirty99.add(i)}virtualQueue98()},{passive:true});window.addEventListener('pagehide',()=>{virtualStop98();clearVirtualHeights99();virtualOrigin98=null});document.fonts?.addEventListener?.('loadingdone',()=>{clearVirtualHeights99();if(virtualActive98){virtualActive98.layoutKey=virtualHeightKeyFor99();for(const i of virtualActive98.nodes.keys())virtualActive98.dirty99.add(i)}virtualQueue98()});document.addEventListener('visibilitychange',()=>{if(document.hidden){clearVirtualHeights99();if(virtualFrame98)cancelAnimationFrame(virtualFrame98);virtualFrame98=0}else virtualQueue98()});
function setVirtual98(on){virtualOrigin98=null;virtualEnabled98=!!on;virtualReason100=on?'not-built':'disabled';if(!on)clearVirtualHeights99();clearRoutePagesT7B2('virtual-toggle');archiveReturn=null;virtualStop98();if(recordSelectionView57())render();if(diagOn57)segment885('virtual-toggle')}
const virtualControlsBase98=controls885;controls885=function(p){virtualControlsBase98(p);const host=p.querySelector('.perf-advanced89')||p;const b=document.createElement('button');b.type='button';b.className='secondary';b.dataset.virtualToggle98='';const paint=()=>{b.textContent=tr('虚拟列表实验')+' · '+tr(virtualEnabled98?'已开启':'已关闭');b.setAttribute('aria-pressed',String(virtualEnabled98))};b.onclick=()=>{setVirtual98(!virtualEnabled98);paint()};paint();host.append(b);const note=document.createElement('p');note.className='muted perf-note89';note.textContent=tr('临时实验仅本次解锁会话生效；持久模式在解锁后恢复。');host.append(note);const status=document.createElement('p');status.className='muted perf-note89';status.textContent=tr('列表渲染模式')+' · '+tr(({full:'完整渲染',smart:'智能渲染',prefer:'优先虚拟渲染'})[state.settings.virtualMode100]||'完整渲染');host.append(status)};
Object.assign(paths,{
 renderWindow103:'<rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M8 6h8M8 18h8" opacity=".45"/><rect x="2" y="9" width="20" height="6" rx="2"/><path d="M7 12h10"/>',
 renderSmart103:'<path d="M3 6h9M3 12h18M3 18h18M18 1.5Q18 6 22.5 6Q18 6 18 10.5Q18 6 13.5 6Q18 6 18 1.5Z"/>',
 renderPrefer103:'<path d="M5 3h14M5 21h14" opacity=".45" stroke-dasharray="2 2"/><rect x="2.5" y="7" width="19" height="10" rx="2"/><path d="M6 10.5h12M6 13.5h9"/>',
 renderFull103:'<rect x="3" y="3" width="18" height="4" rx="1.3"/><rect x="3" y="10" width="18" height="4" rx="1.3"/><rect x="3" y="17" width="18" height="4" rx="1.3"/>'
});settingsIconMapB15.renderMode101='renderWindow103';
const modeWords103=[['渲染策略','Rendering strategy','渲染策略','描画方式'],['推荐日常使用','Recommended for daily use','推薦日常使用','通常利用に推奨'],['性能优先','Performance first','效能優先','性能優先'],['兼容模式','Compatibility mode','相容模式','互換モード'],['自动选择适合当前布局和记录规模的渲染方式。','Automatically choose rendering for the layout and record count.','自動選擇適合目前佈局和記錄數量的渲染方式。','レイアウトと記録数に応じた描画方式を自動選択します。'],['在满足安全条件时，更积极地使用虚拟化渲染。','Use virtualization more readily when safe.','在符合安全條件時，更積極地使用虛擬化渲染。','安全な条件で仮想描画を優先します。'],['完整渲染所有记录卡片，适用于兼容性问题排查。','Render every card for compatibility troubleshooting.','完整渲染所有記錄卡片，適用於相容性問題排查。','全カードを描画し、互換性を確認します。'],['不满足虚拟化条件时，自动回退至完整渲染。','Unsupported layouts fall back to full rendering.','不符合虛擬化條件時，自動回退至完整渲染。','条件を満たさない場合は全件描画に戻ります。']];
for(const [zh,en,tw,ja] of modeWords103){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
const modeStyle103=document.createElement('style');modeStyle103.textContent=`
#app .render-mode103{background:transparent!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;padding:0!important;display:grid;gap:var(--gap32,12px)}
#app .render-mode103[data-hide55]{display:none!important}
#app .render-mode103 .render-strategy103{display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--muted);font-size:.85em}
#app .render-mode103 .render-reset103{display:flex;align-items:center;gap:5px;background:transparent;color:var(--accent);border:0;padding:6px 0;font:inherit}
#app .render-mode103 .render-reset103 svg{width:16px;height:16px}
#app .render-mode103 .render-hidden103{display:none!important}
#app .render-mode103 .render-choice103{display:flex;flex-direction:column;gap:10px;width:100%;text-align:start;white-space:normal;margin:0;padding:var(--gap32,12px);color:var(--fg);border:1px solid var(--border);border-radius:var(--r32,16px);background:var(--surface);font:inherit}
#app .render-mode103 .render-choice103[aria-checked=true]{border-color:var(--accent);background:color-mix(in srgb,var(--surface) 88%,var(--accent) 12%)}
#app .render-mode103 .render-head103{display:flex;align-items:center;gap:10px}
#app .render-mode103 .render-icon103{display:grid;place-items:center;flex:0 0 40px;height:40px;border-radius:12px;background:var(--soft);color:var(--accent)}
#app .render-mode103 .render-icon103 svg{width:25px;height:25px;stroke-width:1.6}
#app .render-mode103 .render-title103{flex:1;min-width:0;display:grid;gap:3px}
#app .render-mode103 .render-title103 small,#app .render-mode103 .render-desc103{color:var(--muted);font-size:.85em;line-height:1.5}
#app .render-mode103 .render-check103{flex:0 0 22px;width:22px;height:22px;border:1.5px solid var(--muted);border-radius:50%;display:grid;place-items:center;color:transparent}
#app .render-mode103 [aria-checked=true] .render-check103{background:var(--accent);border-color:var(--accent);color:var(--accentfg)}
#app .render-mode103 .render-check103 svg{width:16px;height:16px}
`;document.head.append(modeStyle103);
function virtualModePanel101(group){const panel=document.createElement('div');panel.className='panel a3-settings render-mode103';const row=document.createElement('label');row.className='pref32 render-hidden103';const title=document.createElement('span');title.textContent=tr('列表渲染模式');const select=document.createElement('select');select.dataset.pref49='virtualMode100';select.setAttribute('aria-label',tr('列表渲染模式'));for(const [v,t] of [['smart','智能渲染'],['prefer','优先虚拟渲染'],['full','完整渲染']])select.add(new Option(tr(t),v));select.value=state.settings.virtualMode100;
 const head=document.createElement('div');head.className='render-strategy103';head.innerHTML=`<span>${esc(tr('渲染策略'))}</span><button type="button" class="render-reset103">${icon('undo')} ${esc(tr('恢复默认'))}</button>`;
 const cards=document.createElement('div');cards.className='render-choices103';cards.style.cssText='display:grid;gap:var(--gap32,12px)';cards.setAttribute('role','radiogroup');cards.setAttribute('aria-label',tr('列表渲染模式'));
 const defs=[['smart','智能渲染','推荐日常使用','自动选择适合当前布局和记录规模的渲染方式。','renderSmart103'],['prefer','优先虚拟渲染','性能优先','在满足安全条件时，更积极地使用虚拟化渲染。','renderPrefer103'],['full','完整渲染','兼容模式','完整渲染所有记录卡片，适用于兼容性问题排查。','renderFull103']];
 cards.innerHTML=defs.map(([v,t,n,d,i])=>`<button type="button" class="render-choice103" data-render-mode103="${v}" role="radio" aria-checked="false"><span class="render-head103"><span class="render-icon103">${icon(i)}</span><span class="render-title103"><strong>${esc(tr(t))}</strong><small>${esc(tr(n))}</small></span><span class="render-check103">${icon('check')}</span></span><span class="render-desc103">${esc(tr(d))}</span></button>`).join('');
 function paint(){select.value=state.settings.virtualMode100;for(const b of cards.children)b.setAttribute('aria-checked',String(b.dataset.renderMode103===select.value));cards.toggleAttribute('data-dirty49',select.value!==defaults().settings.virtualMode100)}
 select.onchange=()=>{const old=state.settings.virtualMode100,next=select.value;if(!['full','smart','prefer'].includes(next)||startupLocked39||loadError){select.value=old;paint();return}if(next===old){paint();return}state.settings.virtualMode100=next;if(!save()){state.settings.virtualMode100=old;select.value=old;toast(tr('保存失败'));paint();return}virtualModeSeen101=next;setVirtual98(next!=='full');paint();markPrefs49(row)};
 const choose=v=>{select.value=v;select.dispatchEvent(new Event('change',{bubbles:true}))};for(const b of cards.children)b.onclick=()=>choose(b.dataset.renderMode103);head.querySelector('button').onclick=()=>choose(defaults().settings.virtualMode100);
 row.append(title,select);const note=document.createElement('p');note.className='muted';note.textContent=tr('不满足虚拟化条件时，自动回退至完整渲染。');panel.append(head,cards,note,row);sh55.querySelector('#settings-'+group.sec).append(panel);Object.assign(group,{p:panel,nodes:[head,cards,note,row],adv:[]});for(const n of group.nodes)n.dataset.group55=group.id;paint();localize(panel)}

const virtualSettingsBase101=buildSettingGroups;buildSettingGroups=function(...a){const r=virtualSettingsBase101.apply(this,a);if(!groups55.some(g=>g.id==='renderMode101')&&sh55?.querySelector('#settings-editor')){const g={id:'renderMode101',sec:sh55.querySelector('#settings-home')?'home':'editor',title:'列表渲染模式',nodes:[],adv:[]};virtualModePanel101(g);groups55.push(g);enhanceSelects();markPrefs49(g.p)}return r};
const virtualCfgBase101=cfgValueOk;cfgValueOk=function(k,v,d){return (k!=='virtualMode100'||['full','smart','prefer'].includes(v))&&virtualCfgBase101(k,v,d)};
const virtualMetaBase98=diagMeta57;diagMeta57=function(){const m=virtualMetaBase98();m.virtualEnabled98=virtualEnabled98;const p=virtualActive98;if(p?.list.isConnected){m.virtualLogicalCards98=virtualLogical101(p);m.virtualMountedCards98=p.list.querySelectorAll('.entry').length;m.virtualMasonry102=!!p.masonry}return m};
const virtualReportBase98=diagReport57;diagReport57=function(){const r=virtualReportBase98();r.longTaskSession98={...diagLongAll98,totalMs:diagRound57(diagLongAll98.totalMs),maxMs:diagRound57(diagLongAll98.maxMs),longest:diagLongTop98.slice(),policy:'all observed tasks in sampling-active windows; longest entries duplicate retained ring; no claim of tasks outside observation',operationPolicy99:'observedLongTasks99 counts overlapping observed tasks within each retained operation start/end; overlaps are clipped and non-exclusive across operations; absence is not proof of no long task'};r.virtual98={enabled:virtualEnabled98,mode:state.settings.virtualMode100||'full',reason:virtualReason100,decision103:virtualDecision103,policy:'explicit persistent mode or session opt-in; sensitive geometry cleared on lock; estimated offscreen heights corrected from mounted rows; single-column and row-grid lists including ordinary text search; smart and prefer support estimated masonry with stable column assignments per build; metadata-based threshold and bounded measured height profiles; other layouts use legacy cache where eligible; not actual display presentation'};return r};

Object.assign(UI_STRINGS,{'临时实验仅本次解锁会话生效；持久模式在解锁后恢复。':['Temporary experiment lasts until lock; saved mode resumes after unlock.','臨時實驗僅本次解鎖會話生效；持久模式在解鎖後恢復。'],'列表渲染模式':['List rendering mode','列表渲染模式'],'完整渲染':['Full rendering','完整渲染'],'智能渲染（实验）':['Smart rendering (experimental)','智能渲染（實驗）'],'优先虚拟渲染（实验）':['Prefer virtual rendering (experimental)','優先虛擬渲染（實驗）']});Object.assign(JA20,{'临时实验仅本次解锁会话生效；持久模式在解锁后恢复。':'一時的な実験はロックまで有効。保存したモードは解除後に復元。','列表渲染模式':'リスト描画モード','完整渲染':'全件描画','智能渲染（实验）':'自動描画（実験）','优先虚拟渲染（实验）':'仮想描画優先（実験）'});

Object.assign(UI_STRINGS,{"智能渲染":["Smart rendering","智慧渲染"],"优先虚拟渲染":["Prefer virtual rendering","優先虛擬渲染"],"智能渲染自动优化大量记录；优先虚拟渲染额外启用瀑布流实验。完整渲染可用于兼容排查。":["Smart optimizes large lists; Prefer virtual also enables experimental masonry. Full rendering is a compatibility fallback.","智慧渲染自動最佳化大量記錄；優先虛擬渲染額外啟用瀑布流實驗。完整渲染可用於相容性排查。"]});Object.assign(JA20,{"智能渲染":"自動描画","优先虚拟渲染":"仮想描画優先","智能渲染自动优化大量记录；优先虚拟渲染额外启用瀑布流实验。完整渲染可用于兼容排查。":"自動描画は大量の記録を最適化し、仮想描画優先では実験的なメイソンリーも有効になります。全件描画は互換性確認用です。"});

for(const [zh,en,tw,ja] of [['确定清空当前性能采样记录吗？此操作无法撤销，已导出的采样文件不受影响。','Clear the current performance samples? This cannot be undone. Exported files are unaffected.','確定清空目前效能取樣記錄嗎？此操作無法復原，已匯出的取樣檔案不受影響。','現在の性能サンプルを消去しますか？取り消せません。エクスポート済みファイルには影響しません。'],['确认清空','Clear samples','確認清空','消去する']]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
function confirmClearSampling103(){if(overlay.querySelector('[data-clear-sampling103]'))return;openModal32(tr('清空采样记录'),`<p class="muted">${esc(tr('确定清空当前性能采样记录吗？此操作无法撤销，已导出的采样文件不受影响。'))}</p><button type="button" class="menuitem danger" data-clear-sampling103>${icon('trash')} ${esc(tr('确认清空'))}</button><button type="button" class="menuitem" data-act="close">${esc(tr('取消'))}</button>`);const b=overlay.querySelector('[data-clear-sampling103]');if(b)b.onclick=()=>{if(!b.isConnected||startupLocked39)return;b.disabled=true;closeModal();diagClear57();diagRefreshUI57()}}
