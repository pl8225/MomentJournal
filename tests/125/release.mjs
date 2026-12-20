import {browser,start} from '../885/browser.mjs';
import assert from 'node:assert/strict';
const dir=process.argv[2];
try{
 const {page,run,wait,errors}=await start();
 const requests=[];await page.route('**/*',r=>{requests.push(r.request().resourceType());return r.abort()});
 await run(`window.result125={newer:true,current:'1.27.1',latest:'v1.28.0',url:'https://github.com/pl8225/MomentJournal/releases/tag/v1.28.0'};
 window.opened125=[];ND260.openExternal=async a=>opened125.push(a.url);ND260.updatePrefs122=async a=>{if(a.ignore)opened125.push(a.ignore);return {enabled:true}};ND260.checkRelease122=async()=>result125;updateStarted122=true;go('settings')`);
 const bad='<!doctype html><html><body><!--StartFragment--><h1><span>Release</span></h1><p>Text &amp; **bold**</p><script>window.injected=true</script><style>body{display:none}</style><svg onload="window.injected=true"><title>BAD</title></svg><img src="https://invalid.example/x"><iframe src="https://invalid.example"></iframe><object>BAD</object><a href="javascript:void(0)">plain</a><math>BAD</math>\n- List\n&lt;img src=x&gt;\n</body></html>';
 for(const [width,lang,zoom,glass] of [[360,'zh-CN',100,true],[320,'zh-TW',120,false],[360,'en',110,true],[320,'ja',120,true]]){
  await page.setViewportSize({width,height:730});
  await run(`Object.assign(state.settings,{language:'${lang}',uiZoom:${zoom},glass41:${glass}});applyTheme();result125.body=${JSON.stringify(bad+'\n'+('## Heading\n- Long text '.repeat(42)))};return updateCheck122(true)`);await wait(400);
  const data=await run(`const host=document.querySelector('.release125'),body=host.querySelector('.update-body122'),b=[...host.querySelectorAll('button')];
   return [body.textContent.slice(0,70),body.querySelectorAll('h4,strong,li').length,!!body.querySelector('img,iframe,svg,script,a,style,math,object'),!!window.injected,body.scrollHeight>body.clientHeight,host.scrollWidth-host.clientWidth,b.map(x=>[Math.round(x.getBoundingClientRect().bottom),x.scrollWidth-x.clientWidth]),innerHeight]`);
  console.log(width,lang,data);
  assert.match(data[0],/Release.*Text & bold/s);assert.doesNotMatch(data[0],/BAD|StartFragment/);
  assert.ok(data[1]>=3&&!data[2]&&!data[3]&&data[4]&&data[5]<=1);
  assert.ok(data[6].every(([y,d])=>y<=data[7]&&d<=1));
  if(dir&&lang==='zh-CN')await page.screenshot({path:dir+'/update.png'});
  await page.locator('[data-act=update'+({'zh-CN':'Download','zh-TW':'Ignore',en:'Later',ja:'Later'})[lang]+'122]').click();await wait(340)
 }
 assert.deepEqual(await run("return opened125"),['https://github.com/pl8225/MomentJournal/releases/tag/v1.28.0','v1.28.0']);
 assert.ok(await run(`const t=document.createElement('div');releaseNotes125(t,'');const fallback=t.textContent;releaseNotes125(t,'x'.repeat(20000));return fallback.length>0&&t.textContent.length<12100&&['http://github.com/pl8225/MomentJournal/releases/tag/v1.28.0',result125.url+'/../test',result125.url+'?a'].every(url=>!validRelease125({...result125,url}))`));
 for(const msg of ['HTTP 404','HTTP 429','timeout','DNS','Invalid release']){
  const r=await run(`ND260.checkRelease122=async()=>{throw Error('${msg}')};return updateCheck122(true).then(()=>[updateStatus122,updateError123])`);assert.ok(r[0]===6&&r[1])
 }
 assert.equal(await run(`ND260.checkRelease122=async()=>result125;const p=updateCheck122(true);releaseGeneration125++;return p.then(()=>!!overlay.querySelector('.release125'))`),false);
 assert.deepEqual(requests,[]);assert.deepEqual(errors,[]);console.log('PASS safe release rendering, invalid URLs, stale requests, explicit user actions and error feedback');
}finally{await browser.close()}
