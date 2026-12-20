import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../native/web-final.html', import.meta.url), 'utf8');

function section(start, end) {
  const first = source.indexOf(start);
  const last = source.indexOf(end, first);
  assert.ok(first >= 0 && last > first);
  return source.slice(first, last);
}

const selection = [
  section('function calendarEntries32(', 'function renderCalendar('),
  section('function recordSelectionView57(', '// A native checkbox'),
  section('let recordSelectionFromSwipe57=', 'let calendarScope57='),
].join('\n');

function selectionTest(assertions) {
  const entries = [
    { id: 'one', date: '2097-11-10' }, { id: 'two', date: '2097-11-10' },
    { id: 'hidden-date', date: '2097-11-11' }, { id: 'hidden-month', date: '2097-12-01' },
  ];
  const context = {
    assert, state: { entries }, view: 'calendar', month: new Date('2097-11-01T00:00:00Z'),
    selectedDate: '2097-11-10', day: date => date.toISOString().slice(0, 10),
    multi32: true, chosen32: new Set(), overlay: { querySelector: () => null },
    paintRecordSelection57: () => {}, visibleEntries: () => [entries[0]],
    recordCards57: '.entry[data-open]', CSS: { escape: id => id },
    app: { querySelector: selector => selector.includes('data-open="one"') ? {} : null },
  };
  runInNewContext(selection + '\n(' + assertions.toString() + ')()', context);
}

test('calendar all/none uses the selected day and supports the month view', () => {
  selectionTest(() => {
    toggleAllRecords32();
    assert.equal([...chosen32].join(), 'one,two');
    toggleAllRecords32();
    assert.equal(chosen32.size, 0);
    selectedDate = null;
    toggleAllRecords32();
    assert.equal([...chosen32].join(), 'one,two,hidden-date');
  });
});

test('calendar actions exclude stale selections outside the date or month', () => {
  selectionTest(() => {
    chosen32 = new Set(['one','hidden-date','hidden-month','missing']);
    const ids = () => chosenEntries32().map(entry => entry.id).join();
    assert.equal(ids(), 'one');
    selectedDate = null;
    assert.equal(ids(), 'one,hidden-date');
    month = new Date('2097-12-01T00:00:00Z');
    assert.equal(ids(), 'hidden-month');
    multi32 = false;
    assert.equal(ids(), '');
    multi32 = true;
    view = 'settings';
    assert.equal(ids(), '');
  });
});

test('home all/none continues to follow its active filter', () => {
  selectionTest(() => {
    view = 'home';
    toggleAllRecords32();
    assert.equal([...chosen32].join(), 'one');
    toggleAllRecords32();
    assert.equal(chosen32.size, 0);
  });
});

const nearest = runInNewContext(
  section('function nearestFloatingPosition20(', 'function layoutFloatingControls20(') + '\nnearestFloatingPosition20',
);
const viewport = {left: 0, right: 200, top: 0, bottom: 200};
const button = {width: 40, height: 40};

test('floating controls return to the preferred position when obstacles go away', () => {
  const preferred = {x: 150, y: 150};
  const nav = {left: 0, right: 200, top: 174, bottom: 200};
  const menu = {left: 145, right: 200, top: 118, bottom: 160};
  const adjusted = nearest(preferred, viewport, button, [nav, menu]);
  assert.ok(adjusted);
  assert.ok(adjusted.y + button.height <= nav.top - 5);
  assert.ok(adjusted.x + button.width <= menu.left - 5 || adjusted.y + button.height <= menu.top - 5);
  const restored = nearest(preferred, viewport, button, []);
  assert.equal(restored.x, preferred.x);
  assert.equal(restored.y, preferred.y);
});

test('floating controls can temporarily yield when no target fits', () => {
  assert.equal(nearest({x: 150, y: 150}, viewport, button, [viewport]), null);
  assert.equal(nearest({x: 0, y: 0}, {left: 0, right: 20, top: 0, bottom: 40}, button, []), null);
});

test('only swipe-initiated selection exits when removing the last record', () => {
  selectionTest(() => {
    exitRecordSelection57();
    toggleRecord57('one', {swipe:true});
    assert.equal(multi32, true);
    toggleRecord57('one', {checked:false});
    assert.equal(multi32, false);
    toggleRecord57('one', {swipe:true});
    toggleRecord57('one', {swipe:true});
    assert.equal(multi32, false);
    enterRecordSelection57(false);
    toggleRecord57('one', {checked:true});
    toggleRecord57('one', {checked:false});
    assert.equal(multi32, true);
    assert.equal(chosen32.size, 0);
  });
});

test('floating anchors include the visual viewport offsets and fixed navigation', () => {
  const bounds = runInNewContext(
    section('function floatingBounds20(', 'function floatingTopVisible20(') + '\nfloatingBounds20',
    {insetA2:{top:20,bottom:14}},
  );
  const el={id:'',getBoundingClientRect:()=>({width:54,height:54})};
  const b=bounds(el,{left:15,top:31,right:375,bottom:640,z:1},570);
  assert.equal(b.minX,27);
  assert.equal(b.minY,59);
  assert.equal(b.maxX,309);
  assert.equal(b.maxY,504);
});

test('the sticky cut uses the shared control edge at fractional zoom', () => {
  const node={classList:{contains:()=>false},toggleAttribute(name,on){this[name]=on},getBoundingClientRect:()=>({top:40})};
  const context={state:{settings:{uiZoom:140}},Node:{DOCUMENT_POSITION_FOLLOWING:4},
    getComputedStyle:el=>el===shell?{transform}:{position:'sticky',top:'48.57142857px'},
    DOMMatrixReadOnly: class {constructor(value){assert.equal(value,'matrix(1, 0, 0, 1, 0, 5)');this.m42=5}},
    setVar52(el,name,value){if(name==='--header-cut52')el.cut=value;else el[name]=value}};
  const clip=runInNewContext(section('function clipUnderHeader52(', 'const theme52base=')+'\nclipUnderHeader52',context);
  const header={getBoundingClientRect:()=>({bottom:60})};
  let dockTop=72,dockBottom=120.25,transform='none';
  const dock={getBoundingClientRect:()=>({top:dockTop,bottom:dockBottom}),compareDocumentPosition:()=>4};
  const shell={querySelectorAll:()=>[node]};
  clip(shell,header,dock,node,null);
  assert.equal(node.cut,'14.286px');
  assert.equal(node['data-fade21'],false);
  dockTop=68;
  clip(shell,header,dock,node,null);
  assert.equal(node['data-header-cut52'],true);
  assert.equal(node['data-fade21'],true);
  assert.equal(node.cut,'57.321px');
  clip(shell,header,dock,node,124);
  assert.equal(node.cut,'60.000px');
  transform='matrix(1, 0, 0, 1, 0, 5)';
  dockTop=75;
  dockBottom=127.25;
  clip(shell,header,dock,node,null);
  assert.equal(node.cut,'62.321px');
  assert.equal(node['--fade-alpha22'],'1.000');
  clip(shell,header,dock,node,47);
  assert.equal(node['--fade-alpha22'],'0.357');
  node.classList.contains=cls=>cls==='dragging35';
  clip(shell,header,dock,node,null);
  assert.equal(node['data-fade21'],false);
  assert.equal(node.cut,'62.321px');
});


test('editor back consumes row selection before leaving the record', () => {
  let count=0;
  const env={view:'editor',rowMode34:true,clearRowSelect34(){count++;env.rowMode34=false}};
  const back=runInNewContext(section('function dismissEditorRowSelection34(', 'function toggleRow34(')+'\ndismissEditorRowSelection34',env);
  assert.equal(back(),true);
  assert.equal(back(),false);
  env.rowMode34=true;
  env.view='home';
  assert.equal(back(),false);
  assert.equal(count,1);
});

test('settings back moves to the visible parent and restores classic scroll', () => {
  const calls=[];
  const env={view:'settings',returnSearch75:null,sh55:{},detail55:'theme',overviewRoot56:false,settingsAnchor:'appearance',
    state:{settings:{settingsMode56:'classic'}},settingsPositions56:new Map([['classic-parent',190]]),
    openSettings55:(...args)=>calls.push(args),rootSettings56:()=>calls.push('root'),
    window:{scrollTo:opts=>calls.push(opts.top)},captureSettings42:()=>calls.push('capture')};
  const back=runInNewContext(section('function returnSettingsLevel55(', 'function rootSettings56(')+'\nreturnSettingsLevel55',env);
  assert.equal(back(),true);
  assert.deepEqual(calls,[['appearance',''],190,'capture']);
  env.state.settings.settingsMode56='overview';
  env.detail55='';
  assert.equal(back(),true);
  assert.equal(calls.at(-1),'root');
  env.overviewRoot56=true;
  assert.equal(back(),false);
});


test('FAB lets a fast touch move scroll and arms only a maintained press', () => {
  const handlers=new Map();
  const classes=new Set();
  const fab={hidden:false,isConnected:true,classList:{add:v=>classes.add(v)},addEventListener:(type,fn)=>handlers.set(type,fn),
    getBoundingClientRect:()=>({left:12,top:30})};
  let timer,moved=0;
  const env={floatingDrag20:null,fabClickBlock20:0,Date,
    setTimeout(fn,ms){assert.equal(ms,400);timer=fn;return 1},
    finishFloatingDrag20(){env.floatingDrag20=null;timer=null},
    moveFloatingDrag20(){moved++}};
  const wire=runInNewContext(section('function wireFab20(', "document.addEventListener('touchstart',e=>{")+'\nwireFab20',env);
  wire(fab);
  let prevented=0;
  const input=y=>({touches:[{}],changedTouches:[{identifier:3,clientX:20,clientY:y}],
    cancelable:true,preventDefault(){prevented++}});
  handlers.get('touchstart')(input(40));
  handlers.get('touchmove')(input(28));
  assert.equal(env.floatingDrag20,null);
  assert.equal(prevented,0);
  handlers.get('touchstart')(input(40));
  timer();
  handlers.get('touchmove')(input(24));
  assert.equal(prevented,1);
  assert.equal(moved,1);
  assert.equal(classes.has('drag20'),true);
});


test('saved paragraph alignment renders its last line independently of the editor default', () => {
  const format=runInNewContext(section('formatPreview=function(body){','let fmtSession27=')+'\nformatPreview',
    {formatPreview:null,inline27:value=>value});
  assert.equal(format('<p align="center">Alpha probe</p>\nPlain probe'),
    '<div class="paragraph" style="text-align:center;text-align-last:auto">Alpha probe</div><div class="paragraph">Plain probe</div>');
});


test('group search matches a group name or an assigned preset across text variants', () => {
  const matches=runInNewContext(section('function groupMatches19(', 'function groupDialog(')+'\ngroupMatches19',{});
  const profiles=[{name:'ＮｉｃｅＰＲＯＦＩＬＥ'}];
  assert.equal(matches('示例分组',profiles,' NiceProfile '),true);
  assert.equal(matches('AB Group',[],'ab group'),true);
  assert.equal(matches('示例分组',profiles,'unknown'),false);
});
