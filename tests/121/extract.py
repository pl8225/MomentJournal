import json,zipfile,hashlib,os,math,collections
from pathlib import Path
root=Path.home()/'Desktop'
def read(p):
 b=p.read_bytes()
 if p.suffix=='.zip':
  z=zipfile.ZipFile(p);data,trace,conf=[z.read(i) for i in z.namelist()]
  trace=json.loads(trace);cfg=conf.decode()
 else:data=b;trace={};cfg=''
 d=json.loads(data)
 return d,dict(sha256=hashlib.sha256(b).hexdigest(),traceEvents=len(trace.get('traceEvents',[])),configBytes=len(cfg),session=d['sessionDurationMs'])
allData=[read(root/('MomentJournal-'+n)) for n in ['Performance-V119.json','Performance-V119_1.json','Sampling-V119.zip','Sampling-V120.zip','Sampling-V120_1.zip']]
d=allData[-2][0]

def q(a):
 a=sorted(v for v in a if v is not None)
 return [len(a)]+[round(a[math.ceil(len(a)*p)-1],3) for p in (.5,.95,.99,1)] if a else []
ev=Path(os.environ.get('EVIDENCE','.'));stats=[]
for a,b in allData:
 rows=a['details'];long=a['longTasks'];raf=[v['interval'] for v in a['frames']]
 homes=[v for v in a['operations'] if v['kind']=='nav:home']
 b.update(long=q([v['durationMs'] for v in long]),hundred=sum(v['durationMs']>=100 for v in long),raf=q(raf),over24=sum(t>24 for t in raf),
 home=q([x.get('clickToFirstRafMs') for x in homes]),cache=collections.Counter(v['result'] for x in homes for v in x['cache'] if v['layer']=='page-shell:home'),
 bridge=[(x['at'],x['durationMs'],[(t['start'],t['durationMs']) for t in long if t['start']<x['at'] and t['start']+t['durationMs']>x['at']-x['durationMs']]) for x in rows if x['name']=='sync-bridge'],
 ime=collections.Counter(x['stage'] for x in rows if x['name']=='ime118'),locate=collections.Counter(x['stage'] for x in rows if x['name']=='editor-locate117'),
 split=sum(x.get('vh')==170 and x.get('inner')==462 for x in rows),off=sum(x.get('off',0) for x in rows if x.get('stage')=='focus'),
 moves=sum(x.get('placementMoves',0) for x in rows),reversals=sum(x.get('appReversals',0) for x in rows),webHeights=sorted(set(x['webHeightPx'] for x in rows if x.get('webHeightPx'))),
 dropped=a['dropped'])
 for pair in a['perfetto109']['nativeSessions']:
  stop=pair['stop'];frames=stop['frames']
  start=pair['start'];js=lambda v:start['jsMs']+(int(v['observedMonoNs'])-int(start['monoNs']))/1e6
  b.update(rtt=[start['rttMs'],stop['rttMs']],trace=start['traceEnabled'],frameDrops=[stop['callbackDrops'],stop['dropped']],gpu=q([v['gpuNs']/1e6 for v in frames if v.get('gpuNs')!=None]),window=q([v['totalNs']/1e6 for v in frames]),peak=[[round(js(v)),round(v['gpuNs']/1e6,2),round(v['totalNs']/1e6,2)] for v in sorted(frames,key=lambda v:v.get('gpuNs') or 0,reverse=True)[:5]])
 stats.append(b);print(b['session'],b['raf'],b.get('gpu'),b['home'],b['cache'],b['bridge'],b['moves'],b['off'])
(ev/'samples.json').write_text(json.dumps(stats,indent=1))
fixtures=[]
for x in d['details']:
 if x.get('stage')!='focus':continue
 r={k:x[k] for k in ['serial','rowTop','rowBottom','inner','vh','y','off','usableTop','usableBottom']}
 events=r['events']=[];pause=False;size=(r['inner'],r['vh']);y=r['y']
 for v in d['details']:
  t=round(v['at']-x['at'],1)
  if t<=0:continue
  if t>980 or v.get('stage')=='focus':break
  if v['name']=='editor-locate117':
   if v['stage']=='move':pause=True;r['delta']=v['delta']
   if v['stage']=='write':r.setdefault('first',t);r['last']=t
   if v['stage']=='finish':r['finish']=v['durationMs'];break
  if v.get('serial')!=r['serial'] or 'vh' not in v:continue
  if (v['inner'],v['vh'])!=size:
   if v['vh']>700:break
   size=(v['inner'],v['vh']);events.append([t,'size',*size])
  if not pause and y!=v['y']:y=v['y'];events.append([t,'observed',y])
 fixtures.append(r)
print([(x['serial'],x.get('delta'),x.get('finish'),x['events'][-1:] or '-') for x in fixtures])
Path('tests/121/ime-v120.json').write_text(json.dumps(fixtures))
