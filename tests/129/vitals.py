"""F07/F08 interaction regression in Chromium using the actual V128/B129 component source.
Synthetic measurement drafts only; this is NOT an Android keyboard/real-data test.
Run: python3 tests/129/vitals.py (optional CHROMIUM_PATH).
"""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[2]
SOURCE = (ROOT/'native/web-final.html').read_text()
code = SOURCE[SOURCE.index('let measureB2=null;'):SOURCE.index('const vitalBeforeB2=')]
style = SOURCE.split('styleMeasureB2.textContent=`',1)[1].split('`;document.head.append(styleMeasureB2)',1)[0]
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    ctx = browser.new_context(viewport={'width':412,'height':800},device_scale_factor=2.75,is_mobile=True,has_touch=True)
    page = ctx.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_content('''<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<style>:root{--accent:#906acc;--fg:#222;--surface:#fff;--surface2:#eee;--soft:#ddd;--muted:#777;--border:#bbb;--danger:red;--vital-color32:#aa5577;--ui-scale:1;--modal-radius54:12px}
*{box-sizing:border-box} body{font:14px sans-serif;margin:8px} button{font:inherit;cursor:pointer} .measure-grid-b2{width:382px}</style><div id="overlay"></div>''')
    page.add_style_tag(content=style)
    page.add_script_tag(content='''const overlay=document.getElementById('overlay');
function numeric(v,lo,hi){if(v===null||v===undefined||v===''||typeof v==='boolean')return null;let n=Number(v);return Number.isFinite(n)&&n>=lo&&n<=hi?n:null}
const tr=x=>x,esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;'),icon=x=>'';
const state={settings:{hrMin:50,hrMax:150,spoMin:80,spoMax:100,hrSeparator:'–',spoSeparatorB3:'–'}};
'''+code+'''
function openFixture(hrLow=100,hrHigh=102,spo2Low=95.5,spo2High=96){
  measureB2={metrics:{hr:measureDraftB2({hrModeB2:'range',hrLow,hrHigh},'hr'),spo:measureDraftB2({spo2Low,spo2High},'spo')}}
  overlay.innerHTML='<div class="measure-grid-b2">'+Object.values(measureB2.metrics).map(mCardB2).join('')+'</div><div class="measure-preview-b2"></div>';
  for(let m of Object.values(measureB2.metrics))mWireB2(m);
}
window.openFixture=openFixture; window.values=k=>{let m=measureB2.metrics[k];return {low:m.low,high:m.high,single:m.single,active:m.active}}
''')
    cdp = ctx.new_cdp_session(page)
    def touch(kind,x=None,y=None):
        cdp.send('Input.dispatchTouchEvent', {'type':kind,'touchPoints':[] if x is None else [{'x':x,'y':y,'id':1}]})
    def point(sel):
        r=page.locator(sel).bounding_box()
        assert r, sel
        return r['x']+r['width']/2,r['y']+r['height']/2
    def drag(sel,positions,cancel=False):
        x,y=point(sel)
        touch('touchStart',x,y)
        for dx in positions: touch('touchMove',x+dx,y)
        touch('touchCancel' if cancel else 'touchEnd')
        page.wait_for_timeout(60)
    def v(kind='hr'):
        return page.evaluate('k=>values(k)',kind)
    h='[data-metric-b2=hr] '
    o='[data-metric-b2=spo] '
    page.evaluate('openFixture()');page.wait_for_timeout(100)
    # One tap on small high-number caption: the native edit becomes focused and selected.
    page.locator(h+'[data-num-b2=high] small').first.tap()
    assert page.evaluate('document.activeElement.dataset.readingB2')=='high'
    assert page.evaluate('document.activeElement.selectionStart')==0
    assert page.evaluate('document.activeElement.selectionEnd')==3
    page.keyboard.type('120')
    assert v()['high']=='120'
    print('PASS: one real touch focuses and selects the other numeric endpoint')
    page.evaluate('document.activeElement.blur();openFixture()');page.wait_for_timeout(100)
    a=point(h+'[data-thumb-b2=low]');b=point(h+'[data-thumb-b2=high]')
    assert abs(a[1]-b[1])<.2 and 14.5<=b[0]-a[0]<=18.2,(a,b)
    # No value jump on a touch pickup and release.
    touch('touchStart',*b);touch('touchEnd');assert (v()['low'],v()['high'])==('100','102'),v()
    drag(h+'[data-thumb-b2=high]',[3,7])
    assert v()['low']=='100' and 102<int(v()['high'])<=106,v()
    print('PASS: close horizontal centers, no initial jump, high exclusively changes during fine drag')
    page.evaluate('openFixture()');page.wait_for_timeout(50)
    drag(h+'[data-thumb-b2=high]',[4,12,24,36,48,60],cancel=True)
    assert (v()['low'],v()['high'])==('100','102'),v()
    print('PASS: pointercancel restores original drafts')
    page.evaluate('openFixture(200,210,95.5,96)');page.wait_for_timeout(50)
    a=point(h+'[data-thumb-b2=low]');b=point(h+'[data-thumb-b2=high]')
    touch('touchStart',*a);touch('touchEnd')
    assert (v()['low'],v()['high'])==('200','210'),v()
    drag(h+'[data-thumb-b2=low]',[-4,-11])
    assert 150<int(v()['low'])<200 and v()['high']=='210',v()
    print('PASS: over-rail clinically legal values are not truncated on pickup or relative drag')
    page.evaluate('openFixture()');page.wait_for_timeout(50)
    drag(o+'[data-num-b2=low] small:first-child',[-5,-12])
    assert v('spo')['high']=='96' and v('spo')['low']=='94.5',v('spo')
    assert page.evaluate('!document.activeElement.matches("[data-reading-b2]")')
    print('PASS: oxygen numeric box horizontal fine drag retains fractional precision without focus')
    page.evaluate('openFixture(100,100)');page.wait_for_timeout(50)
    a=point(h+'[data-thumb-b2=low]');b=point(h+'[data-thumb-b2=high]')
    mid=(a[0]+b[0])/2
    touch('touchStart',mid,a[1]);touch('touchMove',mid+7,a[1]);touch('touchEnd')
    assert v()['low']=='100' and int(v()['high'])>100,v()
    print('PASS: equal endpoints resolve an ambiguous overlap by drag direction')
    assert not errors,errors
    ctx.close();browser.close()
