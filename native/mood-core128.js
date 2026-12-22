// Mood data is stored in the journal payload only. Missing scores must not become zero.
function cleanMoods128(items,linked=false){
 const a=new Map();
 for(const r of Array.isArray(items)?items:[]){
  if(!r||typeof r.id!=='string'||!/^[\w-]{1,100}$/.test(r.id)||!/^\d{4}-\d\d-\d\d$/.test(r.date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.time))continue;
  const date=new Date(r.date+'T12:00:00Z');
  if(!Number.isFinite(+date)||date.toISOString().slice(0,10)!==r.date)continue;
  const score=Number.isFinite(r.score)&&r.score>=0&&r.score<=10?r.score:null;
  const list=xs=>Array.from(new Set((Array.isArray(xs)?xs:[]).filter(x=>typeof x==='string').map(x=>x.trim().slice(0,28)).filter(Boolean))).slice(0,16);
  const tags=list(r.tags),daily=!linked&&r.daily===true;
  if(score===null&&!tags.length)continue;
  const row={orphan:linked&&r.orphan===true&&r.line==null,id:r.id,date:r.date,time:r.time,score,tags,activities:list(r.activities),energy:String(r.energy||'').slice(0,16),note:String(r.note||'').slice(0,360),daily,line:linked&&Number.isInteger(r.line)&&r.line>=0?r.line:null,updated:Number.isFinite(r.updated)?r.updated:0};
  const key=daily?'daily:'+r.date:r.id;
  if(!a.has(key)||a.get(key).updated<=row.updated)a.set(key,row);
 }
 return Array.from(a.values());
}
function moodTools128(s){
 if(!s.toolOrder.includes('mood128'))s.toolOrder.splice(s.toolOrder.indexOf('addvital')+1,0,'mood128');
 return s.toolOrder;
}
function moodMode128(){return state.settings.calendarMood128===true}
function loadMoods128(base,raw,st){
 base.moods128=cleanMoods128(raw.moods128);
 const s=base.settings;
 s.calendarMood128=st.calendarMood128===true;
 s.moodStyle128=['stripe','heat','face'].includes(st.moodStyle128)?st.moodStyle128:'stripe';
 s.historyPosition128=['toolbar','hidden'].includes(st.historyPosition128)?st.historyPosition128:'top';
 s.homeMood128=st.homeMood128!==false;
 s.cardMood128=st.cardMood128===true;
 if(!Array.isArray(st.toolOrder)||!st.toolOrder.includes('mood128'))s.toolOrder=s.toolOrder.filter(k=>k!=='mood128');
 moodTools128(s);
 return base;
}

// Share the score bands and faces between chips and mood calendar. Null is not zero.
function moodGrade129(v){return v==null?-1:v<2.5?0:v<4.5?1:v<6?2:v<8?3:4}
function moodTone129(g){return "var(--mood-c"+(g<0?"X":g)+")"}
function moodFace129(g){
 const smiles=['M6.7 16Q12 9.8 17.3 16','M8 15.8Q12 12.7 16 15.8','M8.5 15h7','M7.5 14Q12 18.8 16.5 14','M7 13.5Q12 21.2 17 13.5'];
 let eyes=g===4?'<path d="M6.7 10q1.7-3.5 3.3 0m4 0q1.65-3.5 3.3 0"/>':'<circle cx="8.5" cy="9.5" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="9.5" r="1" fill="currentColor" stroke="none"/>';
 return '<circle cx="12" cy="12" r="10"/>'+(g<0?'<path d="M7 12h.1M12 12h.1M17 12h.1" stroke-width="2.7"/>':eyes+'<path d="'+smiles[g]+'"/>')
}
