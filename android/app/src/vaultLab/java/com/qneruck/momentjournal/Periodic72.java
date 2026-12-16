package com.qneruck.momentjournal;

import android.content.*;
import android.security.keystore.*;
import android.net.Uri;
import android.util.AtomicFile;
import androidx.work.*;
import com.getcapacitor.*;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.*;
import java.security.*;
import javax.crypto.*;
import javax.crypto.spec.*;
import org.json.JSONObject;
import static com.qneruck.momentjournal.SafCandidate72.hash;
import static com.qneruck.momentjournal.SafCandidate72.tree;
import static com.qneruck.momentjournal.SafCandidate72.require;
import com.qneruck.momentjournal.SafCandidate72.Guard;
import static com.qneruck.momentjournal.V1Envelope72.derive;
import static com.qneruck.momentjournal.V1Envelope72.wipe;
import static com.qneruck.momentjournal.V1Envelope72.prefix;
import static com.qneruck.momentjournal.V1Envelope72.utf;

/** Lab only. Separate password consent provisions three independent V1 encryption
 * keys. No biometric alias, password-equivalent state or decrypt operation in Worker. */
@CapacitorPlugin(name="MJPeriodic72")
public final class Periodic72 extends Plugin {
    private static final String NAME="MJ72C.Periodic.";
    private static final Object LOCK=new Object();
    private static final ExecutorService IO=Executors.newSingleThreadExecutor();
    private static SharedPreferences prefs(Context c){return c.getSharedPreferences(NAME,0);}
    private static KeyStore ks()throws Exception{KeyStore k=KeyStore.getInstance("AndroidKeyStore");k.load(null);return k;}
    private static String b64(byte[] b){return Base64.getEncoder().encodeToString(b);}
    private static boolean active(Context c,String id){
        return id!=null&&!id.isEmpty()&&id.equals(prefs(c).getString("id",null));
    }
    private static void schedule(Context c,String id)throws Exception{
        PeriodicWorkRequest req=new PeriodicWorkRequest.Builder(Snapshot.class,1,TimeUnit.HOURS)
            .setInitialDelay(1,TimeUnit.HOURS)
            .setInputData(new Data.Builder().putString("generation",id).build())
            .setConstraints(new Constraints.Builder().setRequiresBatteryNotLow(true).setRequiresStorageNotLow(true).build())
            .setBackoffCriteria(BackoffPolicy.EXPONENTIAL,60,TimeUnit.SECONDS).build();
        WorkManager.getInstance(c).enqueueUniquePeriodicWork(NAME+id,ExistingPeriodicWorkPolicy.KEEP,req)
            .getResult().get(15,TimeUnit.SECONDS);
    }
    private static final class Changed extends IOException {}
    private static void allowed(String raw)throws Exception{
        if(!Boolean.TRUE.equals(new JSONObject(raw).opt("encrypted")))throw new Changed();
    }
    private static void settings(String data)throws Exception{
        JSONObject s=new JSONObject(data).getJSONObject("state").getJSONObject("settings");
        if(!s.optBoolean("backupUnifiedA7")||!s.optBoolean("backupAutoA7")||
            !Arrays.asList("both","external").contains(s.optString("folderModeA2")))throw new Changed();
    }
    private static String alias(String id,int i){return NAME+UUID.fromString(id)+"."+i;}
    private static AtomicFile file(Context c,String id){return new AtomicFile(new File(c.getNoBackupFilesDir(),NAME+UUID.fromString(id)));}
    // Only this feature's disposable, encrypt-only keys and private staging copy.
    private static void retire(Context c,String id)throws Exception{
        if(active(c,id))return;
        KeyStore k=ks();for(int i=0;i<3;i++)if(k.containsAlias(alias(id,i)))k.deleteEntry(alias(id,i));
        file(c,id).delete();
    }
    private volatile PluginCall pending;
    private VaultPassword72 dialog;
    private void cancel(){
        PluginCall p=pending;pending=null;
        if(dialog!=null){dialog.dismiss();dialog=null;}
        if(p!=null)p.reject("Authorization cancelled");
    }
    @Override protected void handleOnStop(){cancel();}
    @Override protected void handleOnDestroy(){cancel();super.handleOnDestroy();}
    @Override public void load(){
        Context c=getContext().getApplicationContext();
        IO.execute(()->{try{
            String id=prefs(c).getString("id",null);
            if(active(c,id)&&prefs(c).getInt("index",0)<3)schedule(c,id);
            KeyStore k=ks();Enumeration<String> all=k.aliases();
            while(all.hasMoreElements()){
                String a=all.nextElement();
                if(a.startsWith(NAME)&&a.substring(NAME.length()).matches("[a-f0-9-]{36}\\.[012]"))
                    retire(c,a.substring(NAME.length(),NAME.length()+36));
            }
        }catch(Exception ignored){}});
    }
    @PluginMethod public void status(PluginCall call){
        SharedPreferences p=prefs(getContext());JSObject out=new JSObject();
        out.put("enabled",p.contains("id"));out.put("remaining",p.contains("id")?3-p.getInt("index",0):0);
        out.put("state",p.getString("state","idle"));out.put("at",p.getLong("at",0));call.resolve(out);
    }
    @PluginMethod public void disable(PluginCall call){
        Context c=getContext().getApplicationContext();
        getActivity().runOnUiThread(()->{
            cancel();IO.execute(()->{try{
                String id;
                synchronized(LOCK){
                    id=prefs(c).getString("id",null);require(prefs(c).edit().clear().commit());
                }
                if(id!=null){WorkManager.getInstance(c).cancelUniqueWork(NAME+id);retire(c,id);}
                call.resolve();
            }catch(Exception e){call.reject("Check authorization state");}});
        });
    }
    @PluginMethod public void enable(PluginCall call){
        Context c=getContext().getApplicationContext();
        getActivity().runOnUiThread(()->{
            if(pending!=null||prefs(c).contains("id")||!c.getPackageName().endsWith(".vaultlab")){
                call.reject("Unavailable");return;
            }
            pending=call;
            dialog=new VaultPassword72(getActivity(),call.getObject("style"),this::cancel,
                pw->IO.execute(()->provision(c,call,pw)),"允许独立周期备份？",
                "仅限测试。密码将为已选目录授权最多 3 份新加密快照，系统约每小时检查一次。无需指纹，设备解锁期间可后台执行。不会授权解密。关闭可撤销剩余次数。");
            dialog.show();
        });
    }
    private void provision(Context c,PluginCall call,byte[] pw){
        String id=UUID.randomUUID().toString();byte[] secret=null,verify=null,key=null;
        MomentDataPlugin.Store store=new MomentDataPlugin.Store(c);
        try{
            String[] snapshot=store.portableSnapshot72();allowed(snapshot[0]);settings(snapshot[1]);
            String token=hash(tree(c).toString());require(token.equals(call.getString("treeToken","")));
            JSONObject s=new JSONObject(snapshot[0]);secret=prefix(pw);wipe(pw);
            verify=derive(secret,Base64.getDecoder().decode(s.getString("salt")));
            if(!MessageDigest.isEqual(verify,Base64.getDecoder().decode(s.getString("verifier")))){
                getActivity().runOnUiThread(()->{if(pending==call)dialog.retry();});return;
            }
            SharedPreferences.Editor next=prefs(c).edit().clear().putString("id",id).putString("tree",token)
                .putString("policy",hash(snapshot[0])).putInt("index",0).putString("state","scheduled");
            KeyStore k=ks();
            for(int i=0;i<3;i++){
                require(pending==call);
                byte[] salt=V1Envelope72.random(16);key=derive(secret,salt);
                String a=alias(id,i);require(!k.containsAlias(a));
                k.setEntry(a,new KeyStore.SecretKeyEntry(new SecretKeySpec(key,"AES")),
                    new KeyProtection.Builder(KeyProperties.PURPOSE_ENCRYPT).setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                    .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).setRandomizedEncryptionRequired(true)
                    .setUnlockedDeviceRequired(true).build());
                SecretKey imported=(SecretKey)k.getKey(a,null);
                KeyInfo info=(KeyInfo)SecretKeyFactory.getInstance("AES","AndroidKeyStore").getKeySpec(imported,KeyInfo.class);
                require(info.isInsideSecureHardware()&&info.getPurposes()==KeyProperties.PURPOSE_ENCRYPT);
                byte[] probe=V1Envelope72.random(32);
                Cipher test=Cipher.getInstance("AES/GCM/NoPadding");test.init(Cipher.ENCRYPT_MODE,imported);
                byte[] sealed=test.doFinal(probe);
                Cipher check=Cipher.getInstance("AES/GCM/NoPadding");
                check.init(Cipher.DECRYPT_MODE,new SecretKeySpec(key,"AES"),new GCMParameterSpec(128,test.getIV()));
                require(MessageDigest.isEqual(check.doFinal(sealed),probe));
                next.putString("salt"+i,b64(salt));wipe(key);
            }
            String[] current=store.portableSnapshot72();settings(current[1]);
            require(token.equals(hash(tree(c).toString()))&&snapshot[0].equals(current[0]));
            synchronized(LOCK){
                require(pending==call&&!prefs(c).contains("id"));require(next.commit());
            }
            schedule(c,id);
            getActivity().runOnUiThread(()->{
                if(pending==call){pending=null;dialog.dismiss();dialog=null;call.resolve();}
                else IO.execute(()->rollback(c,id));
            });
        }catch(Exception e){
            rollback(c,id);getActivity().runOnUiThread(()->{if(pending==call)cancel();});
        }finally{store.closeRecoveryA7();wipe(pw,secret,verify,key);}
    }
    private static void rollback(Context c,String id){
        try{
            synchronized(LOCK){if(active(c,id))require(prefs(c).edit().clear().commit());}
            WorkManager.getInstance(c).cancelUniqueWork(NAME+id);retire(c,id);
        }catch(Exception ignored){}
    }
    public static final class Snapshot extends Worker {
        public Snapshot(Context c,WorkerParameters p){super(c,p);}
        @Override public Result doWork(){
            Context c=getApplicationContext();String id=getInputData().getString("generation");
            if(!active(c,id))return Result.success();
            SharedPreferences p=prefs(c);MomentDataPlugin.Store db=new MomentDataPlugin.Store(c);
            try{
                int i=p.getInt("index",0);
                if(i>=3){WorkManager.getInstance(c).cancelUniqueWork(NAME+id);return Result.success();}
                if(c.getSystemService(android.app.KeyguardManager.class).isDeviceLocked())return Result.retry();
                String[] pair=db.portableSnapshot72();allowed(pair[0]);settings(pair[1]);
                String revision=hash(pair[1]);Uri dir=tree(c);
                if(!hash(pair[0]).equals(p.getString("policy",""))||!hash(dir.toString()).equals(p.getString("tree","")))throw new Changed();
                if(!p.contains("prepared")&&revision.equals(p.getString("last","")))return Result.success();
                Guard gate=()->{
                    if(!active(c,id)||isStopped()||p.getInt("index",0)!=i||
                        c.getSystemService(android.app.KeyguardManager.class).isDeviceLocked())throw new InterruptedIOException();
                    if(!pair[0].equals(db.readForDelivery72("momentJournal.transferSecurity.v1")))throw new Changed();
                };
                gate.check();AtomicFile tmp=file(c,id);String content;
                if(p.contains("prepared")&&!revision.equals(p.getString("prepared",""))){
                    // A crash may have occurred after publication. Never use its salt for another revision.
                    synchronized(LOCK){
                        require(active(c,id));require(p.edit().putInt("index",i+1).remove("prepared").remove("digest")
                            .putString("state",i==2?"spent":"scheduled").commit());tmp.delete();ks().deleteEntry(alias(id,i));
                    }
                    return Result.success();
                }
                if(p.contains("prepared")){
                    byte[] bytes=tmp.readFully();require(hash(bytes).equals(p.getString("digest","")));
                    content=new String(bytes,StandardCharsets.UTF_8);
                }else{
                    SecretKey key=(SecretKey)ks().getKey(alias(id,i),null);require(key!=null);
                    content=PortableV1C.seal(pair[1],Instant.now().toString(),p.getString("salt"+i,""),key);
                    byte[] bytes=utf(content);require(bytes.length<=64*1024*1024);gate.check();
                    synchronized(LOCK){
                        require(active(c,id));
                        FileOutputStream out=tmp.startWrite();
                        try{out.write(bytes);}catch(Exception e){tmp.failWrite(out);throw e;}
                        tmp.finishWrite(out);require(MessageDigest.isEqual(bytes,tmp.readFully()));
                        require(p.edit().putString("prepared",revision).putString("digest",hash(bytes)).commit());
                    }
                }
                gate.check();
                // Never publish a superseded database snapshot.
                Guard publish=()->{
                    gate.check();
                    String[] current=db.portableSnapshot72();settings(current[1]);
                    if(!pair[0].equals(current[0]))throw new Changed();
                    if(!revision.equals(hash(current[1])))throw new InterruptedIOException();
                    gate.check();
                };
                SafCandidate72.Result saved=SafCandidate72.write(c,dir,"periodic/"+id+"/"+i+"/"+revision,content,publish);
                require(saved.sha.equals(hash(content)));gate.check();
                synchronized(LOCK){
                    require(active(c,id));
                    require(p.edit().putInt("index",i+1).putString("last",revision).remove("prepared").remove("digest")
                        .putLong("at",System.currentTimeMillis()).putString("state",i==2?"spent":"verified").commit());
                    tmp.delete();ks().deleteEntry(alias(id,i));
                }
                return Result.success();
            }catch(Changed e){
                synchronized(LOCK){if(active(c,id))p.edit().putString("state","changed").apply();}
                rollback(c,id);return Result.success();
            }catch(Exception e){
                synchronized(LOCK){if(active(c,id))p.edit().putString("state","waiting").apply();}
                return Result.retry();
            }finally{db.closeRecoveryA7();}
        }
    }
}
