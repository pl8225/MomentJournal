/* Existing V1 entry snapshots, with one optional protection bit. */
words75([
 ['保护手动快照','Protect manual snapshots','保護手動快照','手動スナップショットを保護'],
 ['历史版本保留数量','History limit','歷史版本保留數量','履歴の保存数'],
 ['保护','Protect','保護','保護'],['取消保护','Unprotect','取消保護','保護を解除'],
 ['删除此快照','Delete snapshot','刪除此快照','この履歴を削除'],
 ['仅删除选中的快照，无法撤销。','Delete only this snapshot. This cannot be undone.','僅刪除選定快照，無法復原。','この履歴だけを削除します。取り消せません。'],
 ['仅恢复正文','Restore text only','僅恢復正文','本文のみ復元'],
 ['仅恢复资料','Restore details only','僅恢復資料','詳細のみ復元'],
 ['当前','Current','目前','現在'],['快照','Snapshot','快照','履歴'],
 ['变更范围','Changed range','變更範圍','変更範囲'],
 ['没有变化','No changes','沒有變更','変更なし'],
 ['无法保存安全快照，未恢复','Cannot keep the current version. Restore cancelled.','無法保存安全快照，未恢復','現在の状態を保存できないため復元を中止しました'],
 ['超出快照容量或内容相同','Snapshot too large or unchanged','超出快照容量或內容相同','履歴の容量超過または変更なし'],
 ['恢复前保留当前版本。部分恢复按原行号保留测量关联，请核对。','Keep the current version first. Partial restore keeps measurement row numbers. Check the links.','恢復前保留目前版本。部分恢復會保留測量行號，請核對。','現在の状態を保存します。部分復元後は測定の行番号を確認してください。'],
 ['自动轮转保留上限，受总容量限制。受保护快照不参与轮转。','Rotation limit, subject to total size. Protected snapshots do not rotate.','自動輪替上限受容量限制，受保護快照不參與輪替。','容量制限内の保存数です。保護した履歴は除外されます。']
]);
function historyPrefs75(st){
 return {versionLimit75:['6','12','30','50'].includes(String(st.versionLimit75))?String(st.versionLimit75):'12',protectManual75:st.protectManual75===true}
}
function historyRows75(g){
 const rows=[['versionLimit75','历史版本保留数量',['6','12','30','50'].map(n=>[n,n])],['protectManual75','保护手动快照','check']];
 for(const def of rows){const r=row54(g.p,def);g.nodes.push(r)}
 reset54(g.p,rows.map(x=>x[0]));g.nodes.push(g.p.lastElementChild)
}
function withSnapshot75(e,data,protect=false,avoid=null){
 if(JSON.stringify(data).length>120000)return null;
 const a=[...(e.versions32||[])],next={at:Date.now(),data:copy32(data)};
 if(protect)next.protected75=true;
 a.push(next);
 const limit=Number(historyPrefs75(state.settings).versionLimit75);
 while(a.length>limit||JSON.stringify(a).length>300000){
  const i=a.findIndex(v=>v!==next&&v!==avoid&&!v.protected75);
  if(i<0)return null;
  a.splice(i,1)
 }
 return a
}
function addSnapshot75(e,data,force){
 if(!force&&!state.settings.history32||JSON.stringify(e.versions32?.at(-1)?.data)===JSON.stringify(data))return false;
 const next=withSnapshot75(e,data,force&&state.settings.protectManual75);
 if(!next)return false;
 e.versions32=next;return true
}
function persistHistory75(e,commit){
 if(!e||!state.entries.includes(e)||startupLocked39||loadError||!flushWrite58())return false;
 const old={...e},base=lastSnapshot32;
 if(!commit())return false;
 if(current()===e&&view==='editor')lastSnapshot32={id:e.id,at:Date.now(),data:snapshot32(e)};
 if(save(e.id)&&flushWrite58())return true;
 Object.assign(e,old);lastSnapshot32=base;toast(tr('保存失败'));return false
}
function manualSnapshot75(){
 const e=state.entries.find(x=>x.id===historyEntry33);
 if(!persistHistory75(e,()=>addSnapshot75(e,snapshot32(e),true)))return toast(tr('超出快照容量或内容相同'));
 history32(e.id)
}
function diff75(a,b){
 const before=a.split(/[\n\u2028]/),now=b.split(/[\n\u2028]/);
 let first=0,last=0;
 while(first<Math.min(before.length,now.length)&&before[first]===now[first])first++;
 if(first===Math.max(before.length,now.length))return '<p>'+esc(tr('没有变化'))+'</p>';
 while(last<Math.min(before.length,now.length)-first&&before.at(-1-last)===now.at(-1-last))last++;
 return '<p>'+esc(tr('变更范围'))+'</p>'+[before,now].map((x,i)=>{
  const text=x.slice(first,x.length-last).join('\n');
  return '<small>'+esc(tr(i?'当前':'快照'))+' · '+(text?(first+1)+'–'+(x.length-last):'—')+'</small><pre data-user-text style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(text||'—')+'</pre>'
 }).join('')
}
function versionView75(i){
 const e=state.entries.find(x=>x.id===historyEntry33),v=e?.versions32?.[i];if(!v)return;
 const old=v.data,now=snapshot32(e);
 const meta=[['title','标题'],['titleStyle50','标题样式'],['group','物质分组'],['substances','物质'],['vitals','测量'],['usages','使用记录'],['moods128','心情']];
 const changed=meta.filter(([k])=>JSON.stringify(old[k])!==JSON.stringify(now[k]));
 const button=(k,t)=>'<button class="secondary compact" type="button" data-history75="'+k+'">'+esc(tr(t))+'</button>';
 openModal32('历史版本','<small>'+esc(formatModified18(v.at))+'</small><h3 data-user-text>'+esc(old.title||'—')+'</h3>'+
 '<details><summary>'+esc(tr('快照'))+'</summary><div class="preview32" data-user-text>'+formatPreview(old.body.replace(/\u2028/g,'\n'))+'</div></details>'+
 diff75(old.body,now.body)+changed.map(([k,l])=>'<details><summary>'+esc(tr(l))+'</summary>'+[old,now].map((s,j)=>'<small>'+esc(tr(j?'当前':'快照'))+'</small><pre data-user-text style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(JSON.stringify(s[k],null,1)||'—')+'</pre>').join('')+'</details>').join('')+
 '<div class="line wrap32">'+button('protect',v.protected75?'取消保护':'保护')+(v.protected75?'':button('delete','删除此快照'))+
 button('body','仅恢复正文')+button('meta','仅恢复资料')+'</div><div class="modalrow">'+button32('history32','返回')+button('all','恢复此版本')+'</div>');
 const root=overlay.querySelector('.modal'),valid=()=>root?.isConnected&&root===overlay.querySelector('.modal')&&e.versions32[i]===v&&currentOwner75(e)&&!document.hidden;
 root.querySelectorAll('[data-history75]').forEach(b=>b.onclick=async()=>{
  const what=b.dataset.history75;
  if(!valid())return;
  if(what==='delete'){
   if(v.protected75||!await confirmInline68('删除此快照','仅删除选中的快照，无法撤销。',true)||!valid())return;
   if(persistHistory75(e,()=>{e.versions32=e.versions32.filter(x=>x!==v);return true}))history32(e.id)
  }else if(what==='protect'){
   if(persistHistory75(e,()=>{e.versions32=e.versions32.map(x=>x===v?{...x,protected75:!x.protected75}:x);return true}))versionView75(i)
  }else await restoreSnapshot75(e,v,what,valid)
 })
}
function currentOwner75(e){return state.entries.includes(e)&&historyEntry33===e.id&&!startupLocked39}
async function restoreSnapshot75(e,v,what,valid){
 if(!['body','meta','all'].includes(what)||!valid())return;
 const before=snapshot32(e),target=copy32(v.data);
 if(what==='body')for(const k of Object.keys(target))if(k!=='body')delete target[k];
 if(what==='meta')delete target.body;
 if(Object.keys(target).every(k=>JSON.stringify(before[k])===JSON.stringify(target[k])))return toast(tr('没有变化'));
 if(!await confirmInline68('恢复版本','恢复前保留当前版本。部分恢复按原行号保留测量关联，请核对。',true)||!valid()||JSON.stringify(before)!==JSON.stringify(snapshot32(e)))return;
 const ok=persistHistory75(e,()=>{
  const safe=withSnapshot75(e,before,false,v);
  if(!safe)return false;
  Object.assign(e,target,{updated:Date.now(),versions32:safe});return true
 });
 if(!ok)return toast(tr('无法保存安全快照，未恢复'));
 if(typeof historyChild91==='function'&&historyChild91())closeCommittedMenus80();else closeModal();if(view==='editor'&&entryId===e.id){past=[];future=[];historyBase=snap();editor()}else renderHome();toast(tr('已恢复记录'))
}
