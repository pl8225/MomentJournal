import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const f=new URL('../../native/trial07-b10.js',import.meta.url);
const capture=readFileSync(f,'utf8').split('\n').filter(s=>s.startsWith("window.addEventListener('keydown'")&&s.includes('requestDismiss65'));
assert.equal(capture.length,1);
const wrap=()=> {
  let calls=0, listener;
  runInNewContext(capture[0],{
    requestDismiss65(){calls++;return true;},
    window:{addEventListener(type,fn,useCapture){assert.equal(type,'keydown');assert.equal(useCapture,true);listener=fn;}},
  });
  return (input)=>{let prevented=false,stopped=false;listener({
    preventDefault(){prevented=true;},
    stopImmediatePropagation(){stopped=true;},
    ...input
  });return {calls,prevented,stopped};};
};
test('a composed Escape does not begin shared dismissal or interfere with the IME',()=>{
  for(const props of [{isComposing:true,keyCode:27},{isComposing:false,keyCode:229}])
    assert.deepEqual(wrap()({key:'Escape',...props}),{calls:0,prevented:false,stopped:false});
});
test('ordinary Escape still dismisses; other keys keep their behavior',()=>{
  assert.deepEqual(wrap()({key:'Escape',isComposing:false,keyCode:27}),{calls:1,prevented:true,stopped:true});
  assert.deepEqual(wrap()({key:'a',isComposing:false,keyCode:65}),{calls:0,prevented:false,stopped:false});
});
