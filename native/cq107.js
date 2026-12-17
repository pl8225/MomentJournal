/* V107 bounded optical-only experiment. No persistent state or data access. */
const cq107={layout:false,motion:false,layoutFailed:false,motionFailed:false,reads:0,writes:0,stale:0,fallbacks:0,motionRuns:0};
const cqLayout107=()=>cq107.layout&&!cq107.layoutFailed&&typeof window.fastdom?.measure==='function'&&typeof window.fastdom?.mutate==='function';
const cqMotion107=()=>cq107.motion&&!cq107.motionFailed&&typeof window.Motion?.animateMini==='function';
function cqPaint107(read,write,fallback){
 if(!cqLayout107()){fallback();return}
 let token={done:false};const recover=()=>{if(token.done)return;token.done=true;cq107.layoutFailed=true;cq107.fallbacks++;fallback()};
 try{window.fastdom.measure(()=>{if(token.done)return;try{cq107.reads++;const value=read();window.fastdom.mutate(()=>{if(token.done)return;try{write(value);cq107.writes++;token.done=true}catch{recover()}})}catch{recover()}})}catch{recover()}
}
// The only Motion path is decorative opacity, not focus or gesture transforms.
let cqNav107=null;
function cqCancelNav107(){const x=cqNav107;if(!x)return;cqNav107=null;clearTimeout(x.timer);try{x.control?.cancel()}catch{}if(x.el.style.opacity===x.owned||x.el.style.opacity==='1'||x.el.style.opacity==='0')x.el.style.opacity=x.original}
function cqFadeNav107(el,ms,from=0,easing='ease-out'){
 cqCancelNav107();const fallback=()=>el.animate([{opacity:from},{opacity:1}],{duration:ms,easing});
 if(!cqMotion107()||!motionEnabled62()||!el.isConnected||!el.animate||el.style.opacity)return fallback();
 // Use the upstream WAAPI-only path: no hybrid VisualElement render queue.
 const x={el,original:el.style.opacity,owned:'',timer:0,control:null};cqNav107=x;
 const finish=()=>{if(cqNav107!==x)return;cqNav107=null;clearTimeout(x.timer);if(el.style.opacity==='1'||el.style.opacity==='0')el.style.opacity=x.original};
 try{x.control=window.Motion.animateMini(el,{opacity:[from,1]},{duration:ms/1000,ease:'easeOut',onComplete:finish});if(typeof x.control?.cancel!=='function')throw Error('Motion control unavailable');cq107.motionRuns++;if(cqNav107===x)x.timer=setTimeout(()=>{if(cqNav107===x)cqCancelNav107()},ms+180);return x.control}catch{cqCancelNav107();cq107.motionFailed=true;cq107.fallbacks++;return fallback()}
}
window.addEventListener('pagehide',cqCancelNav107);document.addEventListener('visibilitychange',()=>{if(document.hidden)cqCancelNav107()});
// Session-only A/B switch, no preset or backup schema change.
window.MJCQ107=Object.freeze({status:()=>({...cq107,fastdomAvailable:!!window.fastdom,motionAvailable:typeof window.Motion?.animateMini==='function'}),setMode:(layout,motion)=>{cq107.layout=layout===true;cq107.motion=motion===true;if(!cq107.motion)cqCancelNav107();return window.MJCQ107.status()}});
