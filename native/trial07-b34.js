/* V88 / B34: final refinements on top of B33. No data, security or visual
   redesign: reuse the existing gesture engine, SVGs, settings rows and
   capsule; adjust only the regression points. */

// B34-02: approved glyphs, drawn through the shared icon renderer.
Object.assign(paths,{
 sparkles88:'<path d="M9.5 3.5 11 7.8l4.3 1.5L11 10.8 9.5 15.1 8 10.8 3.7 9.3 8 7.8 9.5 3.5Z"/><path d="M17.5 12.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1 1-2.6Z"/>',
 listDots88:'<circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/><path d="M9 6h11M9 12h11M9 18h11"/>',
 grip9_88:'<circle cx="6" cy="6" r=".85"/><circle cx="12" cy="6" r=".85"/><circle cx="18" cy="6" r=".85"/><circle cx="6" cy="12" r=".85"/><circle cx="12" cy="12" r=".85"/><circle cx="18" cy="12" r=".85"/><circle cx="6" cy="18" r=".85"/><circle cx="12" cy="18" r=".85"/><circle cx="18" cy="18" r=".85"/>'
});
const quickIconBeforeB34=quickIcon57;
quickIcon57=function(group){
 return ({motion:'sparkles88',rowbarA3:'listDots88',rowDragB5:'grip9_88'})[group?.id]||quickIconBeforeB34(group)
};

// B34-03: the active capsule, its text span and its listeners survive leaving
// the archive. On an unchanged layout they are re-attached at the same semantic
// anchor and only the text is refreshed; the expensive create/configure/measure
// chain is reserved for the first mount and real configuration/geometry changes.
let capCacheV88=null;
function capActiveV88(){
 return view==='home'&&!!hrSession19&&state.settings.hrCap41&&!multi32&&!startupLocked39&&!!app.querySelector('.home56');
}
function capKeyV88(){return capLayoutKey87()+':'+uiLocale()}
function captureCapsuleV88(){
 const b=app.querySelector('#activeHrCapsule41');
 if(!b||!b.isConnected)return;
 const s=state.settings;let root=b,kind='',anchor='';
 if(s.hrCapPosition41==='float')kind='float';
 else if(b.parentElement?.classList.contains('hr-top41')){
  root=b.parentElement;
  if(root.parentElement?.dataset.homeModule56==='heart'){kind='module';root=root.parentElement}
  else{
   kind='row';const prev=root.previousElementSibling;
   anchor=prev?.matches('.top')?'top':prev?.classList.contains('compact-filters56')?'compact':prev?.matches('.chips')?'chips':'';
  }
 }else{
  const par=b.parentElement;kind=par?.classList.contains('top')?'top':par?.classList.contains('chips')?'chips':'';
 }
 capCacheV88={node:b,root,kind,anchor,key:capKeyV88(),hidden:b.hidden};
}
function refreshCapsuleLocalV88(){
 const b=capCacheV88?.node;
 if(!b)return;
 b.hidden=state.settings.homeHidden56.includes('heart');
 const fresh=String(bleFresh());
 if(b.dataset.fresh!==fresh)b.dataset.fresh=fresh;
 updateCapValue41(b);
}
function attachCapsuleFastV88(){
 const c=capCacheV88,s=state.settings,sh=app.querySelector('.home56');
 if(!c?.node||!sh||c.key!==capKeyV88()||c.node.dataset.position!==s.hrCapPosition41)return false;
 const b=c.node;
 if(c.kind==='float'){app.append(b)}
 else if(c.kind==='module'){
  const row=b.closest('.hr-top41');if(!row)return false;
  let module=sh.querySelector('[data-home-module56=heart]');
  if(!module){
   module=document.createElement('div');module.className='home-module56';module.dataset.homeModule56='heart';
   const order=s.homeOrder56,next=[...sh.querySelectorAll('[data-home-module56]')].find(n=>order.indexOf(n.dataset.homeModule56)>order.indexOf('heart'));
   if(next)next.before(module);else sh.append(module);
  }
  if(row.parentElement!==module)module.append(row);
 }else if(c.kind==='row'){
  const row=b.closest('.hr-top41');if(!row)return false;
  const anchor=c.anchor==='top'?sh.querySelector('.top'):c.anchor==='compact'?sh.querySelector('.compact-filters56'):c.anchor==='chips'?sh.querySelector('.chips'):null;
  if(!anchor)return false;if(row.previousElementSibling!==anchor)anchor.after(row);
 }else if(c.kind==='top'){
  const host=sh.querySelector('.top');if(!host)return false;
  if(b.parentElement!==host)host.insertBefore(b,host.querySelector('.new56,.home-more33')||null);
 }else if(c.kind==='chips'){
  const host=sh.querySelector('.chips');if(!host)return false;
  if(b.parentElement!==host){const favorite=host.querySelector('[data-filter=favorite]');if(favorite)favorite.after(b);else host.append(b)}
 }else return false;
 refreshCapsuleLocalV88();
 return true;
}
function attachCapsuleFallbackV88(sh=app.querySelector('.home56')){
 const b=capCacheV88?.node;if(!b||!sh)return null;
 if(state.settings.hrCapPosition41==='float')app.append(b);else sh.append(b);
 return b;
}
const renderHomeBeforeV88=renderHome;
renderHome=function(...args){
 // Capture the old semantic anchor before app.innerHTML detaches the tree.
 if(view==='home')captureCapsuleV88();
 const result=renderHomeBeforeV88(...args);
 if(capFrame87){cancelAnimationFrame(capFrame87);capFrame87=0}
 if(view==='home'&&hrSession19&&state.settings.hrCap41&&!multi32&&!startupLocked39){
  // Keep the route task short. The next frame re-attaches the cached node
  // directly; only a real configuration/geometry change runs the full chain.
  capFrame87=requestAnimationFrame(()=>{capFrame87=0;refreshCapsule41()});
 }
 return result;
};
refreshCapsule41=function(){
 if(buildingHome87){
  if(!capFrame87)capFrame87=requestAnimationFrame(()=>{capFrame87=0;refreshCapsule41()});
  return;
 }
 if(capActiveV88()){
  const b=app.querySelector('#activeHrCapsule41');
  if(b&&capCacheV88?.node===b&&capCacheV88.key===capKeyV88()){refreshCapsuleLocalV88();return}
  if(attachCapsuleFastV88())return;
 }
 if(capActiveV88())attachCapsuleFallbackV88();
 const result=capFinal87();
 if(capActiveV88())captureCapsuleV88();
 return result;
};
