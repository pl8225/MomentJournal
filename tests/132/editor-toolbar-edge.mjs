import assert from 'node:assert/strict';
import {readFileSync,statSync,existsSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const repo=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const work=resolve(process.env.MJ_WORK||repo);
const apkArgs=process.argv.slice(2);
const source=apkArgs.find(a=>!a.startsWith('--'))||(existsSync(join(work,'www','index.html'))&&!apkArgs.includes('--baseline')?join(work,'www'):null);
if(!source)throw Error('Provide an APK path or run npm run prepare:web before testing.');
const root=resolve(source);
const baseline=apkArgs.includes('--baseline'), quick=apkArgs.includes('--quick'), spot=apkArgs.includes('--spot'), hot=apkArgs.includes('--hot'), stress=apkArgs.includes('--stress');
const read=(name)=>{
 if(statSync(root).isDirectory())return readFileSync(join(root,name),'utf8');
 const result=spawnSync('tar.exe',['-xOf',root,'assets/public/'+name],{encoding:'utf8',maxBuffer:16*1024*1024});
 if(result.status!==0)throw Error(result.stderr||'APK extraction failed');
 return result.stdout;
};
const html=read('index.html'), app=read('js/app-alpha1.js');
const mock=readFileSync(join(work,'tests','alpha3-browser.py'),'utf8').split("mock='''")[1].split("'''")[0]+
 '\nconst setItemTest132=MJEncryptedStore253.setItem; window.mjTestFail=false; MJEncryptedStore253.setItem=(k,v)=>{if(window.mjTestFail&&k==="momentJournal.v1")return JSON.stringify({ok:false});return setItemTest132(k,v)};';
const {chromium}=createRequire(join(work,'package.json'))('playwright-core');
const edge=process.env.CHROMIUM_PATH||'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const browser=await chromium.launch({executablePath:edge,headless:true,args:['--disable-background-networking','--no-first-run']});
const report=[];
const failures=[];
const snap=async page=>page.evaluate(()=>{
 const h=document.querySelector('.editor-shell>.editbar'),s=h.querySelector('#saved'),d=document.querySelector('.dock46'),t=document.querySelector('.v12-toolbar'),m=h.querySelector('[data-act="more"]'),f=h.querySelector('.find-trigger75'),j=h.querySelector('.matches75'),hr=h.querySelector('.live-hr'),b=h.querySelector('[data-act="back"]');
 const r=e=>{if(!e)return null;const a=e.getBoundingClientRect();return [a.left,a.top,a.width,a.height].map(x=>+x.toFixed(2))};
 const support=[b,...h.querySelectorAll('.undo128 .iconbtn'),hr,h.querySelector('[data-act="fav"]'),f,m].filter(Boolean);
 const rail=h.querySelector('.editor-actions132'); const touch=support.map(e=>{const rect=e.getBoundingClientRect(),clip=rail&&rail.contains(e)?rail.getBoundingClientRect():h.getBoundingClientRect(),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2,hit=document.elementFromPoint(cx,cy);return {id:e.dataset.act||e.classList.contains('live-hr')&&'heart'||e.classList.contains('find-trigger75')&&'search'||e.className,w:+rect.width.toFixed(2),h:+rect.height.toFixed(2),hit:!!hit&&(hit===e||e.contains(hit)),unclipped:rect.left>=clip.left-1&&rect.right<=clip.right+1,inView:rect.left>=-1&&rect.right<=innerWidth+1&&rect.top>=-1&&rect.bottom<=innerHeight+1};});
 return {h:r(h),d:r(d),t:r(t),m:r(m),f:r(f),j:r(j),hr:r(hr),b:r(b),s:r(s),save:s.textContent,aria:f.getAttribute('aria-expanded'),focus:document.activeElement.matches('.line-input,.rich-edit28')?'body':document.activeElement.matches('.matches75 input')?'search':'other',dock:getComputedStyle(document.querySelector('.editor-shell')).getPropertyValue('--dock-top46').trim(),overflow:h.scrollWidth-h.clientWidth,right:Math.max(...support.map(x=>x.getBoundingClientRect().right))-h.getBoundingClientRect().right,rowCenters:support.map(x=>{const a=x.getBoundingClientRect();return +(a.top+a.height/2).toFixed(2)}),touch,railOverflow:rail?rail.scrollWidth-rail.clientWidth:0,railLeft:rail?.scrollLeft??0,scroll:window.scrollY,vv:[innerWidth,innerHeight,Math.round(visualViewport.height)]};
});
const swipeRail=async(page,cdp,direction)=>{
 const b=await page.locator('.editor-actions132').boundingBox(); if(!b)throw Error('no scroll rail');
 const from=direction==='left'?.75:.25,to=1-from, f=(step,i)=>cdp.send('Input.dispatchTouchEvent',{type:step,touchPoints:i===null?[]:[{x:b.x+b.width*(from+(to-from)*i/8),y:b.y+b.height/2,id:1}]});
 await f('touchStart',0); for(let i=1;i<=8;i++){await f('touchMove',i);await page.waitForTimeout(12)} await f('touchEnd',null); await page.waitForTimeout(170);
};
const waitFrames=page=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const geometryStable=(a,b)=>Math.abs(a.h[3]-b.h[3])<=1&&a.dock===b.dock&&Math.abs((a.m[1]-a.h[1])-(b.m[1]-b.h[1]))<=1;
const stable=(a,b)=>geometryStable(a,b)&&(Math.abs(a.t[1]-b.t[1])<=1&&Math.abs(a.h[1]-b.h[1])<=1||Math.abs((a.t[1]-a.h[1])-(b.t[1]-b.h[1]))<=1&&Math.abs((b.h[1]-a.h[1])+(b.scroll-a.scroll))<=1);
const oneRow=x=>Math.max(...x.rowCenters)-Math.min(...x.rowCenters)<=2&&x.right<=1&&x.overflow<=1;
const fitSearch=x=>x.j&&x.j[2]>0&&x.j[1]>Math.max(...x.rowCenters)&&x.j[0]>=x.h[0]-1&&x.j[0]+x.j[2]<=x.h[0]+x.h[2]+1&&oneRow(x);
const mins=x=>({h:x.h[3],toolbar:x.t[1],more:x.m[1],hr:x.hr[2],dock:x.dock,overflow:x.overflow,right:+x.right.toFixed(2),row:oneRow(x),save:x.save,focus:x.focus,scroll:x.scroll,railOverflow:x.railOverflow,railLeft:x.railLeft});
const matrix=quick?[[360,100,'rich']]:spot?[[360,100,'rich'],[320,120,'markdown']]:hot?[[320,100,'rich'],[320,120,'markdown'],[360,100,'rich']]:stress?[[320,140,'rich'],[320,140,'markdown']]:[...([320,360,412].flatMap(w=>[100,120].flatMap(z=>['rich','markdown'].map(m=>[w,z,m])))),[320,140,'rich'],[320,140,'markdown']];
try{
 for(const [width,zoom,mode] of matrix){
  const page=await browser.newPage({viewport:{width,height:790},deviceScaleFactor:3,isMobile:true,hasTouch:true,locale:'zh-CN',reducedMotion:'reduce'});
  let stage='boot';const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  const run=code=>page.evaluate('(()=>{'+code+'})()');
  try{
   await page.route('**/*',r=>r.abort());
   await page.setContent(html.replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,''));
   await page.addScriptTag({content:mock});
   await page.addScriptTag({content:app});
   await run("state.settings.animations=false;state.settings.motion62=false;state.settings.uiZoom="+zoom+";state.settings.toolbarPosition='sticky-top';state.settings.historyPosition128='top';state.settings.defaultEditorMode='"+mode+"';applyTheme();go('home');create();showLive17=true;ble17.status='已连接';ble17.value=98;ble17.at=Date.now();bleRefresh();");
   stage='editor';const editor=page.locator('.line-editor :is(.rich-edit28,.line-input)').first();
   await editor.focus();
   await waitFrames(page);
   stage='idle';const idle=await snap(page);
   await page.keyboard.insertText('测试');
   await waitFrames(page);
   stage='pending';const pending=await snap(page);
   await page.waitForFunction(()=>document.getElementById('saved').textContent==='已保存',{},{timeout:3000});
   await waitFrames(page);
   stage='saved';const saved=await snap(page);
   stage='cdp';const cdp=await page.context().newCDPSession(page);
   await cdp.send('Input.imeSetComposition',{text:'ni',selectionStart:2,selectionEnd:2});
   stage='composition';const composition=await snap(page);
   await cdp.send('Input.insertText',{text:'你'});
   stage='committed';const committed=await snap(page);
   const textCommit=await editor.evaluate(e=>e.value??e.textContent);
   await page.keyboard.press('Backspace');
   const textDelete=await editor.evaluate(e=>e.value??e.textContent);
   await page.waitForFunction(()=>document.getElementById('saved').textContent==='已保存',{},{timeout:3000});
   await page.evaluate(()=>{ble17.value=104;ble17.at=Date.now();bleRefresh();window.mjTestFail=true});
   await waitFrames(page);
   stage='hr2';const hr2=await snap(page);
   await page.keyboard.insertText('失败验证');
   await page.waitForFunction(()=>document.getElementById('saved').textContent==='保存失败',{},{timeout:3000});
   await waitFrames(page);
   stage='failed';const failed=await snap(page);
   const failVisible=await page.evaluate(()=>{
    const s=document.getElementById('saved'),b=s.getBoundingClientRect(),c=getComputedStyle(s);
    return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>0&&b.width>0&&b.height>0&&b.left>=-1&&b.right<=innerWidth+1&&b.top>=-1&&b.bottom<=visualViewport.height+1;
   });
   await run('window.mjTestFail=false;flushWrite58()');
   await waitFrames(page);
   stage='recovered';const recovered=await snap(page);
   let railReach=null; if(zoom===140&&recovered.railOverflow>1){
    await swipeRail(page,cdp,'left');const right=await snap(page);
    await swipeRail(page,cdp,'right');const left=await snap(page);
    await swipeRail(page,cdp,'left');
    const btn=(x,id)=>x.touch.find(t=>t.id===id);
    railReach={ok:right.railLeft>recovered.railLeft&&left.railLeft<=recovered.railLeft+1&&btn(right,'search').hit&&btn(right,'search').unclipped&&btn(left,'undo').hit&&btn(left,'undo').unclipped&&[right,left].every(x=>['back','more'].every(id=>btn(x,id).hit&&btn(x,id).unclipped)&&geometryStable(recovered,x)),right:mins(right),left:mins(left)};
   }
   const trigger=page.locator('.find-trigger75');
   const collapsed=await trigger.getAttribute('aria-expanded');
   await trigger.tap();
   await waitFrames(page);
   stage='open';const open=await snap(page);
   const search=page.locator('.matches75 input');
   await search.fill('测试');
   await trigger.tap();
   await waitFrames(page);
   stage='close';const close=await snap(page);
   const unchangedFocus=[idle,pending,saved,composition,committed,hr2,failed,recovered].every(x=>x.focus==='body');
   const tracked=[idle,pending,saved,composition,committed,hr2,failed,recovered];
   const checks={
    status:pending.save==='保存中…'&&saved.save==='已保存'&&failed.save==='保存失败'&&recovered.save==='已保存',
    failVisible, focus:unchangedFocus, imeCommitDelete:textCommit.includes('你')&&!textDelete.includes('你'), noErrors:errors.length===0,
    search:collapsed==='false'&&open.aria==='true'&&open.focus==='search'&&fitSearch(open)&&close.aria==='false'&&!close.j&&geometryStable(recovered,close),
    oneRow:[...tracked,close].every(oneRow), touchTargets:[...tracked,open,close].every(x=>x.touch.length===7&&x.touch.every(t=>t.w>=31.9&&t.h>=(t.id==='heart'?30:31.9)&&(railReach&&['undo','redo','heart','fav','search'].includes(t.id)?true:t.hit&&t.inView&&t.unclipped)))&&(!railReach||railReach.ok), stable:tracked.every(x=>stable(idle,x))
   };
   report.push({width,zoom,mode,checks,idle:mins(idle),pending:mins(pending),saved:mins(saved),composition:mins(composition),hr104:mins(hr2),failed:mins(failed),findOpen:mins(open),findClose:mins(close),railReach,touch:{idle:idle.touch,pending:pending.touch,failed:failed.touch,findOpen:open.touch,findClose:close.touch},errors});
   for(const [name,ok] of Object.entries(checks))if(!ok)failures.push({width,zoom,mode,name});
  }catch(e){failures.push({width,zoom,mode,name:'harness',stage,error:String(e),errors});report.push({width,zoom,mode,error:String(e),errors})}
  finally{await page.close()}
 }
 const sawPendingWrap=report.some(v=>v.pending&&v.pending.h>v.idle.h+2&&v.pending.more>v.idle.more+2&&v.pending.toolbar>v.idle.toolbar+2);
 console.log(JSON.stringify({browser:browser.version(),source:root,version:app.match(/const MJ_BUILD_CODE=(\d+)/)?.[1],assetSha256:createHash('sha256').update(app).digest('hex'),suite:baseline?'negative-control':'candidate',matrix:report.length,sawPendingWrap,failures,results:report},null,2));
 if(baseline){assert.equal(sawPendingWrap,true,'Expected V131 to show pending-save wrap and toolbar shift');assert.equal(failures.some(f=>f.name==='harness'),false,'Harness failure')}
 else assert.deepEqual(failures,[]);
}finally{await browser.close()}
