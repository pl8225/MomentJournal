package com.qneruck.momentjournal;

import android.app.Activity;
import java.util.Arrays;
import android.content.Context;
import android.content.Intent;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.net.Uri;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.webkit.JavascriptInterface;
import android.util.Base64;
import android.provider.OpenableColumns;
import android.provider.DocumentsContract;
import android.print.PrintManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.ActivityCallback;
import androidx.activity.result.ActivityResult;
import androidx.annotation.NonNull;
import androidx.work.Worker;
import androidx.work.WorkerParameters;
import androidx.work.WorkManager;
import androidx.work.PeriodicWorkRequest;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.Constraints;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import java.util.*;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import org.json.*;

@CapacitorPlugin(name="MomentData")
public class MomentDataPlugin extends Plugin {
    // Only the bundled, CSP-restricted local app is allowed to access this synchronous store.
    private Store webStore68;
    // Package-private read through the existing synchronized encrypted store.
    // No new JS bridge method, schema, writer or database connection.
    String securitySnapshot72() throws Exception {
        JSONObject result=new JSONObject(webStore68.getItem("momentJournal.transferSecurity.v1"));
        if(!result.getBoolean("ok") || result.isNull("value"))throw new IOException("Security state unavailable");
        return result.getString("value");
    }
    private final ExecutorService journalExecutor68=Executors.newSingleThreadExecutor();
    @Override public void load() {
        webStore68=new Store(getContext().getApplicationContext());
        getBridge().getWebView().addJavascriptInterface(webStore68, "MJEncryptedStore253");
    }
    @PluginMethod public void saveJournalAsync68(PluginCall call){
        final Store store=webStore68;
        final String expected=call.getString("expected"),next=call.getString("next"),session=call.getString("session"),sequence=call.getString("sequence");
        if(store==null||next==null){call.reject("Store unavailable");return;}
        try{journalExecutor68.execute(()->{
            try{JSONObject r=new JSONObject(store.commitJournal68(session,sequence,expected,null,next));
                if(!r.optBoolean("ok")){call.reject("Save failed");return;}
                JSObject out=new JSObject();out.put("status",r.optString("value"));out.put("sequence",sequence);out.put("session",session);call.resolve(out);
            }catch(Exception e){call.reject("Save failed",e);}
        });}catch(Exception e){call.reject("Save unavailable",e);}
    }
    @Override protected void handleOnDestroy(){journalExecutor68.shutdown();super.handleOnDestroy();}

    @Override public Boolean shouldOverrideLoad(Uri url) {
        if ("https".equals(url.getScheme()) && "localhost".equals(url.getHost()) && (url.getPort()==-1 || url.getPort()==443)) return null;
        return true;
    }
    private static final int LIMIT=64*1024*1024;
    private static final int STORE_LIMIT=128*1024*1024;
    @PluginMethod public void exportFile(PluginCall call) {
        String name=call.getString("name"), text=call.getString("content"), mime=call.getString("mime","application/octet-stream");
        if(name==null || text==null || text.length()>((LIMIT+2L)/3)*4 || (!Boolean.TRUE.equals(call.getBoolean("base64",false)) && text.getBytes(StandardCharsets.UTF_8).length>LIMIT)){call.reject("Invalid or oversized export");return;}
        Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(mime).putExtra(Intent.EXTRA_TITLE,name);
        try { startActivityForResult(call,i,"exportResult"); } catch(Exception e){call.reject("Cannot open file picker",e);}
    }
    /** 进程被回收后 ActivityResult 回来时 call 已丢失：通知前端复位文件选择状态，避免永久 busy。 */
    private void pickerLostA7() {
        try { JSObject o = new JSObject(); o.put("reason", "process-recreated"); notifyListeners("pickerLost", o); } catch (Exception ignore) {}
    }
    @ActivityCallback private void exportResult(PluginCall call, ActivityResult result) {
        if(call==null){pickerLostA7();return;}
        if(result.getResultCode()!=Activity.RESULT_OK || result.getData()==null || result.getData().getData()==null){JSObject o=new JSObject();o.put("cancelled",true);call.resolve(o);return;}
        Uri uri=result.getData().getData();
        try {
            byte[] bytes=Boolean.TRUE.equals(call.getBoolean("base64",false))?Base64.decode(call.getString("content",""),Base64.DEFAULT):call.getString("content","").getBytes(StandardCharsets.UTF_8);
            if(bytes.length>LIMIT)throw new IOException("File too large");
            try(OutputStream out=getContext().getContentResolver().openOutputStream(uri,"wt")){
                if(out==null)throw new IOException("No output stream");
                out.write(bytes);
                out.flush();
            }
            if(!matchesDocument(uri,bytes))throw new IOException("Export verification failed");
        }catch(Exception e){call.reject("File write failed",e);return;}
        JSObject o=new JSObject();o.put("cancelled",false);call.resolve(o);
    }
    @PluginMethod public void importFile(PluginCall call){
        Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
        try{startActivityForResult(call,i,"importResult");}catch(Exception e){call.reject("Cannot open file picker",e);}
    }
    @ActivityCallback private void importResult(PluginCall call,ActivityResult result){
        if(call==null){pickerLostA7();return;}
        if(result.getResultCode()!=Activity.RESULT_OK || result.getData()==null || result.getData().getData()==null){JSObject o=new JSObject();o.put("cancelled",true);call.resolve(o);return;}
        try(InputStream in=getContext().getContentResolver().openInputStream(result.getData().getData());ByteArrayOutputStream out=new ByteArrayOutputStream()){
            if(in==null)throw new IOException("No input stream");byte[] buf=new byte[8192];int n;while((n=in.read(buf))!=-1){if(out.size()+n>LIMIT)throw new IOException("File exceeds 64 MiB");out.write(buf,0,n);}
            String name="MomentJournal.json";try(Cursor c=getContext().getContentResolver().query(result.getData().getData(),new String[]{OpenableColumns.DISPLAY_NAME},null,null,null)){if(c!=null&&c.moveToFirst()&&c.getString(0)!=null)name=c.getString(0);}catch(Exception ignored){}
            JSObject o=new JSObject();o.put("content",Base64.encodeToString(out.toByteArray(),Base64.NO_WRAP));o.put("name",name);o.put("cancelled",false);call.resolve(o);
        }catch(Exception e){call.reject("File read failed",e);}
    }
    @PluginMethod public void shareText(PluginCall call){
        String text=call.getString("text");if(text==null){call.reject("No text");return;}
        // Android Binder has a size limit. Larger records should use file export.
        if(text.length()>150000){call.reject("Text too long for system share; export a file instead");return;}
        getActivity().runOnUiThread(()->{try{Intent send=new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT,text).putExtra(Intent.EXTRA_SUBJECT,call.getString("title","Moment Journal"));getActivity().startActivity(Intent.createChooser(send,null));call.resolve();}catch(Exception e){call.reject("Cannot open share sheet",e);}});
    }
    // V123 used a test versionName. Keep the user's enabled flag, but never
    // let the test build's throttle or ignored release suppress stable checks.
    private static final String RELEASE_LAST = "lastStable";
    private static final String RELEASE_IGNORE = "ignoreStable";
    private android.content.SharedPreferences updatePrefsStore122(){return getContext().getSharedPreferences("mj_release_122",Context.MODE_PRIVATE);}
    @PluginMethod public void updatePrefs122(PluginCall call){
        android.content.SharedPreferences p=updatePrefsStore122();android.content.SharedPreferences.Editor e=p.edit();
        Boolean enabled=call.getBoolean("enabled");String ignore=call.getString("ignore");
        if(enabled!=null)e.putBoolean("enabled",enabled);if(ignore!=null&&versionParts122(ignore)!=null)e.putString(RELEASE_IGNORE,ignore);
        if(!e.commit()){call.reject("Preference write failed");return;}JSObject r=new JSObject();r.put("enabled",p.getBoolean("enabled",true));call.resolve(r);
    }
    static int[] versionParts122(String s){if(s==null||!s.matches("[vV]?[0-9]{1,8}\\.[0-9]{1,8}(?:\\.[0-9]{1,8})?"))return null;String[] a=s.replaceFirst("^[vV]","").split("\\.");return new int[]{Integer.parseInt(a[0]),Integer.parseInt(a[1]),a.length>2?Integer.parseInt(a[2]):0};}
    static int compareRelease122(String a,String b){int[] x=versionParts122(a),y=versionParts122(b);if(x==null||y==null)throw new IllegalArgumentException("Unsupported version");for(int i=0;i<3;i++)if(x[i]!=y[i])return Integer.compare(x[i],y[i]);return 0;}
    private final java.util.concurrent.atomic.AtomicBoolean checkingRelease122=new java.util.concurrent.atomic.AtomicBoolean(false);
    @PluginMethod public void checkRelease122(PluginCall call){
        final boolean manual=Boolean.TRUE.equals(call.getBoolean("manual",false));final android.content.SharedPreferences p=updatePrefsStore122();long now=System.currentTimeMillis(),last=p.getLong(RELEASE_LAST,0);
        if((!manual&&(!p.getBoolean("enabled",true)||(now>=last&&now-last<86400000L)))||!checkingRelease122.compareAndSet(false,true)){JSObject r=new JSObject();r.put("skipped",true);call.resolve(r);return;}
        new Thread(()->{java.net.HttpURLConnection c=null;try{
            p.edit().putLong(RELEASE_LAST,System.currentTimeMillis()).apply();
            c=(java.net.HttpURLConnection)new java.net.URL("https://api.github.com/repos/pl8225/MomentJournal/releases/latest").openConnection();c.setConnectTimeout(8000);c.setReadTimeout(8000);c.setInstanceFollowRedirects(false);c.setRequestProperty("Accept","application/vnd.github+json");c.setRequestProperty("User-Agent","MomentJournal-update");
            int status=c.getResponseCode();if(status!=200)throw new IOException(status==404?"HTTP 404: no public stable Release or repository unavailable":status==403||status==429?"HTTP "+status+": GitHub access or rate limit":"HTTP "+status);
            java.io.ByteArrayOutputStream bytes=new java.io.ByteArrayOutputStream();try(java.io.InputStream in=c.getInputStream()){byte[] buf=new byte[4096];int n;while((n=in.read(buf))!=-1){if(bytes.size()+n>1048576)throw new IOException("Response too large");bytes.write(buf,0,n);}}
            org.json.JSONObject j=new org.json.JSONObject(bytes.toString("UTF-8"));String latest=j.getString("tag_name"),current=getContext().getPackageManager().getPackageInfo(getContext().getPackageName(),0).versionName;
            if(j.optBoolean("draft")||j.optBoolean("prerelease"))throw new IOException("Not a stable release");boolean newer=compareRelease122(latest,current)>0;String ignored=p.getString(RELEASE_IGNORE,"");
            if(!manual&&versionParts122(ignored)!=null&&compareRelease122(latest,ignored)<=0){JSObject r=new JSObject();r.put("skipped",true);call.resolve(r);return;}
            String url=j.getString("html_url");if(!url.equals("https://github.com/pl8225/MomentJournal/releases/tag/"+latest))throw new IOException("Unexpected release URL");
            JSObject r=new JSObject();r.put("newer",newer);r.put("latest",latest);r.put("current",current);r.put("url",url);String body=j.optString("body","");int limit=Math.min(body.length(),12000);
            if(limit>0&&Character.isHighSurrogate(body.charAt(limit-1)))limit--;
            r.put("body",body.substring(0,limit));r.put("truncated",body.length()>limit);call.resolve(r);
        }catch(Exception e){call.reject("Release check: "+(e instanceof java.net.SocketTimeoutException?"connection timeout":e instanceof java.net.UnknownHostException?"DNS lookup failed":e.getMessage()),e);}finally{if(c!=null)c.disconnect();checkingRelease122.set(false);}},"mj-release-check").start();
    }
    @PluginMethod public void openExternal(PluginCall call){
        try{Uri uri=Uri.parse(call.getString("url", ""));if(!"https".equals(uri.getScheme())||!("github.com".equalsIgnoreCase(uri.getHost())||"https://x.com/pl8225_".equals(uri.toString())||"https://t.me/pl8225".equals(uri.toString())))throw new IOException("Unsupported URL");getActivity().runOnUiThread(()->{try{getActivity().startActivity(new Intent(Intent.ACTION_VIEW,uri));call.resolve();}catch(Exception e){call.reject("Cannot open link",e);}});}catch(Exception e){call.reject("Invalid URL",e);}
    }
    @PluginMethod public void printReport(PluginCall call){
        getActivity().runOnUiThread(()->{try{PrintManager pm=(PrintManager)getContext().getSystemService(Context.PRINT_SERVICE);if(pm==null)throw new IOException("Print service unavailable");pm.print("Moment Journal",getBridge().getWebView().createPrintDocumentAdapter("Moment Journal"),null);call.resolve();}catch(Exception e){call.reject("Cannot print",e);}});
    }
    // Alpha 7: optional OS-scheduled device-local recovery points. This is NOT a portable
    // password-encrypted JSON backup. No password or plaintext is retained by WorkManager.
    private static final String RECOVERY_PREF_A7="mj_recovery_a7", RECOVERY_WORK_A7="moment-journal-recovery-a7";
    private static final Object RECOVERY_LOCK_A7=new Object();
    @PluginMethod public void recoveryInfoA7(PluginCall call){
        android.content.SharedPreferences p=getContext().getSharedPreferences(RECOVERY_PREF_A7,Context.MODE_PRIVATE);
        JSObject o=new JSObject();o.put("enabled",p.getBoolean("enabled",false));o.put("minutes",p.getInt("minutes",60));o.put("retain",p.getInt("retain",5));o.put("lastAt",p.getLong("lastAt",0));o.put("status",p.getString("status","never"));call.resolve(o);
    }
    @PluginMethod public void configureRecoveryA7(PluginCall call){
        boolean enabled=Boolean.TRUE.equals(call.getBoolean("enabled",false));int minutes=call.getInt("minutes",60),retain=call.getInt("retain",5);
        if(minutes<15||minutes>10080||retain<1||retain>20){call.reject("Invalid recovery options");return;}
        Context ctx=getContext().getApplicationContext();
        new Thread(()->{synchronized(RECOVERY_LOCK_A7){android.content.SharedPreferences p=ctx.getSharedPreferences(RECOVERY_PREF_A7,Context.MODE_PRIVATE);try{
            if(!p.edit().putBoolean("enabled",false).commit())throw new IOException("Cannot save schedule");
            WorkManager wm=WorkManager.getInstance(ctx);
            if(enabled){
                PeriodicWorkRequest req=new PeriodicWorkRequest.Builder(RecoveryWorkerA7.class,minutes,TimeUnit.MINUTES)
                    .setConstraints(new Constraints.Builder().setRequiresStorageNotLow(true).setRequiresBatteryNotLow(true).build()).build();
                // Persist the desired options before scheduling; worker checks the flag under the same lock.
                if(!p.edit().putInt("minutes",minutes).putInt("retain",retain).putBoolean("enabled",true).putString("status","scheduled").commit())throw new IOException("Cannot save schedule");
                wm.enqueueUniquePeriodicWork(RECOVERY_WORK_A7,ExistingPeriodicWorkPolicy.UPDATE,req).getResult().get(15,TimeUnit.SECONDS);
            }else{wm.cancelUniqueWork(RECOVERY_WORK_A7).getResult().get(15,TimeUnit.SECONDS);p.edit().putString("status","disabled").apply();}
            recoveryInfoA7(call);
        }catch(Exception e){p.edit().putBoolean("enabled",false).putString("status","error").commit();call.reject("Recovery scheduling failed",e);}}},"MJ-RecoveryConfig").start();
    }
    public static final class RecoveryWorkerA7 extends Worker {
        public RecoveryWorkerA7(@NonNull Context context,@NonNull WorkerParameters params){super(context,params);}
        @NonNull @Override public Result doWork(){
            synchronized(RECOVERY_LOCK_A7){Context ctx=getApplicationContext();android.content.SharedPreferences p=ctx.getSharedPreferences(RECOVERY_PREF_A7,Context.MODE_PRIVATE);
                if(!p.getBoolean("enabled",false)||isStopped())return Result.success();
                // Never create or initialize a missing database from a background task.
                if(!new File(ctx.getNoBackupFilesDir(),"moment-journal-v253.db").isFile()){p.edit().putString("status","error").apply();return Result.retry();}
                Store store=new Store(ctx);try{long at=store.createRecoveryA7(Math.max(1,Math.min(20,p.getInt("retain",5))));
                    android.content.SharedPreferences.Editor e=p.edit().putString("status",at>0?"saved":"unchanged");if(at>0)e.putLong("lastAt",at);e.apply();return Result.success();
                }catch(Exception e){p.edit().putString("status","error").apply();return Result.retry();}
                finally{store.closeRecoveryA7();}
            }
        }
    }
    // SAF tree access: only direct children, persistent user authorization; no broad storage permission.
    private static final String FOLDER_PREF="mj126_backup_folder", TREE="tree";
    private Uri backupTree() throws IOException {
        String raw=getContext().getSharedPreferences(FOLDER_PREF,Context.MODE_PRIVATE).getString(TREE,null);
        if(raw==null)throw new IOException("No folder selected");Uri tree=Uri.parse(raw);
        for(android.content.UriPermission p:getContext().getContentResolver().getPersistedUriPermissions())if(p.getUri().equals(tree)&&p.isReadPermission()&&p.isWritePermission())return tree;
        throw new IOException("Folder authorization expired");
    }
    @PluginMethod public void chooseBackupFolder(PluginCall call){
        Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION|Intent.FLAG_GRANT_WRITE_URI_PERMISSION|Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION|Intent.FLAG_GRANT_PREFIX_URI_PERMISSION);
        try{startActivityForResult(call,i,"folderChosen");}catch(Exception e){call.reject("Cannot choose folder",e);}
    }
    @ActivityCallback private synchronized void folderChosen(PluginCall call,ActivityResult result){
        if(call==null){pickerLostA7();return;}Intent data=result.getData();if(result.getResultCode()!=Activity.RESULT_OK||data==null||data.getData()==null){JSObject o=new JSObject();o.put("cancelled",true);call.resolve(o);return;}
        Uri tree=data.getData();try{int flags=data.getFlags()&(Intent.FLAG_GRANT_READ_URI_PERMISSION|Intent.FLAG_GRANT_WRITE_URI_PERMISSION);if(flags!=(Intent.FLAG_GRANT_READ_URI_PERMISSION|Intent.FLAG_GRANT_WRITE_URI_PERMISSION))throw new IOException("Read/write permission required");getContext().getContentResolver().takePersistableUriPermission(tree,flags);if(!getContext().getSharedPreferences(FOLDER_PREF,Context.MODE_PRIVATE).edit().putString(TREE,tree.toString()).remove("lastAt").commit())throw new IOException("Cannot save folder authorization");backupFolderInfo(call);}catch(Exception e){call.reject("Unable to persist folder access",e);}
    }
    @PluginMethod public void backupFolderInfo(PluginCall call){try{Uri tree=backupTree();Uri doc=DocumentsContract.buildDocumentUriUsingTree(tree,DocumentsContract.getTreeDocumentId(tree));String name=DocumentsContract.getTreeDocumentId(tree);try(Cursor c=getContext().getContentResolver().query(doc,new String[]{DocumentsContract.Document.COLUMN_DISPLAY_NAME},null,null,null)){if(c!=null&&c.moveToFirst()&&c.getString(0)!=null)name=c.getString(0);}JSObject o=new JSObject();o.put("available",true);o.put("treeToken",folderToken68(tree));o.put("name",name);o.put("lastAt",getContext().getSharedPreferences(FOLDER_PREF,Context.MODE_PRIVATE).getLong("lastAt",0));call.resolve(o);}catch(Exception e){JSObject o=new JSObject();o.put("available",false);call.resolve(o);}}
    private boolean backupName(String name){return name!=null && name.length()<=200 && (name.startsWith("MomentJournal-backup-")||name.startsWith("MomentJournal-full-")||name.startsWith("MomentJournal-local-")||name.startsWith("时记备份-")||name.startsWith("时记加密备份-")) && name.endsWith(".json");}
    private JSONArray folderRows(Uri tree)throws Exception{JSONArray rows=new JSONArray();Uri children=DocumentsContract.buildChildDocumentsUriUsingTree(tree,DocumentsContract.getTreeDocumentId(tree));try(Cursor c=getContext().getContentResolver().query(children,new String[]{DocumentsContract.Document.COLUMN_DOCUMENT_ID,DocumentsContract.Document.COLUMN_DISPLAY_NAME,DocumentsContract.Document.COLUMN_SIZE,DocumentsContract.Document.COLUMN_LAST_MODIFIED,DocumentsContract.Document.COLUMN_MIME_TYPE},null,null,null)){if(c==null)throw new IOException("Cannot enumerate folder");while(c.moveToNext()){if(!backupName(c.getString(1))||DocumentsContract.Document.MIME_TYPE_DIR.equals(c.getString(4)))continue;if(rows.length()>=1000)throw new IOException("Too many backups");rows.put(new JSONObject().put("id",c.getString(0)).put("name",c.getString(1)).put("size",c.getLong(2)).put("at",c.getLong(3)));}}return rows;}
    private Uri folderChild(Uri tree,String id)throws Exception{JSONArray rows=folderRows(tree);for(int i=0;i<rows.length();i++)if(rows.getJSONObject(i).getString("id").equals(id))return DocumentsContract.buildDocumentUriUsingTree(tree,id);throw new IOException("Not a managed backup");}
    // Compare the entire closed document without allocating another payload-sized buffer.
    private boolean matchesDocument(Uri uri,byte[] expected)throws IOException {
        try(InputStream in=getContext().getContentResolver().openInputStream(uri)){
            return matchesBytes(in,expected);
        }
    }
    private static boolean matchesBytes(InputStream in,byte[] expected)throws IOException {
        if(in==null)return false;
        byte[] chunk=new byte[32768];
        for(int offset=0;offset<expected.length;){
            int count=in.read(chunk,0,Math.min(chunk.length,expected.length-offset));
            if(count<=0)return false;
            for(int i=0;i<count;i++)if(chunk[i]!=expected[offset+i])return false;
            offset+=count;
        }
        return in.read()==-1;
    }
    private byte[] readFolderBytes(Uri uri)throws IOException{try(InputStream in=getContext().getContentResolver().openInputStream(uri);ByteArrayOutputStream out=new ByteArrayOutputStream()){if(in==null)throw new IOException("Cannot read document");byte[] b=new byte[8192];int n;while((n=in.read(b))!=-1){if(out.size()+n>LIMIT)throw new IOException("Backup too large");out.write(b,0,n);}return out.toByteArray();}}
    private String sha(byte[] b)throws Exception{byte[] d=java.security.MessageDigest.getInstance("SHA-256").digest(b);StringBuilder s=new StringBuilder();for(byte x:d)s.append(String.format(Locale.ROOT,"%02x",x&255));return s.toString();}
    private void checkFolderPayload(byte[] bytes)throws Exception{JSONObject obj=new JSONObject(new String(bytes,StandardCharsets.UTF_8));String f=obj.optString("format");if("MomentJournalEncrypted".equals(f)){if(obj.optInt("version")!=1||!"AES-256-GCM".equals(obj.optString("cipher"))||obj.optString("data").isEmpty())throw new IOException("Not a recognized encrypted backup");}else if("MomentJournal".equals(f)){if(!"full-backup".equals(obj.optString("exportType"))||obj.optJSONObject("data")==null)throw new IOException("Not a full backup");}else if(obj.optJSONArray("entries")==null||obj.optJSONObject("settings")==null||obj.optJSONArray("trash")==null||obj.optJSONArray("hrRecords")==null||obj.optJSONArray("templates")==null||obj.optJSONArray("groups")==null||obj.optJSONObject("groupPresets")==null)throw new IOException("Not a full legacy backup");}
    @PluginMethod public void listFolderBackups(PluginCall call){try{JSObject o=new JSObject();o.put("rows",folderRows(backupTree()));call.resolve(o);}catch(Exception e){call.reject("Folder inaccessible",e);}}
    @PluginMethod public void readFolderBackup(PluginCall call){try{Uri tree=backupTree();byte[] bytes=readFolderBytes(folderChild(tree,call.getString("id","")));checkFolderPayload(bytes);JSObject o=new JSObject();o.put("content",new String(bytes,StandardCharsets.UTF_8));o.put("sha256",sha(bytes));o.put("treeToken",folderToken68(tree));call.resolve(o);}catch(Exception e){call.reject("Backup read failed",e);}}
    // Never infer permission for a plaintext folder write from a missing bridge response.
    private void checkOutput72(Uri tree,boolean encrypted)throws Exception{
        if(!tree.equals(backupTree()))throw new IOException("Folder changed");
        if(!encrypted){
            JSONObject answer=new JSONObject(webStore68.getItem("momentJournal.transferSecurity.v1"));
            if(!answer.getBoolean("ok")||!answer.has("value"))throw new IOException("Policy unavailable");
            if(!answer.isNull("value")){
                JSONObject config=new JSONObject(answer.getString("value"));
                if(!Boolean.FALSE.equals(config.opt("encrypted")))throw new IOException("Plaintext not authorized");
            }
        }
    }
    // Rotate only backups created by Alpha 7's unified automatic scheduler. A filename alone
    // is not authority to delete. Each candidate must still match its verified byte hash.
    private synchronized boolean rotatePlainA7(Uri tree,String id,String digest,int retain){
        android.content.SharedPreferences p=getContext().getSharedPreferences("mj126_auto_rotation_a7",Context.MODE_PRIVATE);
        try{String key="tree-"+sha(tree.toString().getBytes(StandardCharsets.UTF_8));JSONArray rows=new JSONArray(p.getString(key,"[]"));
            ArrayList<JSONObject> list=new ArrayList<>();for(int i=0;i<rows.length();i++){JSONObject r=rows.optJSONObject(i);if(r!=null&&!id.equals(r.optString("id")))list.add(r);}
            list.add(new JSONObject().put("id",id).put("hash",digest).put("at",System.currentTimeMillis()));
            list.sort((a,b)->Long.compare(b.optLong("at"),a.optLong("at")));JSONArray staged=new JSONArray();for(JSONObject r:list)staged.put(r);
            if(!p.edit().putString(key,staged.toString()).commit())return false;
            JSONArray remaining=new JSONArray();boolean ok=true;for(int i=0;i<list.size();i++){JSONObject r=list.get(i);if(i<retain||id.equals(r.optString("id"))){remaining.put(r);continue;}
                try{Uri file=folderChild(tree,r.getString("id"));byte[] bytes=readFolderBytes(file);checkFolderPayload(bytes);
                    if(!sha(bytes).equals(r.getString("hash"))||"MomentJournalEncrypted".equals(new JSONObject(new String(bytes,StandardCharsets.UTF_8)).optString("format"))){ok=false;continue;}
                    checkOutput72(tree,false);
                    if(!digest.equals(SafCandidate72.digest(getContext().getContentResolver(),folderChild(tree,id)))||
                        !r.getString("hash").equals(SafCandidate72.digest(getContext().getContentResolver(),file)))
                        throw new IOException("Rotation target changed");
                    if(!DocumentsContract.deleteDocument(getContext().getContentResolver(),file))throw new IOException("Rotation failed");
                }catch(Exception e){remaining.put(r);ok=false;}
            }
            return p.edit().putString(key,remaining.toString()).commit()&&ok;
        }catch(Exception e){return false;}
    }
    @PluginMethod public synchronized void writeFolderBackup(PluginCall call){try{Uri tree=backupTree();
        String expectedTree=call.getString("expectedTree72");
        if(expectedTree!=null&&!folderToken68(tree).equals(expectedTree))throw new IOException("Folder authorization changed");
        String content=call.getString("content","");byte[] bytes=content.getBytes(StandardCharsets.UTF_8);if(bytes.length==0||bytes.length>LIMIT)throw new IOException("Invalid backup size");checkFolderPayload(bytes);
        boolean encrypted72="MomentJournalEncrypted".equals(new JSONObject(content).optString("format"));
        if(expectedTree!=null||encrypted72)SafCandidate72.envelope(content);
        checkOutput72(tree,encrypted72);
        Set<String> previous72=new HashSet<>();JSONArray existing72=folderRows(tree);
        for(int n=0;n<existing72.length();n++)previous72.add(existing72.getJSONObject(n).getString("id"));
        String name="MomentJournal-backup-"+System.currentTimeMillis()+"-"+UUID.randomUUID().toString().substring(0,8)+(new JSONObject(content).optString("format").equals("MomentJournalEncrypted")?"-encrypted":"")+".json";Uri parent=DocumentsContract.buildDocumentUriUsingTree(tree,DocumentsContract.getTreeDocumentId(tree));Uri file=DocumentsContract.createDocument(getContext().getContentResolver(),parent,"application/json",name);if(file==null||!tree.getAuthority().equals(file.getAuthority())||previous72.contains(DocumentsContract.getDocumentId(file)))throw new IOException("Cannot create new file");
        checkOutput72(tree,encrypted72);try{try(OutputStream out=getContext().getContentResolver().openOutputStream(file,"wt")){if(out==null)throw new IOException("Cannot open backup file");out.write(bytes);out.flush();}if(!matchesDocument(file,bytes))throw new IOException("Backup read-back failed");checkOutput72(tree,encrypted72);}catch(Exception e){throw new IOException("Unverified candidate retained",e);}JSObject o=new JSObject();o.put("name",name);o.put("id",DocumentsContract.getDocumentId(file));o.put("sha256",sha(bytes));o.put("treeToken",folderToken68(tree));if(Boolean.TRUE.equals(call.getBoolean("managedAutoA7",false))&&!"MomentJournalEncrypted".equals(new JSONObject(content).optString("format"))){int retain=Math.max(1,Math.min(20,call.getInt("retainPlainA7",3)));o.put("rotationWarning",!rotatePlainA7(tree,DocumentsContract.getDocumentId(file),sha(bytes),retain));}getContext().getSharedPreferences(FOLDER_PREF,Context.MODE_PRIVATE).edit().putLong("lastAt",System.currentTimeMillis()).apply();call.resolve(o);}catch(Exception e){call.reject("Folder backup failed",e);}}
    // Restart-safe encrypted migration candidate. Deletion is never part of staging.
    @PluginMethod public synchronized void stageMigration72(PluginCall call){
        try{
            Uri tree=backupTree();String source=call.getString("sourceId",""),hash=call.getString("sourceHash","");
            String token=folderToken68(tree),security=securitySnapshot72();
            if(!token.equals(call.getString("treeToken",""))||!hash.matches("[a-f0-9]{64}")||
                !Boolean.TRUE.equals(new JSONObject(security).opt("encrypted")))throw new IOException("Policy changed");
            Uri original=folderChild(tree,source);
            if(!hash.equals(SafCandidate72.digest(getContext().getContentResolver(),original)))throw new IOException("Source changed");
            SafCandidate72.Result result=SafCandidate72.write(getContext(),tree,
                "migration/"+SafCandidate72.hash(source)+"/"+hash+"/"+SafCandidate72.hash(security),
                call.getString("content",""),()->{
                    if(!security.equals(securitySnapshot72())||!tree.equals(backupTree()))throw new IOException("Policy changed");
                });
            if(source.equals(result.id))throw new IOException("Invalid destination");
            JSObject out=new JSObject();out.put("id",result.id);out.put("sha256",result.sha);
            out.put("treeToken",token);out.put("resumed",result.resumed);out.put("securityHash",SafCandidate72.hash(security));
            call.resolve(out);
        }catch(Exception e){call.reject("Unable to verify migration candidate");}
    }
    // Caller must explicitly authorize removal after verifying a replacement. Reject changed files.
    @PluginMethod public synchronized void removeFolderBackup(PluginCall call){try{Uri file=folderChild(backupTree(),call.getString("id",""));byte[] b=readFolderBytes(file);checkFolderPayload(b);if(!sha(b).equals(call.getString("sha256","")))throw new IOException("Backup changed");if(!DocumentsContract.deleteDocument(getContext().getContentResolver(),file))throw new IOException("Cannot delete original");call.resolve();}catch(Exception e){call.reject("Original kept; deletion failed",e);}}

    private String folderToken68(Uri tree)throws Exception{return sha(tree.toString().getBytes(StandardCharsets.UTF_8));}
    // A migration must still have both verified files in the same authorized tree.
    // This is deliberately not a generic delete capability. The JS caller also
    // decrypts the replacement and checks it equals the original before calling.
    @PluginMethod public synchronized void finishFolderMigration68(PluginCall call){try{
        Uri tree=backupTree();String token=call.getString("treeToken", "");
        if(!folderToken68(tree).equals(token))throw new IOException("Folder changed");
        String sourceId=call.getString("sourceId", ""),targetId=call.getString("targetId", "");
        if(sourceId.isEmpty()||targetId.isEmpty()||sourceId.equals(targetId))throw new IOException("Invalid migration files");
        Uri source=folderChild(tree,sourceId),target=folderChild(tree,targetId);
        byte[] replacement=readFolderBytes(target),original=readFolderBytes(source);
        checkFolderPayload(replacement);checkFolderPayload(original);
        if(!"MomentJournalEncrypted".equals(new JSONObject(new String(replacement,StandardCharsets.UTF_8)).optString("format"))||"MomentJournalEncrypted".equals(new JSONObject(new String(original,StandardCharsets.UTF_8)).optString("format")))throw new IOException("Invalid migration formats");
        if(!sha(original).equals(call.getString("sourceHash",""))||!sha(replacement).equals(call.getString("targetHash",""))||!backupTree().equals(tree))throw new IOException("Migration files changed");
        String sec=securitySnapshot72();
        if(!Boolean.TRUE.equals(new JSONObject(sec).opt("encrypted"))||
            !SafCandidate72.hash(sec).equals(call.getString("securityHash",""))||
            !backupTree().equals(tree))throw new IOException("Security changed");
        String operation="migration/"+SafCandidate72.hash(sourceId)+"/"+sha(original)+"/"+SafCandidate72.hash(sec);
        SafCandidate72.requireVerified(getContext(),tree,operation,targetId,sha(replacement));
        if(!DocumentsContract.deleteDocument(getContext().getContentResolver(),source))throw new IOException("Cannot delete original");
        call.resolve();
    }catch(Exception e){call.reject("Migration not completed; original retained if deletion was not performed",e);}}

    public static final class Store {
        private static final String ALIAS="MomentJournal.store.v253";
        private static final String HEART_DRAFT_130="momentJournal.heartDraft130";
        private static final Set<String> KEYS=new HashSet<>(Arrays.asList("momentJournal.v1","momentJournal.transferSecurity.v1","momentJournal.auto32","momentJournal.recent35","mj18.ble","mj17.liveHR","momentJournal.backupOptions253",HEART_DRAFT_130));
        private static final Set<String> EXTRA=new HashSet<>(Arrays.asList("momentJournal.settingsPosition42","momentJournal.toolbar49","momentJournal.settingsQuick55","momentJournal.folds58","momentJournal.positions58","momentJournal.export22","momentJournal.beforeImport22"));
        private static boolean extra(String k){return EXTRA.contains(k)||k.matches("momentJournal\\.backupHistory25\\.(auto|safe)\\.[0-9]+\\.[a-f0-9]{12}");}
        private static void validate(String k,String value)throws Exception{if("momentJournal.export22".equals(k)){if(!Arrays.asList("md","json","csv","xlsx","html","pdf").contains(value))throw new IOException("Invalid format");}else new JSONTokener(value).nextValue();}
        private List<String> allKeys(){List<String> keys=new ArrayList<>();try(Cursor c=db.rawQuery("SELECT k FROM kv ORDER BY k",null)){while(c.moveToNext())keys.add(c.getString(0));}return keys;}
        private boolean marker(String marker){try(Cursor c=db.rawQuery("SELECT k FROM meta WHERE k=?",new String[]{marker})){return c.moveToFirst();}}
        private final Context ctx;private SQLiteDatabase db;private SecretKey key;
        Store(Context ctx){this.ctx=ctx;}
        private void open() throws Exception {
            if(db!=null&&db.isOpen()&&key!=null)return;
            File f=new File(ctx.getNoBackupFilesDir(),"moment-journal-v253.db");
            if(!f.exists()&&ctx.getSharedPreferences("mj253",Context.MODE_PRIVATE).getBoolean("migrated",false))throw new IOException("Migrated database is missing; do not overwrite");
            KeyStore ks=KeyStore.getInstance("AndroidKeyStore");ks.load(null);
            if(!ks.containsAlias(ALIAS)){
                if(f.exists()&&f.length()>0)throw new IOException("Database key missing; do not overwrite");
                KeyGenerator kg=KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES,"AndroidKeyStore");kg.init(new KeyGenParameterSpec.Builder(ALIAS,KeyProperties.PURPOSE_ENCRYPT|KeyProperties.PURPOSE_DECRYPT).setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).setKeySize(256).build());kg.generateKey();
            }
            key=(SecretKey)ks.getKey(ALIAS,null);if(key==null)throw new IOException("Key unavailable");
            db=SQLiteDatabase.openOrCreateDatabase(f,null);try{db.execSQL("PRAGMA synchronous=FULL");try(Cursor bc=db.rawQuery("PRAGMA busy_timeout=5000",null)){bc.moveToFirst();}catch(Exception ignored){}
            db.execSQL("CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY NOT NULL,v BLOB NOT NULL)");
            db.execSQL("CREATE TABLE IF NOT EXISTS snapshots (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, v BLOB NOT NULL)");
            db.execSQL("CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY NOT NULL)");}catch(Exception e){db.close();db=null;throw e;}
        }
        private byte[] enc(String name,String value)throws Exception{
            byte[] plain=value.getBytes(StandardCharsets.UTF_8);
            if(plain.length>STORE_LIMIT)throw new IOException("Data too large");
            Cipher c=Cipher.getInstance("AES/GCM/NoPadding");
            c.init(Cipher.ENCRYPT_MODE,key);
            c.updateAAD(name.getBytes(StandardCharsets.UTF_8));
            byte[] iv=c.getIV();
            if(iv==null||iv.length!=12)throw new IOException("Invalid IV");
            // The existing envelope is IV + ciphertext + 128-bit tag. For large
            // journals, avoid a second full-sized result and copy in this layer.
            if("momentJournal.v1".equals(name)&&plain.length>=65536&&c.getOutputSize(plain.length)==plain.length+16){
                byte[] out=new byte[iv.length+plain.length+16];
                System.arraycopy(iv,0,out,0,iv.length);
                int n=c.doFinal(plain,0,plain.length,out,iv.length);
                if(n!=plain.length+16)throw new IOException("Incomplete ciphertext");
                return out;
            }
            byte[] body=c.doFinal(plain);
            byte[] out=Arrays.copyOf(iv,iv.length+body.length);
            System.arraycopy(body,0,out,iv.length,body.length);
            return out;
        }
        private String dec(String name,byte[] data)throws Exception{
            if(data.length<28)throw new IOException("Invalid ciphertext");Cipher c=Cipher.getInstance("AES/GCM/NoPadding");c.init(Cipher.DECRYPT_MODE,key,new GCMParameterSpec(128,Arrays.copyOf(data,12)));c.updateAAD(name.getBytes(StandardCharsets.UTF_8));return new String(c.doFinal(data,12,data.length-12),StandardCharsets.UTF_8);
        }
        // CursorWindow cannot hold very large rows; retrieve encrypted values in bounded chunks.
        private byte[] blob(String table,String col,String k)throws Exception{
            int size;try(Cursor c=db.rawQuery("SELECT length(v) FROM "+table+" WHERE "+col+"=?",new String[]{k})){if(!c.moveToFirst())return null;size=c.getInt(0);}
            return readChunks121(table,col,k,size,null);
        }
        private byte[] readChunks121(String table,String col,String k,int size,byte[] first)throws Exception{
            if(size<28||size>STORE_LIMIT+28)throw new IOException("Invalid blob size");
            if(first!=null&&first.length==size)return first;
            byte[] out=new byte[size];
            if(first!=null)System.arraycopy(first,0,out,0,first.length);
            for(int off=first==null?0:first.length;off<size;off+=262144){try(Cursor c=db.rawQuery("SELECT substr(v,?,?) FROM "+table+" WHERE "+col+"=?",new String[]{String.valueOf(off+1),"262144",k})){if(!c.moveToFirst())throw new IOException("Missing chunk");byte[] b=c.getBlob(0);if(b.length!=Math.min(262144,size-off))throw new IOException("Incomplete blob");System.arraycopy(b,0,out,off,b.length);}}
            return out;
        }
        // Read a coherent native snapshot. DB values originate in JSON.stringify.
        // Never include security, device identifiers or backup history in a portable file.
        synchronized String[] portableSnapshot72()throws Exception{
            if(!new File(ctx.getNoBackupFilesDir(),"moment-journal-v253.db").isFile())throw new IOException("Missing database");
            open();db.beginTransactionNonExclusive();
            try{
                if(!migrated())throw new IOException("Not ready");
                String raw=get("momentJournal.v1"),security=get("momentJournal.transferSecurity.v1");
                if(raw==null||security==null)throw new IOException("Incomplete store");
                StringBuilder prefs=new StringBuilder("{");
                String[][] keys={{"recent","momentJournal.recent35"},{"quick","momentJournal.settingsQuick55"},
                    {"folds","momentJournal.folds58"},{"reading","momentJournal.positions58"},{"export","momentJournal.export22"}};
                for(String[] kv:keys){
                    String v=get(kv[1]);if(v==null)continue;
                    if(kv[0].equals("export")){
                        if(!v.matches("json|xlsx|md|csv|html|pdf"))continue;
                        v=JSONObject.quote(v);
                    }else if(!(v.startsWith("{")||v.startsWith("[")))throw new IOException("Invalid preference");
                    if(prefs.length()>1)prefs.append(',');
                    prefs.append(JSONObject.quote(kv[0])).append(':').append(v);
                }
                String result="{\"state\":"+raw+",\"preferences\":"+prefs+"}}";
                JSONObject state=new JSONObject(result).getJSONObject("state");
                for(String key:new String[]{"entries","trash","groups","hrRecords","templates"})state.getJSONArray(key);
                state.getJSONObject("groupPresets");state.getJSONObject("settings");
                db.setTransactionSuccessful();
                return new String[]{security,result};
            }finally{db.endTransaction();}
        }
        // Internal worker only. Never initialize a missing store or stringify an entire journal twice.
        synchronized String readForDelivery72(String k)throws Exception{
            if(!"momentJournal.v1".equals(k)&&!"momentJournal.transferSecurity.v1".equals(k))throw new IOException("Invalid key");
            if(!new File(ctx.getNoBackupFilesDir(),"moment-journal-v253.db").isFile())throw new IOException("Database unavailable");
            open();if(!migrated())throw new IOException("Store not ready");
            String value=get(k);if(value==null)throw new IOException("Missing record");return value;
        }
        // Called only inside the journal transaction. Fetch the length and the
        // first bounded chunk together, never a full unbounded CursorWindow.
        private byte[] journalCurrent121(String k)throws Exception{
            int size;byte[] first;
            try(Cursor c=db.rawQuery("SELECT length(v),substr(v,1,262144) FROM kv WHERE k=?",new String[]{k})){
                if(!c.moveToFirst())return null;
                size=c.getInt(0);
                first=c.getBlob(1);
                if(first==null||first.length!=Math.min(262144,size))throw new IOException("Incomplete journal");
            }
            return readChunks121("kv","k",k,size,first);
        }
        private String get(String k)throws Exception{byte[] b=blob("kv","k",k);return b==null?null:dec(k,b);}
        private byte[] put(String k,String v)throws Exception{
            byte[] encrypted=enc(k,v);
            storeCipher121(k,encrypted);
            return encrypted;
        }
        private void storeCipher121(String k,byte[] encrypted)throws IOException{
            ContentValues cv=new ContentValues();cv.put("k",k);cv.put("v",encrypted);
            if(db.insertWithOnConflict("kv",null,cv,SQLiteDatabase.CONFLICT_REPLACE)<0)throw new IOException("Database write failed");
        }
        // Verify exact ciphertext inside the transaction without a second large
        // decrypted string or an unbounded CursorWindow allocation.
        private void verifyJournal72(String k,byte[] encrypted)throws IOException{
            for(int off=0;off<encrypted.length;off+=262144){
                try(Cursor c=db.rawQuery("SELECT length(v),substr(v,?,262144) FROM kv WHERE k=?",
                        new String[]{String.valueOf(off+1),k})){
                    if(!c.moveToFirst()||c.getInt(0)!=encrypted.length)throw new IOException("Missing journal");
                    byte[] chunk=c.getBlob(1);
                    if(chunk.length!=Math.min(262144,encrypted.length-off))throw new IOException("Short journal");
                    if(chunk.length==encrypted.length){
                        if(!Arrays.equals(chunk,encrypted))throw new IOException("Journal mismatch");
                    }else for(int i=0;i<chunk.length;i++)if(chunk[i]!=encrypted[off+i])throw new IOException("Journal mismatch");
                }
            }
        }
        // Pending and desired are byte-identical. Pass the long candidate once.
        @JavascriptInterface public String confirmJournal72(String session,String sequence,String expected,String next){
            return commitJournal68(session,sequence,expected,next,next);
        }
        private boolean migrated(){try(Cursor c=db.rawQuery("SELECT k FROM meta WHERE k='migration-v1'",null)){return c.moveToFirst();}}
        private static String ok(Object v){try{return new JSONObject().put("ok",true).put("value",v==null?JSONObject.NULL:v).toString();}catch(Exception e){return fail();}}
        private static String fail(){return "{\"ok\":false}";}
        private static void check(String k){if(!KEYS.contains(k)&&!extra(k))throw new IllegalArgumentException("Unknown storage key");}
        @JavascriptInterface public synchronized String initialize(String old){
            try{open();JSONObject input=new JSONObject(old);boolean existing=migrated();if(!marker("migration-v1260-alpha1")){
                db.beginTransaction();try{for(Iterator<String> i=input.keys();i.hasNext();){String k=i.next();check(k);if(existing&&!extra(k))continue;if(get(k)!=null)continue;String v=input.getString(k);validate(k,v);put(k,v);if(!v.equals(get(k)))throw new IOException("Verification failed");}if(!existing)db.execSQL("INSERT INTO meta(k) VALUES('migration-v1')");db.execSQL("INSERT INTO meta(k) VALUES('migration-v1260-alpha1')");db.setTransactionSuccessful();}finally{db.endTransaction();}
            }
            for(String k:allKeys()){check(k);String v=get(k);if(v!=null)validate(k,v);}
            if(!ctx.getSharedPreferences("mj253",Context.MODE_PRIVATE).edit().putBoolean("migrated",true).commit())throw new IOException("Migration marker could not be saved");
            return ok(true);}catch(Exception e){return fail();}
        }
        // Isolated one-shot diagnostic preference. No diary data or report is persisted.
        @JavascriptInterface public synchronized String setNextDiagnosticT7B6(boolean on){try{return ctx.getSharedPreferences("mj-diagnostics",Context.MODE_PRIVATE).edit().putBoolean("nextLaunch",on).commit()?ok(true):fail();}catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String takeNextDiagnosticT7B6(){try{android.content.SharedPreferences p=ctx.getSharedPreferences("mj-diagnostics",Context.MODE_PRIVATE);boolean on=p.getBoolean("nextLaunch",false);if(on&&!p.edit().remove("nextLaunch").commit())return fail();return ok(on);}catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String getDiagnosticConfig94(){try{return ok(ctx.getSharedPreferences("mj-diagnostics",Context.MODE_PRIVATE).getString("config94",""));}catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String setDiagnosticConfig94(String raw){try{
            if(raw==null||raw.length()>512)return fail();JSONObject j=new JSONObject(raw);if(j.length()!=5)return fail();
            String mode=j.getString("mode"),label=j.getString("label");if(!java.util.Arrays.asList("standard","deep","target").contains(mode)||!java.util.Arrays.asList("auto","A","B").contains(label)||!(j.get("trace") instanceof Boolean)||!(j.get("monitor") instanceof Boolean))return fail();
            JSONArray a=j.getJSONArray("scopes");if(a.length()<1||a.length()>8)return fail();java.util.HashSet<String> seen=new java.util.HashSet<>();for(int i=0;i<a.length();i++){String k=a.getString(i);if(!java.util.Arrays.asList("touch","routes","cache","editor","layout","save","heart","frames").contains(k)||!seen.add(k))return fail();}
            return ctx.getSharedPreferences("mj-diagnostics",Context.MODE_PRIVATE).edit().putString("config94",j.toString()).commit()?ok(true):fail();
        }catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String getItem(String k){try{check(k);open();if(!migrated())return fail();return ok(get(k));}catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String setItem(String k,String v){try{check(k);open();if(!migrated())return fail();validate(k,v);put(k,v);return ok(true);}catch(Exception e){return fail();}}
        // Both the asynchronous typing path and a synchronous navigation/lock
        // barrier use the same monitor and SQLite CAS. A queued write can never
        // replace a newer committed state. The barrier accepts exactly its known
        // in-flight snapshot, not an arbitrary stale database value.
        // Process-wide fence also rejects jobs from a replaced WebView. CAS alone
        // would permit ABA (old A -> pending B -> synchronous A -> stale B).
        private static final Object JOURNAL_FENCE68=new Object();
        private static String journalSession68;
        private static long journalSequence68;
        @JavascriptInterface public String beginJournalSession68(){synchronized(JOURNAL_FENCE68){journalSession68=UUID.randomUUID().toString();journalSequence68=0;return ok(journalSession68);}}
        @JavascriptInterface public String commitJournal68(String session,String sequence,String expected,String queued,String next){
            return commit121(session,sequence,expected,queued,next,null);
        }
        // Same fence, validation, CAS, verification and acknowledgement. Timings
        // are opt-in, request-local, and never expose payloads or absolute clocks.
        @JavascriptInterface public String profileJournal121(String session,String sequence,String expected,String queued,String next){
            long[] stamps=new long[10];stamps[0]=System.nanoTime();
            String result=commit121(session,sequence,expected,queued,next,stamps);
            try{
                JSONObject reply=new JSONObject(result);JSONArray spans=new JSONArray();
                for(int i=1;i<stamps.length;i++)spans.put(stamps[i]==0||stamps[i-1]==0?JSONObject.NULL:(Object)((stamps[i]-stamps[i-1])/1000L));
                return reply.put("us121",spans).toString();
            }catch(Exception ignored){return result;}
        }
        private synchronized String commit121(String session,String sequence,String expected,String queued,String next,long[] t){
            final String k="momentJournal.v1";
            synchronized(JOURNAL_FENCE68){try{
                if(t!=null)t[1]=System.nanoTime();
                long seq=Long.parseLong(sequence);
                if(session==null||!session.equals(journalSession68)||seq<=journalSequence68)return ok("stale");
                journalSequence68=seq;
                open();if(!migrated()||next==null)return fail();validate(k,next);
                if(t!=null)t[2]=System.nanoTime();
                db.beginTransaction();try{
                    if(t!=null)t[3]=System.nanoTime();
                    byte[] disk=journalCurrent121(k);
                    if(t!=null)t[4]=System.nanoTime();
                    String current=disk==null?null:dec(k,disk);
                    if(!Objects.equals(current,expected)&&(queued==null||!Objects.equals(current,queued)))return ok("conflict");
                    boolean changed=!next.equals(current);
                    if(t!=null)t[5]=System.nanoTime();
                    if(changed){
                        byte[] encrypted=enc(k,next);
                        if(t!=null)t[6]=System.nanoTime();
                        storeCipher121(k,encrypted);
                        if(t!=null)t[7]=System.nanoTime();
                        verifyJournal72(k,encrypted);
                    }else if(t!=null)t[6]=t[7]=t[5];
                    if(t!=null)t[8]=System.nanoTime();
                    db.setTransactionSuccessful();
                }finally{db.endTransaction();}
                if(t!=null)t[9]=System.nanoTime();
                return ok("committed");
            }catch(Exception e){return fail();}}
        }
        // V68: compare every expected value before changing any field. SQLite owns
        // the commit boundary; a failed write or process interruption cannot leave
        // security settings and managed snapshots at different migration revisions.
        @JavascriptInterface public synchronized String compareAndSetBatch68(String json){
            synchronized(JOURNAL_FENCE68){return commitBatch85(json);}
        }
        private String commitBatch85(String json){
            try{
                open();if(!migrated())return fail();JSONArray rows=new JSONArray(json);
                if(rows.length()<1||rows.length()>10000)throw new IOException("Invalid transaction size");
                JSONObject meta=rows.getJSONObject(0);
                if(journalSession68==null||!journalSession68.equals(meta.opt("session85")))return fail();
                Set<String> seen=new HashSet<>();
                for(int i=0;i<rows.length();i++){
                    JSONObject r=rows.getJSONObject(i);String k=r.getString("key");check(k);
                    if(!seen.add(k)||!r.has("expected")||!r.has("next")||(r.isNull("next")&&!HEART_DRAFT_130.equals(k)))throw new IOException("Invalid transaction field");
                    if((!r.isNull("expected")&&!(r.get("expected") instanceof String))||(!r.isNull("next")&&!(r.get("next") instanceof String)))throw new IOException("Invalid transaction value");
                    if(!r.isNull("next"))validate(k,r.getString("next"));
                }
                db.beginTransaction();try{
                    if(meta.has("securityExpected85")){
                        String sec=meta.isNull("securityExpected85")?null:meta.getString("securityExpected85");
                        if(!Objects.equals(sec,get("momentJournal.transferSecurity.v1")))throw new IOException("Security policy changed");
                    }
                    for(int i=0;i<rows.length();i++){
                        JSONObject r=rows.getJSONObject(i);String k=r.getString("key");
                        String expected=r.isNull("expected")?null:r.getString("expected");
                        if(!Objects.equals(expected,get(k)))throw new IOException("Transaction conflict");
                    }
                    for(int i=0;i<rows.length();i++){
                        JSONObject r=rows.getJSONObject(i);String k=r.getString("key");
                        if(r.isNull("next")){
                            db.delete("kv","k=?",new String[]{k});
                            if(get(k)!=null)throw new IOException("Draft deletion verification failed");
                        }else{
                            String v=r.getString("next");
                            if(r.isNull("expected")||!v.equals(r.getString("expected"))){put(k,v);if(!v.equals(get(k)))throw new IOException("Transaction verification failed");}
                        }
                    }
                    db.setTransactionSuccessful();
                }finally{db.endTransaction();}
                return ok(true);
            }catch(Exception e){return fail();}
        }
        @JavascriptInterface public synchronized String removeItem(String k){try{check(k);open();if(!migrated())return fail();return ok(db.delete("kv","k=?",new String[]{k})>0);}catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String listKeys(){try{open();if(!migrated())return fail();return ok(new JSONArray(allKeys()));}catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String listBackups(){try{open();JSONArray arr=new JSONArray();try(Cursor c=db.rawQuery("SELECT id, at FROM snapshots ORDER BY id DESC",null)){while(c.moveToNext())arr.put(new JSONObject().put("id",c.getLong(0)).put("at",c.getLong(1)));}return ok(arr);}catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String backup(int minutes,int retain,boolean force){
            try{open();if(!migrated()||minutes<5||minutes>1440||retain<1||retain>20)return fail();String current=get("momentJournal.v1");if(current==null)return ok(false);long now=System.currentTimeMillis();db.beginTransaction();try{
                try(Cursor c=db.rawQuery("SELECT id,at FROM snapshots ORDER BY id DESC LIMIT 1",null)){if(c.moveToFirst()&&!force){long prev=c.getLong(1);if(now>=prev&&now-prev<minutes*60000L || current.equals(dec("snapshot:"+prev,blob("snapshots","id",String.valueOf(c.getLong(0)))))){db.setTransactionSuccessful();return ok(false);}}}
                ContentValues cv=new ContentValues();cv.put("at",now);cv.put("v",enc("snapshot:"+now,current));if(db.insert("snapshots",null,cv)<0)throw new IOException("Backup failed");db.execSQL("DELETE FROM snapshots WHERE id NOT IN (SELECT id FROM snapshots ORDER BY id DESC LIMIT "+retain+")");db.setTransactionSuccessful();return ok(true);
            }finally{db.endTransaction();}}catch(Exception e){return fail();}
        }
        @JavascriptInterface public synchronized String readBackup(String id){try{open();try(Cursor c=db.rawQuery("SELECT at FROM snapshots WHERE id=?",new String[]{id})){return c.moveToFirst()?ok(dec("snapshot:"+c.getLong(0),blob("snapshots","id",id))):fail();}}catch(Exception e){return fail();}}
        // Separate table: old snapshots and portable backups are never rotated by this feature.
        private void recoveryTableA7(){db.execSQL("CREATE TABLE IF NOT EXISTS recovery_a7 (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, v BLOB NOT NULL)");}
        synchronized void closeRecoveryA7(){if(db!=null){db.close();db=null;}key=null;}
        synchronized long createRecoveryA7(int retain)throws Exception{
            open();if(!migrated())throw new IOException("Database not initialized");db.beginTransaction();try{
                recoveryTableA7();String raw=get("momentJournal.v1");if(raw==null){db.setTransactionSuccessful();return 0;}
                if(new JSONObject(raw).optJSONArray("entries")==null)throw new IOException("Invalid state");
                try(Cursor c=db.rawQuery("SELECT id,at FROM recovery_a7 ORDER BY id DESC LIMIT 1",null)){
                    if(c.moveToFirst()&&raw.equals(dec("recovery-a7:"+c.getLong(1),blob("recovery_a7","id",String.valueOf(c.getLong(0)))))){db.setTransactionSuccessful();return 0;}
                }
                long at=System.currentTimeMillis();ContentValues cv=new ContentValues();cv.put("at",at);cv.put("v",enc("recovery-a7:"+at,raw));long id=db.insert("recovery_a7",null,cv);if(id<0)throw new IOException("Snapshot write failed");
                if(!raw.equals(dec("recovery-a7:"+at,blob("recovery_a7","id",String.valueOf(id)))))throw new IOException("Snapshot verification failed");
                db.execSQL("DELETE FROM recovery_a7 WHERE id NOT IN (SELECT id FROM recovery_a7 ORDER BY id DESC LIMIT "+Math.max(1,Math.min(20,retain))+")");db.setTransactionSuccessful();return at;
            }finally{db.endTransaction();}
        }
        @JavascriptInterface public synchronized String listRecoveryA7(){try{open();if(!migrated())return fail();recoveryTableA7();JSONArray rows=new JSONArray();try(Cursor c=db.rawQuery("SELECT id,at FROM recovery_a7 ORDER BY id DESC",null)){while(c.moveToNext())rows.put(new JSONObject().put("id",c.getLong(0)).put("at",c.getLong(1)));}return ok(rows);}catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String readRecoveryA7(String id){try{open();if(!migrated())return fail();recoveryTableA7();db.beginTransaction();try{String raw=null;try(Cursor c=db.rawQuery("SELECT at FROM recovery_a7 WHERE id=?",new String[]{id})){if(c.moveToFirst())raw=dec("recovery-a7:"+c.getLong(0),blob("recovery_a7","id",id));}if(raw==null||new JSONObject(raw).optJSONArray("entries")==null)return fail();db.setTransactionSuccessful();return ok(raw);}finally{db.endTransaction();}}catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String deleteRecoveryA7(String id){try{open();if(!migrated())return fail();recoveryTableA7();return ok(db.delete("recovery_a7","id=?",new String[]{id})>0);}catch(Exception e){return fail();}}
        @JavascriptInterface public synchronized String integrity(){
            try{open();if(!migrated())return fail();try(Cursor c=db.rawQuery("PRAGMA quick_check",null)){if(!c.moveToFirst()||!"ok".equals(c.getString(0)))return fail();}
                int n=0;for(String k:allKeys()){check(k);String v=get(k);if(v!=null){validate(k,v);n++;}}
                int b=0;try(Cursor c=db.rawQuery("SELECT id,at FROM snapshots",null)){while(c.moveToNext()){String id=String.valueOf(c.getLong(0));String raw=dec("snapshot:"+c.getLong(1),blob("snapshots","id",id));if(new JSONObject(raw).optJSONArray("entries")==null)throw new IOException("Invalid snapshot");b++;}}
                int r=0;try(Cursor c=db.rawQuery("SELECT id,at FROM recovery_a7",null)){while(c.moveToNext()){String id=String.valueOf(c.getLong(0));String raw=dec("recovery-a7:"+c.getLong(1),blob("recovery_a7","id",id));if(new JSONObject(raw).optJSONArray("entries")==null)throw new IOException("Invalid recovery point");r++;}}return ok(new JSONObject().put("fields",n).put("backups",b).put("recovery",r));
            }catch(Exception e){return fail();}
        }
        @JavascriptInterface public synchronized String deleteBackup(String id){try{open();return ok(db.delete("snapshots","id=?",new String[]{id})>0);}catch(Exception e){return fail();}}
    }
}
