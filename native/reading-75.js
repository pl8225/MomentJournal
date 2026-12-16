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
.line-editor .found75{outline:2px solid var(--accent);outline-offset:-2px}
#app .matches75{position:fixed;z-index:48;left:50%;transform:translateX(-50%);bottom:calc(18px + var(--safeBottomA2,0px));display:flex;align-items:center;gap:6px;padding:6px 9px;border-radius:24px;border:1px solid var(--border);background:var(--surface);color:var(--fg);box-shadow:0 4px 16px var(--shadow54);max-width:94%;white-space:nowrap}
.matches75 mark{overflow:hidden;text-overflow:ellipsis;max-width:30vw;color:var(--accentfg);background:var(--accent);padding:1px 5px;border-radius:5px}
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
 overlay.querySelectorAll('.toc75').forEach((b,i)=>b.onclick=()=>{if(e!==current())return;closeModal();clearFind75();reveal75(anchor(items[i]))});
}
function clearFind75(){
 CSS.highlights?.delete('mj-found75');
 app.querySelector('.matches75')?.remove();app.querySelector('.found75')?.classList.remove('found75');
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
function navigate75(needle,explicit=false){
 clearFind75();const e=current(),term=needle.trim();
 if(view!=='editor'||!e||!term)return;
 const hits=[],re=new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g,ch=>'\\'+ch),'giu');
 for(const field of app.querySelectorAll('.line-editor :is(.rich-edit28,.line-input)')){
  const text=field.value??field.textContent;
  for(const m of text.matchAll(re))hits.push({field,at:m.index,len:m[0].length});
 }
 if(!hits.length){if(explicit)toast(tr('没有匹配内容'));return}
 const bar=document.createElement('div');bar.className='matches75';bar.setAttribute('role','group');
 const label=document.createElement('mark'),count=document.createElement('small');label.textContent=term;label.dataset.userText='';count.setAttribute('aria-live','polite');bar.append(label,count);
 let index=0;
 function step(d){
  if(e!==current()||view!=='editor'||!bar.isConnected)return clearFind75();
  index=(index+d+hits.length)%hits.length;const {field,at,len}=hits[index];
  if(!field.isConnected)return navigate75(term);
  app.querySelector('.found75')?.classList.remove('found75');CSS.highlights?.delete('mj-found75');
  const row=field.closest('.journal-line');row.classList.add('found75');
  count.textContent=(index+1)+' / '+hits.length;reveal75(field);
  if(field.tagName==='TEXTAREA'){
   field.setSelectionRange(at,at+len);
   if(field.getBoundingClientRect().height>innerHeight*.7){
    const mirror=document.createElement('div'),c=getComputedStyle(field);
    Object.assign(mirror.style,{position:'absolute',visibility:'hidden',whiteSpace:'pre-wrap',overflowWrap:'anywhere',width:c.width,font:c.font,lineHeight:c.lineHeight,padding:c.padding,boxSizing:c.boxSizing});
    mirror.textContent=field.value.slice(0,at);const mark=document.createElement('span');mark.textContent=term;mirror.append(mark);field.after(mirror);
    const y=mark.offsetTop;mirror.remove();window.scrollBy(0,field.getBoundingClientRect().top+y*(state.settings.uiZoom/100)-innerHeight*.45)
   }
  }else{
   const range=matchRange75(field,at,len);
   if(range&&CSS.highlights&&window.Highlight)CSS.highlights.set('mj-found75',new Highlight(range));
   const r=range?.getBoundingClientRect();if(r?.height)window.scrollBy(0,r.top-innerHeight*.45)
  }
 }
 for(const [name,sign,d] of [['上一处','↑',-1],['下一处','↓',1],['关闭','×',0]]){
  const b=document.createElement('button');b.type='button';b.className='iconbtn';b.setAttribute('aria-label',tr(name));b.textContent=sign;b.onclick=()=>d?step(d):clearFind75();bar.append(b)
 }
 app.querySelector('.editor-shell').append(bar);step(0)
}
app.addEventListener('input',ev=>{if(ev.target.closest('.rich-edit28,.line-input')&&app.querySelector('.matches75'))clearFind75()},true);
function openFind75(){
 openModal32('正文查找','<form id="search-entry75"><input type="search" required maxlength="512" aria-label="'+esc(tr('查找关键词'))+'" placeholder="'+esc(tr('查找关键词'))+'"><div class="modalrow"><button class="primary">'+esc(tr('定位'))+'</button></div></form>');
 const f=document.getElementById('search-entry75');f.onsubmit=ev=>{ev.preventDefault();const q=f.elements[0].value;closeModal();navigate75(q,true)}
}
