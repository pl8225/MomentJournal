/* B17: restore V66's settled-viewport gate. B13/V67 added an immediate
   focus placement and bypassed B8's intermediate-viewport guard. Do not
   re-anchor on focus, IME pans, or result-count changes. Fit only the settled
   viewport, preserving the search field position whenever a row still fits. */
const picker67=new WeakMap();
function pickerBounds71(){const v=floatingViewport20();return {left:v.left/v.z+8,right:v.right/v.z-8,top:v.top/v.z+8,bottom:v.bottom/v.z-8,z:v.z}}
function capturePicker71(menu,trigger){
 const b=pickerBounds71(),h=parseFloat(getComputedStyle(menu).height)||menu.offsetHeight;
 const list=menu.querySelector('.select-list-trial06'),row=list?.querySelector('.select-opt:not([hidden])');
 const min=Math.min(h,Math.max(menu.dataset.anchorUpB5==='true'?180:66,h-(list?.clientHeight||0)+(row?.offsetHeight||42)));
 const r=trigger.getBoundingClientRect(),anchor=[r.left,r.top,r.bottom,r.width];
 return {bounds:b,anchor,top:parseFloat(menu.style.top)||b.top,left:parseFloat(menu.style.left)||b.left,width:parseFloat(menu.style.width)||menu.offsetWidth,height:h,max:menu.style.maxHeight,min,editing:false,last:null};
}
const openSelect67Base=openSelect;
openSelect=function(...args){
 const result=openSelect67Base(...args);const p=popup;
 if(p?.menu.dataset.searchTrial06==='true'&&!picker67.has(p.menu)){
  const {menu,trigger}=p,a=capturePicker71(menu,trigger);picker67.set(menu,a);
  // Reserve the measured opening height before any keyboard or filter event.
  // No geometry writes are made by the focus listener.
  if(a.height>0)setVar52(menu,'height',a.height+'px');
  menu.querySelector('input[type=search]')?.addEventListener('focus',()=>{if(popup===p)a.editing=true});
 }
 return result;
};
const position67Base=positionSelectB5;
positionSelectB5=function(settled){
 if(!popup||popup.menu.dataset.searchTrial06!=='true')return position67Base(settled);
 const {menu,trigger}=popup;if(!trigger.isConnected){closeSelect();return}
 const a=picker67.get(menu);if(!a)return position67Base(settled);
 const focused=menu.contains(document.activeElement)&&document.activeElement.matches('input[type=search]');
 if(focused)a.editing=true;
 if(!a.editing){
  if(!settled)return;
  const b=pickerBounds71();
  const r=trigger.getBoundingClientRect();
  if(['left','right','top','bottom','z'].every(k=>Math.abs(b[k]-a.bounds[k])<.5)&&[r.left,r.top,r.bottom,r.width].every((n,i)=>Math.abs(n-a.anchor[i])<.5))return;
  menu.style.removeProperty('height');position67Base(true);
  if(popup?.menu!==menu)return;
  const fresh=capturePicker71(menu,trigger);Object.assign(a,fresh);if(a.height>0)setVar52(menu,'height',a.height+'px');return;
 }
 // V66/B8 deliberately ignored the interim visualViewport stream while
 // editing. B5 calls this again after its 120 ms settle timer. Never flip
 // the anchor dataset (which is also an animation selector) mid-session.
 if(!settled)return;
 const b=pickerBounds71();
 if(b.right-b.left<100||b.bottom-b.top<50)return;

 const r=trigger.getBoundingClientRect(),below=r.bottom/b.z+6,above=r.top/b.z-6;
 const key=[b.left,b.right,b.top,b.bottom,b.z,r.left,r.top,r.bottom].map(n=>Math.round(n*2)/2).join(':');
 if(a.last===key)return;
 const width=Math.min(a.width,b.right-b.left),min=Math.min(a.min,b.bottom-b.top);
 let up=menu.dataset.anchorUpB5==='true',room=up?above-b.top:b.bottom-below;
 const other=up?b.bottom-below:above-b.top;
 if(room<min&&other>room){up=!up;room=other}
 const h=Math.min(a.height,Math.max(min,room),b.bottom-b.top),y=Math.max(b.top,Math.min(up?above-h:below,b.bottom-h));
 setVar52(menu,'width',width+'px');setVar52(menu,'left',Math.max(b.left,Math.min(r.left/b.z,b.right-width))+'px');
 setVar52(menu,'max-height',h+'px');setVar52(menu,'height',h+'px');setVar52(menu,'top',y+'px');
 a.last=key;
};
const css67=document.createElement('style');css67.id='mj-b13';css67.textContent=`
:root .select-pop[data-search-trial06] .select-list-trial06{overscroll-behavior:contain;touch-action:pan-y}
:root .select-pop[data-search-trial06]{overscroll-behavior:contain}
:root .settings-nav .nav-indicator56{pointer-events:none}
`;document.head.append(css67);
/* The settings indicator uses transforms instead of animating geometry on every
   frame. Keep coordinates in the navigation scroller's own space, including
   when setNavActive scrolls a selected tab into view. */
// B32: animate from the current painted rectangle; no overshoot or layout animation.
// Preserve the existing theme surfaces and selection geometry at rest.
slideNav56=function(old,b){
 const n=nav55,style=state.settings.setNav43,line=style==='underline';
 if(!n?.isConnected||!old||!b||!n.clientHeight||!motion56())return;
 const duration=Math.min(540,Math.max(160,duration57()*(motionEnabled62()?1.8:1.25)));
 if(style==='minimal'){
  navAnim56?.cancel();n.querySelectorAll('.nav-indicator56').forEach(x=>x.remove());
  n.classList.remove('moving56','moving65','line56');
  const a=navAnim56=b.animate([{opacity:.7},{opacity:1}],{duration,easing:'ease-out'});
  if(motionEnabled62())watch116(a);
  a.onfinish=a.oncancel=()=>{if(navAnim56===a)navAnim56=null};return;
 }
 const z=state.settings.uiZoom/100||1,nr=n.getBoundingClientRect(),prior=n.querySelector('.nav-indicator56[data-motion65]');
 const rect=r=>({left:(r.left-nr.left)/z+n.scrollLeft-n.clientLeft,top:(r.top-nr.top)/z+n.scrollTop-n.clientTop,width:r.width/z,height:r.height/z});
 const frame=el=>{const r=rect(el.getBoundingClientRect());return {left:r.left+(line?10:0),top:r.top+(line?r.height-3:0),width:Math.max(1,r.width-(line?20:0)),height:line?2:r.height}};
 const flight=motionEnabled62()&&prior&&motionSample116(n,'topRail116');
 const from=flight?.value??(prior?rect(prior.getBoundingClientRect()):frame(old)),to=frame(b),cs=getComputedStyle(b);
 const last=navAnim56;navAnim56=null;last?.cancel();n.querySelectorAll('.nav-indicator56').forEach(x=>x.remove());n.classList.remove('moving56','moving65','line56');
 if(!to.width||!to.height||!from.width||!from.height)return;
 const layer=document.createElement('span');layer.className='nav-indicator56';layer.dataset.motion65='';layer.setAttribute('aria-hidden','true');
 Object.assign(layer.style,{position:'absolute',pointerEvents:'none',zIndex:'0',left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px',boxSizing:'border-box',transformOrigin:'0 0',borderRadius:line?'3px':cs.borderRadius,background:line?'var(--sn-active)':'var(--sn-soft)',border:!line&&state.settings.setNavBorder43?'1px solid var(--sn-active)':'0'});
 n.append(layer);n.classList.add('moving56','moving65');n.classList.toggle('line56',line);
 const a=motionEnabled62()?playPath116(n,'topRail116',from,to,flight?.velocity,'rail',r=>({
  transform:'translate3d('+(r.left-to.left)+'px,'+(r.top-to.top)+'px,0) scale('+Math.max(.01,r.width/to.width)+','+Math.max(.01,r.height/to.height)+')'
 }),layer):layer.animate([{transform:`translate3d(${from.left-to.left}px,${from.top-to.top}px,0) scale(${from.width/to.width},${from.height/to.height})`},{transform:'translate3d(0,0,0) scale(1,1)'}],{duration,easing:'cubic-bezier(.28,.72,.24,1)',fill:'both'});navAnim56=a;
 // The animation promise resolves before the queued finish event. On an
 // idle compositor a callback can lag the logical end by several frames.
 let timer=0,disposed=false;
 const clean=()=>{
  if(disposed)return;
  disposed=true;clearTimeout(timer);layer.remove();
  if(navAnim56===a){n.classList.remove('moving56','moving65','line56');navAnim56=null}
 };
 a.finished.then(clean,clean);
 // A backgrounded or idle timeline may not dispatch either event promptly.
 // Finish only the original unpaused flight at its requested wall deadline.
 timer=setTimeout(()=>{
  if(navAnim56!==a||a.playState==='idle')return clean();
  if(a.playState==='paused'||a.playbackRate!==1)return;
  a.finish();clean();
 },Math.ceil(a.effect.getTiming().duration));
};
const navCss86=document.createElement('style');navCss86.textContent=`:root #app .settings-nav.moving65>button{transition-property:color!important;box-shadow:none!important}:root #app .settings-nav.moving65:not(.line56)>button.on{background:transparent!important;background-image:none!important;border-color:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}:root #app .settings-nav.moving65:not(.line56)>button.on::before,:root #app .settings-nav.moving65:not(.line56)>button.on::after{visibility:hidden!important}:root #app .settings-nav>.nav-indicator56{pointer-events:none!important}`;document.head.append(navCss86);
/* VIS-06/07: 12 theme aliases plus the existing six; follow mode is explicitly
   opted in and device-local. DIY retains the last icon until manually chosen. */
for(const [zh,en,tw,ja] of [
 ['应用图标跟随主题','Match app icon to theme','應用程式圖示跟隨主題','アプリアイコンをテーマに合わせる'],
 ['主题配套图标','Theme icons','主題配套圖示','テーマアイコン'],
 ['自定义主题可手动选用任意图标。','For custom themes, choose any icon manually.','自訂主題可手動選用任意圖示。','カスタムテーマではアイコンを手動で選択できます。']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
const launcherState67={ready:false,icon:'original',follow:false};let launcherRead67=null,launcherWrite67=null,launcherTimer67=0;
function themeLauncher67(){const k='theme_'+state.settings.themePreset;return Object.hasOwn(launcherGlyphs16,k)?k:null}
function updateLauncher67(r){if(!r||!Object.hasOwn(launcherGlyphs16,r.icon))throw Error('icon');launcherState67.ready=true;launcherState67.icon=r.icon;launcherState67.follow=r.followTheme===true;for(const p of app.querySelectorAll('.panel:has(.a4-icon-grid)'))p.dispatchEvent(new Event('launcher67change'))}
function readLauncher67(){if(launcherState67.ready)return Promise.resolve();if(!launcherRead67&&window.MJSecurityNative?.launcherIcon){launcherRead67=Promise.resolve().then(()=>window.MJSecurityNative.launcherIcon()).then(updateLauncher67).catch(()=>{}).finally(()=>{launcherRead67=null})}return launcherRead67||Promise.resolve()}
async function setLauncher67(icon,follow){if(!Object.hasOwn(launcherGlyphs16,icon)||!launcherState67.ready||!window.MJSecurityNative?.setLauncherIcon)throw Error('unavailable');if(launcherWrite67)throw Error('busy');const task=Promise.resolve().then(()=>window.MJSecurityNative.setLauncherIcon({icon,followTheme:follow}));launcherWrite67=task;let success=false;try{const r=await task;updateLauncher67(r);success=true}finally{launcherWrite67=null;if(success)scheduleLauncher67()}}
function scheduleLauncher67(){clearTimeout(launcherTimer67);if(!launcherState67.ready||!launcherState67.follow)return;const k=themeLauncher67();if(!k||k===launcherState67.icon)return;launcherTimer67=setTimeout(()=>{if(document.hidden||startupLocked39||launcherWrite67||!launcherState67.follow||themeLauncher67()!==k)return;setLauncher67(k,true).catch(()=>{})},350)}
const theme67Base=applyTheme;applyTheme=function(...args){const r=theme67Base(...args);scheduleLauncher67();return r};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleLauncher67()});
// The base boot calls applyTheme and restores the application lock after this script.
queueMicrotask(()=>readLauncher67().then(scheduleLauncher67));
