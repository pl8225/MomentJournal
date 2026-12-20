import {start,browser} from '../885/browser.mjs';
try{
 const {run,wait,errors}=await start(process.argv[2]||'.');
 console.log(await run(`Object.assign(state.settings,{ctxNoteA3:'pill',ctxNoteFilled123:'dot',ctxNoteHeightA6:26,ctxNoteFontA6:12,ctxNoteIconA6:15});
 state.entries[0].symptom32='synthetic';state.entries[0].context={food:'A',place:'B'};applyTheme();openEntry(state.entries[0].id);
 return [state.settings.ctxNoteA3,typeof ND260,typeof updateCheck122]`));
 await wait(450);
 console.log(await run(`const b=app.querySelector('.symptom-btn32');return [b.outerHTML.slice(-300),...[...b.parentElement.children,...b.children].map(n=>{
 const s=getComputedStyle(n),r=n.getBoundingClientRect();return [n.getAttribute('class'),s.display,s.flex,s.width,s.minWidth,s.height,s.fontSize,s.overflow,Math.round(r.x),Math.round(r.y)]}),getComputedStyle(b).getPropertyValue('--ctxNoteHeightA6')]`));
 console.log(await run(`return [...document.styleSheets].flatMap(s=>[...s.cssRules]).filter(q=>q.selectorText&&app.querySelector('.note-dot123').matches(q.selectorText)&&q.style.width).map(q=>[q.selectorText.slice(-110),q.style.width]).slice(-10)`))
 console.log(errors)
}finally{await browser.close()}
