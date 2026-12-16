"""Reuse actual B22/B23 browser assertions, updating only version-code checks."""
from pathlib import Path
import sys
for name in (sys.argv[1:] or ['trial07-b23-reader.py','trial07-b22-group-regression.py','trial07-b22-inherited.py']):
 path=Path('tests')/name
 print('RUN',name,flush=True)
 code=path.read_text().replace('MJ_BUILD_CODE===76','MJ_BUILD_CODE===78').replace('MJ_BUILD_CODE===77','MJ_BUILD_CODE===78')
 exec(compile(code,str(path),'exec'),{'__name__':'__main__','__file__':str(path)})
