/* B09 opt-in experiments. No persistent data, input or scroll ownership. */
const cq108={virtual:false,glass:false,virtualFailed:false,lookups:0,models:0,rejected:0};
let cqModels108=new WeakMap();
function cqVirtualAvailable108(){return typeof window.MJVirtualCore108?.Virtualizer==='function'}
function cqGlassAvailable108(){return typeof CSS!=='undefined'&&CSS.supports('backdrop-filter','blur(2px)')&&CSS.supports('filter','blur(calc(2px * .65))')}
function cqIndex108(p,y){
 const prefix=p.prefix,old=()=>virtualIndex98(prefix,y);
 if(!cq108.virtual||cq108.virtualFailed||!cqVirtualAvailable108()||p.grid||p.masonry||prefix.length<2||!Number.isFinite(y))return old();
 try{
  let model=cqModels108.get(prefix);const count=prefix.length-1;
  if(!model){model=new window.MJVirtualCore108.Virtualizer({count,getScrollElement:()=>null,estimateSize:i=>prefix[i+1]-prefix[i],scrollToFn:()=>{},observeElementRect:()=>{},observeElementOffset:()=>{},overscan:0});cqModels108.set(prefix,model);cq108.models++}
  const offset=Math.max(0,Math.min(y,prefix[count]));const item=model.getVirtualItemForOffset(offset),i=item?.index;
  // Never accept a different boundary, stale measurement or out-of-range item.
  if(!Number.isInteger(i)||i<0||i>=count||prefix[i]>offset||(i<count-1&&prefix[i+1]<=offset)||Math.abs(item.start-prefix[i])>.001||Math.abs(item.end-prefix[i+1])>.001)throw Error('range mismatch');
  cq108.lookups++;return i;
 }catch{cq108.virtualFailed=true;cq108.rejected++;cqModels108=new WeakMap();return old()}
}
// Keep the rail's existing Animation-like contract, including cancellation and idle checks.
function cqRailLabel108(el,t){
 if(!cqMotion107())return el.animate([{opacity:.15},{opacity:1}],t);
 const control=cqFadeNav107(el,t.duration,.15,t.easing),owned=cqNav107;
 if(!owned||owned.control!==control)return control;
 return {get playState(){return cqNav107===owned?'running':'finished'},cancel(){if(cqNav107===owned)cqCancelNav107()}};
}
function cqSet108(key,on){if(key==='virtual'){cq108.virtual=on===true&&!cq108.virtualFailed&&cqVirtualAvailable108();if(!cq108.virtual)cqModels108=new WeakMap()}else if(key==='glass'){cq108.glass=on===true&&cqGlassAvailable108();document.documentElement.toggleAttribute('data-cq-glass108',cq108.glass)}return window.MJCQ108.status()}
window.MJCQ108=Object.freeze({status:()=>({...cq108,virtualAvailable:cqVirtualAvailable108(),glassAvailable:cqGlassAvailable108()}),setMode:cqSet108});
const cqGlassStyle108=document.createElement('style');cqGlassStyle108.textContent=`
/* Lower blur cost on archive/calendar list cards only; not editor, dialogs or floating toolbars. */
:root[data-cq-glass108][data-glass41=on][data-glass-render-b9=quality] #app>.shell:not(.editor-shell) .list .entry{backdrop-filter:blur(calc(var(--glass-blur41) * .65)) saturate(1.06)!important;-webkit-backdrop-filter:blur(calc(var(--glass-blur41) * .65)) saturate(1.06)!important}
`;document.head.append(cqGlassStyle108);
