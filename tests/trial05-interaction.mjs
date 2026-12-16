// Run with the extracted baseline or generated www as the first argument.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {chromium} from '../output/browser/node_modules/playwright-core/index.mjs';
const dir=process.argv[2] || 'www';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try {
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:411,height:868}});
  const errors=[];
  page.on('pageerror',err=>errors.push(String(err)));
  await page.setContent(readFileSync(join(dir,'index.html'),'utf8').replace(/<meta[^>]*Content-Security-Policy[^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,''));
  await page.addScriptTag({content:readFileSync('tests/alpha3-browser.py','utf8').split("mock='''")[1].split("'''")[0]});
  await page.addScriptTag({path:join(dir,'js/app-alpha1.js')});
  const results=await page.evaluate(()=>{
    const date=day();
    state=sanitize({version:9,settings:{...state.settings,homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:30},entries:Array.from({length:55},(_,i)=>({
      id:'trial5-'+i,title:'Test <'+i+'>',date,updated:1600000000000,body:'**one**\nsecond\nthird',tags:['A&B'],group:'G',pinned32:i===0
    }))});
    go('home');
    const markup=[];
    for(const mode of ['grid','normal','large','compact']){
      state.settings.cardView=mode;
      for(const density of ['compact','detail']){
        state.settings.homeDensity56=density;
        for(const term of ['','one']){
          query=term;
          for(const dates of ['existing','compact']){
            state.settings.gridDatesTrial01=dates;
            const t=document.createElement('template');
            t.innerHTML=mode==='grid'?gridCardTrial01(state.entries[0]):card(state.entries[0]);
            markup.push(t.innerHTML);
          }
        }
      }
    }
    query='';
    function pointer(target,type,x){
      target.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,isPrimary:true,pointerId:12,pointerType:'touch',clientX:x,clientY:20}));
    }
    function click(target){target.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1}));}
    function swipe(a){pointer(a,'pointerdown',120);pointer(a,'pointermove',52);pointer(a,'pointerup',52);click(a);}
    function tap(b){pointer(b,'pointerdown',100);pointer(b,'pointerup',100);click(b);}
    const checks={};
    for(const route of ['home','calendar']){
      go(route);
      if(route==='calendar'){selectedDate=date;renderCalendar();}
      const cards=[...app.querySelectorAll('.entry[data-open]')];
      swipe(cards[0]);tap(cards[1]);
      checks[route]=multi32&&chosen32.has(cards[0].dataset.open)&&chosen32.has(cards[1].dataset.open)&&chosen32.size===2;
    }
    openEntry('trial5-1');
    const [a,b]=app.querySelectorAll('.journal-line');
    swipe(a);tap(b);checks.rowSecond=rowSelected34.has(0)&&rowSelected34.has(1);
    tap(a);checks.rowReverse=!rowSelected34.has(0)&&rowSelected34.has(1);
    clearRowSelect34();
    const fixture=Array.from({length:300},(_,i)=>i+' **Test** 中文').join('\n');
    updateField('body',fixture);
    preview=false;
    editor();
    const field=app.querySelector('.line-input');
    const initial=field.value;
    const format=richHtml28;
    let parses=0;
    const timings=[];
    richHtml28=function(line){parses++;return format(line)};
    try{
      for(let i=0;i<16;i++){
        field.value+='甲';
        const start=performance.now();
        field.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText',data:'甲'}));
        timings.push(performance.now()-start);
      }
    }finally{richHtml28=format}
    const edited=current().body;
    const count=app.querySelector('#chars').textContent;
    checks.edited=edited===fixture.replace(initial,initial+'甲'.repeat(16));
    historyApply(false);
    checks.undo=current().body===fixture.replace(initial,initial+'甲'.repeat(15));
    historyApply(true);
    checks.redo=current().body===edited&&app.querySelector('#chars').textContent===count;
    lastSnapshot32.at-=61000;
    updateField('title','edited');
    checks.version=current().versions32.some(v=>v.data.body==='**one**\nsecond\nthird');
    go('home');
    checks.persisted=JSON.parse(MJStore253.getItem('momentJournal.v1')).entries.find(e=>e.id==='trial5-1').body===edited;
    return {markup,checks,input:{timings,parses,count}};
  });
  const digest=createHash('sha256').update(JSON.stringify(results.markup)).digest('hex');
  console.log(JSON.stringify({digest,cases:results.markup.length,checks:results.checks,input:results.input,errors},null,2));
  if(errors.length||Object.values(results.checks).includes(false))process.exitCode=1;
} finally {await browser.close();}

