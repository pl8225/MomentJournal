"""V50/V51 local MuMu 10 ONLY. Isolated diagnostic WebView; numeric Android frames, no logs or screenshots."""
import argparse, json, math, os, re, statistics, subprocess, time
from pathlib import Path
from playwright.sync_api import sync_playwright

arg = argparse.ArgumentParser(description=__doc__)
arg.add_argument('version',type=int,choices=[50,51])
arg.add_argument('out',type=Path)
arg.add_argument('--runs',type=int,default=3)
a=arg.parse_args()
mgr=r'E:\MuMuPlayer\nx_main\MuMuManager.exe'
adb=Path(os.environ['ANDROID_HOME'])/'platform-tools/adb.exe'
pkg='com.qneruck.momentjournal'
def run(*args):
    return subprocess.check_output(args,encoding='utf-8',errors='replace',timeout=35).strip()
def check():
    i=json.loads(run(mgr,'info','-v','10'))
    if not (int(i['index'])==10 and i['name']=='MJ-Trial06-B10-Synthetic' and i['is_android_started']
            and i['adb_host_ip']=='127.0.0.1' and int(i['adb_port'])==16704):
        raise RuntimeError('Not the dedicated synthetic instance')
check()
serial='127.0.0.1:16704'
def dev(*args):
    return run(str(adb),'-s',serial,*args)
def sh(*args):
    return dev('shell',*args)
assert dev('get-state')=='device'
assert 'versionCode='+str(a.version)+' ' in sh('dumpsys','package',pkg)
pid=sh('pidof',pkg)
assert pid.isdecimal() and '@webview_devtools_remote_'+pid in sh('cat','/proc/net/unix')
port=dev('forward','tcp:0','localabstract:webview_devtools_remote_'+pid)
fixture=r"""() => {
 if(state.entries.some(e=>!e.id.startsWith('b10syn-')))throw Error('Unexpected record source');
 closeSelect();closeModal();if(view==='editor')go('home');
 const date=day(), t=Date.now();
 state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',glass41:true,glassBlur41:16,
   animations:true,pageAnim32:true,themePreset:'classic',theme:'dark',uiZoom:100,contextStickyB4:true,bodySticky47:true,
   toolbarPosition:'sticky-smart',cardView:'normal',defaultEditorMode:'rich',sort:'updated',restorePos32:false,recentEnabled37:false},
   groups:['合成甲','合成乙'],entries:Array.from({length:100},(_,i)=>({id:'b10syn-'+i,title:'合成测试 '+i,
      date,created:t-i*1000,updated:t-i*1000,tags:[],group:i%2?'合成甲':'合成乙',
      body:i===1?Array.from({length:300},(_,j)=>'第 '+j+' 行：合成滚动正文 **示例**').join('\n'):'合成短正文'}))});
 groupMode=false;scope44=null;query='';filter='all';groupFilter='all';recent35=[];month=new Date();selectedDate=date;
 applyTheme();go('home');return state.settings.glassRenderB9;
}"""
out=dict(version=a.version,instance='MJ-Trial06-B10-Synthetic',pid=pid,size=sh('wm','size'),density=sh('wm','density'),
         sdk=sh('getprop','ro.build.version.sdk'),data='100 synthetic entries, 300 rows, classic / 16px / animations on / 100%',
         metric='Android gfxinfo PROFILEDATA FrameCompleted - IntendedVsync, Flags=0. Not display latency.',
         samples=[],errors=[],routes=[])
def save():
    a.out.parent.mkdir(parents=True,exist_ok=True)
    a.out.write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf8')
def frames(txt):
    # Some Android versions repeat per-process totals. Only extract actual frame records.
    times={};all_n=0
    for section in txt.split('---PROFILEDATA---')[1::2]:
        lines=section.strip().splitlines()
        if not lines or not lines[0].startswith('Flags,'):continue
        keys=lines[0].split(',')
        for line in lines[1:]:
            if not line[:1].isdigit():continue
            row=dict(zip(keys,line.split(',')))
            all_n+=1
            b,e=int(row['IntendedVsync']),int(row['FrameCompleted'])
            if int(row['Flags'])==0 and 0<b<e<9223372036854775807:times[b]=(e-b)/1e6
    v=sorted(times.values())
    def pct(q):
        return round(v[math.ceil(len(v)*q)-1],3) if v else None
    return dict(totalReported=re.findall(r'Total frames rendered:\s*(\d+)',txt),rawCount=all_n,n=len(v),p50=pct(.50),
                p95=pct(.95),p99=pct(.99),over50=sum(x>50 for x in v),ms=[round(x,4) for x in times.values()])
try:
 with sync_playwright() as pw:
    browser=pw.chromium.connect_over_cdp('http://127.0.0.1:'+port)
    ctx=browser.contexts[0]
    p=next(pg for pg in ctx.pages if pg.url.startswith(('https://localhost/','http://localhost/')))
    p.set_default_timeout(7000)
    p.on('pageerror',lambda e:out['errors'].append(str(e)))
    cdp=ctx.new_cdp_session(p)
    def wait(t):p.wait_for_timeout(t)
    def tap(selector):
        el=p.locator(selector).first
        el.scroll_into_view_if_needed()
        box=el.bounding_box()
        assert box,selector
        pt={'x':box['x']+box['width']/2,'y':box['y']+box['height']/2}
        cdp.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[pt]))
        cdp.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
        wait(430)
    out['ua']=p.evaluate('navigator.userAgent')
    out['viewport']=p.evaluate('[innerWidth,innerHeight,devicePixelRatio]')
    assert '1080x1920' in out['size'] and out['viewport'][0]<out['viewport'][1],out['viewport']
    assert p.evaluate(fixture)=='quality'
    save()
    def mode(m):
        # Use the app's real select trigger and option. Route to the existing settings section.
        p.evaluate("go('settings');openSettings55('appearance','glass')")
        wait(500)
        tap('.select-shell:has([data-pref49=glassRenderB9]) .select-trigger')
        labels=dict(quality='视觉优先',balanced='均衡模式',performance='流畅优先')
        tap('.select-opt:has-text("'+labels[m]+'")')
        assert p.evaluate('[state.settings.glassRenderB9,document.documentElement.dataset.glassRenderB9]')==[m,m]
        tap('.nav:not(.nav-preview41) [data-act=home]')
        assert p.evaluate("view==='home' && state.settings.glass41 && state.settings.glassBlur41===16")
    def measure(m,route,rep):
        p.evaluate('scrollTo(0,0)')
        wait(480)
        assert p.evaluate('view')==route
        sh('dumpsys','gfxinfo',pkg,'reset')
        sh('input','swipe','530','1480','530','505','460')
        wait(100)
        mid=p.evaluate('scrollY')
        sh('input','swipe','530','550','530','1290','460')
        wait(230)
        result=frames(sh('dumpsys','gfxinfo',pkg,'framestats'))
        result.update(mode=m,route=route,rep=rep,midY=mid,endY=p.evaluate('scrollY'))
        out['samples'].append(result)
        save()
        print(m,route,rep,result['n'],result['p50'],result['p95'],result['over50'],flush=True)
        assert result['n']>0,'No valid Android frames'
        assert mid>50 and result['endY']<mid,(mid,result['endY'])
    for rep in range(a.runs):
        check()
        order=['quality','balanced','performance']
        for m in order[rep%3:]+order[:rep%3]:
            assert p.evaluate(fixture)=='quality'
            wait(450);mode(m)
            measure(m,'home',rep)
            p.evaluate("document.querySelector('#entries .entry[data-open=\"b10syn-1\"]').scrollIntoView({block:'center'})")
            wait(420)
            tap('#entries [data-open="b10syn-1"] h3')
            assert p.evaluate("view==='editor'&&entryId==='b10syn-1'")
            wait(500);measure(m,'editor',rep)
            p.evaluate('scrollTo(0,900)')
            wait(400)
            hit=p.evaluate("""()=>{let b=app.querySelector('.line-editor'),s=app.querySelector('.body-shield-b7:not([hidden])');
             return {y:scrollY,shield:!!s,svg:getComputedStyle(b).clipPath.includes('editor-body-clip'),rows:b.querySelectorAll('.journal-line').length}}""")
            out['samples'][-1]['sticky']=hit
            assert hit['y']>0 and (hit['svg'] if m=='quality' else hit['shield']),hit
            tap('.editbar [data-act=back]')
            assert p.evaluate("view==='home'")
            save()
    for route in ['home','calendar']:
        p.evaluate(fixture);wait(450)
        if route=='calendar':
            tap('.nav [data-act=calendar]');tap('.calcell.today')
        sel='.list .entry[data-open="b10syn-22"] h3'
        p.locator(sel).first.evaluate("e=>e.scrollIntoView({block:'center'})");wait(450)
        def anchor():
            return p.evaluate("""sel=>({route:view,day:selectedDate,y:scrollY,top:document.querySelector(sel)?.getBoundingClientRect().top})""",sel)
        before=anchor();tap(sel)
        assert p.evaluate("view==='editor'&&entryId==='b10syn-22'")
        sh('input','keyevent','4');wait(750)
        after=anchor()
        ok=after['route']==route and before['day']==after['day'] and abs(after.get('top',-500)-before['top'])<=3
        out['routes'].append(dict(before=before,after=after,ok=ok))
        print('Back',route,before,after,ok,flush=True);save()
    assert not out['errors'],out['errors']
    if a.version==51:assert all(x['ok'] for x in out['routes'])
finally:
    dev('forward','--remove','tcp:'+port)
    save()
