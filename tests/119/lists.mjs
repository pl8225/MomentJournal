import assert from 'node:assert/strict';
import {start,browser} from '../885/browser.mjs';
try{
 const {run,wait,errors}=await start(process.argv[2]||'.');
 const stats=await run(`
 const seed=state.entries[0],t=Date.now();
 state.entries=Array.from({length:300},(_,i)=>({...structuredClone(seed),id:'e'+i,title:'Alpha'+i,date:i%2?'2024-02-29':'2024-03-01'}));
 state.trash=state.entries.map((e,i)=>({entry:{...e,id:'d'+i,title:'Beta'+i},deleted:t-i}));
 state.hrRecords=[...state.entries.map(e=>e.id),'d0','missing',''].map((entryId,i)=>({entryId,id:'h'+i,start:t-i*1000,end:t+i*1000,updated:t+i*1000,points:[]}));
 hrSession19=state.hrRecords[0];
 const records=state.hrRecords;
 const stats={};
 for(const open of [hrArchive19,trashDialog19]){
  open();
  const m=selectionModal87(),cards=m.querySelectorAll('[data-select-item87]');
  if(open===hrArchive19){
   const rows=m.querySelectorAll('.trash-row19');
   stats.heart=[rows.length,cards.length,records===state.hrRecords,
    m.querySelectorAll('.a3-backup-head>h3+details [data-act^="hrdelete19:"]').length,
    m.querySelectorAll('[data-act^="hrjump22:"]').length,
    !!m.querySelector('[data-id87="h0"],[data-act="hrdelete19:h0"]'),
    m.textContent.includes('Beta0'),cards[0].dataset.id87];
  }
  toggleModalSelection87(cards[0]);
  let scans=0;const query=m.querySelectorAll;
  m.querySelectorAll=function(s){if(s.includes('data-select-item87'))scans++;return query.call(this,s)};
  for(let i=1;i<81;i++)toggleModalSelection87(cards[i]);
  toggleModalSelection87(cards[1]);delete m.querySelectorAll;
  stats[open===hrArchive19?'hr':'trash']=[scans,m.querySelectorAll('[data-selected87=true]').length,m.querySelectorAll('.modal-select-check87[aria-pressed=true]').length];
  finishModalSelection87();if(m.querySelectorAll('[data-selected87=true]').length)throw Error('stale selection');
  closeModal();
 }
 state.settings.hrSort49='updated';state.entries[1].title='Renamed';hrArchive19();
 stats.sorted=[selectionModal87().querySelector('[data-id87]').dataset.id87,selectionModal87().textContent.includes('Renamed')];
 closeModal();go('calendar');month=new Date(2024,1,1);selectedDate='2024-02-29';renderCalendar();
 stats.calendar=[calendarEntries32().length,app.querySelector('[data-day="2024-02-29"] i')?.textContent,...Array.from(app.querySelectorAll('.stats b'),x=>x.textContent)];
 go('settings');go('home');stats.session=hrSession19===records[0];hrSession19=null;
 return stats`);
 console.log(stats);
 await wait(350);assert.deepEqual(errors,[]);
 assert.deepEqual(stats.heart,[303,302,true,302,300,false,true,'h1']);
 assert.deepEqual(stats.sorted,['h302',true]);assert.ok(stats.session);
 assert.deepEqual(stats.calendar,[150,'150','150','1','300']);
 for(const k of ['hr','trash'])assert.deepEqual(stats[k],[0,80,80]);
}finally{await browser.close()}
