package com.qneruck.momentjournal;

import android.content.*;
import android.net.Uri;
import android.util.AtomicFile;
import androidx.work.*;
import com.getcapacitor.*;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import java.util.concurrent.*;
import org.json.JSONObject;
import static com.qneruck.momentjournal.SafCandidate72.*;

/**
 * Experiment: deliver a verified, already encrypted portable snapshot. The worker
 * never gets a password, an unwrapped file key or an interactive authentication API.
 * Only the latest pending upload is retained. WorkManager stores a ticket only.
 */
@CapacitorPlugin(name="MJPortable72")
public final class Portable72Plugin extends Plugin {
    static final String NAME="mj72.encrypted.outbox";
    private static final Object LOCK=new Object();
    private static final ExecutorService IO=Executors.newSingleThreadExecutor();
    private static SharedPreferences prefs(Context c){return c.getSharedPreferences(NAME,0);}
    private static AtomicFile spool(Context c,String id){
        String safe=UUID.fromString(id).toString();
        return new AtomicFile(new File(c.getNoBackupFilesDir(),NAME+"."+safe));
    }
    private static boolean enabled(Context c){return prefs(c).getBoolean("enabled",false);}
    private static boolean live(Context c,String ticket){
        return enabled(c)&&ticket!=null&&ticket.equals(prefs(c).getString("ticket",""));
    }
    private static void schedule(Context c,String ticket,ExistingWorkPolicy policy)throws Exception{
        Data data=new Data.Builder().putString("ticket",ticket).build();
        OneTimeWorkRequest req=new OneTimeWorkRequest.Builder(Delivery.class)
            .setInputData(data).setConstraints(new Constraints.Builder()
                .setRequiresStorageNotLow(true).build())
            .setBackoffCriteria(BackoffPolicy.EXPONENTIAL,30,TimeUnit.SECONDS).build();
        WorkManager.getInstance(c).enqueueUniqueWork(NAME,policy,req).getResult().get(15,TimeUnit.SECONDS);
    }
    private static void recover(Context c)throws Exception{
        String ticket=prefs(c).getString("ticket",null);
        if(live(c,ticket))schedule(c,ticket,ExistingWorkPolicy.REPLACE);
        // Expire only this transport's unreferenced transient files. Never touch SAF documents.
        File[] stale=c.getNoBackupFilesDir().listFiles();
        if(stale!=null)for(File item:stale){
            String name=item.getName();
            if(!name.startsWith(NAME+".")||item.lastModified()>=System.currentTimeMillis()-86400000L)continue;
            String key=name.substring(NAME.length()+1).split("[.]",2)[0];
            if(!key.matches("[a-f0-9-]{36}")||!UUID.fromString(key).toString().equals(key))continue;
            synchronized(LOCK){if(!key.equals(prefs(c).getString("ticket",null)))spool(c,key).delete();}
        }
    }
    @Override public void load(){
        Context c=getContext().getApplicationContext();
        IO.execute(()->{try{recover(c);}catch(Exception ignored){/* persisted; next foreground retries */}});
    }
    @PluginMethod public void status(PluginCall call){
        Context c=getContext();
        JSObject out=new JSObject();out.put("enabled",enabled(c));out.put("state",prefs(c).getString("state","idle"));
        out.put("completed",prefs(c).getLong("completed",0));call.resolve(out);
    }
    @PluginMethod public void configure(PluginCall call){
        Context c=getContext().getApplicationContext();
        IO.execute(()->{
            try{
                boolean on=Boolean.TRUE.equals(call.getBoolean("enabled",false));
                synchronized(LOCK){
                    String pending=prefs(c).getString("ticket",null);
                    SharedPreferences.Editor editor=prefs(c).edit().putBoolean("enabled",on);
                    if(!on)editor.remove("ticket").putString("state","idle");
                    require(editor.commit());
                    if(!on&&pending!=null)spool(c,pending).delete(); // private transient transport copy only
                }
                if(!on)WorkManager.getInstance(c).cancelUniqueWork(NAME);
                else recover(c);
                call.resolve();
            }catch(Exception e){call.reject("Configuration failed");}
        });
    }
    private static String read(MomentDataPlugin.Store store,String k)throws Exception{
        return store.readForDelivery72(k);
    }
    private static final class Stale extends IOException {}
    private static void validate(MomentDataPlugin.Store store,JSONObject job)throws Exception{
        String security=read(store,"momentJournal.transferSecurity.v1");
        if(!Boolean.TRUE.equals(new JSONObject(security).opt("encrypted"))||
            !hash(security).equals(job.getString("security")))throw new Stale();
        String journal=read(store,"momentJournal.v1");
        if(!hash(journal).equals(job.getString("revision")))throw new Stale();
        JSONObject settings=new JSONObject(journal).getJSONObject("settings");
        String mode=settings.optString("folderModeA2");
        if(!settings.optBoolean("backupUnifiedA7")||!settings.optBoolean("backupAutoA7")||
           !("external".equals(mode)||"both".equals(mode)))throw new Stale();
    }
    @PluginMethod public void stage(PluginCall call){
        Context c=getContext().getApplicationContext();
        IO.execute(()->{
            MomentDataPlugin.Store store=new MomentDataPlugin.Store(c);
            try{
                require(enabled(c));Uri folder=tree(c);
                String text=call.getString("content","");
                envelope(text);String ticket=UUID.randomUUID().toString();
                byte[] bytes=text.getBytes(StandardCharsets.UTF_8);require(bytes.length<=64*1024*1024);
                JSONObject job=new JSONObject().put("ticket",ticket).put("tree",hash(folder.toString()))
                    .put("security",call.getString("security","")).put("revision",call.getString("revision",""))
                    .put("sha",hash(bytes)).put("length",bytes.length);
                validate(store,job);
                String snapshot=call.getString("snapshot","");require(snapshot.matches("[a-f0-9]{64}"));
                String unique=hash(job.getString("tree")+job.getString("revision")+job.getString("security")+snapshot);
                require(job.getString("tree").equals(call.getString("treeToken","")));
                synchronized(LOCK){
                    require(enabled(c));
                    String pending=prefs(c).getString("ticket",null);
                    if(pending!=null&&unique.equals(prefs(c).getString("unique",""))){
                        schedule(c,pending,ExistingWorkPolicy.KEEP);
                        call.resolve();return;
                    }
                    AtomicFile file=spool(c,ticket);FileOutputStream out=file.startWrite();
                    try{
                        out.write(job.toString().getBytes(StandardCharsets.UTF_8));out.write(10);out.write(bytes);
                    }catch(Exception e){file.failWrite(out);throw e;}
                    file.finishWrite(out);
                    try(DataInputStream in=new DataInputStream(file.openRead())){
                        require(ticket.equals(new JSONObject(in.readLine()).getString("ticket")));
                        require(job.getString("sha").equals(streamHash(in)));
                    }
                    require(prefs(c).edit().putString("ticket",ticket).putString("unique",unique).putString("state","queued").commit());
                    if(pending!=null)spool(c,pending).delete();
                }
                schedule(c,ticket,ExistingWorkPolicy.REPLACE);
                call.resolve();
            }catch(Exception e){call.reject("Unable to stage encrypted backup");}
            finally{store.closeRecoveryA7();}
        });
    }
    private static String streamHash(InputStream in)throws Exception{
        java.security.MessageDigest d=java.security.MessageDigest.getInstance("SHA-256");
        byte[] block=new byte[65536];int n,total=0;
        while((n=in.read(block))!=-1){total+=n;require(total<=64*1024*1024);d.update(block,0,n);}
        return hex(d.digest());
    }
    public static final class Delivery extends Worker {
        public Delivery(Context c,WorkerParameters p){super(c,p);}
        @Override public androidx.work.ListenableWorker.Result doWork(){
            Context c=getApplicationContext();String ticket=getInputData().getString("ticket");
            if(!live(c,ticket))return androidx.work.ListenableWorker.Result.success();
            MomentDataPlugin.Store store=new MomentDataPlugin.Store(c);
            try{
                JSONObject job;String content;
                synchronized(LOCK){
                    if(!live(c,ticket))return androidx.work.ListenableWorker.Result.success();
                    try(DataInputStream in=new DataInputStream(spool(c,ticket).openRead())){
                        job=new JSONObject(in.readLine());require(ticket.equals(job.getString("ticket")));
                        int size=job.getInt("length");require(size>0&&size<=64*1024*1024);
                        byte[] bytes=new byte[size];in.readFully(bytes);require(in.read()==-1);
                        require(bytes.length<=64*1024*1024 && job.getString("sha").equals(hash(bytes)));
                        content=new String(bytes,StandardCharsets.UTF_8);
                    }
                }
                Uri folder=tree(c);
                if(!hash(folder.toString()).equals(job.getString("tree")))throw new Stale();
                Guard gate=()->{
                    if(isStopped()||!live(c,ticket))throw new Stale();
                    validate(store,job);
                };
                SafCandidate72.Result result=SafCandidate72.write(c,folder,"outbox/"+job.getString("sha"),content,gate);
                require(job.getString("sha").equals(result.sha));gate.check();
                synchronized(LOCK){
                    if(live(c,ticket)){
                        long now=System.currentTimeMillis();
                        require(c.getSharedPreferences("mj126_backup_folder",0).edit().putLong("lastAt",now).commit());
                        require(prefs(c).edit().remove("ticket").putString("state","verified").putLong("completed",now).commit());
                        spool(c,ticket).delete();
                    }
                }
                return androidx.work.ListenableWorker.Result.success();
            }catch(Stale changed){
                synchronized(LOCK){
                    if(live(c,ticket)&&!isStopped()){
                        if(!prefs(c).edit().remove("ticket").putString("state","stale").commit())return androidx.work.ListenableWorker.Result.retry();
                        spool(c,ticket).delete();
                    }
                }
                return androidx.work.ListenableWorker.Result.success();
            }catch(Exception e){
                synchronized(LOCK){if(live(c,ticket))prefs(c).edit().putString("state","waiting").apply();}
                return androidx.work.ListenableWorker.Result.retry();
            }finally{store.closeRecoveryA7();}
        }
    }
}
