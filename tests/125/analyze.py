"""Numerical local export only. Input stays outside the repository."""
import sys, json, zipfile, hashlib, statistics, math, collections
from pathlib import Path
path=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(exist_ok=True,parents=True)
with zipfile.ZipFile(path) as z:
 assert z.testzip() is None
 d=json.loads(z.read(next(n for n in z.namelist() if 'Performance-' in n)))
 traces=len(json.loads(z.read(next(n for n in z.namelist() if 'Perfetto-' in n)))['traceEvents'])
def q(values):
 a=sorted(v for v in values if v is not None)
 return [len(a),round(statistics.median(a),2),a[math.ceil(.95*len(a))-1],a[-1]] if a else [0,None,None,None]
def save(n,x):(out/n).write_text(json.dumps(x,ensure_ascii=False,indent=1),'utf8')
rows=d['details'];ime=[x for x in rows if x['name']=='ime118'];loc=[x for x in rows if x['name']=='editor-locate117']
fs=[x for x in ime if x['stage']=='focus'];results=[];replay=[];linked=set()
for f in fs:
 s=f['serial'];start=f['at']
 ts=lambda x:round(x['at']-start,1)
 ir=[x for x in ime if x.get('serial')==s and 0<=ts(x)<=1500]
 geom=[x for x in ir if 'rowTop' in x]
 first=next((x for x in loc if x['stage']=='start' and -3<=ts(x)<=3),None)
 task=first['task'] if first else None
 if task:linked.add(task)
 lr=[x for x in loc if x['task']==task];writes=[x for x in lr if x['stage']=='write'];moves=[x['delta'] for x in lr if x['stage']=='move']
 end=next((x for x in lr if 'durationMs' in x),None)
 stop=ts(end) if end else 550
 # Last geometry in the focus episode, before keyboard closing or a later gesture.
 window=[]
 for x in geom:
  if ts(x)>stop+145 or window and x['inner']>window[-1]['inner']:break
  window.append(x)
 last=window[-1]
 ev=[];size=(f['inner'],f['vh']);y=f['y'];timeline=[];external=0;peak=0
 for x in sorted(window+lr,key=lambda x:x['at']):
  k=x['stage'];a=ts(x)
  if k=='write':
   y=x['actualY'];timeline.append([a,'write',y])
  if 'inner' in x and (x['inner'],x['vh'])!=size:
   size=x['inner'],x['vh'];ev.append([a,'size',*size])
  if k=='external-pan' or 'inner' in x and (not writes or a<ts(writes[0])) and a<=stop:
   if x['y']!=y:
    external+=x['y']-y;y=x['y'];peak=max(peak,abs(external))
    ev.append([a,'observed',y])
  if 'inner' in x:timeline.append([a,k,x['y'],x['inner'],x['vh'],x['rowTop'],x['rowBottom'],x['usableTop'],x['usableBottom'],x.get('caretVisible')])
 dt=lambda xs,k:next((ts(x) for x in xs if x['stage']==k),None)
 results.append(dict(serial=s,task=task,at=start,mode='off' if f['off'] else (f.get('mode125') or 'enabled-unknown'),initialHeight=f['inner'],rowHeight=f['rowBottom']-f['rowTop'],op=f['op'],
  resize=ev[0][0] if ev and ev[0][1]=='size' else None,nativeImeFirst=next((ts(x) for x in ir if x.get('ime')),None),
  externalNet=external,peakExternal=peak,appNet=sum(moves) if not writes else sum(x['actualY']-a['y'] for x,a in zip(writes,[r for r in ir if r['stage']=='scrollTo' and r.get('task')==task])),
  stable=dt(lr,'stable'),firstWrite=dt(writes,'write'),lastWrite=ts(writes[-1]) if writes else None,writes=len(writes),placements=moves,
  terminal=end['stage'] if end else None,elapsed=end['durationMs'] if end else None,reversals=end.get('appReversals') if end else None,
  rowVisible=last.get('rowVisible'),caretVisible=last.get('caretVisible'),lastGeometryAt=ts(last),centerOffset=round((last['rowTop']+last['rowBottom']-last['usableTop']-last['usableBottom'])/2,1) if last.get('usableTop')!=None else None,timeline=timeline))
 if s in [95,105,123,169,183] and d['versionCode']==121:
  # For the two conflicts use only the native-position observations explicitly
  # classified external by the locator, never scroll events after an app write.
  replay.append(dict(serial=s,rowTop=f['rowTop'],height=f['rowBottom']-f['rowTop'],inner=f['inner'],y=f['y'],events=ev))
save('ime-tasks.json',results);save('numeric-replay.json',replay)
store=[x for x in rows if x['name']=='sync-bridge']
groups={}
for m in sorted({r['mode'] or 'enabled-unknown' for r in results}):
 for h in sorted(set(r['initialHeight'] for r in results)):
  a=[x for x in results if x['mode']==m and x['initialHeight']==h]
  groups[m+str(h)]={k:q(x[k] for x in a) for k in ['firstWrite','lastWrite','stable','elapsed','writes','peakExternal']}
s=d['perfetto109']['nativeSessions'][-1];gpu=s['stop']['frames']
save('device.json',dict(sha256=hashlib.sha256(path.read_bytes()).hexdigest(),code=d['versionCode'],duration=d['sessionDurationMs'],buffers=d['buffers'],traceEvents=traces,groups=groups,
 unmatchedTasks=sorted({x['task'] for x in loc}-linked),bridge=q(x['durationMs'] for x in store),save=[[x['saveId121'],x['at'],x['durationMs'],x['us121']] for x in store if 'us121' in x],long=q(x['durationMs'] for x in d['longTasks']),frames=q(x['interval'] for x in d['frames']),gpuMs=q(round(x['gpuNs']/1e6,3) for x in gpu if x.get('gpuNs',-1)>=0),frameDrops=s['stop']['dropped'],rtt=[s[t]['rttMs'] for t in ['start','stop']]))
print(len(fs),len(linked),[(k,v['elapsed']) for k,v in groups.items()])
