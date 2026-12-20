import {browser,start} from './browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors,swipe}=await start();
 assert.equal(await run("return diagOn57||diagFloat57"),false);
 await run("mode885='deep';diagSet57(true)");await swipe();await wait(650);
 let r=await run('return diagReport57()');console.log(r.gestures[0],errors);
 assert.ok(r.gestures[0].commit&&r.gestures[0].returnRaf);
 assert.equal(r.gestures[0].animation,'finished');
 assert.ok(r.frames.length&&r.gestures[0].moves);assert.doesNotMatch(JSON.stringify(r),/private-|clientX|clientY/);
 assert.equal(await run("for(let i=0;i<6000;i++)diagPoint88('card-swipe-release');diagSet57(false);return diagReport57().buffers.events.dropped>=1904&&sample885.frame===0"),true);
 assert.equal(await run("diagClear57();return Object.values(diagReport57().buffers).every(b=>!b.kept&&!b.dropped)"),true);
 assert.deepEqual(errors,[]);console.log('PASS real CDP swipe, privacy sentinel, bounded overflow, stop and clear');
}finally{await browser.close()}