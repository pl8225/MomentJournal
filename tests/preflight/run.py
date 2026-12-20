"""From repo root after npm ci and npm run build. Use a fresh output folder."""
import json,os,sys,subprocess,time
from pathlib import Path
out=Path(sys.argv[1]).resolve()
out.mkdir(parents=True,exist_ok=False)
os.environ.update(PYTHONUTF8='1',PYTHONDONTWRITEBYTECODE='1')
if not Path('www/js/app-alpha1.js').is_file() or not Path(os.environ['CHROMIUM_PATH']).is_file():
    raise SystemExit('Build web and set CHROMIUM_PATH first')
checks=[
 ('imeDispatch125','ime125/window.py'),
 ('releaseHost125','125/release-host.py'),
 ('grip125','125/grip.mjs'),('update125','125/release.mjs'),('notes125','125/note.mjs'),('journal125','125/journal-host.py'),
 ('version124','124/version.mjs'),
 ('export','preflight/export.py'),('recycle','preflight/recycle.mjs'),('journal','preflight/journal.mjs'),
 ('save','trial07-b16-save.py','save'),('atomic','b31/atomic.py'),('auth','91/auth_browser.py','auth'),
 ('perfetto','109/browser.py','perfetto.json'),('panel','110/browser.py','panel.json'),
 ('gestures','92/gesture_browser.py'),('toolbar','101/toolbar.py','toolbar.json'),
 ('motion','astra-motion.mjs'),('anchors','114/browser.mjs'),('masonry','103/masonry-sampling.py','masonry.json'),
 ('routes116','116/motion.mjs'),('controls116','116/controls.mjs'),('visibility106','106/visibility.py','visibility.json'),
 ('routes118','118/routes.mjs','routes118.json'),('interrupt118','118/interrupt.mjs'),
 ('components118','118/components.mjs'),('lifecycle118','118/lifecycle.mjs'),('ime118','118/ime.mjs','ime118.json'),
 ('title120','120/title.mjs','title120.json'),
 ('mount120','120/mount.mjs'),('favorite120','120/favorite.mjs'),('rail120','120/rail.mjs','rail120.json'),
 ('lists119','119/lists.mjs'),('geometry119','119/probe.mjs'),('surface119','119/surface.mjs'),
 ('editor','885/editor.mjs'),('long','101/editor.py','long.json'),('idle','preflight/idle.mjs'),
 ('dock121','121/dock.mjs'),('transition121','121/transition.mjs','transitions.json'),
 ('sqlite121','121/store.py'),('preference121','121/store.mjs','preference.json'),
 ('route121','121/route.mjs'),('masonry121','121/masonry.mjs'),('load121','121/load.mjs','load.json'),
 ('edit121','121/editor.mjs','edit.json'),('rail121','121/rail.mjs','rail.json'),
 ('observe121','121/obs.mjs','observe.json')]
results={}
for name,path,*args in checks:
    cmd=['node' if path.endswith('.mjs') else sys.executable,'tests/'+path,*[str(out/a) for a in args]]
    t=time.monotonic()
    with (out/(name+'.log')).open('wb') as f:
        try:code=subprocess.run(cmd,stdout=f,stderr=subprocess.STDOUT,timeout=180).returncode
        except subprocess.TimeoutExpired:code='timeout'
    results[name]={'exit':code,'seconds':round(time.monotonic()-t,2)}
    (out/'summary.json').write_text(json.dumps(results,indent=2))
    print(name,code,flush=True)
sys.exit(int(any(r['exit']!=0 for r in results.values())))
