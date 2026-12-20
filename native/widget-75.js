// A widget may open a blank editor only after existing access gates.
let widgetAt75=0;
function checkWidget75(){
 if(!widgetAt75||document.hidden||startupLocked39||document.body.matches('.mj-locked252,.mj-background252')||app.inert||overlay.inert)return;
 const elapsed=Date.now()-widgetAt75;widgetAt75=0;
 if(elapsed<0||elapsed>60000||loadError||mj25Conflict||overlay.children.length||popup||!['home','calendar'].includes(view))return;
 newDialog()
}
if(window.MJWidget75){
 window.MJWidget75.addListener('newMenu',event=>{
  if(!Number.isFinite(event.at))return;
  widgetAt75=event.at;requestAnimationFrame(checkWidget75)
 }).catch(()=>{});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&widgetAt75)requestAnimationFrame(checkWidget75)});
}
