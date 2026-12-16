/* V74/B20: targeted feedback. Native storage/security and status-bar mapping untouched. */
for(const [zh,en,tw,ja] of [
 ['将完整替换当前记录的物质档案，不影响其他资料。','Replace all substance profiles in this record. Other record information is unchanged.','將完整替換目前記錄的物質檔案，不影響其他資料。','現在の記録の物質資料をすべて置き換えます。他の情報は変更されません。'],
 ['仅删除分组中的此物质档案，保存分组后生效。','Remove this group profile only when the group is saved.','僅刪除分組中的此物質檔案，儲存分組後生效。','このグループ資料のみ削除し、グループ保存時に反映します。']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
/* Explicit height animation, not a native <details> transition. Use current
   painted height on reversals, and never hide before the close finishes. */
function animateInfo74(el,open){
 const z=scale52(el)||1,from=el.hidden?0:el.getBoundingClientRect().height/z;
 const old=el._info74;el._info74=null;old?.cancel();el.hidden=false;el.inert=!open;
 el.style.height='';el.style.overflow='';const to=open?el.getBoundingClientRect().height/z:0;
 if(!expandMotion57()||!el.animate||Math.abs(from-to)<.5){el.hidden=!open;return}
 el.style.overflow='hidden';const a=el.animate([{height:from+'px'},{height:to+'px'}],{duration:duration57(),easing:'cubic-bezier(.2,.7,.3,1)',fill:'both'});el._info74=a;
 a.onfinish=()=>{if(el._info74!==a)return;el._info74=null;el.hidden=!open;el.style.overflow='';a.cancel()};
 a.oncancel=()=>{if(el._info74!==a)return;el._info74=null;el.hidden=!open;el.style.overflow=''};
}
const style74=document.createElement('style');style74.id='trial07-b20';style74.textContent=`
:root #app .info-detail-b8>.info-summary74{display:flex;align-items:center;gap:5px;padding:6px 0;color:var(--muted);background:transparent!important;box-shadow:none!important;border:0!important;text-align:start;width:100%;min-width:0;overflow-wrap:anywhere;transform:none!important;scale:1!important}
:root #app .info-detail-b8 .info-arrow74{display:inline-block;flex:none;transform:rotate(0deg)}
:root[data-motion=on][data-expand-anim32=on] #app .info-detail-b8 .info-arrow74{transition:transform var(--motion-ms,180ms) ease}
:root #app .info-detail-b8 .info-summary74[aria-expanded=true] .info-arrow74{transform:rotate(90deg)}
:root #app .info-detail-content74{display:flow-root;min-width:0;overflow-anchor:none}
:root #app .info-detail-content74[hidden]{display:none!important}
/* Keep the title controls above the independent paint node. */
:root[data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden])>*:not(.sticky-paint74){position:relative;z-index:1}
/* V75: the independent paint layer alone follows the sticky boundary. */

`;
document.head.append(style74);
/* Bold: use canonical markup instead of execCommand, which depends on Android
   selection/focus and computed font weight. Preserve non-bold inline formatting.
   Partition inline ancestors at selection boundaries before unwrapping bold. */
function boldRich74(raw,range){
 const root=rowDom47(raw);let pos=0,parts=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const start=pos;pos+=n.length;const a=Math.max(start,range.a),b=Math.min(pos,range.b);if(b>a&&n.data.slice(a-start,b-start).trim())parts.push(n)}
 if(!parts.length)return raw;
 const off=parts.every(n=>!!n.parentElement.closest('strong,b'));
 pos=0;
 const blockTags=new Set(['DIV','P','H1','H2','H3','BLOCKQUOTE','OL','UL','LI','HR','PRE','SECTION','ARTICLE']);
 function combine(groups){const out=[];for(const g of groups){if(!g.nodes.length)continue;if(out.at(-1)?.selected===g.selected)out.at(-1).nodes.push(...g.nodes);else out.push(g)}return out}
 function walk(node,bold=false){
  if(node.nodeType===3){const start=pos,end=pos+node.length;pos=end;const a=Math.max(start,Math.min(end,range.a)),b=Math.max(a,Math.min(end,range.b));const res=[];
   for(const [x,y,selected] of [[start,a,false],[a,b,true],[b,end,false]])if(y>x){let t=document.createTextNode(node.data.slice(x-start,y-start));if(selected&&!off&&!bold){const strong=document.createElement('strong');strong.append(t);t=strong}res.push({selected,nodes:[t]})}return res}
  if(node.nodeType!==1)return [];
  const isBold=node.matches('strong,b'),groups=combine([...node.childNodes].flatMap(c=>walk(c,bold||isBold)));
  if(!groups.length)return [{selected:false,nodes:[node.cloneNode(false)]}];
  if(blockTags.has(node.tagName)){const copy=node.cloneNode(false);copy.append(...groups.flatMap(g=>g.nodes));return [{selected:false,nodes:[copy]}]}
  return groups.map(g=>{if(isBold&&off&&g.selected)return g;const copy=node.cloneNode(false);copy.append(...g.nodes);return {selected:g.selected,nodes:[copy]}});
 }
 const rebuilt=document.createElement('div');rebuilt.append(...[...root.childNodes].flatMap(c=>walk(c)).flatMap(g=>g.nodes));
 // Adjacent bold runs must serialize as a single Markdown delimiter pair.
 for(const parent of [rebuilt,...rebuilt.querySelectorAll('*')]){let c=parent.firstChild;while(c){const next=c.nextSibling;if(c.nodeType===1&&next?.nodeType===1&&c.matches('strong,b')&&next.matches('strong,b')){c.append(...next.childNodes);next.remove();continue}c=next}}
 return richRead28(rebuilt,false).raw;
}
const applyBold74Base=applyFormat27;
applyFormat27=function(kind){
 const e=current();if(kind!=='bold'||!preview||!e||isTitle50()||rowMode34&&rowSelected34.size||wholeRow38?.id===e.id&&wholeRow38.i===activeLine)return applyBold74Base(kind);
 // Recover the actual retained visual selection, including when the IME has blurred.
 remember30();const hit=selectedRich30();const i=hit?.i??selectedLine23(),raw=lineText(e)[i];if(raw===undefined||!raw.trim())return applyBold74Base(kind);
 const field=app.querySelector(`.rich-edit28[data-index="${i}"]`);if(!field)return applyBold74Base(kind);
 const live=visualRange29(field);let v=hit?.v??live;
 if(!v||v.a===v.b){const dom=rowDom47(raw),text=dom.textContent||'';v={a:0,b:text.length}}
 const next=boldRich74(raw,v);if(next===raw){formatState32();return}
 return withoutKeyboard51(()=>{formatting30=true;applyingFormat29=true;try{replaceLine(i,next,next.length);field.innerHTML=richHtml28(next);restoreVisual29(field,v);const out=richRead28(field);markBase29(i,out.start??next.length,out.end??next.length);fmtSession27={id:e.id,i,a:out.start??0,z:out.end??next.length};range30={id:e.id,i,v,raw:next,el:field,range:getSelection()?.rangeCount?getSelection().getRangeAt(0).cloneRange():null};historyButtons();formatState32()}finally{formatting30=false;applyingFormat29=false}})
};
/* Explicit paint node to avoid a negative-z pseudo under prism backdrop layers. */
const sticky74Base=syncSettingsDetailB4;
syncSettingsDetailB4=function(){const r=sticky74Base();const detail=view==='settings'&&sh55?.querySelector(':scope>.settings-detail55:not([hidden])');if(detail&&!detail.querySelector(':scope>.sticky-paint74')){const paint=document.createElement('span');paint.className='sticky-paint74';paint.setAttribute('aria-hidden','true');detail.prepend(paint)}return r};
style74.textContent+=`
:root[data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden])::before{content:none!important}
:root #app .settings-detail55>.sticky-paint74{display:none}
:root[data-settings-detail-sticky-trial06=on] #app .settings-detail55:not([hidden])>.sticky-paint74{display:block;position:absolute;left:var(--detail-left-b5,0px);width:var(--detail-width-b5,100%);top:calc(-1 * max(0px,var(--settings-detail-top-b4,var(--safeTopA2,0px))) - 2px);bottom:0;z-index:0;pointer-events:none;background:var(--bg)!important;box-shadow:none!important;border:none!important;opacity:var(--detail-opacity-b6,0)!important}
:root #app .sticky-paint74::after{content:'';position:absolute;top:100%;height:12px;left:0;right:0;background:linear-gradient(to bottom,var(--bg),transparent);pointer-events:none}
`;
