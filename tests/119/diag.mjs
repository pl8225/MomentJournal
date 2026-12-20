import {start,browser} from '../885/browser.mjs';
try{const {run,wait}=await start(process.argv[2]||'.');
await run("state.settings.defaultEditorMode='markdown';state.entries[0].body=Array(1000).fill('abc').join('\\n');openEntry(state.entries[0].id)");
await wait(700);
console.log(await run(`const results=[],b=app.querySelector('.line-input'),flush=()=>app.offsetHeight;
 function sample(name,f){let t=performance.now();f();let start=performance.now();flush();results.push([name,Math.round(start-t),Math.round(performance.now()-start)])}
 sample('init',flush);sample('focus',()=>b.focus({preventScroll:true}));sample('set',()=>b.value='xyz');sample('selection',()=>b.setSelectionRange(0,0));sample('mark',()=>markLine(0,0,0));sample('replace',()=>replaceLine(0,b.value,0));sample('resize',()=>resizeLine(b));
 sample('input',()=>document.execCommand('insertText',false,'Z'));sample('input2',()=>document.execCommand('insertText',false,'Z'));
 sample('scroll',()=>scrollTo(0,1200));sample('sync',()=>syncDock46Now());sample('scroll2',()=>scrollTo(0,1300));sample('sync2',()=>syncDock46Now());
 sample('saved',()=>document.querySelector('#saved').textContent='x');sample('chars',()=>document.querySelector('#chars').textContent='abc');
 for(const id of ['saved','chars']){const el=document.getElementById(id);
sample(id+' node',()=>el.firstChild.data='123');sample(id+' same',()=>el.firstChild.data='123');sample(id+' same-text',()=>el.textContent='123');sample(id+' node2',()=>el.firstChild.data='yes')}
sample('append',()=>app.append(document.createElement('span')));sample('disabled',()=>app.querySelector('.tool').disabled=true);sample('blur',()=>b.blur());return results`))
}finally{await browser.close()}