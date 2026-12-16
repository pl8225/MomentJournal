/* Motion 2.0. CSS and Web Animations share the same clock and curves.
 * Never make a navigation or data operation wait for an animation. */
const motionTokens62=Object.freeze({
 glide:'cubic-bezier(.19,.78,.22,1)', spring:'cubic-bezier(.21,.87,.23,1.055)',
 fold:'cubic-bezier(.28,.08,.18,1)',press:'cubic-bezier(.2,.68,.32,1)',
 routePx:8,sheetPx:42,modalPx:10,swipeLimit:84,
 roles:{route:[1.16,'glide'],rail:[1.58,'spring'],sheet:[1.52,'glide'],dialog:[1.28,'glide'],
        fold:[1.42,'fold'],return:[1.55,'spring'],press:[.62,'press'],sort:[1.12,'glide']}
});
function timing62(role){
 const [ratio,curve]=motionTokens62.roles[role];
 return {duration:Math.round(Math.min(720,duration57()*ratio)),easing:motionTokens62[curve]};
}
function motionEnabled62(){return state.settings.motion62===true&&motion20()}
function smooth62(t){return t*t*(3-2*t)}
function swipe62(from,dx){
 const limit=motionTokens62.swipeLimit;
 // Follow the finger near zero, then progressively resist overtravel.
 const origin=Math.atanh(Math.max(-.999,Math.min(.999,from/limit)));
 return limit*Math.tanh(origin+dx*.91/limit);
}
UI_STRINGS['新一代动画（实验）']=['Next-gen motion (experimental)','新一代動畫（實驗）'];
JA20['新一代动画（实验）']='次世代モーション（試験）';
themeKeys32.push('motion62');
const setupBefore62=setupGroups55;
setupGroups55=function(){
 setupBefore62();installMotion63();
};
function installMotion63(){
 const group=groups55.find(g=>g.id==='motion');
 if(!group||group.p.querySelector('[data-pref49=motion62]'))return;
 const row=row54(group.p,['motion62','新一代动画（实验）','check']);
 row.dataset.group55=group.id;
 group.nodes[0].after(row);group.nodes.splice(1,0,row);
 const reset=group.p.querySelector('[data-reset-card47]');
 if(reset)reset.dataset.resetCard47+=',motion62';
};
const themeMotionBefore62=applyTheme;
applyTheme=function(){
 const result=themeMotionBefore62(),root=document.documentElement;
 const on=motionEnabled62();
 if(on!==root.hasAttribute('data-motion62'))root.toggleAttribute('data-motion62',on);
 return result;
};
// OS accessibility can change while this WebView remains open.
matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',()=>{
 document.documentElement.toggleAttribute('data-motion62',motionEnabled62());
});
// Row locks and drop decisions remain in the original drag path. Only the
// visual work is scheduled here. Stop ticking outside the autoscroll band.
const rowLanding62=new WeakMap();
function cancelRowLanding62(parent){
 rowLanding62.get(parent)?.cancel();rowLanding62.delete(parent);
}
function landRow62(index,from,z){
 const row=app.querySelector(`.journal-line [data-grip32="${index}"]`)?.closest('.journal-line');
 if(!row||!motionEnabled62())return;
 const offset=(from-row.getBoundingClientRect().top)/z;
 if(Math.abs(offset)<1||Math.abs(offset)>innerHeight/z)return;
 rowLanding62.set(row.parentElement,settle62(row,'Y',offset,0));
}
function queueRow62(d){
 if(d.frame)return;
 d.frame=requestAnimationFrame(()=>{
  d.frame=0;
  if(drag32!==d||!d.row.isConnected)return;
  const y=d.lastY,edge=64;
  const top=Math.max(0,app.querySelector('.editbar')?.getBoundingClientRect().bottom||0);
  const step=y>innerHeight-edge?Math.min(14,(y-innerHeight+edge)*.22):y<top+edge?-Math.min(14,(top+edge-y)*.22):0;
  const before=scrollY;
  if(step)scrollBy(0,step);
  paintDrag35(d);
  if(step&&scrollY!==before)queueRow62(d);
 });
}
// A settings subpage can be reused before its entrance has settled.
// Carry over its current transform only when the same node is still moving.
const settingsEnterBefore62=animate56;
animate56=function(el,dir=1){
 if(!motionEnabled62())return settingsEnterBefore62(el,dir);
 if(!el?.animate||!motion56())return;
 const old=el.getAnimations().find(a=>a.id==='settings56');
 let x=dir*motionTokens62.routePx,alpha=.9;
 if(old){
  const style=getComputedStyle(el);
  if(style.transform!=='none')x=new DOMMatrixReadOnly(style.transform).m41;
  alpha=Number(style.opacity);old.cancel();
 }
 el.animate([{opacity:alpha,transform:`translateX(${x}px)`},{opacity:1,transform:'none'}],timing62('route')).id='settings56';
};
const motionStyle62=document.createElement('style');
motionStyle62.id='mj-motion-62';
const motionScope62=':root[data-motion=on][data-motion62]';
motionStyle62.textContent=`
${motionScope62}{
 ${Object.entries(motionTokens62.roles).map(([role,[ratio,curve]])=>`--m62-${role}:min(720ms,calc(var(--motion-ms,180ms)*${ratio})) ${motionTokens62[curve]};`).join('\n')}
}
@keyframes mjRoute62{from{opacity:.92;transform:translateY(${motionTokens62.routePx}px)}to{opacity:1;transform:none}}
@keyframes mjEditor62{from{opacity:.93}to{opacity:1}}
@keyframes mjModal62{from{transform:translateY(${motionTokens62.modalPx}px) scale(.975)}to{transform:none}}
@keyframes mjSheet62{from{transform:translateY(min(12%,${motionTokens62.sheetPx}px))}to{transform:none}}
@keyframes mjScrim62{from{opacity:0}to{opacity:1}}
@keyframes mjSelect62{from{transform:scale(.8)}65%{transform:scale(1.06)}to{transform:none}}
${motionScope62}[data-page-anim32=on] #app>.shell.mj-enter:not(.editor-shell){animation:mjRoute62 var(--m62-route) backwards!important}
/* Never transform the editor ancestor of the fixed V48 shield. */
${motionScope62}[data-page-anim32=on] #app>.editor-shell.mj-enter{animation:mjEditor62 var(--m62-route) backwards!important}
/* Keep the dialog itself opaque throughout. Only the scrim fades. */
${motionScope62} #overlay .modalback{animation:none!important;isolation:isolate;background:none}
${motionScope62} #overlay .modalback::before{
 content:'';position:absolute;inset:0;pointer-events:none;z-index:-1;background:var(--g62-scrim,#0008);
 animation:mjScrim62 var(--m62-dialog) backwards;opacity:var(--scrim62,1)
}
${motionScope62} #overlay .modalback[data-settling62]::before{transition:opacity var(--m62-return)}
${motionScope62} #app .journal-line.shift35{will-change:auto;transition-timing-function:var(--mj-ease-out,ease-out)}
${motionScope62} #app .nav button:active .nav-symbol41{scale:.94}
${motionScope62} #app .nav .nav-symbol41{transition:scale var(--m62-press)}
${motionScope62} :is(#overlay .modal-form54>.modal,body>.a4-date-layer>.a4-date-panel){animation:mjModal62 var(--m62-dialog) backwards!important}
@keyframes mjSelectDown64{from{opacity:.3;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}
@keyframes mjSelectUp64{from{opacity:.3;transform:translateY(6px) scale(.98)}to{opacity:1;transform:none}}
${motionScope62} .select-pop[data-anchor-up-b5=false]{animation:mjSelectDown64 var(--m62-dialog) backwards!important}
${motionScope62} .select-pop[data-anchor-up-b5=true]{animation:mjSelectUp64 var(--m62-dialog) backwards!important}
${motionScope62} .select-pop[data-exit64]{animation:none!important}
${motionScope62} #overlay .modal-sheet54>.modal:not(.sheet-drag57){animation:mjSheet62 var(--m62-sheet) backwards!important}
${motionScope62} #overlay .modal-sheet54>.modal[data-held62]{animation:none!important}
${motionScope62}[data-expand-anim32=on] #app :is(.pin-wrap-trial02,.recent-wrap57).fold-b2{transition:grid-template-rows var(--m62-fold)!important}
${motionScope62}[data-expand-anim32=on] #app :is(.pin-toggle-trial02,.recent-full-trial02,.group-toggle-b8) .disclosure57{transition:transform var(--m62-fold)!important;will-change:auto}
${motionScope62} :is(#app,#overlay) :is(.tool,.menuitem,.chip,.entry-more19,.primary,.secondary,.iconbtn,.home-fab20):not(:disabled){
 transition:scale var(--m62-press),background-color var(--m62-press),color var(--m62-press)
}
${motionScope62} :is(#app,#overlay) :is(.tool,.menuitem,.chip,.entry-more19,.primary,.secondary,.iconbtn,.home-fab20):not(:disabled):active{scale:.965}
${motionScope62} #app .selected57 :is(.multi-check32,.recent-check57){animation:mjSelect62 var(--m62-dialog)}
@media(prefers-reduced-motion:reduce){
 ${motionScope62}[data-respect-motion=on] :is(#app,#overlay,body) :is(.shell.mj-enter,.modalback,.modal,.a4-date-panel,.select-pop,.multi-check32,.recent-check57){animation:none!important}
}`;
document.head.append(motionStyle62);

// Groups can contain independent grids. Measure the natural size once per
// gesture, not every frame. A second tap resumes at the visible height.
const disclosureBefore62=animateDisclosure57;
animateDisclosure57=function(el,open){
 if(!el.matches('.group-fold-b8')||!motionEnabled62()||!expandMotion57())return disclosureBefore62(el,open);
 const z=state.settings.uiZoom/100||1;
 const running=el._a57;
 if(running?.id==='group62'&&running.playState==='running'&&running.open62!==open){
  running.open62=open;el.inert=!open;running.reverse();return;
 }
 const start=el.hidden?0:el.getBoundingClientRect().height/z;
 const old=el._a57;el._a57=null;old?.cancel();
 el.hidden=false;el.inert=!open;
 const end=open?el.getBoundingClientRect().height/z:0;
 if(Math.abs(start-end)<.5){el.hidden=!open;el.style.overflow='';return}
 el.style.overflow='clip';
 const a=el.animate([{height:start+'px'},{height:end+'px'}],{...timing62('fold'),fill:'both'});
 a.id='group62';a.open62=open;el._a57=a;
 a.onfinish=a.oncancel=()=>{
  if(el._a57!==a)return;
  el._a57=null;el.hidden=!a.open62;el.style.overflow='';a.cancel();queueGridTrial01();
 };
};

// Read both sets of rectangles in batches. A previous FLIP is captured at
// its current visual position, then cancelled before destination measurement.
const flipBefore62=flip20;
flip20=function(parent,selector,moving,mutate){
 if(!motionEnabled62())return flipBefore62(parent,selector,moving,mutate);
 if(!state.settings.dragAnim32)return mutate();
 const nodes=[...parent.querySelectorAll(selector)].filter(n=>n!==moving);
 const from=nodes.map(n=>n.getBoundingClientRect());
 for(const n of nodes)n.getAnimations().filter(a=>a.id==='flip20').forEach(a=>a.cancel());
 mutate();
 const to=nodes.map(n=>n.getBoundingClientRect()),z=state.settings.uiZoom/100||1;
 const t=timing62('sort');t.duration*=.65+1.7*state.settings.reorderDamping/100;
 nodes.forEach((n,i)=>{
  const x=(from[i].left-to[i].left)/z,y=(from[i].top-to[i].top)/z;
  if(Math.abs(x)+Math.abs(y)>1)n.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],t).id='flip20';
 });
};

// Measure only on grab. Frame-coalesce pointer moves and keep the final
// position when an entrance, rebound or dismissal is interrupted.
const wireSheetBefore62=wireSheet57;
wireSheet57=function(back,panel){
 if(!motionEnabled62())return wireSheetBefore62(back,panel);
 const grip=document.createElement('div');
 grip.className='sheet-grip57';grip.setAttribute('aria-hidden','true');panel.prepend(grip);
 let drag=null,settle=null,frame=0,sequence=0;
 function draw(){
  frame=0;if(!drag||!panel.isConnected)return;
  panel.style.transform=`translate3d(0,${drag.offset}px,0)`;
  back.style.setProperty('--scrim62',String(1-Math.min(1,drag.offset/Math.max(160,drag.height))));
 }
 function down(e){
  if(e.button!==0||drag||e.target.closest('button,input,textarea,select'))return;
  const matrix=getComputedStyle(panel).transform;
  const offset=matrix==='none'?0:new DOMMatrixReadOnly(matrix).m42;
  const height=panel.offsetHeight,z=state.settings.uiZoom/100||1;
  sequence++;settle?.cancel();settle=null;back.removeAttribute('data-settling62');
  panel.dataset.held62='';panel.classList.add('sheet-drag57');
  drag={id:e.pointerId,origin:e.clientY-offset*z,height,z,offset,y:e.clientY,time:performance.now(),speed:0};
  draw();e.currentTarget.setPointerCapture?.(e.pointerId);e.preventDefault();
 }
 function move(e){
  const d=drag;if(!d||e.pointerId!==d.id)return;
  const now=performance.now();
  d.speed=(e.clientY-d.y)/Math.max(1,now-d.time);
  d.y=e.clientY;d.time=now;d.offset=Math.max(0,(d.y-d.origin)/d.z);
  if(!frame)frame=requestAnimationFrame(draw);
  if(e.cancelable)e.preventDefault();
 }
 function end(e){
  const d=drag;if(!d||d.id!==e.pointerId)return;
  if(frame)cancelAnimationFrame(frame);
  draw();drag=null;
  const close=e.type==='pointerup'&&(d.offset>Math.min(110,d.height*.35)||(d.offset>30&&d.speed>.65&&performance.now()-d.time<100));
  const target=close?d.height+30:0,token=sequence;
  function finish(){
   if(token!==sequence)return;
   back.removeAttribute('data-settling62');back.style.removeProperty('--scrim62');
   settle?.cancel();settle=null;
   panel.style.transform='';panel.classList.remove('sheet-drag57');
   if(close&&back.isConnected&&panel.parentElement===back)closeModal();
  }
  if(!motionEnabled62()||d.offset<1)return finish();
  const velocity=e.type==='pointerup'&&performance.now()-d.time<80?d.speed/d.z:0;
  settle=close?panel.animate([{transform:panel.style.transform},{transform:`translateY(${target}px)`}],{...timing62('dialog'),fill:'forwards'}):settle62(panel,'Y',d.offset,velocity);
  if(!close)panel.style.transform='';
  back.dataset.settling62='';back.style.setProperty('--scrim62',close?'0':'1');
  settle.onfinish=finish;
 }
 for(const handle of [grip,panel.querySelector(':scope>.line')].filter(Boolean)){
  handle.addEventListener('pointerdown',down);handle.addEventListener('pointermove',move);
  for(const type of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(type,end);
 }
};

// Closed-form damped response. Sample once per interaction for compositor
// playback. u is normalized time, velocity is CSS pixels per millisecond.
// The table doubles as a snapshot of in-flight motion with no layout read.
const springBasis62=Array.from({length:25},(_,i)=>{
 const u=i/24,k=6.5,w=4.55,decay=Math.exp(-k*u),s=Math.sin(w*u)/w;
 return i===24?[0,0]:[decay*(Math.cos(w*u)+k*s),decay*s];
});
function trajectory62(start,end,velocity,duration){
 const delta=start-end;
 // A fast reversal should brake within a small fraction of the travel.
 const limit=Math.min(720,Math.abs(delta)*5+60);
 const v=Math.max(-limit,Math.min(limit,(velocity||0)*duration));
 return springBasis62.map(([a,b])=>end+a*delta+b*v);
}
function sample62(path,elapsed,duration){
 const last=path.length-1,t=Math.max(0,Math.min(last,last*elapsed/duration));
 if(t===last)return [path[last],0];
 const i=Math.floor(t),step=path[i+1]-path[i];
 return [path[i]+step*(t-i),step*last/duration];
}
const railFlight62=new WeakMap();
function railSnapshot62(nav,key){
 const flight=railFlight62.get(nav);
 if(!flight||key!==flight.key||flight.animation.playState==='idle')return null;
 const {animation,duration,paths,target}=flight;
 const time=animation.currentTime||0;
 if(time>=duration)return null;
 const result={...target,icons:{...target.icons},velocity:{}};
 for(const [name,path] of Object.entries(paths)){
  const [value,v]=sample62(path,time,duration);
  if(name.startsWith('icon:'))result.icons[name.slice(5)]=value;
  else result[name]=value;
  result.velocity[name]=v;
 }
 return result;
}
function glideRail62(old,{n,l,geometry:g}){
 const {duration}=timing62('rail'),options={duration,easing:'linear'};
 const paths={},z=state.settings.uiZoom/100||1;
 function path(k,start,end){
  return paths[k]=trajectory62(start,end,old.velocity?.[k],duration);
 }
 for(const k of ['x','y','w','h'])path(k,old[k],g[k]);
 const frames=paths.x.map((x,i)=>({
  transform:`translate(${x-g.x}px,${paths.y[i]-g.y}px) scale(${paths.w[i]/g.w},${paths.h[i]/g.h})`
 }));
 const animation=l.animate(frames,options),animations=[animation];
 for(const button of n.querySelectorAll(':scope>button')){
  const k=button.dataset.act,icon=button.querySelector('.nav-symbol41');
  const from=old.icons[k],to=g.icons[k];
  if(!icon||!Number.isFinite(from)||!Number.isFinite(to))continue;
  if(Math.abs(from-to)<.1&&!old.velocity?.['icon:'+k])continue;
  const values=path('icon:'+k,from,to);
  animations.push(icon.animate(values.map(x=>({transform:`translateX(${(x-to)/z}px)`})),options));
 }
 const label=n.querySelector('button.active .nav-text41');
 if(label)animations.push(label.animate([{opacity:.15},{opacity:1}],timing62('dialog')));
 railAnimationT7B7.set(n,animations);
 const key=railMeasuredT7B7.get(n)?.key;
 if(key)railFlight62.set(n,{key,animation,duration,paths,target:g});
}
function settle62(node,axis,offset,speed){
 const {duration}=timing62('return');
 const values=trajectory62(offset,0,speed,duration);
 return node.animate(values.map(v=>({transform:axis==='X'?`translate3d(${v}px,0,0)`:`translateY(${v}px)`})),{duration,easing:'linear'});
}
function moveSwipe62(g,event){
 const now=event.timeStamp;
 const offset=swipe62(g.from,g.dx-(g.origin65??0));
 if(g.stamp62!=null){
  const dt=now-g.stamp62;
  if(dt>0)g.speed62=dt>80?0:(g.speed62||0)*.4+.6*(offset-g.offset)/dt;
 }
 g.stamp62=now;
 g.offset=offset;
 if(!g.frame62)g.frame62=requestAnimationFrame(()=>{
  g.frame62=0;
  if(g===homeGesture57&&g.card.isConnected)paintSwipe71(g.indicator70,g.offset);
 });
}
