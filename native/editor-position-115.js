// V115. Geometry in CSS viewport pixels. One owner per user intent.
let locateGeneration104=0;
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
 const hold=sz.height<t.reference*.5?125:48;
 return now>=t.earliest && t.samples>=3 && now-t.still>=hold;
}
function viewport115(){
 const v=window.visualViewport,offset=v?.offsetTop||0;
 const height=Math.min(innerHeight-offset,v?.height||innerHeight);
 return {height,offset,key:[height,offset,innerWidth,innerHeight,scrollY].map(Math.round).join('/')};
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
   mode='smart';const pad=Math.min(10*z,Math.max(0,(span-(rect.bottom-rect.top))/2));
   area={top:area.top+pad,bottom:area.bottom-pad};
  }
 }
 if(mode==='top'||mode==='smart')lead=s.editorTopGapA6*z;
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
 let job=null,watch=null,frame=0,contact=null,dragged=false,base=viewport115().height,composing=false;
 const isField=e=>e?.matches?.('.journal-line textarea[data-index],.journal-line [contenteditable=true][data-index]');
 const live=t=>job===t&&view==='editor'&&!document.hidden&&!startupLocked39&&t.row.isConnected&&state.settings.editorLocateA2!=='off'&&
  (t.kind==='append'||(t.field===document.activeElement&&t.field.isConnected));
 const log=(t,stage,data={})=>{if(typeof detail885==='function')detail885('editor','editor-locate115',{stage,task:t.serial,kind:t.kind,...data})};
 function stop(reason='cancel'){
  if(reason!=='finish')watch=null;
  if(frame)cancelAnimationFrame(frame);frame=0;
  if(job)log(job,reason,{durationMs:Math.round(performance.now()-job.start),placementMoves:job.moves,appReversals:job.reversals});
  job=null;
 }
 function queue(t){if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(job!==t)return;if(!live(t)){stop();return}tick(t,performance.now())})}
 function tick(t,now){
  if(now-t.start>1250){stop('finish');return}
  const sz=viewport115();
  if(t.motion){
   const m=t.motion;
   if(Math.abs(scrollY-m.last)>3){stop();return}
   const u=Math.min(1,(now-m.at)/m.duration);
   m.last=m.from+(m.to-m.from)*(1-(1-u)**3);
   window.scrollTo({top:m.last,behavior:'instant'});
   if(u>=1){t.motion=null;t.check=true;t.key=null}
   queue(t);return;
  }
  if(!settled115(t,now,sz)){queue(t);return}
  const z=Number(state.settings.uiZoom)/100||1;
  syncDock46Now();
  const area=safeArea115(t.row,sz,z);
  if(!area){stop('finish');return}
  // Verify only true clipping, never center a second time for subpixel drift.
  const delta=scrollPlan115(t.check&&t.field?{...t,kind:'input'}:t,area,z);
  const root=document.scrollingElement,from=scrollY,to=Math.max(0,Math.min(root.scrollHeight-root.clientHeight,from+delta));
  const distance=to-from;
  if(!Number.isFinite(distance)||Math.abs(distance)<(t.check?12:2)||t.moves>=2){stop('finish');return}
  const dir=Math.sign(distance);if(t.direction&&t.direction!==dir)t.reversals++;
  t.direction=dir;t.moves++;
  const smooth=t.moves===1&&t.kind!=='input'&&state.settings.editorSmoothA2&&motion20();
  log(t,'move',{delta:Math.round(distance),height:Math.round(sz.height),smooth});
  if(smooth)t.motion={from,to,last:from,at:now,duration:Math.min(230,115+Math.abs(distance)*.23)};
  else{window.scrollTo({top:to,behavior:'instant'});t.check=true;t.key=null}
  queue(t);
 }
 function begin(kind,field,row){
  if(view!=='editor'||!row||!row.isConnected||document.hidden||startupLocked39||state.settings.editorLocateA2==='off')return;
  if(job?.field===field&&field&&(kind==='input'&&['focus','input'].includes(job.kind)||kind==='focus'&&job.kind==='focus'&&performance.now()-job.start<260))return;
  stop();const now=performance.now(),h=viewport115().height;
  const wait=kind==='focus'&&h>=base*.9?215:kind==='append'?75:0;
  if(kind==='focus'&&h>=base*.9)watch={field,h,until:now+850};
  const t=job={kind,field,row,start:now,serial:++locateGeneration104,reference:Math.max(base,h),earliest:now+wait,moves:0,reversals:0};
  log(t,kind==='append'?'append':'start');queue(t);
 }
 function resize(){
  const sz=viewport115(),field=document.activeElement;
  if(!isField(field)&&!job){base=sz.height;return}
  if(!job){
   if(watch&&performance.now()<watch.until&&watch.field===field&&sz.height<watch.h*.85){
    watch=null;begin('focus',field,field.closest('.journal-line'));
   }
   return;
  }
  const t=job;
  if(t.kind!=='append'&&t.shrunk&&sz.height>=t.reference*.96){stop('keyboard-close');return}
  if(sz.height<t.reference*.9){watch=null;t.shrunk=true;t.earliest=0}
  t.key=null;t.motion=null;t.check=t.moves>0;queue(t);
 }
 function edit(e){if(isField(e.target)&&!composing&&!e.isComposing)begin('input',e.target,e.target.closest('.journal-line'))}
 app.addEventListener('focusin',e=>{if(isField(e.target)&&!dragged)begin('focus',e.target,e.target.closest('.journal-line'))});
 app.addEventListener('focusout',e=>{if(job?.field===e.target||watch?.field===e.target)stop();composing=false});
 app.addEventListener('click',e=>{const f=e.target.closest?.('[data-index]');if(!dragged&&f===document.activeElement&&isField(f))begin('focus',f,f.closest('.journal-line'))},true);
 app.addEventListener('input',edit);
 app.addEventListener('compositionstart',()=>{composing=true});
 app.addEventListener('compositionend',e=>{composing=false;edit(e)});
 window.addEventListener('pointerdown',e=>{stop();dragged=false;contact={x:e.clientX,y:e.clientY}},true);
 window.addEventListener('pointermove',e=>{if(contact&&Math.hypot(e.clientX-contact.x,e.clientY-contact.y)>6){dragged=true;contact=null;stop()}},{passive:true,capture:true});
 window.addEventListener('pointerup',()=>{contact=null},true);
 window.addEventListener('pointercancel',()=>{contact=null;dragged=true;stop()},true);
 window.addEventListener('wheel',()=>stop(),{capture:true,passive:true});
 window.addEventListener('resize',resize,{passive:true});
 window.visualViewport?.addEventListener('resize',resize,{passive:true});
 window.addEventListener('pagehide',()=>stop());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 return {stop,append:row=>begin('append',null,row)};
})();
function newRowAnchor104(){editorPosition115.stop();return {y:scrollY}}
function newRowLocate104(origin,index){
 const row=app.querySelector('.editor-shell .journal-line[data-line="'+index+'"]');
 if(!row||view!=='editor')return;
 if(origin&&Math.abs(scrollY-origin.y)>1)window.scrollTo({top:origin.y,behavior:'instant'});
 if(state.settings.editorLocateA2!=='off'&&motion20()&&state.settings.editorSmoothA2&&row.animate)row.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:165,easing:'ease-out'});
 editorPosition115.append(row);
}
