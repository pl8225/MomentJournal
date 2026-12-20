from pathlib import Path
prefix=Path("tests/trial07-v705-auth.py").read_text("utf8").split(" # Model a session")[0]
scenario="""
 import subprocess,json
 data=ev("JSON.stringify(mj22Snapshot())")
 result=subprocess.run(['java','-cp',os.environ['MJ_TEST_CP'],'com.qneruck.momentjournal.PeriodicInteropC'],input=data.encode(),capture_output=True,check=True)
 raw=json.loads(result.stdout)
 assert ev('''async([raw,data])=>{
 let rejected=false;try{await decrypt21(raw,other63)}catch{rejected=true}
 const restored=await decrypt21(raw,pw63),envelope=JSON.parse(restored),decoded=await mj22Decode(envelope);
 return rejected&&decoded.full&&decoded.verified&&JSON.stringify(envelope.data)===data
 }''',[raw,data])
 print('PASS JVM periodic ciphertext -> Chromium V1 password, wrong password, CRC32 and full snapshot')
 assert not errors,errors
 b.close()
"""
exec(compile(prefix+scenario,'periodicC','exec'))
