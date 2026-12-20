// GATE-01 一次性修复：以 android/ 下的正常 UTF-8 Java 为基准，重新应用 Fix2 原生改动，
// 覆盖被 PowerShell 误编码的 native/*.java，并让两份文件保持一致（UTF-8 无 BOM、LF）。
// 用法：node scripts/fix4-gate01-restore-java.mjs
import {readFileSync, writeFileSync, copyFileSync, existsSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname} from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const p = s => root + s.replace(/\//g, '\\');
const mk = s => s.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const ANDROID = 'android/app/src/main/java/com/qneruck/momentjournal/';

function patch(file, rules) {
  const base = p(ANDROID + file);
  let src = mk(readFileSync(base, 'utf8'));
  for (const [needle, repl, expect] of rules) {
    const count = src.split(needle).length - 1;
    if (count !== expect) throw new Error(`${file}: expected ${expect} of "${needle.slice(0, 60)}", found ${count}`);
    src = src.split(needle).join(repl);
  }
  if (/\uFFFD/.test(src)) throw new Error(file + ': replacement introduced U+FFFD');
  const native = p('native/' + file);
  const backup = p('backups/gate01/' + file + '.pre-restore');
  if (!existsSync(backup)) { mkdirSync(dirname(backup), {recursive: true}); copyFileSync(native, backup); }
  writeFileSync(native, src, 'utf8');
  writeFileSync(base, src, 'utf8');
  console.log(file, 'patched,', src.length, 'chars');
}

patch('MomentDataPlugin.java', [
  ['import android.app.Activity;', 'import android.app.Activity;\nimport java.util.Arrays;', 1],
  ['db.execSQL("PRAGMA synchronous=FULL");',
    'db.execSQL("PRAGMA synchronous=FULL");db.execSQL("PRAGMA busy_timeout=5000");', 1],
  ['db.delete("kv","k=?",new String[]{k});return ok(true);',
    'return ok(db.delete("kv","k=?",new String[]{k})>0);', 1],
  ['if(call==null)return;', 'if(call==null){pickerLostA7();return;}', 3],
  ['    @ActivityCallback private void exportResult(PluginCall call, ActivityResult result) {',
    '    /** 进程被回收后 ActivityResult 回来时 call 已丢失：通知前端复位文件选择状态，避免永久 busy。 */\n' +
    '    private void pickerLostA7() {\n' +
    '        try { JSObject o = new JSObject(); o.put("reason", "process-recreated"); notifyListeners("pickerLost", o); } catch (Exception ignore) {}\n' +
    '    }\n' +
    '    @ActivityCallback private void exportResult(PluginCall call, ActivityResult result) {', 1],
  ['if(bytes.length>LIMIT)throw new IOException("File too large");out.write(bytes);out.flush();',
    'if(bytes.length>LIMIT)throw new IOException("File too large");out.write(bytes);out.flush();out.close();byte[] back=readFolderBytes(uri);if(back.length!=bytes.length||!Arrays.equals(bytes,back))throw new IOException("Export verification failed");', 1],
  ['return ok(new JSONObject().put("fields",n).put("backups",b));',
    'int r=0;try(Cursor c=db.rawQuery("SELECT id,at FROM recovery_a7",null)){while(c.moveToNext()){String id=String.valueOf(c.getLong(0));String raw=dec("recovery-a7:"+c.getLong(1),blob("recovery_a7","id",id));if(new JSONObject(raw).optJSONArray("entries")==null)throw new IOException("Invalid recovery point");r++;}}' +
    'return ok(new JSONObject().put("fields",n).put("backups",b).put("recovery",r));', 1]
]);

patch('MomentSecurityPlugin.java', [
  ['if(observedDecor!=null && !getActivity().isFinishing())reportInsets();',
    'Activity act=getActivity();if(observedDecor!=null && act!=null && !act.isFinishing() && !act.isDestroyed())reportInsets();', 1],
  ['@PluginMethod public void safeInsets(PluginCall call){getActivity().runOnUiThread(()->call.resolve(insetsResult()));}',
    '@PluginMethod public void safeInsets(PluginCall call){Activity act=getActivity();if(act==null){JSObject z=new JSObject();z.put("top",0);z.put("bottom",0);call.resolve(z);return;}' +
    'act.runOnUiThread(()->{try{JSObject r=insetsResult();lastTop=r.optInt("top");lastBottom=r.optInt("bottom");call.resolve(r);}catch(Exception e){JSObject z=new JSObject();z.put("top",0);z.put("bottom",0);call.resolve(z);}});}', 1]
]);

console.log('GATE-01 restore complete');
