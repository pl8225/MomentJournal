/* Record-local navigation. Never insert search markup into an editable. */
const words75=(dict)=>{for(const [zh,en,tw,ja] of dict){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}};
words75([
 ['正文目录','Contents','正文目錄','目次'],['当前章节','Current section','目前章節','現在の章'],
 ['上一处','Previous match','上一處','前の一致'],['下一处','Next match','下一處','次の一致'],
 ['正文查找','Find in entry','正文尋找','本文を検索'],['没有匹配内容','No matches','沒有符合內容','一致なし'],
 ['查找关键词','Search term','搜尋關鍵字','検索語'],['定位','Go to','定位','移動']
]);
const navStyle75=document.createElement('style');
navStyle75.textContent=`
::highlight(mj-found75){background-color:var(--accent);color:var(--accentfg)}
/* Only explicit search adds height. Autosave must never move editor controls. */
#app .editbar.find-header75{flex-flow:column nowrap;align-items:stretch}
#app .editor-controls132{position:relative;display:flex;align-items:center;flex-flow:row nowrap;gap:3px;min-inline-size:0;container-type:inline-size;--editor-touch132:max(32px,calc(32px / var(--card-zoom21,1)))}
#app .editor-controls132 .iconbtn,#app .editor-controls132 .undo128>.iconbtn{min-inline-size:var(--editor-touch132);min-block-size:var(--editor-touch132);flex:0 1 auto}
#app .editor-controls132>.iconbtn{flex:none}
#app .editor-controls132 .undo128{min-inline-size:calc(2 * var(--editor-touch132) + 2px)}
#app .editor-actions132{display:flex;align-items:center;gap:3px;flex:1 1 0;min-inline-size:0;overflow-x:auto;scrollbar-width:none;overscroll-behavior-inline:contain}
@container (max-width:292px){
 #app .editor-controls132 .live-hr>svg{display:none}
 #app .editor-controls132 .iconbtn,#app .editor-controls132 .undo128>.iconbtn{inline-size:calc(32px / var(--card-zoom21,1));min-inline-size:calc(32px / var(--card-zoom21,1))}
 #app .editor-controls132 .undo128{min-inline-size:calc(64px / var(--card-zoom21,1) + 2px)}
}
#app .editor-controls132 .live-hr b{min-inline-size:3ch;text-align:end}
#app .editor-controls132 #saved{position:absolute;z-index:1;inset-block-start:-5px;inset-inline-end:1px;margin:0;max-inline-size:100%;padding:1px 4px;border-radius:7px;background:var(--surface);font-size:11px;line-height:1;pointer-events:none}
#app .editbar.find-header75>.matches75{flex:none}
@container (max-width:325px){
 #app .editor-controls132 .iconbtn{padding-inline:0}
 #app .editor-controls132 .iconbtn svg{max-inline-size:100%}
 #app .editor-controls132 .live-hr{padding-inline:4px;gap:3px}
}

@container (max-width:245px){
 #app .editor-actions132{gap:1px}
 #app .editor-controls132 .live-hr{gap:2px;padding-inline:3px}
}

#app .matches75{display:flex;align-items:center;gap:4px;flex:1 0 100%;min-width:0;padding:3px 4px;border-radius:12px;border:1px solid var(--border);background:var(--surface);color:var(--fg);white-space:nowrap}
#app .matches75 input{min-width:0;flex:1 1 0;width:0;min-height:34px;margin:0;padding:3px 6px;font:inherit;font-size:max(16px,.87em);border:0;border-radius:8px;background:var(--surface2);color:var(--fg)}
#app .matches75 small{font-size:.75em;flex:none;min-width:32px;text-align:center;color:var(--muted);font-variant-numeric:tabular-nums}
#app .matches75 .iconbtn{width:32px;min-width:28px;min-height:32px;height:32px;padding:4px;flex:none}
#app .matches75 .iconbtn:disabled{opacity:.35}
#app .editbar .find-trigger75[aria-expanded=true]{background:var(--soft);color:var(--accent)}
.line-editor .found75{outline:1px solid color-mix(in srgb,var(--accent) 65%,transparent);background:color-mix(in srgb,var(--accent) 4%,transparent)}
.find-mark75{pointer-events:none;position:absolute;z-index:20;outline:1px solid var(--accent);background:color-mix(in srgb,var(--accent) 18%,transparent);border-radius:2px}
.toc75{padding-inline-start:calc(10px + var(--indent)*12px)!important;overflow-wrap:anywhere}
.toc75[aria-current=true]{color:var(--accent);background:var(--soft)}
`;document.head.append(navStyle75);
function headings75(e){
 const items=[];if(!e)return items;
 let fence='';
 lineText(e).forEach((line,i)=>line.split('\n').forEach((part,j)=>{
  const code=part.match(/^ {0,3}(`{3,}|~{3,})/);
  if(code){if(!fence)fence=code[1];else if(code[1].startsWith(fence))fence='';return}
  if(fence)return;
  const m=part.match(/^ {0,3}(#{1,6})\s+(.+?)\s*$/);
  if(m)items.push({i,j,depth:m[1].length,title:m[2]});
 }));
 return items
}
function field75(i){return app.querySelector('.line-editor :is(.rich-edit28,.line-input)[data-index="'+i+'"]')}
function reveal75(el){
 if(!el?.isConnected)return;
 el.scrollIntoView({block:'center',behavior:'instant'});syncDock46Now();
}
function toc75(){
 const e=current(),items=headings75(e);
 if(!items.length)return;
 const anchor=h=>{const x=field75(h.i);if(!x)return null;
  // List paragraphs can collapse into one DOM block; use the rendered heading
  // ordinal rather than raw line index when the source and renderer agree.
  if(x.matches('.rich-edit28')&&h.depth<=3){const same=items.filter(v=>v.i===h.i&&v.depth<=3),rendered=[...x.querySelectorAll('h1,h2,h3')];const j=same.indexOf(h);if(same.length===rendered.length&&j>=0&&rendered[j]?.tagName==='H'+h.depth)return rendered[j]}
  return x.children[h.j]||x};
 const active=items.findLastIndex(h=>(anchor(h)?.getBoundingClientRect().top??Infinity)<=innerHeight*.35);
 openModal32('正文目录',items.map((h,i)=>`<button class="menuitem toc75" style="--indent:${h.depth-1}" aria-current="${i===active}"><span data-user-text>${esc(h.title)}</span>${i===active?'<small>'+esc(tr('当前章节'))+'</small>':''}</button>`).join(''));
 overlay.querySelectorAll('.toc75').forEach((b,i)=>b.onclick=()=>{if(e!==current())return;closeModal();reveal75(anchor(items[i]))});
}
// A session belongs to the record, not the old presentation nodes.
let findSession75=null,findRefreshQueued75=null,findComposing75=null;
function sessionLive75(s=findSession75){return !!s&&view==='editor'&&current()?.id===s.id}
function clearFindPaint75(){
 CSS.highlights?.delete('mj-found75');
 app.querySelectorAll('.found75').forEach(el=>el.classList.remove('found75'));
 document.querySelectorAll('.find-mark75').forEach(el=>el.remove());
}
function clearFind75(){
 const had=!!findSession75||!!app.querySelector('.matches75');
 findSession75=null;findComposing75=null;if(!had)return;clearFindPaint75();
 app.querySelector('.matches75')?.remove();
 app.querySelector('.find-trigger75')?.setAttribute('aria-expanded','false');
 syncFindHeader75();
}
function syncFindHeader75(){
 if(view!=='editor')return;
 syncHeader43();syncDock46Now();
}
function matchRange75(field,at,length){
 const walker=document.createTreeWalker(field,NodeFilter.SHOW_TEXT),range=new Range();let n,total=0,start=false;
 while(n=walker.nextNode()){
  const end=total+n.length;
  if(!start&&at<end){range.setStart(n,at-total);start=true}
  if(start&&at+length<=end){range.setEnd(n,at+length-total);return range}
  total=end
 }
}
// Rich text uses visual paragraph boundaries, not textContent's concatenation
// across BR, list items and paragraphs. Inline formatting remains contiguous.
// Keep node offsets so an exact match still maps back to a real DOM Range.
function editorFindText75(field){
 if(field.tagName==='TEXTAREA')return {text:field.value,nodes:null};
 const nodes=[];let text='',boundary=false;
 const separate=()=>{if(text)boundary=true};
 const visit=n=>{
  if(n.nodeType===3){
   if(!n.data)return;
   if(boundary&&!text.endsWith('\n'))text+='\n';
   boundary=false;nodes.push({node:n,at:text.length,len:n.data.length});text+=n.data;return;
  }
  if(n.nodeType!==1)return;
  const tag=n.tagName;
  if(/^(SCRIPT|STYLE|IFRAME|OBJECT|IMG|VIDEO|AUDIO)$/.test(tag))return;
  if(tag==='BR'||tag==='HR'){separate();return}
  const block=/^(DIV|P|H[1-6]|BLOCKQUOTE|UL|OL|LI|PRE|SECTION|ARTICLE)$/.test(tag);
  if(block)separate();
  for(const child of n.childNodes)visit(child);
  if(block)separate();
 };
 for(const child of field.childNodes)visit(child);
 return {text,nodes};
}
function editorFindRange75(hit){
 const first=hit.nodes?.find(n=>hit.at>=n.at&&hit.at<n.at+n.len);
 const end=hit.at+hit.len,last=hit.nodes?.find(n=>end>n.at&&end<=n.at+n.len);
 if(!first||!last)return;
 const range=new Range();range.setStart(first.node,hit.at-first.at);range.setEnd(last.node,end-last.at);return range;
}
function findHits75(fields,term){
 if(!term)return [];
 const hits=[],re=new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g,ch=>'\\'+ch),'giu');
 for(const field of fields){
  const {text,nodes}=editorFindText75(field);
  for(const m of text.matchAll(re))hits.push({field,row:+field.dataset.index,at:m.index,len:m[0].length,text,nodes});
 }
 return hits;
}
// Map an anchor across edits using unchanged text on either side of the edit.
function remapFindOffset75(before,after,at){
 let a=0,b=0;
 while(a<before.length&&a<after.length&&before[a]===after[a])a++;
 while(b<before.length-a&&b<after.length-a&&before[before.length-1-b]===after[after.length-1-b])b++;
 return at<a?at:at>=before.length-b?Math.max(a,at+after.length-before.length):a;
}
function findAnchorIndex75(hits,old){
 if(!hits.length)return -1;if(!old)return 0;
 // Preserve the original DOM row where possible; a rerender uses its row index.
 const same=hits.filter(h=>h.field===old.field);
 const row=same.length?same[0].row:old.row;
 const sample=hits.find(h=>h.row===row);
 const at=sample?remapFindOffset75(old.text,sample.text,old.at):old.at;
 const idx=hits.findIndex(h=>h.row>row||h.row===row&&h.at>=at);
 return idx<0?hits.length-1:idx;
}
function updateFindBar75(s){
 const bar=app.querySelector('.matches75');if(!bar)return;
 bar.querySelector('small').textContent=(s.index<0?0:s.index+1)+' / '+s.hits.length;
 bar.querySelectorAll('[data-find-step75]').forEach(el=>el.disabled=!s.hits.length);
}
// Measure a match in a textarea via an inert layout mirror. Do not change its
// selection, value or focus, including when the user is currently editing.
function textareaFindRects75(hit){
 const field=hit.field,box=field.getBoundingClientRect(),cs=getComputedStyle(field);
 if(!box.width||!box.height||!field.offsetWidth)return [];
 const mirror=document.createElement('div'),mark=document.createElement('span');
 for(const key of ['font','lineHeight','letterSpacing','wordSpacing','textIndent','whiteSpace','wordBreak','overflowWrap','tabSize','direction','padding','border','textTransform','textAlign'])mirror.style[key]=cs[key];
 Object.assign(mirror.style,{position:'fixed',left:'0',top:'0',visibility:'hidden',pointerEvents:'none',boxSizing:'border-box',width:field.offsetWidth+'px',height:'auto',overflow:'hidden',margin:'0'});
 mirror.setAttribute('aria-hidden','true');
 mark.textContent=hit.text.slice(hit.at,hit.at+hit.len);
 mirror.append(hit.text.slice(0,hit.at),mark,hit.text.slice(hit.at+hit.len));document.body.append(mirror);
 try{
  const m=mirror.getBoundingClientRect(),z=box.width/m.width;
  return Array.from(mark.getClientRects()).filter(r=>r.height).map(r=>({top:box.top+(r.top-m.top)*z-field.scrollTop*box.width/field.offsetWidth,bottom:box.top+(r.bottom-m.top)*z-field.scrollTop*box.width/field.offsetWidth,left:box.left+(r.left-m.left)*z-field.scrollLeft*box.width/field.offsetWidth,right:box.left+(r.right-m.left)*z-field.scrollLeft*box.width/field.offsetWidth}));
 }finally{mirror.remove()}
}
function paintFind75(s,reveal=false){
 clearFindPaint75();
 const hit=s.hits[s.index];if(!hit?.field.isConnected)return;
 const field=hit.field,row=field.closest('.journal-line');
 if(reveal&&row?.dataset.fold32==='true'){collapsed32.delete(hit.row);delete row.dataset.fold32;if(field.tagName==='TEXTAREA')sizeEditorFields([field]);syncDock46Now()}
 row?.classList.add('found75');
 const range=field.tagName!=='TEXTAREA'?editorFindRange75(hit):null;
 if(range&&CSS.highlights&&window.Highlight)CSS.highlights.set('mj-found75',new Highlight(range));
 // A passive recompute updates rich highlights and row outline only. No geometry
 // scans, selection mutation or scrolling on edits.
 if(!reveal)return;
 let rects=range?Array.from(range.getClientRects()):textareaFindRects75(hit);
 let r=rects.find(box=>box.bottom>box.top)||field.getBoundingClientRect();
 const area=row&&safeArea115(row,viewport115(),scale52(row));
 if(area){
  editorPosition115.stop('find-navigation');
  const delta=target115('center',area.top,area.bottom,r,0,0);
  if(Number.isFinite(delta)&&Math.abs(delta)>.5)window.scrollBy({top:delta,behavior:'instant'});
  syncDock46Now();
 }
 // CSS Highlights cannot paint textarea glyphs. Draw a non-interactive mark
 // above the matching pixels, clipped to the textarea; never modify its DOM.
 if(field.tagName==='TEXTAREA'){
  const box=field.getBoundingClientRect(),parent=field.closest('.journal-line');
  if(!parent)return;const p=parent.getBoundingClientRect(),z=scale52(parent);
  rects=textareaFindRects75(hit);
  for(const r of rects){
   const x=Math.max(box.left,r.left),y=Math.max(box.top,r.top),right=Math.min(box.right,r.right),bottom=Math.min(box.bottom,r.bottom);
   if(right<=x||bottom<=y)continue;
   const mark=document.createElement('span');mark.className='find-mark75';mark.setAttribute('aria-hidden','true');
   Object.assign(mark.style,{left:((x-p.left)/z-parent.clientLeft+parent.scrollLeft)+'px',top:((y-p.top)/z-parent.clientTop+parent.scrollTop)+'px',width:(right-x)/z+'px',height:(bottom-y)/z+'px'});
   parent.append(mark);
  }
 }
}
function refreshFind75({reset=false,reveal=false}={}){
 const s=findSession75;if(!sessionLive75(s))return;
 const old=reset?null:s.hits[s.index];
 s.hits=findHits75(app.querySelectorAll('.line-editor :is(.rich-edit28,.line-input)'),s.term);
 s.index=findAnchorIndex75(s.hits,old);
 updateFindBar75(s);paintFind75(s,reveal)
}
function composingFindBody75(){
 return !!findComposing75&&findComposing75.isConnected!==false;
}
function queueFindRefresh75(){
 if(!sessionLive75()||composingFindBody75())return;
 const s=findSession75;if(findRefreshQueued75===s)return;findRefreshQueued75=s;
 queueMicrotask(()=>{
  if(findRefreshQueued75===s)findRefreshQueued75=null;
  if(s===findSession75&&sessionLive75(s)&&!composingFindBody75())refreshFind75();
 });
}
function stepFind75(d){
 if(!sessionLive75()||composingFindBody75())return;
 refreshFind75();
 const s=findSession75;if(!s.hits.length)return;
 s.index=(s.index+d+s.hits.length)%s.hits.length;
 updateFindBar75(s);paintFind75(s,true);
}
function mountFind75(){
 const header=app.querySelector('.editor-shell>.editbar');if(!header)return;
 header.classList.add('find-header75');
 const controls=header.querySelector('.editor-actions132')||header;
 let trigger=controls.querySelector('.find-trigger75');
 if(!trigger){
  trigger=document.createElement('button');trigger.type='button';trigger.className='iconbtn find-trigger75';trigger.innerHTML=icon('search');
  trigger.setAttribute('aria-label',tr('正文查找'));trigger.title=tr('正文查找');
  trigger.onclick=()=>{if(sessionLive75())clearFind75();else openFind75()};
  const more=controls.querySelector('[data-act="more"]');if(more)more.before(trigger);else controls.append(trigger);
 }
 trigger.setAttribute('aria-expanded',String(sessionLive75()));
 if(!sessionLive75())return;
 if(header.querySelector('.matches75'))return;
 const bar=document.createElement('div');bar.className='matches75';bar.setAttribute('role','search');bar.setAttribute('aria-label',tr('正文查找'));
 const input=document.createElement('input');input.type='search';input.maxLength=512;input.autocomplete='off';input.inputMode='search';input.enterKeyHint='search';input.placeholder=tr('查找关键词');input.setAttribute('aria-label',tr('查找关键词'));input.value=findSession75.query;
 const count=document.createElement('small');count.setAttribute('aria-live','polite');bar.append(input,count);
 let queryComposing=false;
 function change(){if(!sessionLive75())return;const s=findSession75;if(s.query===input.value)return;s.query=input.value;s.term=input.value.trim();refreshFind75({reset:true,reveal:true})}
 input.oncompositionstart=()=>{queryComposing=true};
 input.oninput=e=>{if(!queryComposing&&!e.isComposing)change()};
 input.oncompositionend=()=>{queryComposing=false;change()};
 input.onkeydown=e=>{if(queryComposing||e.isComposing||e.keyCode===229)return;if(e.key==='Enter'){e.preventDefault();refreshFind75({reveal:true})}else if(e.key==='Escape'){e.preventDefault();clearFind75()}};
 for(const [name,glyph,d] of [['上一处','up',-1],['下一处','down',1],['关闭','x',0]]){
  const b=document.createElement('button');b.type='button';b.className='iconbtn';b.setAttribute('aria-label',tr(name));b.title=tr(name);b.innerHTML=icon(glyph);
  // A pointer navigation need not transfer focus from the search/body field.
  b.onpointerdown=e=>{if(e.isPrimary&&e.cancelable)e.preventDefault()};
  if(d)b.dataset.findStep75=String(d);
  b.onclick=()=>d?stepFind75(d):clearFind75();bar.append(b);
 }
 header.append(bar);refreshFind75()
}
function navigate75(needle,explicit=false){
 const e=current(),term=String(needle??'').trim();if(view!=='editor'||!e||!term)return;
 findSession75={id:e.id,query:term,term,index:-1,hits:[]};
 app.querySelector('.matches75')?.remove();mountFind75();syncFindHeader75();
 refreshFind75({reset:true,reveal:true});
 if(explicit&&!findSession75.hits.length)toast(tr('没有匹配内容'))
}
app.addEventListener('compositionstart',ev=>{
 const field=ev.target.closest('.rich-edit28,.line-input');if(field)findComposing75=field;
},true);
app.addEventListener('input',ev=>{
 const field=ev.target.closest('.rich-edit28,.line-input');if(!field)return;
 if(ev.isComposing){findComposing75=field;return}queueFindRefresh75();
},true);
app.addEventListener('compositionend',ev=>{
 if(!ev.target.closest('.rich-edit28,.line-input'))return;
 findComposing75=null;queueFindRefresh75();
});
app.addEventListener('focusout',ev=>{
 const field=ev.target.closest('.rich-edit28,.line-input');
 if(field&&findComposing75===field){findComposing75=null;queueFindRefresh75()}
});
// Formatting, timestamp insertion and other commands can update body without
// dispatching input; schedule only while a record-local find is active.
const findUpdateBase75=updateField;updateField=function(k,...args){const r=findUpdateBase75(k,...args);if(k==='body')queueFindRefresh75();return r};
function openFind75(){
 if(view!=='editor'||!current())return;
 if(overlay.children.length)closeModal();
 if(!sessionLive75())findSession75={id:current().id,query:'',term:'',hits:[],index:-1};
 mountFind75();syncFindHeader75();
 app.querySelector('.matches75 input')?.focus({preventScroll:true});
}
