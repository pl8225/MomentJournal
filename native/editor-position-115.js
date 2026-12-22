// V115. Geometry in CSS viewport pixels. One owner per user intent.
let locateGeneration104=0,appending117=false;
const editorClipBounds105=new WeakMap();
function target115(mode,top,bottom,rect,gap,lead){
 const span=bottom-top, h=rect.bottom-rect.top;
 if(mode==='off'||span<16||h<=0||![top,bottom,rect.top,rect.bottom].every(Number.isFinite))return 0;
 if(h>span)return rect.top>=bottom?rect.top-top:rect.bottom<=top?rect.bottom-bottom:0;
 const spare=span-h, margin=Math.min(Math.max(0,gap),spare/2);
 const above=top+Math.min(spare-margin,Math.max(margin,lead)),below=bottom-margin-h;
 if(mode==='center')return rect.top-(top+spare/2);
 if(mode==='top')return rect.top-above;
 if(mode==='bottom')return rect.top-below;
 if(rect.top>=top&&rect.bottom<=bottom)return 0;
 return rect.top<top?rect.top-above:rect.top-below;
}
function settled115(t,now,sz){
 if(t.key!==sz.key){t.key=sz.key;t.still=now;t.samples=0}
 t.samples++;
 // Never commit a scroll to an intermediate keyboard size. A real small
 // viewport still settles, even if Android never emits a second resize.
 if(t.confirming)return t.samples>=2;
 // A document scrollend can hand the viewport back early. It is not evidence
 // that a split visual viewport, closing keyboard or a new focus is ready.
 if(t.panEnd===sz.key&&t.shrunk&&!t.closing&&!splitViewport120(t.reference,sz)&&
    t.panCount>=2&&t.samples>=2)return true;
 // Shorten the quiet interval only after a sustained, decelerating pan.
 // A single early resize or a stalled middle frame is not a landing.
 const hold=splitViewport120(t.reference,sz)?250:sz.height<t.reference*.5?125:
  t.shrunk&&t.kind==='focus'?(t.landed?42:t.openAtStart?48:96):48;
 return now>=t.earliest && t.samples>=3 && now-t.still>=hold;
}
function viewport115(){
 const v=window.visualViewport,offset=v?.offsetTop||0;
 const height=Math.min(innerHeight-offset,v?.height||innerHeight);
 return {height,offset,layout:innerHeight,key:[height,offset,innerWidth,innerHeight,scrollY].map(Math.round).join('/')};
}
// A resizing WebView can briefly subtract the same inset twice. Compare
// independent layout/visual sizes, not a presumed keyboard height. A lasting
// split is a valid small viewport, handled by the normal stability gate.
function splitViewport120(reference,sz){
 const inset=reference-sz.layout;
 return inset>reference*.1&&Math.abs(sz.layout-sz.offset-sz.height-inset)<=2;
}
function safeArea115(row,sz,z){
 const shell=row.closest('.editor-shell'),box=row.getBoundingClientRect();
 if(!shell)return null;
 let top=Math.max(sz.offset,insetA2.top),bottom=Math.min(innerHeight-insetA2.bottom,sz.offset+sz.height);
 const body=row.closest('.line-editor'),clip=editorClipBounds105.get(body);
 if(clip&&Math.abs(clip.y-scrollY)<1&&Math.abs(body.getBoundingClientRect().top-clip.bodyTop)<1)top=Math.max(top,clip.edge);
 const bars=shell.querySelectorAll('.editbar,.dock46,.format-stack43,.v12-toolbar,.compact-context,.body-shield-b7');
 for(const el of bars){
  const r=el.getBoundingClientRect();
  if(!r.height||r.right<=box.left||r.left>=box.right||r.bottom<=sz.offset||r.top>=sz.offset+sz.height)continue;
  const cs=getComputedStyle(el);
  if(cs.visibility==='hidden'||!['fixed','sticky'].includes(cs.position))continue;
  const upper=parseFloat(cs.top),lower=parseFloat(cs.bottom);
  if(el.matches('.bottom46,.bottom43,.sticky-bottom')||(!Number.isFinite(upper)&&Number.isFinite(lower))){
   if(r.top>top)bottom=Math.min(bottom,r.top);
  }else if(Number.isFinite(upper)){
   // A sticky bar still in normal flow will stop at its CSS inset.
   top=Math.max(top,Math.min(r.bottom,sz.offset+upper*z+r.height));
  }
 }
 const panel=app.querySelector('.float-format44');
 if(panel){const r=panel.getBoundingClientRect();if(r.width&&r.height&&r.left<box.right&&r.right>box.left&&r.bottom>top&&r.top<bottom){
  if(r.top-top>=bottom-r.bottom)bottom=r.top;else top=r.bottom;
 }}
 return bottom-top>20?{top:top+3,bottom:bottom-3,box}:null;
}
// Textareas do not expose a caret rectangle. Measure an inert, short-lived
// layout clone only when the whole row cannot fit. Never store or log text.
function caret115(field){
 const f=field.getBoundingClientRect();
 if(field.isContentEditable){
  const sel=getSelection();if(!sel?.focusNode||!field.contains(sel.focusNode))return null;
  const range=document.createRange();range.setStart(sel.focusNode,sel.focusOffset);range.collapse(true);
  const q=range.getBoundingClientRect();if(q.height)return q;
  const n=sel.focusNode,k=sel.focusOffset;
  if(n.nodeType===3&&n.length){range.setStart(n,Math.max(0,k-1));range.setEnd(n,Math.min(n.length,k||1));const last=Array.from(range.getClientRects()).at(-1);if(last?.height)return last}
  return null;
 }
 if(field.tagName!=='TEXTAREA'||!field.offsetWidth)return null;
 const cs=getComputedStyle(field),mirror=document.createElement('div'),mark=document.createElement('span');
 const pos=field.selectionDirection==='backward'?field.selectionStart:field.selectionEnd;
 for(const k of ['font','lineHeight','letterSpacing','wordSpacing','textIndent','whiteSpace','wordBreak','overflowWrap','tabSize','direction','padding','border','textTransform'])mirror.style[k]=cs[k];
 Object.assign(mirror.style,{position:'fixed',left:'0',top:'0',visibility:'hidden',pointerEvents:'none',boxSizing:'border-box',width:field.offsetWidth+'px',height:'auto',overflow:'hidden',margin:'0'});
 mirror.setAttribute('aria-hidden','true');mark.textContent='\u200b';
 mirror.append(field.value.slice(0,pos),mark,field.value.slice(pos));document.body.append(mirror);
 try{
  const m=mirror.getBoundingClientRect(),c=mark.getBoundingClientRect();
  if(!m.width||!c.height)return null;
  const y=f.top+(c.top-m.top)*f.width/m.width-field.scrollTop*f.width/field.offsetWidth;
  return {top:y,bottom:y+c.height*f.width/m.width};
 }finally{mirror.remove()}
}
function scrollPlan115(t,area,z){
 const s=state.settings,span=area.bottom-area.top;
 let rect=area.box,mode=s.editorLocateA2,lead=0,gap=s.editorGapA2*z;
 if(t.kind==='append'){
  mode='smart';
  const btn=t.row.parentElement.querySelector('.add-line');
  if(btn){const end=btn.getBoundingClientRect().bottom;if(end>rect.bottom&&end-rect.top<=span)rect={top:rect.top,bottom:end}}
 }else if(rect.bottom-rect.top>span||t.kind==='input'){
  const point=rect.bottom-rect.top>span?caret115(t.field):null;
  if(point)rect=point;
  else if(rect.bottom-rect.top>span)rect=t.field.getBoundingClientRect();
  if(t.kind==='input'){
   mode='smart';
  }
 }
 // A neighbor or gap may influence a necessary move, never initiate one.
 if(mode==='smart'&&rect.top>=area.top-1&&rect.bottom<=area.bottom+1)return 0;
 // Smart uses only its safety margin; the larger top-alignment offset belongs to top mode.
 if(mode==='top')lead=s.editorTopGapA6*z;
 if(mode==='smart'&&s.editorNeighborA6&&t.kind==='focus'){
  const prev=t.row.previousElementSibling;
  if(prev?.matches('.journal-line')){
   const start=prev.getBoundingClientRect().top;
   if(rect.bottom-start+gap<=span)rect={top:start,bottom:rect.bottom};
  }
 }
 return target115(mode,area.top,area.bottom,rect,gap,lead);
}
const editorPosition115=(()=>{
 let job=null,watch=null,frame=0,contact=null,dragged=false,base=viewport115().height,baseWidth=innerWidth,composing=false;
 // A fixed bottom dock lives inside the already resized layout viewport.
 // Do not apply the provisional duplicate visual inset a second time.
 let splitSince=null,dockTimer=0;
 function dockInset(){
  const sz=viewport115(),now=performance.now();
  if(innerWidth===baseWidth&&splitViewport120(base,sz)){
   splitSince??=now;
   if(now-splitSince<250){
    if(!dockTimer)dockTimer=setTimeout(()=>{
     dockTimer=0;
     if(view==='editor'&&!document.hidden&&!startupLocked39)scheduleDock46();
    },Math.ceil(250-(now-splitSince)));
    return 0;
   }
  }else resetSplit();
  return Math.max(0,sz.layout-sz.height-sz.offset);
 }
 function resetSplit(){splitSince=null;if(dockTimer)clearTimeout(dockTimer);dockTimer=0}
 const isField=e=>e?.matches?.('.journal-line textarea[data-index],.journal-line [contenteditable=true][data-index]');
 const live=t=>job===t&&view==='editor'&&!document.hidden&&!startupLocked39&&t.row.isConnected&&state.settings.editorLocateA2!=='off'&&
  (t.kind==='append'||(t.field===document.activeElement&&t.field.isConnected));
 const log=(t,stage,data={})=>{if(typeof detail885==='function')detail885('editor','editor-locate117',{stage,task:t.serial,kind:t.kind,...data})};
 function stop(reason='cancel'){
  if(reason!=='finish')watch=null;
  if(frame)cancelAnimationFrame(frame);frame=0;
  if(job)log(job,reason,{durationMs:Math.round(performance.now()-job.start),placementMoves:job.moves,appReversals:job.reversals});
  job=null;
 }
 function queue(t){if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(job!==t)return;if(!live(t)){stop('inactive');return}tick(t,performance.now())})}
 // A request owns its geometry until focus, manual intent or viewport changes.
 // External scroll is observed, never counted as an application placement.
 let writer121=null;
 function write(t,to){
  writer121=t.serial;
  try{window.scrollTo({top:to,behavior:'instant'})}finally{writer121=null}
  t.last=t.lastWrite=scrollY;t.panLive=false;t.panEnd=null;
  log(t,'write',{targetY:Math.round(to),actualY:Math.round(t.last)});
 }
 function place(t,to,smooth,area,sz,now){
  const from=scrollY,delta=to-from,dir=Math.sign(delta);
  if(t.direction&&dir!==t.direction)t.reversals++;
  t.direction=dir;t.moves++;
  log(t,'move',{delta:Math.round(delta),height:Math.round(sz.height),smooth});
  if(smooth)t.motion={from,to,at:now,duration:Math.min(230,Math.min(115,60+Math.abs(delta)*1.4)+Math.abs(delta)*.23),
   top:area.top,bottom:area.bottom,anchor:area.box.top+from,height:area.box.bottom-area.box.top};
  else write(t,to);
 }
 // Programmatic writes update t.last synchronously. Only foreign document
 // displacement owns this channel; nested toolbars and textareas do not.
 function documentPan(e){
  const t=job;
  if(e.target!==document||!t||t.kind!=='focus'||!live(t))return;
  if(e.type==='scrollend'){
   if(t.panLive&&Math.abs(scrollY-t.last)<=2){
    t.panLive=false;t.panEnd=viewport115().key;
    log(t,'pan-end');queue(t);
   }
  }else if(Math.abs(scrollY-t.last)>.5||t.panCount&&t.lastWrite!==scrollY){
   if(!t.panLive)log(t,'pan-start');
   t.panLive=true;t.panEnd=null;
  }
 }
 document.addEventListener('scroll',documentPan,{passive:true});
 document.addEventListener('scrollend',documentPan,{passive:true});
 function tick(t,now){
  if(now-t.start>1500){stop('timeout');return}
  const sz=viewport115(),z=Number(state.settings.uiZoom)/100||1;
  const external=Math.abs(scrollY-t.last)>2;
  const split=splitViewport120(t.reference,sz);
  const changed=sz.height!==t.h||sz.offset!==t.offset||innerWidth!==t.width||sz.layout!==t.layout;
  if(split)t.awaitPan=true;
  if(changed||external){
   t.confirming=false;t.panEnd=null;
   if(changed){t.panRun=0;t.openAtStart=false;t.landed=false}
   if(external){
    const dy=scrollY-t.last;
    t.panCount=(t.panCount||0)+1;
    t.panRun=dy*t.previousPan>0?t.panRun+1:1;
    t.landed=t.panRun>=3&&Math.abs(dy)<=10&&Math.abs(dy)<Math.abs(t.previousPan);
    t.previousPan=dy;
   }
  }
  if(changed||external){
   if(t.shrunk&&sz.height>=t.reference*.96&&t.kind!=='append'){stop('keyboard-close');return}
   // Do not compare an intermediate visual height with a subsequent real
   // viewport. That would turn the opening animation into a false close.
   if(!split&&sz.height!==t.reliable){
    t.closing=sz.height>t.reliable+1&&t.shrunk&&t.reliable>=t.reference*.5;
    t.reliable=sz.height;
   }
   t.layout=sz.layout;
   if(external)t.awaitPan=true;
   t.h=sz.height;t.offset=sz.offset;t.width=innerWidth;
   if(sz.height<t.reference*.9){t.shrunk=true;t.earliest=0}
   t.last=scrollY;t.motion=null;t.key=null;t.inspect=true;
   log(t,external?'external-pan':'viewport',{height:Math.round(sz.height),
    phase:split?'split':t.closing?'closing':t.shrunk?'opening':'full',y:Math.round(scrollY)});
  }
  const settled=settled115(t,now,sz);
  // Do not predict an endpoint from one slow frame. On WebViews without
  // scrollend the existing stable-geometry check is the fallback handover.
  if(!settled&&t.panLive&&t.panCount>=2){queue(t);return}
  if(settled&&!t.ready){t.ready=true;log(t,'stable',{waitMs:Math.round(now-t.start),height:Math.round(sz.height)})}
  if(!settled&&(split||(!t.inspect&&!t.motion&&!t.coverSince))){queue(t);return}
  t.inspect=false;
  syncDock46Now();
  const area=safeArea115(t.row,sz,z);
  if(!area){queue(t);return}
  const {top,bottom,box}=area;
  const root=document.scrollingElement,from=scrollY;
  const clamp=y=>Math.max(0,Math.min(root.scrollHeight-root.clientHeight,y));
  if(!settled&&t.nativeHeight&&t.kind==='focus'&&!t.moves&&!t.panLive&&!t.panCount&&
     t.shrunk&&!t.closing&&!t.awaitPan&&sz.offset===0&&sz.height===sz.layout&&
     Math.abs(t.nativeHeight/(window.devicePixelRatio||1)-sz.layout)<=1&&
     state.settings.editorLocateA2==='center'&&box.top>=bottom&&box.bottom-box.top<=bottom-top){
   // A fully clipped field has to become visible before WebView starts a
   // separate reveal. Enter the final trajectory at its first visible point.
   const to=clamp(from+scrollPlan115(t,area,z));
   const visible=clamp(from+box.bottom-bottom);
   if(to>=visible&&visible>from){
    const smooth=state.settings.editorSmoothA2&&motion20()&&to-visible>1;
    log(t,'native-handover');place(t,to,smooth,area,sz,now);
    if(smooth){
     const m=t.motion;
     // Continue on the same cubic segment instead of starting a second animation.
     m.at=now-m.duration*(1-Math.cbrt((to-visible)/(to-from)));
     write(t,visible);
    }
    t.key=null;queue(t);return;
   }
  }
  if(t.motion){
   const m=t.motion;
   // A pin transition or reflow can change geometry without any resize event.
   if(Math.abs(top-m.top)>2||Math.abs(bottom-m.bottom)>2||
     Math.abs(box.top+from-m.anchor)>2||Math.abs(box.bottom-box.top-m.height)>2){
    // A small sticky inset change can be folded into the remaining motion.
    // Preserve direction and the original deadline, never animate to stale geometry.
    const next=clamp(from+scrollPlan115(t,area,z));
    if(Math.abs(box.top+from-m.anchor)<=2&&Math.abs(box.bottom-box.top-m.height)<=2&&
       Math.abs(next-m.to)<=12&&(next-from)*t.direction>0){
     m.duration=Math.max(1,m.duration-(now-m.at));m.from=from;m.to=next;m.at=now;
     m.top=top;m.bottom=bottom;log(t,'retarget');
    }else{
     t.motion=null;t.key=null;t.inspect=true;log(t,'reflow');queue(t);return;
    }
   }
   const u=Math.min(1,(now-m.at)/m.duration);
   const next=clamp(m.from+(m.to-m.from)*(1-(1-u)**3));
   if(Math.abs(next-from)>=.5||(u===1&&next!==from))write(t,next);
   if(u>=1){
    t.motion=null;
    // The next frame must remeasure the final row. Do not count our own
    // interpolation as a new IME resize or wait through a second pan gate.
    t.confirming=true;t.key=viewport115().key;t.samples=1;
   }
   queue(t);return;
  }
  const smart=state.settings.editorLocateA2==='smart'||t.kind==='input';
  if(!settled){
   // No predicted keyboard height. Rescue an actually clipped row/caret only;
   // never use a transient collapsed viewport as a centering target.
   if(!t.closing&&t.field&&sz.height>=t.reference*.5&&(smart||t.shrunk||external||sz.offset)){
    const r=box.bottom-box.top>bottom-top?caret115(t.field):box;
    if(r){
     const hidden=r.bottom<=top||r.top>=bottom;
     const delta=r.top<top-1?r.top-top:r.bottom>bottom+1?r.bottom-bottom:0;
     // A lower-edge rescue races WebView's continuing visibility pan.
     // Yield that edge until stable; keep immediate rescue above the sticky
     // header and normal smart placement on an unambiguous resize.
     const yieldLower=t.kind==='focus'&&t.shrunk&&delta>0&&
      (t.awaitPan||(sz.layout<t.reference&&!t.openAtStart&&!hidden));
     // Until the first resize, a partially visible row at the top is
     // still readable. A fully hidden row never waits for keyboard startup.
     const beforeResize=t.kind==='focus'&&!t.shrunk&&!external&&!hidden&&delta<0;
     // In split-resize sessions WebView may continue its own absolute pan
     // after a write. Never spend the whole placement budget fighting it.
     const yielding=t.awaitPan&&t.kind==='focus'&&delta<0;
     if(yielding&&hidden)t.coverSince??=now;else t.coverSince=null;
     const tail=t.panCount>=3&&Math.abs(t.previousPan)<=5;
     const yieldUpper=yielding&&(!hidden||t.rescued||
      (t.panCount>=2&&!tail&&now-t.coverSince<50));
     if(!beforeResize&&!yieldLower&&!yieldUpper&&delta&&(smart||hidden&&(external||yielding))&&(!t.rescued||external||hidden)&&t.moves<3){
      t.coverSince=null;
      const to=clamp(from+(smart&&delta<0&&state.settings.editorNeighborA6?scrollPlan115(t,area,z):delta));
      if(Math.abs(to-from)>1){
       // A fresh smart focus can use the normal motion owner even before
       // settlement. Keep typing and emergency corrections during a pan instant.
       const smooth=smart&&t.kind==='focus'&&!t.moves&&!t.awaitPan&&!t.panLive&&
        !t.panCount&&state.settings.editorSmoothA2&&motion20();
       place(t,to,smooth,area,sz,now);t.rescued=true;t.key=null;
      }
     }
    }
   }
   queue(t);return;
  }
  if(t.closing){stop('keyboard-growth');return}
  if(t.kind==='focus'&&t.moves&&!smart&&box.bottom-box.top>bottom-top){
   const point=caret115(t.field);
   if(point&&point.top>=top&&point.bottom<=bottom){stop('finish');return}
  }
  const delta=scrollPlan115(t,area,z),to=clamp(from+delta);
  if(!Number.isFinite(to)||Math.abs(to-from)<1.5||t.moves>=4){
   if(t.kind==='focus')watch={field:t.field,h:sz.height,offset:sz.offset,until:t.until??t.start+1100};
   stop('finish');return;
  }
  const smooth=!t.moves&&t.kind!=='input'&&state.settings.editorSmoothA2&&motion20();
  place(t,to,smooth,area,sz,now);t.key=null;queue(t);
 }
 function begin(kind,field,row){
  if(composing||view!=='editor'||!row||!row.isConnected||document.hidden||startupLocked39||state.settings.editorLocateA2==='off')return;
  if(job?.field===field&&field){
   if(kind==='input'){
    // Preserve pending focus intent, but never restart an unchanged trajectory per keystroke.
    job.inspect=true;return;
   }
   if(kind==='focus'&&job.kind==='focus')return;
  }
  stop('superseded');
  const now=performance.now(),sz=viewport115(),h=sz.height;
  const shrunk=h<base*.9;
  const touch=window.matchMedia?.('(pointer:coarse)').matches;
  const wait=kind==='focus'&&!shrunk?(touch?420:215):kind==='append'?75:0;
  const t=job={kind,field,row,start:now,serial:++locateGeneration104,reference:Math.max(base,h),
   openAtStart:shrunk&&!splitViewport120(base,sz),layout:sz.layout,reliable:splitViewport120(base,sz)?base:h,awaitPan:splitViewport120(base,sz),
   earliest:now+wait,moves:0,reversals:0,h,offset:sz.offset,width:innerWidth,last:scrollY,shrunk,inspect:true};
  log(t,kind==='append'?'append':'start');queue(t);
 }
 function resize(){
  const sz=viewport115(),field=document.activeElement;
  // A keyboard may resize the window before focusin or between two rows.
  if(!splitViewport120(base,sz)||innerWidth!==baseWidth)resetSplit();
  if(innerWidth!==baseWidth){baseWidth=innerWidth;base=sz.height;if(job){job.reference=base;job.shrunk=false;job.reliable=base;job.closing=false;job.earliest=0}}
  else base=Math.max(base,sz.height);
  if(!isField(field)&&!job)return;
  if(job){
   const t=job;
   t.inspect=true;
   // A pan can be delivered with resize before even the first rAF. Hand the
   // existing focus job one early inspection, never spawn a second writer.
   if(!t.panChecked&&t.kind==='focus'&&!contact&&!dragged&&live(t)&&
      scrollY>t.last+2&&sz.height<t.h&&!splitViewport120(t.reference,sz)){
    t.panChecked=true;
    if(frame)cancelAnimationFrame(frame);
    frame=0;tick(t,performance.now());return;
   }
   queue(t);return;
  }
  if(!watch)return;
  if(performance.now()>=watch.until||watch.field!==field||sz.height>watch.h+2){watch=null;return}
  if(sz.height<watch.h-2||sz.offset!==watch.offset){
   const until=watch.until;
   begin('focus',field,field.closest('.journal-line'));
   if(job)job.until=until;
  }
 }
 function edit(e){if(isField(e.target)&&!composing&&!e.isComposing)begin('input',e.target,e.target.closest('.journal-line'))}
 function selectionOwns(f){
  const range=f.isContentEditable?getSelection():null;
  return range?.isCollapsed===false&&f.contains(range.anchorNode)&&f.contains(range.focusNode)||
    f.tagName==='TEXTAREA'&&f.selectionStart!==f.selectionEnd;
 }
 let epoch125=0;
 // One live session. No remembered keyboard size or prediction on a new tap.
 window.MJSecurityNative?.addListener?.('editorFrame125',frame125=>{
  const t=job;
  if(!t||frame125.epoch!==epoch125||t.kind!=='focus'||!live(t)||t.openAtStart||t.moves||t.panLive||t.panCount)return;
  t.nativeHeight=frame125.height;
  t.inspect=true;log(t,'native-frame',{webHeightPx:t.nativeHeight});queue(t);
 })?.catch?.(()=>{});
 function editorInsets(active){
  // Never block focus, keyboard opening or typing on a bridge round trip.
  window.MJSecurityNative?.editorIme125?.({active,epoch:++epoch125})?.catch?.(()=>{});
 }
 app.addEventListener('focusin',e=>{
  if(!isField(e.target))return;
  // Cancel renderer restoration even in off mode, without creating a job.
  locateGeneration104++;editorInsets(true);
  if(!dragged)begin('focus',e.target,e.target.closest('.journal-line'));
 });
 app.addEventListener('focusout',e=>{if(isField(e.target))editorInsets(false);if(job?.field===e.target||watch?.field===e.target)stop('blur');composing=false});
 app.addEventListener('click',e=>{const f=e.target.closest?.('[data-index]');if(!dragged&&f===document.activeElement&&isField(f)&&!selectionOwns(f))begin('focus',f,f.closest('.journal-line'))},true);
 app.addEventListener('input',edit);
 document.addEventListener('selectionchange',()=>{
  const f=job?.field||watch?.field;
  if(!f||composing||f!==document.activeElement)return;
  if(selectionOwns(f))stop('selection');
 });
 app.addEventListener('compositionstart',e=>{if(isField(e.target)){composing=true;stop('composition')}});
 app.addEventListener('compositionend',e=>{if(e.target===document.activeElement){composing=false;edit(e)}});
 window.addEventListener('pointerdown',e=>{stop('pointer');dragged=false;contact={x:e.clientX,y:e.clientY}},true);
 window.addEventListener('pointermove',e=>{if(contact&&Math.hypot(e.clientX-contact.x,e.clientY-contact.y)>6){dragged=true;contact=null;stop('drag')}},{passive:true,capture:true});
 window.addEventListener('pointerup',()=>{contact=null},true);
 window.addEventListener('pointercancel',()=>{contact=null;dragged=true;stop('cancel-pointer')},true);
 window.addEventListener('touchmove',()=>{if(job||watch)stop('touch')},{capture:true,passive:true});
 window.addEventListener('wheel',()=>stop('wheel'),{capture:true,passive:true});
 window.addEventListener('resize',resize,{passive:true});
 window.visualViewport?.addEventListener('resize',resize,{passive:true});
 window.visualViewport?.addEventListener('scroll',resize,{passive:true});
 window.addEventListener('pagehide',()=>{editorInsets(false);resetSplit();stop('pagehide')});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){editorInsets(false);resetSplit();stop('hidden')}else if(isField(document.activeElement))editorInsets(true)});
 return {stop,dockInset,get writer(){return writer121},get active(){return !!job},append:row=>begin('append',null,row)};
})();
// Keep a continuous text-input session only when the add button was reached
// from a body editor. Pointer down never inserts: a scroll/cancel stays inert.
const bodyField134='.line-editor textarea.line-input[data-index],.line-editor .rich-edit28[contenteditable=true][data-index]';
app.addEventListener('pointerdown',ev=>{
 if(ev.isPrimary!==false&&ev.button===0&&ev.target.closest?.('button.add-line[data-act="newline"]')&&
    document.activeElement?.matches(bodyField134))ev.preventDefault();
},true);
function appendFocusedRow134(entry){
 const old=document.activeElement;
 if(view!=='editor'||rowMode34||!old?.matches(bodyField134+',button.add-line[data-act="newline"]:focus-visible'))return false;
 const body=old.closest('.line-editor'),button=body?.querySelector(':scope > button.add-line[data-act="newline"]');
 if(!button)return false;
 const index=lineText(entry).length;
 // Insert through the normal renderer. Keep the old field mounted while focus
 // transfers so the IME's final composition/input still belongs to its old row.
 button.insertAdjacentHTML('beforebegin',rowHtml(entry,'',index));
 const row=button.previousElementSibling,field=row.querySelector('[data-index]');
 localize(row);
 if(field.tagName==='TEXTAREA'&&!body.hasAttribute('data-natural119'))resizeLine(field);
 field.focus({preventScroll:true}); // synchronously inside the trusted click
 const lines=lineText(entry);lines.push('');setBodyLines(lines);
 if(field.isContentEditable)richSetCaret28(field,'',0);else field.setSelectionRange(0,0);
 markLine(index,0,0);
 // A formerly out-of-range annotation may now belong to this new row.
 if(entry.vitals.some(v=>v.line===index)||(entry.usages||[]).some(u=>u.line===index)){
  const moved=new Set([...entry.vitals.filter(v=>v.line===index).map(v=>'relink23:vital:'+v.id),
   ...(entry.usages||[]).filter(u=>u.line===index).map(u=>'relink23:usage:'+u.id)]);
  for(const wrapper of app.querySelectorAll('.unlinked .unlinked-item23')){
   if(!moved.has(wrapper.querySelector('.relink23')?.dataset.act))continue;
   const section=wrapper.closest('.unlinked');wrapper.remove();
   if(!section.querySelector('.unlinked-item23'))section.remove();
  }
 }
 if(motion20()&&state.settings.editorSmoothA2&&row.animate){
  // Opacity only: a transform would feed transient geometry into the one
  // existing focus-placement owner. Do not also start append-placement.
  const anim=row.animate([{opacity:.45},{opacity:1}],state.settings.motion62?timing62('row'):{duration:145,easing:'ease-out'});
  if(state.settings.motion62)watch116(anim).id='append134';
 }
 return true;
}
function newRowAnchor104(){editorPosition115.stop();return {y:scrollY}}
function newRowLocate104(origin,index){
 const row=app.querySelector('.editor-shell .journal-line[data-line="'+index+'"]');
 if(!row||view!=='editor')return;
 if(state.settings.editorLocateA2==='off')return;
 if(motion20()&&state.settings.editorSmoothA2&&row.animate){
  const frames=[{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}];
  if(state.settings.motion62){
   // Opacity only: translated rows feed transient geometry back to scrollPlan115.
   const a=watch116(row.animate([{opacity:.32},{opacity:1}],timing62('row')));
   a.id='append118';
  }
  else row.animate(frames,{duration:165,easing:'ease-out'});
 }
 editorPosition115.append(row);
}
