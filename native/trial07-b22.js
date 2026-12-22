/* V76: UI only. No persistence schema, native/security or export changes. */
words75([
 ['字重补偿','Bold compensation','字重補償','太字補正'],['已启用','Enabled','已啟用','有効'],['未启用','Inactive','未啟用','無効'],
 ['返回编辑','Return to editor','返回編輯','編集に戻る'],['阅读模式','Reading mode','閱讀模式','閲覧モード'],
 ['关闭目录','Close contents','關閉目錄','目次を閉じる']
]);
const ui76=document.createElement('style');ui76.id='trial07-b22';ui76.textContent=`
/* Only semantic bold in the record/preview; never thicken every UI label. */
:root[data-bold-fallback76] :is(#app .titleinput,#overlay .reader-title76)[style*="font-weight: 700"]{-webkit-text-stroke:var(--bold-stroke76,.034em) currentColor}
:root[data-bold-fallback76] :is(#app .line-preview,#overlay .reader-body76) .fmt-h27{-webkit-text-stroke:var(--bold-stroke76,.034em) currentColor}
:root[data-bold-fallback76] :is(#app .line-preview,#app .rich-edit28,#overlay .preview32,#overlay .reader-body76,#overlay .bold-example76) :is(strong,b){-webkit-text-stroke:var(--bold-stroke76,.034em) currentColor;font-synthesis:weight style}
:root[data-bold-fallback76] :is(#app .line-preview,#app .rich-edit28,#overlay .reader-body76) :is(strong,b) :is(strong,b){-webkit-text-stroke:inherit}
:root #overlay .reader-back76{position:fixed!important;inset:0!important;padding:0!important;background:var(--bg)!important;display:flex!important;align-items:stretch!important;justify-content:stretch!important;animation:none!important;overflow:hidden!important}
:root #overlay .reader-back76>.modal.reader76{width:100%!important;max-width:none!important;height:100%!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:var(--bg)!important;background-image:none!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;box-shadow:none!important;animation:none!important;transform:none!important}
.reader76>.line:first-child{display:none!important}
.reader-head76,.reader-foot76{flex:none;display:flex;align-items:center;gap:6px;padding:8px 12px;background:var(--surface);color:var(--fg);border:0 solid var(--border)}
.reader-head76{padding-top:calc(8px + var(--safeTopA2,0px));border-bottom-width:1px}
.reader-head76>span{flex:1;min-width:0;text-align:center;color:var(--muted);font-size:.9em}
.reader-foot76{padding-bottom:calc(10px + var(--safeBottomA2,0px));border-top-width:1px;justify-content:space-between}
.reader-foot76 small{white-space:nowrap;color:var(--muted)}
.reader-foot76 button{min-width:0;flex:1;white-space:normal}
.reader-head76 button{flex:none;min-width:36px;min-height:36px}
.reader-scroll76{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:18px 18px 26px;scroll-padding:12px;background:var(--bg);touch-action:pan-y;overflow-wrap:anywhere}
.reader-title76{margin:0 0 4px;line-height:1.35;white-space:pre-wrap;overflow-wrap:anywhere}
.reader-meta76{display:grid;gap:5px;margin:8px 0 18px;color:var(--muted);font-size:.86em;border-bottom:1px solid var(--border);padding-bottom:14px}
.reader-meta76:empty{display:none}
.reader-body76{line-height:1.65;color:var(--fg);overflow-wrap:anywhere}
.reader-body76.reader-isolation103>.reader-row76{content-visibility:auto;contain-intrinsic-size:auto 44px}
.reader-body76.reader-isolation103>.reader-row76:focus-within{content-visibility:visible}
.reader-body76 .reader-row76{margin:0 0 .6em;min-height:.6em;scroll-margin:12px;min-width:0}
.reader-body76 .line-preview{padding:0!important;min-height:0!important;outline:0!important;border:0!important;background:none!important;white-space:pre-wrap;overflow-wrap:anywhere}
.reader-body76 .reader-caps76{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 8px;align-items:center}
.reader-caps76 :is(.mini-vital,.usage-chip){pointer-events:none;cursor:default;max-width:100%}
.reader-tools76{display:flex;flex:none;gap:8px;align-items:center;padding:6px 12px;border-bottom:1px solid var(--border);background:var(--surface)}
.reader-tools76[hidden],.reader-toc76[hidden]{display:none!important}
.reader-tools76 input{flex:1;min-width:0}
.reader-tools76 small{white-space:nowrap}
.reader-toc76{flex:none;max-height:35%;overflow:auto;padding:4px 12px;border-bottom:1px solid var(--border)}
/* B23: use live palette variables, never fixed search colors. */
.reader-hit76{outline:none}
::highlight(mj-reader76){background-color:var(--reader-active81,var(--reader-find-active79,var(--soft)))}
::highlight(mj-reader77-all){background-color:var(--reader-soft81,var(--reader-find-soft77,var(--soft)))}
.reader-body76 mark.reader-match77{background:var(--reader-soft81,var(--reader-find-soft77,var(--soft)));color:inherit!important;padding:0;border:0;border-radius:0;font:inherit}
.reader-body76 mark.reader-match77.current77{background:var(--reader-active81,var(--reader-find-active79,var(--soft)));color:inherit!important}
.reader-meta76 .reader-group77{display:flex;align-items:center;gap:6px;min-width:0;color:var(--muted)}
.reader-meta76 .reader-group77 svg,.reader-meta76 .reader-other77 svg{width:var(--contextIconA4,14px);height:var(--contextIconA4,14px);color:var(--accent);flex:none}
.reader-meta76 .subchips,.reader-meta76 .context-summary{margin:0;gap:var(--ctxGapA3,6px);min-width:0}
:root #overlay .reader-meta76 .subchips .chip{font-size:var(--subinfoFontA4,12px);padding:var(--capPadBlockA8,3px) var(--subinfoPadA4,8px);min-height:var(--subinfoHeightA6,28px);border-radius:var(--subinfoRadiusA4,24px);border:var(--subinfoBorderA5,1px) solid var(--border);max-width:100%;min-width:0;white-space:normal;line-height:1.35;overflow-wrap:anywhere;cursor:default}
.reader-meta76 .subchips .chip svg{width:var(--subinfoIconA4,14px);height:var(--subinfoIconA4,14px);flex:none}
.reader-meta76 .subchips .chip>span{min-width:0;overflow-wrap:anywhere}
:root[data-subinfo-style-a6=plain] #overlay .reader-meta76 .subchips .chip,:root[data-subinfo-style-a6=outline] #overlay .reader-meta76 .subchips .chip{background:transparent!important;box-shadow:none!important;backdrop-filter:none!important}
:root[data-subinfo-style-a6=plain] #overlay .reader-meta76 .subchips .chip{border-color:transparent!important}
:root[data-subinfo-style-a6=fill] #overlay .reader-meta76 .subchips .chip{background:color-mix(in srgb,var(--soft) var(--subinfoAlphaA5,100%),transparent)!important}
:root[data-subinfo-style-a6=glass] #overlay .reader-meta76 .subchips .chip{background:color-mix(in srgb,var(--surface2) var(--subinfoAlphaA5,100%),transparent)!important;backdrop-filter:var(--glass-frost45);-webkit-backdrop-filter:var(--glass-frost45)}
.reader-meta76 .reader-other77{display:flex;align-items:flex-start;gap:5px;min-width:0;white-space:normal;overflow-wrap:anywhere}
.reader-meta76 .reader-other77>span{min-width:0;overflow-wrap:anywhere}
.reader-tools76{gap:5px;flex-wrap:wrap}
.reader-tools76 .searchbox{flex:1 1 115px;min-width:0;margin:0;padding:0 6px 0 9px;gap:5px}
.reader-tools76 .searchbox>svg{flex:none;width:16px;height:16px}
:root #overlay .reader-tools76 .searchbox input{width:0;min-width:0;min-height:36px;padding:6px 0!important;box-shadow:none!important}
.reader-tools76 .reader-findnav77{display:flex;align-items:center;gap:3px;flex:none;margin-left:auto}
.reader-tools76 .reader-findnav77 button{min-width:32px;min-height:36px}
.reader-tools76 .reader-findnav77 small{min-width:3ch;text-align:center;font-variant-numeric:tabular-nums}
.diff76{margin:6px 0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5;user-select:text}
.diff76 del{background:#aa394c33;color:inherit;text-decoration:line-through}.diff76 ins{background:#38885d40;color:inherit;text-decoration:underline}
`;document.head.append(ui76);
/* A measured fallback, not a permanent font substitution. No font download.
   Cache by actual computed family, compare both fixed text alpha masks. */
const fontCache76=new Map();
function ink76(text,weight,family){
 const cv=document.createElement('canvas');cv.width=260;cv.height=64;
 const c=cv.getContext('2d',{willReadFrequently:true});if(!c)return null;
 c.font=weight+' 34px '+family;c.fillText(text,2,45);
 const pixels=c.getImageData(0,0,260,64).data,mask=new Uint8Array(pixels.length/4);let sum=0;
 for(let i=0,j=3;j<pixels.length;i++,j+=4){mask[i]=pixels[j];sum+=pixels[j]}
 return {mask,sum:Math.round(sum/255)}
}
function fontResult76(family){
 if(fontCache76.has(family))return fontCache76.get(family);
 try{const samples=['时记测试','Moment'].map(text=>{const a=ink76(text,'400',family),b=ink76(text,'700',family);if(!a||!b||!a.sum||!b.sum)throw Error('empty mask');let delta=0;for(let i=0;i<a.mask.length;i++)delta+=Math.abs(a.mask[i]-b.mask[i]);return {text,normal:a.sum,bold:b.sum,identical:delta===0,delta:Math.round(delta/255)}});
 // If either script resolves to identical glyphs, make semantic bold visibly distinct.
 const result={family,samples,fallback:samples.some(x=>x.identical||Math.abs(x.bold-x.normal)<=Math.max(1,x.normal*.015))};fontCache76.set(family,result);return result
 }catch{return {family,samples:[],fallback:false}}
}
function syncBold76(field){
 const target=field||app.querySelector('.rich-edit28,.line-preview')||overlay.querySelector('.reader-body76')||document.body;
 const result=fontResult76(getComputedStyle(target).fontFamily);
 const strength=state.settings.boldStrength78??100;document.documentElement.style.setProperty('--bold-stroke76',Math.max(0,(result.fallback?.034:0)+(strength-100)*.00034)+'em');document.documentElement.toggleAttribute('data-bold-fallback76',result.fallback||strength>100);return result
}
// Highlight fills are always the applied palette, never a preset color.
// Reuse semantic foregrounds when readable; adapt neutral ink only when an
// unusual DIY accent/foreground pair would otherwise have poor contrast.
function syncReaderPalette77(){
 const style=document.documentElement.style,p=paletteFor(state.settings.themePreset),accent=style.getPropertyValue('--accent').trim()||p.accent,bg=style.getPropertyValue('--bg').trim()||p.bg,fg=style.getPropertyValue('--fg').trim()||p.fg,ink=style.getPropertyValue('--accentfg').trim();
 if(![accent,bg,fg,ink].every(c=>/^#[0-9a-f]{6}$/i.test(c)))return;
 const soft=blend(bg,accent,.25),strong=blend(bg,accent,.60),contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)},legible=(fill,...choices)=>choices.find(c=>contrast(fill,c)>=4.5)||`hsl(0 0% ${luminance(fill)>.179?0:100}%)`;
 style.setProperty('--reader-find-active79',strong);style.setProperty('--reader-find-soft77',soft);style.setProperty('--reader-find-active-ink77',legible(strong,fg,ink,bg));style.setProperty('--reader-find-soft-ink77',legible(soft,fg,ink,bg));
}
const theme76base=applyTheme;applyTheme=function(...args){const r=theme76base(...args);syncBold76(document.body);syncReaderPalette77();return r};
// Record fields inherit the body family; do not add a synchronous style/layout
// read to every editor mount. Explicit diagnostics and reader still recheck.
const probe76base=fontProbe75;fontProbe75=function(){
 const field=app.querySelector('.rich-edit28');if(!field)return probe76base();
 const result=syncBold76(field),bold=app.querySelector('.rich-edit28 :is(strong,b)');
 openModal32('粗体诊断','<p data-user-text>Markdown **…** × '+(current().body.match(/\*\*[^*\n]+\*\*/g)||[]).length+' · strong/b × '+app.querySelectorAll('.rich-edit28 :is(strong,b)').length+'</p><p data-user-text>'+esc(result.family)+' · '+getComputedStyle(field).fontWeight+' → '+(bold?getComputedStyle(bold).fontWeight:'—')+'</p><p>'+esc(tr('字重补偿'))+' · '+esc(tr(result.fallback?'已启用':'未启用'))+'</p>'+result.samples.map(x=>'<p class="bold-example76" data-user-text>'+esc(x.text)+'　<strong>'+esc(x.text)+'</strong><br>Canvas 400 / 700 · '+x.normal+' / '+x.bold+' px · Δ '+x.delta+' px</p>').join(''))
};
/* Empty rich row only: remember intent in the live field, not in persisted
   Markdown. Wrap committed text after IME composition; never insert ****. */
const pending76=new WeakSet();
function pendingField76(){return view==='editor'&&preview&&current()&&!isTitle50()&&!(rowMode34&&rowSelected34.size)?richCurrent28():null}
const format76base=formatState32;formatState32=function(){const r=format76base();const f=pendingField76();if(f&&pending76.has(f)){const b=app.querySelector('.inline-format29 [data-fmt27=bold]');b?.classList.add('active32');b?.setAttribute('aria-pressed','true')}return r};
const bold76base=applyFormat27;applyFormat27=function(kind){
 const f=pendingField76(),raw=f?lineText(current())[+f.dataset.index]:null;
 if(kind==='bold'&&f&&raw===''){if(pending76.has(f))pending76.delete(f);else pending76.add(f);formatState32();return}
 if(f&&kind!=='bold')pending76.delete(f);return bold76base(kind)
};
const remember76base=richRemember28;richRemember28=function(el,commit=false){
 if(commit&&pending76.has(el)&&el.isConnected&&!el._composing28&&current()&&view==='editor'){
  const raw=richRead28(el,false).raw;
  if(raw){pending76.delete(el);if(!el.querySelector('strong,b')&&raw.trim()){
   const v=visualRange29(el),walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];let n;
   while(n=walk.nextNode())if(n.length&&!n.parentElement.closest('strong,b,code,pre'))nodes.push(n);
   for(const text of nodes){const b=document.createElement('strong');text.before(b);b.append(text)}
   if(v)restoreVisual29(el,v);
  }}
 }
 return remember76base(el,commit)
};
/* Reuse the existing modal lifecycle (native back, lock, visibility). The
   surface fills the screen, while the editor remains mounted behind it. */
function read76Caps(html){if(!html)return '';const d=document.createElement('div');d.innerHTML=html;for(const b of d.querySelectorAll('button')){const span=document.createElement('span');span.className=b.className;span.innerHTML=b.innerHTML;span.title=b.title; b.replaceWith(span)}return d.innerHTML}
function readerMeta77(entry){
 const group=entry.group?'<div class="reader-group77" aria-label="'+esc(tr('所属分组'))+'">'+icon('folder')+'<span data-user-text>'+esc(entry.group)+'</span></div>':'';
 const subs=(entry.substances||[]).map(x=>[x.name,x.cas?'CAS '+x.cas:'',x.form,x.detail,x.note].filter(Boolean).join(' · ')).filter(Boolean);
 const substances=subs.length?'<div class="subchips" aria-label="'+esc(tr('物质档案'))+'">'+subs.map(x=>'<span class="chip">'+icon('flask')+'<span data-user-text>'+esc(x)+'</span></span>').join('')+'</div>':'';
 const other=(label,value,glyph='')=>'<div class="reader-other77">'+(glyph?icon(glyph):'')+'<span>'+esc(tr(label))+' · <span data-user-text>'+esc(value)+'</span></span></div>';
 const tags=entry.tags?.length?other('标签',entry.tags.join(' · ')):'';
 const ctx=Object.entries(entry.context||{}).filter(([k,x])=>['food','sleep','place'].includes(k)&&x&&!state.settings.hiddenContext?.includes(k)).map(([k,x])=>other(({food:'进食',sleep:'睡眠',place:'地点'})[k],x)).join('');
 return (entry.date?'<span data-user-text>'+esc(entry.date)+'</span>':'')+((group||substances)?'<div class="reader-meta-flow79" data-style79="'+state.settings.readerMetaStyle79+'">'+group+substances+'</div>':'')+tags+ctx+readerChip125(entry);
}
read75=function(e=current(),list=null){
 if(!e||startupLocked39||!state.entries.includes(e)||view!=='editor')return;
 if(!list){const visible=visibleEntries();list=visible.includes(e)?visible:sorted(state.entries.filter(x=>x.group===e.group))}
 const owner=state,origin=current(),originY=scrollY,positions=new Map(),ids=list.map(x=>x.id);if(!ids.includes(e.id))return;
 const existing=overlay.querySelector('.reader76');if(existing)return;
 readerDispose77?.();
 document.activeElement?.blur();
 openModal32('纯阅读模式',`<div class="reader-head76"><button class="iconbtn" id="readerClose76" aria-label="${esc(tr('返回'))}">${icon('back')}</button><span>${esc(tr('阅读模式'))}</span><button class="iconbtn" id="readerFind76" aria-label="${esc(tr('正文查找'))}">${icon('search')}</button><button class="iconbtn" id="readerToc76" aria-label="${esc(tr('正文目录'))}">${icon('list')}</button><button class="iconbtn" id="readerEdit76" aria-label="${esc(tr('返回编辑'))}">${icon('edit')}</button></div><form class="reader-tools76" hidden><div class="searchbox">${icon('search')}<input type="search" autocomplete="off" maxlength="512" aria-label="${esc(tr('查找关键词'))}" placeholder="${esc(tr('查找关键词'))}"></div><div class="reader-findnav77"><small aria-live="polite"></small><button type="button" class="iconbtn" data-step76="-1" aria-label="${esc(tr('上一处'))}">${icon('up')}</button><button type="button" class="iconbtn" data-step76="1" aria-label="${esc(tr('下一处'))}">${icon('down')}</button></div></form><div class="reader-toc76" hidden></div><div class="reader-scroll76" tabindex="0"><article></article></div><div class="reader-foot76"><button type="button" class="secondary" id="prev75">${esc(tr('上一条'))}</button><small aria-live="polite"></small><button type="button" class="secondary" id="next75">${esc(tr('下一条'))}</button></div>`);
 const modal=overlay.querySelector('.modal'),back=modal?.closest('.modalback');if(!modal||!back)return;
 modal.classList.add('reader76');back.classList.add('reader-back76');
 const box=modal.querySelector('.reader-scroll76'),article=box.querySelector('article'),form=modal.querySelector('form'),toc=modal.querySelector('.reader-toc76'),input=form.querySelector('input');
 const valid=()=>modal.isConnected&&state===owner&&!startupLocked39&&view==='editor';
 let index=ids.indexOf(e.id),shown=null,hits=[],hit=-1,timer=0,composing=false,normal=null,active=null,marks=[],observer,metaObserver79;
 const count=form.querySelector('small'),steps=[...form.querySelectorAll('[data-step76]')];
 syncClear58(input);
 function cancel(){clearTimeout(timer);timer=0}
 function clear(){
  cancel();CSS.highlights?.delete('mj-reader76');CSS.highlights?.delete('mj-reader77-all');normal=active=null;
  article.querySelector('.reader-hit76')?.classList.remove('reader-hit76');
  if(marks.length){const parents=new Set();for(const m of marks){if(m.parentNode){parents.add(m.parentNode);m.replaceWith(...m.childNodes)}}for(const p of parents)p.normalize();marks=[]}
  hits=[];hit=-1;count.textContent='';steps.forEach(b=>b.disabled=true);
 }
 function dispose(){clear();composing=false;metaObserver79?.disconnect();observer?.disconnect();if(readerDispose77===dispose)readerDispose77=null}
 readerDispose77=dispose;
 // Some native/security paths replace overlay contents instead of closing the modal.
 observer=new MutationObserver(()=>{if(!valid())dispose()});observer.observe(overlay,{childList:true,subtree:true});
 function reveal(el){if(!el)return;const z=scale52(box)||1,y=(el.getBoundingClientRect().top-box.getBoundingClientRect().top)/z+box.scrollTop;box.scrollTo({top:Math.max(0,y-12),behavior:'instant'})}
 function step(d,initial=false){
  if(!valid()||form.hidden||!hits.length||timer||composing)return;
  const old=initial?-1:hit;hit=(hit<0?0:(hit+d+hits.length)%hits.length);const item=hits[hit];
  if(old>=0){const prev=hits[old];prev.row.classList.remove('reader-hit76');if(normal&&prev.range)normal.add(prev.range);for(const m of prev.marks||[])m.classList.remove('current77')}
  item.row.classList.add('reader-hit76');
  if(normal&&item.range){normal.delete(item.range);active.clear();active.add(item.range)}
  for(const m of item.marks||[])m.classList.add('current77');
  count.textContent=(hit+1)+' / '+hits.length;
  const r=item.marks?.[0]?.getBoundingClientRect()||item.range?.getBoundingClientRect();
  if(r?.height){const z=scale52(box)||1,vr=box.getBoundingClientRect(),vv=window.visualViewport,visibleTop=Math.max(vr.top,vv?.offsetTop||0),visibleBottom=Math.min(vr.bottom,(vv?.offsetTop||0)+(vv?.height||innerHeight));if(r.top<visibleTop+8||r.bottom>visibleBottom-8){const target=visibleTop+Math.max(8,(visibleBottom-visibleTop)*.30);box.scrollTo({top:Math.max(0,box.scrollTop+(r.top-target)/z),behavior:'instant'})}}else reveal(item.row);
 }
 // Fallback for older WebViews: wrap only matched text fragments in the
 // disposable reader copy; preserve all enclosing rich formatting. Reverse
 // insertion keeps original text offsets valid. Never change record state.
 function fallback(){
  const segments=new Map();
  for(const item of hits){const r=item.range;if(!r)continue;const w=document.createTreeWalker(item.field,NodeFilter.SHOW_TEXT);let n;item.marks=[];
   while(n=w.nextNode()){if(!r.intersectsNode(n))continue;const a=n===r.startContainer?r.startOffset:0,b=n===r.endContainer?r.endOffset:n.length;if(b<=a)continue;if(!segments.has(n))segments.set(n,[]);segments.get(n).push({a,b,item})}
  }
  for(const [node,parts] of segments)for(const {a,b,item} of parts.sort((x,y)=>y.a-x.a)){if(b<node.length)node.splitText(b);const text=a?node.splitText(a):node;const m=document.createElement('mark');m.className='reader-match77';text.before(m);m.append(text);marks.push(m);item.marks.push(m)}
  for(const item of hits)item.marks?.sort((a,b)=>a===b?0:a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)
 }
 function search(){
  cancel();if(!valid()||form.hidden||composing)return;const term=input.value.trim();if(!term){clear();return}
  const previous=hits[hit],oldField=previous?.field,oldOffset=previous?.offset;
  // The legacy marks must be unwrapped before building new ranges; all work
  // is synchronous in one paint. Native Highlight ranges are never cleared
  // while waiting for debounce or before replacement objects are ready.
  if(marks.length)clear();
  const re=new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g,ch=>'\\'+ch),'giu'),next=[];
  for(const field of article.querySelectorAll('.line-preview'))for(const m of field.textContent.matchAll(re)){const range=matchRange75(field,m.index,m[0].length);if(range)next.push({row:field.closest('.reader-row76'),field,range,offset:m.index,length:m[0].length})}
  if(!next.length){clear();count.textContent='0 / 0';return}
  article.querySelector('.reader-hit76')?.classList.remove('reader-hit76');hits=next;hit=-1;
  let preferred=next.findIndex(x=>x.field===oldField&&x.offset===oldOffset);
  if(preferred<0&&oldField)preferred=next.findIndex(x=>x.field===oldField&&x.offset<=oldOffset&&x.offset+x.length>oldOffset);
  if(preferred<0)preferred=0;
  if(window.Highlight&&CSS.highlights){try{const n=new Highlight(),a=new Highlight();for(const x of hits)n.add(x.range);normal=n;active=a;CSS.highlights.set('mj-reader77-all',n);CSS.highlights.set('mj-reader76',a)}catch{CSS.highlights?.delete('mj-reader77-all');CSS.highlights?.delete('mj-reader76');normal=active=null;fallback()}}else{CSS.highlights?.delete('mj-reader77-all');CSS.highlights?.delete('mj-reader76');normal=active=null;fallback()}
  steps.forEach(b=>b.disabled=false);hit=preferred-1; // step handles the first item as well
  if(preferred===0)step(0,true);else step(1,true);
 }
 function schedule(){cancel();if(!valid()||form.hidden||composing)return;if(!input.value.trim()){clear();return}timer=setTimeout(()=>{timer=0;search()},150)}
 input.addEventListener('compositionstart',()=>{composing=true;cancel()});
 input.addEventListener('compositionend',()=>{composing=false;schedule()});
 input.addEventListener('input',ev=>{if(ev.isComposing||composing){cancel();return}schedule()});
 function show(){
  if(!valid())return;const entry=state.entries.find(x=>x.id===ids[index]);if(!entry){closeModal();return}
  if(shown)positions.set(shown.id,box.scrollTop);metaObserver79?.disconnect();shown=entry;clear();composing=false;toc.hidden=true;form.hidden=true;input.value='';syncClear58(input);
  const lines=lineText(entry),v=new Map(),u=new Map();for(const [items,map] of [[entry.vitals||[],v],[entry.usages||[],u]])for(const x of items){const key=Number.isInteger(x.line)&&x.line>=0&&x.line<lines.length?x.line:-1;if(!map.has(key))map.set(key,[]);map.get(key).push(x)}
  const caps=i=>read76Caps((v.get(i)||[]).map(miniVitals).join('')+(u.get(i)||[]).map(usageChip).join('')+moodChips128(entry,i<0?null:i,true));
  article.innerHTML='<h1 class="reader-title76" data-user-text>'+esc(entry.title||tr('未命名记录'))+'</h1><div class="reader-meta76">'+readerMeta77(entry)+'</div><div class="reader-body76" style="font-size:'+Number(state.settings.font||16)+'px">'+lines.map((t,i)=>{const chips=caps(i);return '<section class="reader-row76" data-readrow76="'+i+'"><div class="line-preview" data-user-text>'+richHtml28(t)+'</div>'+(chips?'<div class="reader-caps76">'+chips+'</div>':'')+'</section>'}).join('')+(caps(-1)?'<div class="reader-caps76">'+caps(-1)+'</div>':'')+'</div>';
  article.querySelector('.reader-body76').classList.toggle('reader-isolation103',lines.length>=120);styleTitle50(article.querySelector('.reader-title76'),entry);localize(article);syncBold76(article.querySelector('.reader-body76'));syncReaderColors81(article);
  const flow=article.querySelector('.reader-meta-flow79[data-style79=c]');if(flow){syncReaderSeparators79(flow);if(window.ResizeObserver){metaObserver79=new ResizeObserver(()=>syncReaderSeparators79(flow));metaObserver79.observe(flow)}}
  const heads=[...article.querySelectorAll('.reader-body76 .line-preview :is(h1,h2,h3,h4,h5,h6)')];toc.replaceChildren();for(const h of heads){const b=document.createElement('button');b.type='button';b.className='menuitem toc75';b.style.setProperty('--indent',Number(h.tagName[1])-1);b.textContent=h.textContent;b.onclick=()=>{toc.hidden=true;clear();reveal(h)};toc.append(b)}
  modal.querySelector('#readerToc76').hidden=!heads.length;modal.querySelector('#prev75').disabled=index===0;modal.querySelector('#next75').disabled=index===ids.length-1;modal.querySelector('.reader-foot76 small').textContent=(index+1)+' / '+ids.length;
  box.scrollTop=positions.get(entry.id)||0;
  if(entry===origin&&!positions.has(entry.id)&&originY>0){const rows=[...app.querySelectorAll('.journal-line')],at=rows.findIndex(x=>x.getBoundingClientRect().bottom>innerHeight*.3);if(at>0)reveal(article.querySelector('[data-readrow76="'+at+'"]'))}
 }
 modal.querySelector('#readerClose76').onclick=()=>closeModal();
 modal.querySelector('#readerEdit76').onclick=()=>{if(!valid()||!shown)return;const entry=shown;const first=[...article.querySelectorAll('.reader-row76')].find(x=>x.getBoundingClientRect().bottom>box.getBoundingClientRect().top+10);const i=first?.dataset.readrow76;closeModal();if(entry!==current())openEntry(entry.id);if(i!=null)requestAnimationFrame(()=>{if(current()===entry&&view==='editor')field75(i)?.scrollIntoView({block:'start',behavior:'instant'})})};
 modal.querySelector('#readerFind76').onclick=()=>{article.querySelector('.reader-body76')?.classList.remove('reader-isolation103');form.hidden=!form.hidden;toc.hidden=true;if(!form.hidden){input.focus();schedule()}else{composing=false;input.blur();clear()}};
 modal.querySelector('#readerToc76').onclick=()=>{article.querySelector('.reader-body76')?.classList.remove('reader-isolation103');toc.hidden=!toc.hidden;form.hidden=true;composing=false;input.blur();clear()};
 form.onsubmit=ev=>{ev.preventDefault();if(!composing){input.blur();search()}};form.querySelectorAll('[data-step76]').forEach(b=>b.onclick=()=>step(+b.dataset.step76));
 for(const [id,d] of [['prev75',-1],['next75',1]])modal.querySelector('#'+id).onclick=()=>{if(valid()&&index+d>=0&&index+d<ids.length){index+=d;show()}};
 show();
};
let readerDispose77=null;
const readerClose76base=closeModal;closeModal=function(...args){const had=!!overlay.querySelector('.reader76'),r=readerClose76base(...args);if(had&&!overlay.querySelector('.reader76')){readerDispose77?.();if(!startupLocked39)syncBold76()}return r};
/* Low-risk diff refinement: highlight changed character span only when the
   existing changed range is a single line on both sides. No restore changes. */
const diff76base=diff75;diff75=function(a,b){
 const left=a.split(/[\n\u2028]/),right=b.split(/[\n\u2028]/);if(left.length!==right.length||left.length>10000)return diff76base(a,b);
 let changed=-1;for(let i=0;i<left.length;i++)if(left[i]!==right[i]){if(changed>=0)return diff76base(a,b);changed=i}
 if(changed<0)return diff76base(a,b);const x=Array.from(left[changed]),y=Array.from(right[changed]);if(x.length+y.length>12000)return diff76base(a,b);
 let first=0,last=0;while(first<Math.min(x.length,y.length)&&x[first]===y[first])first++;while(last<Math.min(x.length,y.length)-first&&x.at(-1-last)===y.at(-1-last))last++;
 const part=(arr,tag)=>esc(arr.slice(0,first).join(''))+'<'+tag+'>'+esc(arr.slice(first,arr.length-last).join(''))+'</'+tag+'>'+esc(arr.slice(arr.length-last).join(''));
 return '<p>'+esc(tr('变更范围'))+' · '+(changed+1)+'</p><small>'+esc(tr('快照'))+'</small><pre class="diff76" data-user-text>'+part(x,'del')+'</pre><small>'+esc(tr('当前'))+'</small><pre class="diff76" data-user-text>'+part(y,'ins')+'</pre>'
};
