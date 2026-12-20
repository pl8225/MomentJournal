import {readFileSync, writeFileSync} from 'node:fs';
const f = 'native/MomentDataPlugin.java';
let s = readFileSync(f, 'utf8');
const old = 'db.execSQL("PRAGMA synchronous=FULL");db.execSQL("PRAGMA busy_timeout=5000");';
const neu = 'db.execSQL("PRAGMA synchronous=FULL");try{Cursor bc=db.rawQuery("PRAGMA busy_timeout=5000",null);bc.moveToFirst();bc.close();}catch(Exception ignored){}';
if (s.split(old).length - 1 !== 1) throw new Error('busy_timeout anchor not found exactly once');
s = s.split(old).join(neu);
writeFileSync(f, s, 'utf8');
console.log('busy_timeout pragma made non-fatal via rawQuery');
