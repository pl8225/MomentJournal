"""Verify the packaged original code, web bundle and non-Lab boundary."""
from pathlib import Path
from zipfile import ZipFile
import re,sys
root=Path(__file__).resolve().parent.parent
with ZipFile(sys.argv[1]) as z:
 if z.testzip() is not None:raise SystemExit('APK CRC failure')
 for relative in ('index.html','js/app-alpha1.js','js/native-android.js'):
  if z.read('assets/public/'+relative)!=(root/'www'/relative).read_bytes():raise SystemExit('Payload mismatch: '+relative)
 code=b''.join(z.read(f) for f in z.namelist() if re.fullmatch(r'classes\d*\.dex',f))
 for name,expected in [('Vault72Plugin',True),('VaultPassword72',True),('V1Envelope72',True),('Periodic72',False),('Portable72Plugin',False)]:
  if (('Lcom/qneruck/momentjournal/'+name+';').encode() in code)!=expected:raise SystemExit('Wrong build: '+name)
 print('PASS CRC / embedded payload / original vault / lab isolation')