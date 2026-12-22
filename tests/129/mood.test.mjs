import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const core=read('native/mood-core128.js'),ui=read('native/mood-128.js');
const ctx=vm.createContext({esc:x=>String(x).replace(/[&<>"]/g,y=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[y]))});
vm.runInContext(core,ctx);
// Only the actual unmodified-source rendering function under test; no DOM/native device claims.
vm.runInContext(ui.slice(ui.indexOf('function moodChips128('),ui.indexOf('const styleMood128')),ctx);
test('F01 shared score boundaries preserve zero and unscored as distinct categories',()=>{
 const scores=[null,0,2,2.5,3.5,4.5,6,8,10],grades=[-1,0,0,1,1,2,3,4,4];
 assert.deepEqual(scores.map(x=>ctx.moodGrade129(x)),grades);
 assert.equal(new Set([-1,0,1,2,3,4].map(g=>ctx.moodFace129(g))).size,6);
 assert.equal(ctx.moodTone129(-1),'var(--mood-cX)');
});
test('F01 actual chip function uses each individual score in editor and reader, without changing data',()=>{
 const entry={moods128:[{id:'zero',score:0,line:2,time:'10:15',tags:[],date:'2026-01-01',note:''},{id:'low',score:3.5,line:2,time:'10:16',tags:['难过'],date:'2026-01-01',note:''},{id:'none',score:null,line:2,time:'10:17',tags:['<感受>'],date:'2026-01-01',note:'<note>'},{id:'different',score:10,line:null,time:'10:18',tags:[],date:'2026-01-01',note:''}]};
 const before=JSON.stringify(entry);
 for(const reading of [false,true]){
  const h=ctx.moodChips128(entry,2,reading);
  for(const g of [0,1,-1]){assert.ok(h.includes(ctx.moodFace129(g)));assert.ok(h.includes(ctx.moodTone129(g)))}
  assert.ok(!h.includes(ctx.moodFace129(4)));assert.ok(h.includes('0 分'));assert.ok(h.includes('&lt;感受&gt;'));
  assert.ok(!h.includes('<感受>'));
  if(reading)assert.ok(h.includes('&lt;note&gt;'));
 }
 assert.equal(JSON.stringify(entry),before);
});
test('F02 common original header/calendar/stat layout scoped to mood branch; record branch stays original',()=>{
 assert.match(ui,/if\(!moodMode128\(\)\)\{\s*const r=baseCal128\.apply\(this,args\)/);
 assert.match(ui,/class="shell mcal128"[^\n]+header\('日期回顾'\)[^\n]+class="panel"/);
 assert.match(ui,/class="calendar'\+\(state\.settings\.compactCalendar58/);
 assert.match(ui,/Intl\.DateTimeFormat\(uiLocale\(\),\{weekday:'short'\}\)/);
 assert.match(ui,/class="stats">[^\n]+stat\(m\.days,[^\n]+stat\(m\.count,[^\n]+stat\(tidy\(m\.avg\)/);
 assert.match(ui,/'calcell '\+kind[^\n]+\?' today'[^\n]+\?' sel'/);
 assert.match(ui,/data-a="records" aria-pressed="false"/);
});
test('F03 mood content reserves configured nav height and bottom safe inset rather than fixed 106 px',()=>{
 assert.match(ui,/#app \.mcal128\{padding-bottom:max\(110px,calc\(var\(--navHeightA2,60px\)[^\n]+var\(--navOffsetA2,7px\)[^\n]+var\(--safeBottomA2,0px\)/);
 assert.doesNotMatch(ui,/#app \.mcal128\{padding-bottom:calc\(106px/);
});
test('F05b actual calendar draw separates independent/linked logs and daily summary; zero counted',()=>{
 const detail={innerHTML:''},inside={innerHTML:'',querySelector:s=>s==='#detail'?detail:null};
 const shadow={innerHTML:'',addEventListener(){},getElementById:id=>id==='inside'?inside:null};
 const host={attachShadow:()=>shadow};
 const panel={innerHTML:'',listeners:{},addEventListener(k,f){this.listeners[k]=f}};
 const top={addEventListener(){}};
 const m=(id,score,date='2026-12-22',daily=false)=>({id,score,date,daily,time:'10:00',tags:['平静'],activities:[],energy:'',note:''});
 const state={settings:{compactCalendar58:true,moodStyle128:'heat'},moods128:[m('ind',0),m('none',null),m('daily',8,'2026-12-22',true)],entries:[{title:'合成',moods128:[m('linked',4,'2026-12-23')]}]};
 const fctx=vm.createContext({state,app:{querySelector:s=>s==='#mcalpanel129'?panel:s==='.mcal128>.top'?top:null},document:{getElementById:()=>host,documentElement:{dataset:{theme:'light'}}},day:d=>d?d.toISOString().slice(0,10):'2026-12-23',selectedDate:'2026-12-22',month:new Date('2026-12-01T12:00:00Z'),tr:s=>s,uiLocale:()=> 'zh-CN',calendarIcon129:s=>'<svg></svg>'});
 vm.runInContext(core,fctx);
 vm.runInContext(ui.slice(ui.indexOf('function moodUI128(')),fctx);
 fctx.moodUI128('calendar');
 assert.match(panel.innerHTML,/class="calendar compact58"/);
 assert.match(panel.innerHTML,/<b>2<\/b><small>记录天数<\/small>/);
 assert.match(panel.innerHTML,/<b>3<\/b><small>本月心情<\/small>/);
 assert.match(panel.innerHTML,/<b>6<\/b><small>日均分<\/small>/);
 assert.match(detail.innerHTML,/2 次 · 当次均分 0/);
 assert.match(detail.innerHTML,/一天小结 · 平静 8 分/);
 panel.listeners.click({target:{closest:()=>({dataset:{a:'day',key:'2026-12-23'}})},stopPropagation(){}});
 assert.equal(fctx.selectedDate,'2026-12-23');
 assert.match(detail.innerHTML,/1 次 · 当次均分 4/);
 assert.match(detail.innerHTML,/《合成》/);
 // New mount after editing a linked log is sufficient to verify source-of-truth aggregation.
 state.entries[0].moods128[0].score=2; fctx.moodUI128('calendar');
 assert.match(panel.innerHTML,/<b>5<\/b><small>日均分<\/small>/);
 assert.match(detail.innerHTML,/1 次 · 当次均分 2/);
});
