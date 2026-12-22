// V129: modal geometry owner. Do not change editor-position-115.js or native
// IME-D ownership. Only stable, actually visible bounds drive input modals.
// No content or typed values are logged.
function modalGeometry129(reference,layout,raw,offset,elapsed){
 const bound=Math.max(1,Math.min(layout-offset,raw)),inset=reference-layout;
 const split=inset>reference*.1&&Math.abs(layout-offset-bound-inset)<=2;
 return {height:split&&elapsed<250?Math.max(1,layout-offset):bound,split};
}
// The visual viewport may simultaneously shrink and pan to its lower edge.
 // Its capacity is height, not the remaining distance after adding offsetTop.
function modalOccluded129(g,focusedInside,managed){
 // Do not initiate a keyboard-avoidance session for a pinch-zoom alone.
 if(Math.abs((g.scale??1)-1)>.01||(!focusedInside&&!managed))return false;
 return g.reference-g.height-(focusedInside?0:g.top)>35;
}
function modalPlacement129(anchor,top,bottom,estimatedHeight,pad){
 // Anchor is an absolute viewport coordinate, independent from the moving back.
 const room=Math.max(1,bottom-top),height=Math.min(estimatedHeight,Math.max(1,room-2*pad));
 return {maxHeight:Math.max(1,room-2*pad),paddingTop:Math.max(pad,Math.min(anchor-top,Math.max(pad,room-pad-height)))};
}
const modalIme129=(()=>{
 let reference=Math.max(innerHeight,window.visualViewport?.height||0),width=innerWidth,splitSince=null,timeout=0,frame=0,session=null;
 const style=document.createElement('style');
 style.textContent=`
 :root #overlay .modalback[data-ime129]{inset:auto!important;left:var(--ime-x129)!important;top:var(--ime-y129)!important;width:var(--ime-w129)!important;height:var(--ime-h129)!important}
 :root #overlay .modalback[data-ime129=center]{align-items:flex-start!important;padding-top:var(--ime-pad129)!important}
 :root #overlay .modalback[data-ime129]>.modal{max-height:min(var(--ime-max129),var(--ime-base129,100%))!important}
 `;
 document.head.append(style);
 const keys=['x','y','w','h','pad','max','base'];
 const active=()=>{let f=document.activeElement;while(f?.shadowRoot?.activeElement)f=f.shadowRoot.activeElement;return f};
 const eligible=f=>f?.matches?.('input:not([type=hidden]):not([type=button]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=submit]):not([type=file]):not([readonly]),textarea:not([readonly]),[contenteditable=true]');
 function containsDeep(parent,el){for(let n=el;n;){if(parent.contains(n))return true;const root=n.getRootNode?.();n=root?.host||null;}return false;}
 function currentBack(){return overlay.querySelector('.modalback')}
 function pending(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;update()})}
 function geometry(){
  const v=window.visualViewport,layout=innerHeight,offset=v?.offsetTop||0,raw=v?.height||layout,now=performance.now();
  if(innerWidth!==width){width=innerWidth;reference=Math.max(layout,raw);splitSince=null}
  reference=Math.max(reference,layout,raw);
  let test=modalGeometry129(reference,layout,raw,offset,splitSince===null?0:now-splitSince);
  if(test.split){splitSince??=now;if(!timeout&&now-splitSince<250)timeout=setTimeout(()=>{timeout=0;pending()},Math.ceil(250-(now-splitSince)))}
  else {splitSince=null;if(timeout){clearTimeout(timeout);timeout=0}}
  return {left:v?.offsetLeft||0,top:offset,width:v?.width||innerWidth,height:test.height,raw,layout,reference,scale:v?.scale||1,split:test.split};
 }
 function clear(){if(session){const b=session.back;b.removeAttribute('data-ime129');for(const k of keys)b.style.removeProperty('--ime-'+k+'129');session=null}}
 function capture(el){
  const b=currentBack(),m=b?.querySelector(':scope>.modal');
  if(!m||!eligible(el)||!containsDeep(m,el))return;
  if(session?.back!==b)clear();
  if(!session){
   const rect=m.getBoundingClientRect(),cap=getComputedStyle(m).maxHeight;
   // Computed max-height can still be a percentage or a CSS math expression.
   // Preserve its unit and let layout resolve it against the managed backdrop.
   session={back:b,modal:m,anchor:rect.top,estimatedHeight:rect.height,baseCap:CSS.supports('max-height','min(100px,'+cap+')')?cap:'100%',focused:el,last:null};
  }else if(session.focused!==el){session.focused=el;session.last=null}
  pending();
 }
 function findScroller(el,modal){
  for(let n=el?.parentElement||el?.getRootNode?.()?.host;n;){
   const c=getComputedStyle(n);
   if(/auto|scroll/.test(c.overflowY)&&n.scrollHeight>n.clientHeight+1)return n;
   if(n===modal)break;
   n=n.parentElement||n.getRootNode?.()?.host;
  }
  return null;
 }
 function reveal(s,g){
  const f=active();if(!eligible(f)||!containsDeep(s.modal,f))return;
  const sc=findScroller(f,s.modal);if(!sc)return;
  const r=f.getBoundingClientRect(),sr=sc.getBoundingClientRect(),gap=8;
  const lo=Math.max(sr.top,g.top)+gap,hi=Math.min(sr.bottom,g.top+g.height)-gap;
  if(hi-lo<=0)return;
  const d=r.height>hi-lo?(r.top<lo?r.top-lo:r.top>hi?r.top-hi:0):r.bottom>hi?r.bottom-hi:r.top<lo?r.top-lo:0;
  if(Math.abs(d)>1){const z=sr.height/Math.max(1,sc.offsetHeight)||1;sc.scrollTop+=d/z}
 }
 function update(){
  const g=geometry();
  // Existing component-specific max sizes remain the fallback on desktop and
  // when no input is active. All receive the same normalized geometry.
  syncUsageViewportTrial02(g);sizeModalB12(g);sizeBackupB13(g);
  const b=currentBack(),f=active();
  if(session&&(!session.back.isConnected||session.back!==b||!session.modal.isConnected))clear();
  if(!session){if(eligible(f)&&b&&containsDeep(b,f))capture(f);else return}
  const s=session;if(!s)return;
  const open=modalOccluded129(g,eligible(f)&&containsDeep(s.modal,f),s.back.hasAttribute('data-ime129'));
  if(!open){if(s.back.hasAttribute('data-ime129'))clear();else if(!eligible(f)||!containsDeep(s.modal,f))clear();return}
  if(s.modal.classList.contains('sheet-drag57'))return;
  const z=Number(getComputedStyle(document.documentElement).zoom)||1,pad=12*z;
  const place=modalPlacement129(s.anchor,g.top,g.top+g.height,s.estimatedHeight,pad);
  const cap=place.maxHeight;
  const sheet=s.back.classList.contains('modal-sheet54');
  const k=[g.left,g.top,g.width,g.height,place.paddingTop,cap].map(n=>Math.round(n*10)/10).join('/');
  if(s.last===k&&s.focused===f)return;
  s.last=k;s.focused=f;
  s.back.style.setProperty('--ime-base129',s.baseCap);
  s.back.setAttribute('data-ime129',sheet?'sheet':'center');
  for(const [key,n] of Object.entries({x:g.left,y:g.top,w:g.width,h:g.height,pad:place.paddingTop,max:cap}))s.back.style.setProperty('--ime-'+key+'129',n/z+'px');
  reveal(s,g);
 }
 // Capture before focus triggers native resize, including shadow-DOM inputs.
 document.addEventListener('pointerdown',e=>{if(overlay.contains(e.target))capture(e.composedPath()[0])},true);
 document.addEventListener('focusin',e=>{if(overlay.contains(e.target))capture(e.composedPath()[0])},true);
 document.addEventListener('focusout',e=>{if(overlay.contains(e.target))pending()},true);
 window.addEventListener('resize',pending,{passive:true});
 window.visualViewport?.addEventListener('resize',pending,{passive:true});
 window.visualViewport?.addEventListener('scroll',pending,{passive:true});
 new MutationObserver(()=>{if(session&&(!session.back.isConnected||session.back!==currentBack()))clear()}).observe(overlay,{childList:true});
 window.addEventListener('pagehide',()=>{clear();if(frame)cancelAnimationFrame(frame);frame=0;clearTimeout(timeout);timeout=0;splitSince=null});
 return {geometry,pending};
})();
