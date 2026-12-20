/* B4: restrict settings position capture to the currently visible group.
   At the very top, preserving scrollY=0 needs no anchor. Keep classic, hybrid
   search and uncertain layouts on the old path. Native persistence remains synchronous
   for changed positions, but identical successful writes are not repeated. */
let positionDiskT7B4=null;
const setPositionBeforeT7B4=MJStore253.setItem;
MJStore253.setItem=function(key,value){const r=setPositionBeforeT7B4.call(this,key,value);if(key===settingsPositionKey42)positionDiskT7B4=String(value);return r};
const removePositionBeforeT7B4=MJStore253.removeItem;
MJStore253.removeItem=function(key){if(key===settingsPositionKey42)positionDiskT7B4=null;return removePositionBeforeT7B4.call(this,key)};
function persistPositionT7B4(){
 if(!state.settings.rememberSettings42){positionDiskT7B4=null;return}
 const data=JSON.stringify(position42);if(data===positionDiskT7B4)return;
 try{MJStore253.setItem(settingsPositionKey42,data);positionDiskT7B4=data}catch{positionDiskT7B4=null}
}
const positionBeforeT7B4=captureSettings42;
captureSettings42=function(){
 if(view!=='settings'||restorePending42)return;
 const nav=app.querySelector('.settings-nav');if(!nav)return;
 const mode=state.settings.settingsMode56;
 if(!app.querySelector('.hybrid55')||mode==='classic'||settingsQuery38.trim()||modified58){positionDiskT7B4=null;return positionBeforeT7B4()}
 const y=window.scrollY;
 let row=null;
 if(y>0&&detail55){
  const g=groups55.find(x=>x.id===detail55&&x.sec===settingsAnchor);
  if(!g||!g.p.isConnected){positionDiskT7B4=null;return positionBeforeT7B4()}
  const edge=Math.max(0,nav.getBoundingClientRect().bottom);
  for(const n of g.p.querySelectorAll('.pref32,.setting')){
   if(n.closest('[data-hide55],[hidden]')||!n.getClientRects().length)continue;
   const rect=n.getBoundingClientRect();if(rect.bottom>edge){row={el:n,top:rect.top};break}
  }
 }
 const x=row?.el.querySelector('input,select');
 position42={y,section:settingsAnchor,detail:detail55,root:overviewRoot56,anchor:x?.dataset.pref49||x?.id||'',offset:row?.top||0};
 persistPositionT7B4();
};
// The original archive renderer delegates these two actual DOM operations so
// diagnostics can separate shell replacement from cached-list insertion.
function homeShellMarkupT7B4(markup){app.innerHTML=markup}
function homeListMountT7B4(list){app.querySelector('#entries').replaceWith(list)}
