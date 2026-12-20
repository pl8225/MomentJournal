from pathlib import Path
import statistics as st,json,sys
for path in Path('evidence/v705/trace').glob('*.json'):
 data=json.loads(path.read_text())
 for key in sorted({x['case'] for x in data}):
  for variant in ['base','new']:
   runs=[x for x in data if (x['case'],x['variant'])==(key,variant)]
   if runs:print(key,variant,len(runs),{k:round(st.median(x['sumMs'][k] for x in runs)) for k in runs[0]['sumMs']},'long',sum(x['longTasks'] or 0 for x in runs))
