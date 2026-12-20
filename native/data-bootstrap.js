/* Android only: synchronous native store; never silently fall back. */
const legacyStorage253=window.localStorage;
const db253=window.MJEncryptedStore253;
const fixedKeys260=['momentJournal.v1','momentJournal.transferSecurity.v1','momentJournal.auto32','momentJournal.recent35','mj18.ble','mj17.liveHR','momentJournal.backupOptions253','momentJournal.settingsPosition42','momentJournal.toolbar49','momentJournal.settingsQuick55','momentJournal.folds58','momentJournal.positions58','momentJournal.export22','momentJournal.beforeImport22'];
const allowed260=k=>fixedKeys260.includes(k)||/^momentJournal\.backupHistory25\.(auto|safe)\.\d+\.[a-f0-9]{12}$/.test(k);
function result253(method,...args){if(!db253||typeof db253[method]!=='function')throw Error('Native storage unavailable');const r=JSON.parse(db253[method](...args));if(r?.ok!==true)throw Error('Native storage operation failed');return r.value}
const MJStore253=(()=>{
  try{
    if(!window.MJAndroidNative||!window.MJDataNative)throw Error('Native bridge unavailable');
    const old={};for(let i=0;i<legacyStorage253.length;i++){const k=legacyStorage253.key(i);if(allowed260(k)){const v=legacyStorage253.getItem(k);if(v!==null)old[k]=v}}
    result253('initialize',JSON.stringify(old));
    const keys=()=>result253('listKeys');
    return {getItem:k=>result253('getItem',k),setItem:(k,v)=>result253('setItem',k,String(v)),removeItem:k=>result253('removeItem',k),keys,get length(){return keys().length},key:i=>keys()[i]??null};
  }catch(e){
    document.getElementById('app').innerHTML='<div style="padding:24px"><h2>无法读取本地数据库</h2><p>为保护记录，时记已停止启动。请勿卸载或清除应用数据。旧版数据没有被主动删除。</p><button id="retry253">重新尝试</button></div>';
    document.getElementById('retry253').onclick=()=>location.reload();throw e;
  }
})();

// Fence any old WebView save jobs before the first journal read.
const journalSession68=typeof db253?.beginJournalSession68==='function'?result253('beginJournalSession68'):null;
