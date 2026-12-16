import {start,browser} from './browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors}=await start();
 await run("state.settings.nav32='d';applyTheme();state.settings.hrCap41=true;state.settings.recentEnabled37=false;renderHome();diagSet57(true);hrSession19={start:Date.now(),points:[],entryId:state.entries[0].id};refreshCapsule41()");
 await wait(500);
 async function check(name,body){
 const ok=await run("const old=app.querySelector('.home56');"+body);
 assert.ok(ok,name);console.log('PASS',name);await wait(350);
 }
 await check('active session reuses shell with one live capsule',"go('calendar');go('home');return old.isConnected&&app.querySelectorAll('#activeHrCapsule41').length===1");
 await check('session changed invalidates shell',"go('calendar');hrSession19=null;go('home');return !old.isConnected");
 await check('read return and nav geometry',"openEntry(state.entries[0].id);returnFromCardB10();const a=app.querySelector('.nav .active').getBoundingClientRect(),p=app.querySelector('.nav-slide43').getBoundingClientRect();return old.isConnected&&Math.abs(a.width-p.width)<2&&Math.abs(a.x-p.x)<2");
 await check('edited row updates with durable barrier',"openEntry(state.entries[0].id);updateField('title','new title');returnFromCardB10();return old.isConnected&&!writePending58&&old.querySelector('#entries .entry').textContent.includes('new title')");
 await check('tags force full rebuild',"openEntry(state.entries[0].id);updateField('tags',['tt885']);returnFromCardB10();return !old.isConnected&&!!app.querySelector('[data-filter=\"tag:tt885\"]')");
 await check('resize invalidates editor shell',"openEntry(state.entries[0].id);window.dispatchEvent(new Event('resize'));returnFromCardB10();return !old.isConnected");
 await check('locale/geometry key invalidates shell',"go('calendar');state.settings.uiZoom=110;go('home');return !old.isConnected");
 assert.deepEqual(errors,[]);
}finally{await browser.close()}