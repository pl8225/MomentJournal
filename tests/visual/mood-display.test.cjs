const {readFileSync}=require('node:fs'),path=require('node:path'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
const ROOT=process.env.MJ_BASE||path.resolve(__dirname,'../..');
const load=name=>readFileSync(path.join(ROOT,'native',name),'utf8');
const ui=load('mood-128.js'),core=load('mood-core128.js');
function surface(locale){
 const nodes=()=>{const detail={innerHTML:''},inside={innerHTML:'',querySelectorAll:()=>[],querySelector:k=>k==='#detail'?detail:null},shadow={innerHTML:'',getElementById:()=>inside,addEventListener(){}};
 return {detail,inside,host:{attachShadow:()=>shadow}}};
 const main=nodes(),sheet=nodes(),box={classList:{add(){}},querySelector:()=>({}),setAttribute(){}};
 sheet.host.closest=()=>box;
 const panel={innerHTML:'',listeners:{},addEventListener(k,f){this.listeners[k]=f}};
 const toggle=(a,extra={})=>panel.listeners.click({target:{closest:()=>({dataset:{a,...extra}})},stopPropagation(){}});
 const dict=new Map,locs=['zh-CN','en','zh-TW','ja'],words75=rows=>rows.forEach(a=>dict.set(a[0],a[locs.indexOf(locale)]));
 const ctx=vm.createContext({paths:{},words75,state:{settings:{moodStyle128:'heat'},entries:[],moods128:[]},overlay:{querySelector:()=>sheet.host},openModal32(){},document:{getElementById:()=>main.host,documentElement:{dataset:{theme:'dark'}}},app:{querySelector:s=>s==='#mcalpanel129'?panel:null},day:()=> '2026-12-23',selectedDate:'2026-12-23',month:new Date('2026-12-01T12:00:00Z'),tr:s=>dict.get(s)||s,uiLocale:()=>locale,calendarIcon129:()=>'<svg></svg>'});
 vm.runInContext(ui.slice(0,ui.indexOf('function calendarIcon129')),ctx);
 vm.runInContext(core,ctx);vm.runInContext(ui.slice(ui.indexOf('function moodUI128(')),ctx);ctx.moodUI128('calendar');
 return {panel,main,sheet,toggle};
}
module.exports={surface};
if(require.main===module)for(const [locale,empty,future,face] of [
 ['zh-CN','这一天还没有心情记录','这一天还没到','表情'],['zh-TW','這一天還沒有心情記錄','這一天還沒到','表情'],
 ['en','No moods logged for this day.','This day hasn’t arrived yet.','Faces'],['ja','この日の気分はまだ記録されていません','この日はまだ先です','表情']]){
 test(locale+' detail and date semantics',()=>{const s=surface(locale),d=new Date(2026,11,23,12),fmt=o=>new Intl.DateTimeFormat(locale,o).format(d);assert.ok(s.main.detail.innerHTML.includes(fmt({month:'long',day:'numeric'})+' <small>'+fmt({weekday:'long'})));assert.ok(s.main.detail.innerHTML.includes(empty));s.toggle('day',{key:'2026-12-25'});assert.ok(s.main.detail.innerHTML.includes(future));});
 test(locale+' mode picker status',()=>{const s=surface(locale);s.toggle('options');const h=s.sheet.inside.innerHTML;assert.ok(h.includes(face));assert.equal((h.match(/data-mode="[^"]+" aria-pressed="true"/g)||[]).length,1);assert.match(h,/data-mode="heat" aria-pressed="true"/);assert.match(h,/data-mode="face" aria-pressed="false"/);});
}
