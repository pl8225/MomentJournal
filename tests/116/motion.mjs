import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,page,wait,errors}=await start();
 const result=await run(`
 Object.assign(state.settings,{motion62:true,animations:true,respectReducedMotion:true,pageAnim32:true,settingsMode56:'hybrid',settingsMotion56:true,setNav43:'cards'});
 applyTheme();go('calendar');
 const a=flights116.get(app).a;
 a.pause();a.currentTime=48;
 const last=motionSample116(app,'route116');
 go('home');
 const current=motionSample116(app,'route116');
 go('settings');
 const buttons=nav55.querySelectorAll('button');
 slideNav56(buttons[0],buttons[1]);
 const rail=navAnim56;rail.pause();rail.currentTime=70;
 const x=motionSample116(nav55,'topRail116').value.left;
 slideNav56(buttons[1],buttons[0]);
 const next=motionSample116(nav55,'topRail116').value.left;
 const keys=navAnim56.effect.getKeyframes();
 return {position:Math.abs(last.value.y-current.value.y),rail:Math.abs(x-next),
 unique:nav55.querySelectorAll('.nav-indicator56').length,composite:keys.every(k=>!('width' in k)&&!('left' in k)&&!!k.transform)}`);
 console.log(result);
 assert.ok(result.position<.01&&result.rail<.01&&result.unique===1&&result.composite);
 await wait(450);
 assert.equal(await run("return nav55.querySelectorAll('.nav-indicator56').length"),0);
 assert.ok(await run(`modal('a','test');if(!requestDismiss65())return false;
 const old=dismiss64.a;modal('b','replacement');const replacement=overlay.firstElementChild;
 requestDismiss65();old.dispatchEvent(new Event('finish'));
 return overlay.firstElementChild===replacement&&dismiss64?.back===replacement`));
 await wait(360);assert.ok(await run("return !dismiss64&&!overlay.firstElementChild"));
 await run("state.settings.menuStyle54='sheet';modal('sheet','<button class=menuitem>one</button>')");
 await wait(320);
 const grip=await page.locator('#overlay .sheet-grip57').boundingBox();
 assert.ok(grip,'sheet handle');
 const x=grip.x+grip.width/2,y=grip.y+grip.height/2;
 await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y+18,{steps:3});
 await page.mouse.up();await wait(36);
 const moving=await page.locator('#overlay .sheet-grip57').boundingBox();
 await page.mouse.move(x,moving.y+moving.height/2);await page.mouse.down();
 await page.mouse.move(x,y+12);await page.mouse.up();await wait(480);
 assert.ok(await run("const p=overlay.querySelector('.modal');return p&&!p.classList.contains('sheet-drag57')&&!p.style.transform&&!p.parentElement.inert"),'sheet retake');
 await run("closeModal()");
 await run(`go('calendar');Object.defineProperty(document,'hidden',{configurable:true,value:true});
 document.dispatchEvent(new Event('visibilitychange'))`);
 await wait(80);assert.ok(await run("return !effects116.size&&!flights116.has(app)"));
 await run("delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));go('home');openEntry(state.entries[0].id)");

 assert.ok(await run("return !app.querySelector('.editor-shell').getAnimations().some(a=>a.effect.getKeyframes().some(f=>f.transform&&f.transform!=='none'))"));
 await page.emulateMedia({reducedMotion:'reduce'});await wait(80);
 assert.ok(await run("go('calendar');return !motionEnabled62()&&!effects116.size"));
 await page.emulateMedia({reducedMotion:'no-preference'});
 await run("state.settings.animations=false;applyTheme();go('home')");
 assert.ok(await run("return !effects116.size&&view==='home'"));
 assert.deepEqual(errors,[]);console.log('PASS route/rail interruption, dismissal identity, editor shield and motion preferences');
}finally{await browser.close()}