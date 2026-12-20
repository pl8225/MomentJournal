import {start,browser} from '../885/browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const results=[];
try{
 const {page,run,wait,errors}=await start();
 await run(`window.original118=[scrollTo,scrollBy,Element.prototype.scrollIntoView];window.topSetter125=Object.getOwnPropertyDescriptor(Element.prototype,'scrollTop').set;window.signals125=[];
 window.fakeH118=visualViewport.height;
 Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>fakeH118});
 window.height118=h=>{fakeH118=h;visualViewport.dispatchEvent(new Event('resize'))};
 window.MJSecurityNative={editorIme125:async({active})=>signals125.push(active),safeInsets:async()=>({imeB_hits:3,imeB_out:0,imeB_in:1022,imeB_private:'private',ime:fakeH118<754,imeBottomPx:754-fakeH118,softInputMode:16,webHeightPx:Math.round(fakeH118*3.5),decorHeightPx:2640,webY:140,decorY:0,secret:'private-marker'})};
 mode885='standard';diagSet57(true);`);
 assert.equal(await run('return scrollTo===original118[0]'),true);
 await run("diagSet57(false);diagClear57();mode885='target';scopesOn885=new Set(['editor']);diagSet57(true)");
 for(const fmt of ['rich','markdown'])for(const sticky of [true,false])for(const bottom of [true,false]){
  const open=(fmt==='rich')===bottom;
  await run(`document.activeElement.blur();height118(${open?470:754});
  const e=state.entries[0];e.body=Array(45).fill('private-marker').join('\\n');e.mode=e.editorMode='${fmt}';
  Object.assign(state.settings,{editorLocateA2:'off',restorePos32:false,toolbarPosition:'${sticky?'sticky-smart':'above'}',defaultEditorMode:'${fmt}',animations:${bottom===sticky},motion62:true});
  applyTheme();openEntry(e.id)`);
  await wait(385);
  await run(`window.row118=app.querySelector('.journal-line[data-line="14"]');window.input118=row118.querySelector('textarea,[contenteditable=true]');
  original118[0].call(window,{top:scrollY+row118.getBoundingClientRect().top-${bottom?(open?385:615):225},behavior:'instant'})`);
  await wait(100);
  const before=await run(`const b=input118.getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+b.height/2,scroll:scrollY,n:sample885.details.data.length}`);
  await page.touchscreen.tap(before.x,before.y);
  assert.ok(await run('return row118.contains(document.activeElement)'));
  if(!open)for(const h of [630,525,470]){await run('height118('+h+')');await wait(29)}
  else await run('height118(445)');
  await wait(210);
  const rows=await run('return sample885.details.data.slice('+before.n+').filter(x=>x.name==="ime118"||x.name==="editor-locate117")');
  results.push({fmt,sticky,bottom,open,before,rows});
  fs.writeFileSync(process.argv[2],JSON.stringify(results));
  const writes=rows.filter(x=>['scrollTo','scrollBy','scrollIntoView','write'].includes(x.stage));
  console.log(fmt,sticky,bottom,open,'focus/quiet',rows[0]?.y,rows.findLast(x=>x.stage==='quiet')?.y,'app writes',writes.length);
  assert.ok(rows.some(x=>x.stage==='focus'&&x.off)&&rows.some(x=>x.stage==='insets-end'&&x.ime));
  const progress=rows.filter(x=>x.stage==='insets-sample');
  assert.ok(progress.length>0&&progress.length<=12&&progress.every(x=>x.webHeightPx&&x.decorHeightPx&&x.bridgeMs>=0));
  assert.ok(rows.some(x=>x.stage==='focus'&&typeof x.rowVisible==='boolean'));
  assert.ok(rows.some(x=>x.imeB_hits===3&&x.imeB_in===1022&&x.imeB_out===0));
  assert.equal(await run('return signals125.at(-1)'),true);
  assert.deepEqual(writes,[]);assert.equal(JSON.stringify(rows).includes('private'),false);
 }
 assert.ok(await run(`document.scrollingElement.scrollTop=scrollY;
  return sample885.details.data.some(x=>x.stage==='scrollTop')&&diagReport57().capabilities.editorWindow==='V125-IME-C'`));
 const probe=await run(`original118[0].call(window,0,scrollY+90);scrollBy(0,-1);scrollTo(0,scrollY);row118.scrollIntoView({block:'nearest'});
 return sample885.details.data.filter(x=>x.name==='ime118'&&x.stack)`);
 assert.equal(probe.length,3);
 assert.ok(probe.every(x=>x.stack.length&&x.stack.flat().every(Number.isFinite)));
 fs.writeFileSync(process.argv[2],JSON.stringify({results,explicitControl:probe}));
 assert.ok(await run(`diagSet57(false);return !stopIme118&&[scrollTo,scrollBy,Element.prototype.scrollIntoView].every((x,i)=>x===original118[i])`));
 assert.ok(await run('document.activeElement.blur();return signals125.at(-1)===false&&topSetter125===Object.getOwnPropertyDescriptor(Element.prototype,"scrollTop").set'));
 assert.deepEqual(errors,[]);
 console.log('PASS sanitized scroll sites, opt-in and teardown');
}finally{await browser.close()}