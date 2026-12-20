// Record options -> metadata/history use the existing B80 modal stack.
// Only these explicit routes are changed. No changes to backup/auth layers.
function recordOptionsParent91(){const p=overlay.firstElementChild;return !!p?.querySelector('[data-act="entryinfo19"]')&&!!p.querySelector('[data-act^="history33:"]')&&!p.hasAttribute('data-menu-parent80')}
function historyChild91(){return overlay.firstElementChild?.hasAttribute('data-history-child91')&&overlay.firstElementChild.hasAttribute('data-menu-child80')}
const menuActionsBase91=extraActions;
extraActions=function(a){
 if(a==='entryinfo19'&&recordOptionsParent91()){
  const r=withMenuParent80(menuActionsBase91,[a]);if(overlay.firstElementChild?.hasAttribute('data-menu-child80'))overlay.firstElementChild.dataset.infoChild91='';return r;
 }
 return menuActionsBase91.apply(this,arguments);
};
function historyLayer91(fn,self,args){
 if(historyChild91())popMenu80();
 if(!recordOptionsParent91())return fn.apply(self,args);
 const r=withMenuParent80(()=>fn.apply(self,args),[]);
 if(overlay.firstElementChild?.hasAttribute('data-menu-child80'))overlay.firstElementChild.dataset.historyChild91='';return r;
}
const historyListBase91=history32,historyDetailBase91=versionView75;
history32=function(...args){return historyLayer91(historyListBase91,this,args)};
versionView75=function(...args){return historyLayer91(historyDetailBase91,this,args)};
