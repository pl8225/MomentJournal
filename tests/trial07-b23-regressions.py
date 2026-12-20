"""Run unchanged B22 business assertions against V77; only adapt build-number check."""
from pathlib import Path
import sys
for name in ('trial07-b22-quality.py','trial07-b22-group-regression.py','trial07-b22-inherited.py'):
 path=Path('tests')/name
 print('RUN',name,flush=True)
 code=path.read_text().replace("'version 76','MJ_BUILD_CODE===76'", "'version 77','MJ_BUILD_CODE===77'")
 exec(compile(code,str(path),'exec'),{'__name__':'__main__','__file__':str(path)})
