/* B7: bounded, layout-only rail geometry reuse; no data, no persistent DOM.
 * Preserve the existing pill and icon FLIP animation. Cold/uncertain geometry
 * is measured live; warm geometry is keyed to the viewport and settings.
 */
const railGeometryT7B7=new Map(),railAnimationT7B7=new WeakMap();let railMeasuredT7B7=new WeakMap();
function clearRailT7B7(){railScope885=null;railGeometryT7B7.clear();railMeasuredT7B7=new WeakMap()}
// Read visualViewport *before* changing the document. Accessing width inside
// railKey after mounting a shell synchronously flushed style and layout on cache hits.
let railScope885=null;
function stableViewport885(){
 const v=window.visualViewport;
 return !!v&&!(v.scale!==1||Math.abs(v.offsetLeft)>.5||Math.abs(v.offsetTop)>.5||Math.abs(v.width-innerWidth)>.5||Math.abs(v.height-innerHeight)>1);
}
function railKeyT7B7(n){
 if(!n||n.parentElement!==app||state.settings.nav32!=='d'||Number(state.settings.uiZoom)!==100||document.hidden||startupLocked39||multi32||popup||overlay.children.length||document.activeElement?.matches('input,textarea,[contenteditable=true]')||!(railScope885?.stable??stableViewport885()))return null;
 const buttons=[...n.querySelectorAll(':scope>button')];if(buttons.length!==3||buttons.map(b=>b.dataset.act).join(',')!=='home,calendar,settings')return null;
 // Fixed rail uses the same full viewport on every main page. Include ALL
 // settings, root style/attributes affecting CSS, locale and label content.
 const root=document.documentElement;
 return JSON.stringify([...(railScope885?.size||[innerWidth,innerHeight,devicePixelRatio]),geometryThemeT7(),root.className,root.style.cssText,root.dataset.nav32,root.dataset.bottomshell44,n.querySelector('button.active')?.dataset.act,buttons.map(b=>b.textContent)]);
}
function railReadT7B7(n,b){
 const z=state.settings.uiZoom/100||1,box=n.getBoundingClientRect(),r=b.getBoundingClientRect(),left=n.clientLeft,top=n.clientTop;
 return {key:b.dataset.act,x:(r.left-box.left)/z-left,y:(r.top-box.top)/z-top,w:r.width/z,h:r.height/z,icons:Object.fromEntries([...n.querySelectorAll(':scope>button')].map(x=>[x.dataset.act,x.querySelector('.nav-symbol41')?.getBoundingClientRect().left]))};
}
function railRememberT7B7(key,g){if(!key||!g.w||!g.h)return;if(railGeometryT7B7.size>=12&&!railGeometryT7B7.has(key))railGeometryT7B7.delete(railGeometryT7B7.keys().next().value);railGeometryT7B7.set(key,g)}
const railSnapshotBeforeT7B7=bottomSnapshot43;
bottomSnapshot43=function(){
 const n=app.querySelector(':scope>.nav:not(.nav-preview41)'),key=railKeyT7B7(n),saved=n&&railMeasuredT7B7.get(n),anim=n&&railAnimationT7B7.get(n);
 if(key&&saved?.key===key&&anim&&motionEnabled62()){const current=railSnapshot62(n,key);if(current)return current}
 if(key&&n.classList.contains('nav-layer44')&&n.querySelector(':scope>.nav-slide43')&&saved?.key===key&&(!anim||anim.every(a=>a.playState==='finished'||a.playState==='idle')))return {...saved.geometry,icons:{...saved.geometry.icons}};
 return railSnapshotBeforeT7B7();
};
function railWrite885(l,g){
 for(const [k,v] of [['left',g.x],['top',g.y],['width',g.w],['height',g.h]])setVar52(l,k,v+'px');
}
const railSyncBeforeT7B7=syncBottom44;
syncBottom44=function(n=app.querySelector('.nav:not(.nav-preview41)')){
 if(!n||n.parentElement!==app||state.settings.nav32!=='d'||!n.querySelector('button.active'))return railSyncBeforeT7B7(n);
 if(railScope885?.node===n&&railScope885.q?.l.isConnected&&railScope885.q.pos.key===n.querySelector('button.active').dataset.act)return railScope885.q;
 const b=n.querySelector('button.active');let l=n.querySelector(':scope>.nav-slide43');
 if(!l){l=document.createElement('span');l.className='nav-slide43';l.setAttribute('aria-hidden','true');n.prepend(l)}
 if(!n.classList.contains('nav-layer44'))n.classList.add('nav-layer44');
 const key=railKeyT7B7(n);
 let g=key&&railGeometryT7B7.get(key);
 if(g){if(diagOn57)diagCache57('bottom-geometry','hit')}else{g=railReadT7B7(n,b);railRememberT7B7(key,g);if(diagOn57)diagCache57('bottom-geometry',key?'measured':'live')}
 // One read phase, then writes. No forced layout to read back the pill.
 railWrite885(l,g);
 railMeasuredT7B7.set(n,{key,geometry:g});
 const q={n,l,pos:g,geometry:g};
 if(railScope885&&key){railScope885.node=n;railScope885.q=q}
 return q;
};
const railAnimateBeforeT7B7=animateBottom43;
animateBottom43=function(old){

 const q=syncBottom44();if(!q||!old||!motion20())return;
 const {n,l,pos}=q,g=q.geometry;if(!g)return railAnimateBeforeT7B7(old);
 if(g.key===old.key)return;
 if(motionEnabled62()&&g.w>0&&g.h>0)return glideRail62(old,q);
 const duration=Math.max(180,Math.min(420,state.settings.animationSpeed||220)),easing='cubic-bezier(.22,.75,.25,1)',animations=[];
 animations.push(l.animate([{transform:`translate(${old.x-pos.x}px,${old.y-pos.y}px) scale(${old.w/Math.max(1,pos.w)},${old.h/Math.max(1,pos.h)})`},{transform:'none'}],{duration,easing}));
 const z=state.settings.uiZoom/100||1;
 for(const b of n.querySelectorAll(':scope>button')){const i=b.querySelector('.nav-symbol41'),x=old.icons[b.dataset.act],next=g.icons[b.dataset.act];if(i&&Number.isFinite(x)&&Number.isFinite(next))animations.push(i.animate([{transform:`translateX(${(x-next)/z}px)`},{transform:'none'}],{duration,easing}))}
 const label=n.querySelector('button.active .nav-text41');if(label)animations.push(label.animate([{opacity:0},{opacity:1}],{duration,easing}));railAnimationT7B7.set(n,animations);
};
const railGoBeforeT7B7=go;
go=function(v){
 const prev=railScope885;
 const route=['home','calendar','settings'].includes(v)&&state.settings.nav32==='d';
 railScope885=route?{size:[innerWidth,innerHeight,devicePixelRatio],light:matchMedia('(prefers-color-scheme: light)').matches,stable:!document.activeElement?.matches('input,textarea,[contenteditable=true]')&&stableViewport885()}:null;
 try{return railGoBeforeT7B7(v)}finally{railScope885=prev}
};
// Invalidations are conservative: viewport, font, background, lock. A key
// includes style and settings so unrelated writes cannot authorize stale geometry.
for(const event of ['resize','languagechange','pagehide'])window.addEventListener(event,clearRailT7B7,{passive:true});
window.visualViewport?.addEventListener('resize',clearRailT7B7,{passive:true});window.visualViewport?.addEventListener('scroll',clearRailT7B7,{passive:true});document.fonts?.addEventListener?.('loadingdone',clearRailT7B7);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearRailT7B7()});
const railLockBeforeT7B7=lockStartup39;lockStartup39=function(...a){clearRailT7B7();return railLockBeforeT7B7(...a)};
/* Batch only redundant overview presentation during a cold full settings build.
 * Controls/registries are still fully constructed; search/classic/detail retain
 * the original sequence. Final show happens before render returns, not next frame.
 */
let batchOverviewT7B7=false,showPendingT7B7=false;
const showBeforeT7B7=showSettings55;
showSettings55=function(...a){if(batchOverviewT7B7){showPendingT7B7=true;return}return showBeforeT7B7(...a)};
const settingsBeforeT7B7=renderSettings;
renderSettings=function(...a){
 if(batchOverviewT7B7||!['overview','directory'].includes(state.settings.settingsMode56)||!overviewRoot56||detail55||modified58||String(settingsQuery38||'').trim()||returningSettingsA5&&settingsCacheA5)return settingsBeforeT7B7(...a);
 batchOverviewT7B7=true;showPendingT7B7=false;
 try{return settingsBeforeT7B7(...a)}finally{batchOverviewT7B7=false;if(showPendingT7B7&&view==='settings'&&sh55?.isConnected){showPendingT7B7=false;showSettings55()}}
};
