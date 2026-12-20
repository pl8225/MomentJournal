"""Independent SQLite test database. Execute the app's bounded query on synthetic bytes."""
import sqlite3,os,tempfile,time,statistics,re,json
from pathlib import Path
java=Path('native/MomentDataPlugin.java').read_text('utf8')
new='SELECT length(v),substr(v,1,262144) FROM kv WHERE k=?'
data=[]
with tempfile.TemporaryDirectory() as tmp:
 path=Path(tmp)/'fixture.db'
 db=sqlite3.connect(path)
 db.execute('PRAGMA synchronous=FULL')
 db.execute('CREATE TABLE kv(k TEXT PRIMARY KEY,v BLOB NOT NULL)')
 def read(fast):
  sql=new if fast else 'SELECT length(v) FROM kv WHERE k=?'
  a=db.execute(sql,('s',)).fetchone()
  size=a[0];raw=a[1] if fast else b''
  for i in range(len(raw),size,262144):
   raw+=db.execute('SELECT substr(v,?,?) FROM kv WHERE k=?',(i+1,262144,'s')).fetchone()[0]
  assert len(raw)==size
  return raw
 for n in (28,65536,262144,262145,800000,2100000):
  v=os.urandom(n)
  with db:db.execute('REPLACE INTO kv VALUES(?,?)',('s',v))
  for fast in [False,True,True,False,False,True]:
   ts=[]
   for i in range(12):
    t=time.perf_counter_ns();r=read(fast);ts.append((time.perf_counter_ns()-t)/1e6);assert r==v
   data.append([n,fast,ts])
 try:
  with db:
   db.execute("UPDATE kv SET v=zeroblob(32)")
   raise sqlite3.OperationalError("injected full")
 except sqlite3.OperationalError:pass
 db.close();db=sqlite3.connect(path);assert read(True)==v
 db.execute('PRAGMA max_page_count='+str(db.execute('PRAGMA page_count').fetchone()[0]))
 try:
  with db:db.execute('INSERT INTO kv VALUES(?,zeroblob(8000000))',('x',))
  assert False
 except sqlite3.OperationalError as e:assert e.sqlite_errorcode==sqlite3.SQLITE_FULL
 db.close();db=sqlite3.connect(path);assert read(True)==v;db.close()
print(json.dumps(data))
assert new in java and 'verifyJournal72(k,encrypted)' in java and 'journalCurrent121(k)' in java
