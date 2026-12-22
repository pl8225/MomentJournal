/* Focus-switch and save through the actual editor. Synthetic data only. */
import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)(process.env.MJ_PLAYWRIGHT||'playwright-core');
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox','--disable-gpu']});
try{const page=await b.newPage({viewport:{width:360,height:754},isMobile:true,hasTouch:true});const run=c=>page.evaluate('(()=>{'+c+'})()'),settle=()=>run('return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');const t=p=>readFileSync(p,'utf8');
await page.setContent(t('www/index.html').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,''));await page.addScriptTag({content:t('tests/alpha3-browser.py').split("mock='''")[1].split("'''")[0]});await page.addScriptTag({content:t('www/js/app-alpha1.js')});await page.waitForTimeout(200);
await run("go('home');newDialog();state.settings.uiSize=20;state.settings.language='en';applyTheme();vitalDialog({id:'qa-modal-save',at:localNow(),line:0,hrLow:80,hrHigh:86,note:''});overlay.querySelector('details').open=true;");
const note=page.locator('#vNote'),save=page.locator('[data-act=savevital]');await note.focus();await page.setViewportSize({width:360,height:462});await settle();
const cdp=await page.context().newCDPSession(page);await cdp.send('Input.imeSetComposition',{text:'ceshi',selectionStart:5,selectionEnd:5});await cdp.send('Input.insertText',{text:'合成测试'});assert.equal(await note.inputValue(),'合成测试');
const temp=page.locator('#vTemp');await temp.focus();await temp.fill('37.1');await settle();
for(const f of [temp,save]){const accessible=await f.evaluate(e=>{const r=e.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2;return y>0&&y<462&&e.contains(document.elementFromPoint(x,y))});assert.ok(accessible,'focused field and save button must be hit-testable');}
await save.tap();await settle();const saved=await run("const x=current().vitals.find(x=>x.id==='qa-modal-save');return {note:x?.note,temp:Number(x?.temp),open:!!document.querySelector('#overlay .modal')}");
assert.deepEqual(saved,{note:'合成测试',temp:37.1,open:false});await page.setViewportSize({width:360,height:754});await settle();await run("vitalDialog(current().vitals.find(x=>x.id==='qa-modal-save'));overlay.querySelector('details').open=true");
assert.equal(await note.inputValue(),'合成测试');assert.equal(await temp.inputValue(),'37.1');
await note.focus();await page.setViewportSize({width:360,height:462});await settle();
await run("window.previousImeBack=document.querySelector('#overlay .modalback');usageDialog(null);");
const usage=page.locator('#usageName');await usage.focus();await settle();
assert.equal(await run("const currentBack=overlay.querySelector('.modalback');return !previousImeBack.isConnected&&!previousImeBack.hasAttribute('data-ime129')&&!previousImeBack.style.getPropertyValue('--ime-base129')&&currentBack.hasAttribute('data-ime129')"),true);
await page.setViewportSize({width:360,height:754});await settle();
assert.equal(await run("const active=overlay.querySelector('.modalback');return active.hasAttribute('data-ime129')||!!active.style.getPropertyValue('--ime-base129')"),false);
console.log('PASS reopen saved values, switch measurement -> usage with keyboard open; detached and active backdrop caps clean up.');
console.log('PASS English / large app font (20), synthetic Chinese composition, numeric focus switch, actual hit-tested save and form values.');
}finally{await b.close()}
