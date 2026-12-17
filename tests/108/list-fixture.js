// Shared synthetic browser fixture. This is an invoked expression, not a function
// string whose execution depends on the Playwright language binding.
// No real records; every row is normalized by the production data schema.
(()=>{
 const t=Date.now(),count=300;
 state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',animations:false,glass41:true,glassRenderB9:'quality',glassBlur41:20,cardView:'normal',uiZoom:100,virtualMode100:'prefer',settingsMode56:'overview',rememberSettings42:true,restorePos32:false,defaultEditorMode:'rich',backup32:false,backupUnifiedA7:false,folderAutoA2:false,recentEnabled37:false,pinnedCollapsedTrial02:true},groups:['Other'],entries:Array.from({length:count},(_,i)=>({id:'cq108-'+i,title:'Synthetic '+i,body:'Synthetic text '.repeat(1+i%12),date:day(new Date(t-(i%4)*86400000)),group:'Other',tags:i%3===0?['synthetic']:[],pinned32:false,created:t-i*1000,updated:t-i*1000}))});
 const invalid=state.entries.filter(e=>!e.id||!Array.isArray(e.tags)||!Array.isArray(e.substances)||!Array.isArray(e.vitals)).length;
 if(state.entries.length!==count||invalid)throw Error('CQ108 fixture schema mismatch: '+state.entries.length+' records, '+invalid+' invalid');
 recent35=[];filter='all';groupFilter='all';groupMode=false;query='';scope44=null;calendarInfoB8=null;month=new Date();selectedDate=null;
 applyTheme();go('home');setVirtual98(true);window.scrollTo(0,0);
 return {count:state.entries.length,invalid};
})()
