from pathlib import Path
import json,gzip,sys
def count_long_tasks(trace):
    renderer={(e['pid'],e['tid']) for e in trace if e['name']=='thread_name' and e['args'].get('name')=='CrRendererMain'}
    tasks=[e for e in trace if (e['pid'],e['tid']) in renderer and e['name'] in ('ThreadControllerImpl::RunTask','RunTask') and e.get('dur',0)>0]
    if not tasks: return None
    end=0
    count=0
    for e in sorted(tasks,key=lambda x:(x['ts'],-x['dur'])):
        if e['dur']>50000 and e['ts']>=end:
            end=e['ts']+e['dur']
            count+=1
    return count

if __name__=='__main__':
    folder=Path(sys.argv[1])
    for scenario in ['glass','archive','editor']:
        path=Path('evidence/b16')/(scenario+'.json')
        rows=json.loads(path.read_text('utf8'))
        for row in rows:
            with gzip.open(folder/row['file']) as f:
                row['longTasks']=count_long_tasks(json.load(f)['traceEvents'])
        print(scenario,[r['longTasks'] for r in rows])
        path.write_text(json.dumps(rows,indent=2),encoding='utf8',newline='\n')
