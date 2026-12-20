"""Local de-identified trajectory export. Never copy text, labels, identifiers or stacks."""
import sys,json,zipfile,hashlib,collections
from pathlib import Path
src=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(src) as z:
 assert z.testzip() is None
 d=json.loads(z.read(next(k for k in z.namelist() if 'Performance-' in k)))
 trace=len(json.loads(z.read(next(k for k in z.namelist() if 'Perfetto-' in k)))['traceEvents'])
rows=d['details']
focus=[x for x in d['focus125'] if x['stage']=='focus']
result=[];fixture=[]
for j,r in enumerate(focus):
 seg=r['segment'];serial=r['serial'];t=r['at']
 end=focus[j+1]['at'] if j+1<len(focus) else d['sessionDurationMs']
 delta=lambda x:round(x['at']-t,1)
 a=[x for x in rows if x.get('segment')==seg and t-5<=x['at']<end]
 gest=next((g for g in reversed(d['gestures']) if g.get('target')=='row' and g.get('segment')==seg and g.get('release') and -5<=t-g['release']<200),None)
 ime=[x for x in a if x['name']=='ime118' and x.get('serial')==serial]
 loc=[x for x in a if x['name']=='editor-locate117']
 job=next((x['task'] for x in loc if x['stage']=='start' and abs(delta(x))<5),None)
 loc=[x for x in loc if x['task']==job]
 frames=[x for x in ime if 'rowTop'in x];calls=[x for x in ime if x['stage'] in ['scrollTo','scrollBy','scrollIntoView','scroll-call','scrollTop']]
 writes=[x for x in loc if x['stage']=='write']
 # Stop at the next input or first IME close; retain later samples separately.
 limit=min([end]+[g['start'] for g in d['gestures'] if t<g['start']<end])
 current=[];events=[];size=(r['inner'],r['vh']);prev=r['y']
 for x in frames:
  if x['at']>=limit or (current and x['inner']>current[-1]['inner']):break
  current.append(x)
  if size!=(x['inner'],x['vh']):
   size=x['inner'],x['vh'];events.append([delta(x),'size',*size])
  if x['y']!=prev and (not calls or x['at']<calls[0]['at']):
   events.append([delta(x),'external',x['y']])
  prev=x['y']
 if not current:continue
 last=current[-1]
 keys='y inner vh offset rowTop rowBottom usableTop usableBottom caretVisible rowVisible header dockTop dockBottom shellTop rootAnchor task targetY actualY delta height durationMs bridgeMs webHeightPx webScrollPx webY decorHeightPx ime imeBottomPx parentBottomPx softInputMode density'.split()
 timeline=[dict(ms=delta(x),stage=x['stage'],**{k:x[k] for k in keys if k in x},**{k:x[k] for k in x if k.startswith('imeB_') and isinstance(x[k],(int,float))})for x in sorted(ime+loc,key=lambda x:x['at'])]
 rec=dict(segment=seg,serial=serial,focus=t,task=job,gesture=[round(gest[k]-t,1) for k in ['start','release']] if gest else None,
  mode=r.get('mode125'),rich=r.get('rich125'),initial=r['inner'],split=any(x['vh']<x['inner']-2 for x in current),
  firstCall=delta(calls[0]) if calls else None,calls=len(calls),writes=len(writes),placements=sum(x['stage']=='move' for x in loc),
  endMs=delta(last),rowVisible=last['rowVisible'],caretVisible=last['caretVisible'],
  peak=max(x['y'] for x in current)-r['y'],net=last['y']-r['y'],minClearance=min(x['rowBottom']-x['usableTop'] for x in current if x['usableTop']!=None),
  centerError=round((last['rowTop']+last['rowBottom']-last['usableTop']-last['usableBottom'])/2,1) if last['usableTop']!=None else None,
  timeline=timeline)
 result.append(rec)
 if (seg,serial) in [(1,13),(18,7),(18,33),(18,69),(18,49),(18,15)]:
  # For competing cases only inject absolute positions beyond the pre-write high
  # water mark. Exclude scroll echoes and mixed positions following our writes.
  if job in [1,14]:
   # Last external position immediately before rescue may not yet have fired a scroll event.
   before=[x for x in loc if x['stage']=='external-pan' and x['at']<calls[0]['at']]
   if before and before[-1]['y']>events[-1][2] and delta(before[-1])>events[-1][0]:
    events.append([delta(before[-1]),'external',before[-1]['y']])
   peak=max([r['y']]+[v[2] for v in events if v[1]=='external'])
   for x in current:
    if x['y']>peak:
     peak=x['y'];events.append([delta(x),'external',peak])
  fixture.append(dict(segment=seg,serial=serial,mode=r['mode125'],top=r['rowTop'],height=r['rowBottom']-r['rowTop'],y=r['y'],inner=r['inner'],events=events))
def save(n,x):(out/n).write_text(json.dumps(x,indent=1),'utf8')
save('trajectories.json',result);save('replay.json',fixture)
stats=dict(source=hashlib.sha256(src.read_bytes()).hexdigest(),version=d['versionCode'],duration=d['sessionDurationMs'],trace=trace,
 dropped={k:d['buffers'][k]['dropped'] for k in ['details','focus125']},focus=len(focus),matched=len(result))
for mode in ['off','smart','center']:
 group=[x for x in result if x['mode']==mode]
 stats[mode]=dict(n=len(group),cold=sum(x['initial']==754 for x in group),split=sum(x['split']for x in group),coldPan=[x['peak']for x in group if x['initial']==754],
  writes=sum(x['writes']for x in group),calls=sum(x['calls']for x in group),repeated=[x['task']for x in group if x['placements']>1],
  clipped=[x['serial'] for x in group if x['caretVisible']==False],error=[x['centerError'] for x in group if x['mode']=='center'])
save('session.json',stats);print(stats)
