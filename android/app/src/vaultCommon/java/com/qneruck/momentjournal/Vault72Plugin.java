package com.qneruck.momentjournal;

import android.os.Build;
import android.os.SystemClock;
import android.security.keystore.*;
import android.util.AtomicFile;
import android.util.Base64;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import com.getcapacitor.*;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.*;
import java.security.*;
import java.security.interfaces.RSAPublicKey;
import java.security.spec.X509EncodedKeySpec;
import java.util.*;
import java.util.concurrent.*;
import javax.crypto.*;
import javax.crypto.spec.SecretKeySpec;
import org.json.JSONArray;
import static com.qneruck.momentjournal.V1Envelope72.*;

// Optional strong biometric authorization; independent of the ordinary SQLite device key.
@CapacitorPlugin(name="MJVault72")
public final class Vault72Plugin extends Plugin {
    private static final int STRONG=BiometricManager.Authenticators.BIOMETRIC_STRONG;
    private final ExecutorService io=Executors.newSingleThreadExecutor();
    private final Approval63 proofs=new Approval63();
    private PluginCall current;
    private BiometricPrompt prompt;
    private VaultPassword72 passwordDialog;
    private Request issued;
    private JSObject sealed;
    private volatile long epoch;
    private boolean stopped;
    private boolean active(PluginCall c){
        return !stopped && current==c && getActivity()!=null && !getActivity().isFinishing();
    }
    private void clearProof(){proofs.clear();sealed=null;issued=null;}
    private void cancel(String code){
        ++epoch;clearProof();
        PluginCall c=current;current=null;
        if(passwordDialog!=null){passwordDialog.dismiss();passwordDialog=null;}
        BiometricPrompt old=prompt;prompt=null;
        if(old!=null)old.cancelAuthentication();
        if(c!=null)c.reject("Use the original password",code);
    }
    @Override protected void handleOnStop(){stopped=true;cancel("CANCELLED");}
    @Override protected void handleOnStart(){stopped=false;}
    @Override protected void handleOnDestroy(){stopped=true;cancel("CANCELLED");io.shutdown();super.handleOnDestroy();}
    @PluginMethod public void revoke(PluginCall c){
        getActivity().runOnUiThread(()->{cancel("CANCELLED");c.resolve();});
    }
    private static byte[] decode(String s,int n)throws Exception{
        require(s!=null && s.length()<=4*((n+2)/3));
        byte[] bytes=Base64.decode(s,Base64.NO_WRAP);
        require(bytes.length==n && b64(bytes).equals(s));return bytes;
    }
    private static String b64(byte[] b){return Base64.encodeToString(b,Base64.NO_WRAP);}
    private static String alias(String id){return "MJ.Test.V1.72."+id;}
    private File file(String id){return new File(getContext().getNoBackupFilesDir(),alias(id));}
    private void start(PluginCall c,boolean enrolling){
        if(stopped||current!=null){c.reject("Unavailable","BUSY");return;}
        clearProof();current=c;
        try {
            require(Build.VERSION.SDK_INT>=30 && (getContext().getPackageName().equals("com.qneruck.momentjournal") || getContext().getPackageName().equals("com.qneruck.momentjournal.cloudtest") || getContext().getPackageName().equals("com.qneruck.momentjournal.vaultlab") || getContext().getPackageName().equals("com.qneruck.momentjournal.authlab")));
            require(BiometricManager.from(getContext()).canAuthenticate(STRONG)==BiometricManager.BIOMETRIC_SUCCESS);
            Request r=new Request(c,enrolling);
            if(enrolling)askPassword(r);else prepare(r,null);
        }catch(Exception e){cancel("UNAVAILABLE");}
    }
    @PluginMethod public void enroll(PluginCall c){getActivity().runOnUiThread(()->start(c,true));}
    @PluginMethod public void authenticate(PluginCall c){getActivity().runOnUiThread(()->start(c,false));}
    @PluginMethod public void consumeApproval(PluginCall c){
        getActivity().runOnUiThread(()->{
            if(current!=null){c.reject("Unavailable","BUSY");return;}
            Request r=issued;JSObject result=sealed;
            boolean ok=!stopped && result!=null && proofs.consume(c.getString("purpose"),c.getString("token"),c.getString("binding"),SystemClock.elapsedRealtime());
            clearProof();
            if(!ok){c.reject("Expired","EXPIRED");return;}
            current=c;
            io.execute(()->{
                try{
                    validateOwner(r);
                    ui(()->{
                        if(!active(c))return;
                        if(SystemClock.elapsedRealtime()-r.issuedAt>=10000){cancel("EXPIRED");return;}
                        current=null;result.put("consumed",true);c.resolve(result);
                    });
                }catch(Exception e){ui(()->{if(active(c))cancel("EXPIRED");});}
            });
        });
    }
    private final class Request {
        final PluginCall call;
        final boolean enroll;
        final String id,domain,binding;
        final Approval63.Purpose purpose;
        final long generation=epoch,startedAt=SystemClock.elapsedRealtime();
        final byte[] verifierHash,salt;
        final List<byte[]> salts=new ArrayList<>();
        int fresh;long issuedAt;
        RSAPublicKey receiver;
        V1Envelope72 env;
        Cipher cipher;
        Request(PluginCall c,boolean enrolling)throws Exception{
            call=c;enroll=enrolling;
            id=enroll?UUID.randomUUID().toString():c.getString("id","");
            require(UUID.fromString(id).toString().equals(id));
            salt=decode(c.getString("salt"),16);verifierHash=decode(c.getString("owner"),32);
            domain="MJ/V1/lab72/"+id+"/"+b64(salt)+"/"+b64(verifierHash);
            purpose=enroll?null:Approval63.Purpose.valueOf(c.getString("purpose",""));
            binding=c.getString("binding","");
            if(enroll)return;
            require(binding.matches("[0-9a-f]{64}"));
            byte[] spki=decode(c.getString("receiver"),294);
            receiver=(RSAPublicKey)KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(spki));
            require(receiver.getModulus().bitLength()==2048 && receiver.getPublicExponent().intValueExact()==65537);
            JSONArray a=c.getArray("read");
            fresh=c.getInt("fresh",-1);
            require(a!=null && a.length()<=1 && fresh>=0 && fresh<=4);
            if(a.length()==1){
                byte[] s=decode(a.getString(0),16);
                require(!MessageDigest.isEqual(s,salt));salts.add(s);
            }
            checkPlan(purpose,salts.size(),fresh);
            String target=c.getString("targetDigest","");
            require(target.matches("[0-9a-f]{64}"));
            require(binding.equals(binding72(purpose,target,id,b64(salt),b64(verifierHash),
                b64(spki),salts.isEmpty()?"":b64(salts.get(0)),fresh)));
        }
    }
    private void askPassword(Request r){
        passwordDialog=new VaultPassword72(getActivity(),r.call.getObject("style"),()->cancel("CANCELLED"),pw->{
            if(active(r.call))prepare(r,pw);else wipe(pw);
        });
        passwordDialog.show();
    }
    private android.content.SharedPreferences retired(){
        return getContext().getSharedPreferences("mj72.retired",android.content.Context.MODE_PRIVATE);
    }
    // Preserve old envelopes for recovery/audit. A retired UUID may no longer issue keys.
    @PluginMethod public void retire(PluginCall c){
        getActivity().runOnUiThread(()->{
            cancel("CANCELLED");
            if(stopped){c.reject("Unavailable");return;}
            io.execute(()->{
                try{
                    String id=c.getString("id","");
                    require(UUID.fromString(id).toString().equals(id));
                    require(!id.equals(owner().optString("vaultId72","")));
                    require(retired().edit().putBoolean(id,true).commit());
                    // The password-compatible file is retained. Destroy the device
                    // authorization key so a rolled-back owner record alone cannot reuse it.
                    KeyStore ks=KeyStore.getInstance("AndroidKeyStore");ks.load(null);
                    if(ks.containsAlias(alias(id)))ks.deleteEntry(alias(id));
                    require(!ks.containsAlias(alias(id)));c.resolve();
                }catch(Exception e){c.reject("Retirement incomplete");}
            });
        });
    }
    private org.json.JSONObject owner()throws Exception{
        MomentDataPlugin data=(MomentDataPlugin)getBridge().getPlugin("MomentData").getInstance();
        return new org.json.JSONObject(data.securitySnapshot72());
    }
    // Do not trust enrollment metadata supplied by the WebView alone.
    private void validateOwner(Request r)throws Exception{
        require(epoch==r.generation);
        long elapsed=SystemClock.elapsedRealtime()-r.startedAt;
        require(elapsed>=0&&elapsed<(r.enroll?180000L:90000L));
        require(!retired().contains(r.id));
        org.json.JSONObject s=owner();
        require(Boolean.TRUE.equals(s.opt("appLock39")) && Boolean.TRUE.equals(s.opt("bio252")) &&
            Boolean.TRUE.equals(s.opt("bioSensitiveA6")) && (s.isNull("bioWeakA2")||Boolean.FALSE.equals(s.opt("bioWeakA2"))));
        require(r.enroll?s.isNull("vaultId72"):r.id.equals(s.getString("vaultId72")));
        require(MessageDigest.isEqual(r.salt,decode(s.getString("salt"),16)));
        byte[] verifier=decode(s.getString("verifier"),32);
        try{require(MessageDigest.isEqual(r.verifierHash,MessageDigest.getInstance("SHA-256").digest(verifier)));}
        finally{wipe(verifier);}
    }
    private void prepare(Request r,byte[] pw){
        io.execute(()->{
            byte[] states=null,check=null;
            try{
                validateOwner(r);
                KeyStore ks=KeyStore.getInstance("AndroidKeyStore");ks.load(null);
                String name=alias(r.id);
                // A crash between enrollment and committing its owner can leave a key.
                // Only retire our own UUID aliases which the durable owner does not select.
                String keep=owner().optString("vaultId72","");
                ArrayList<String> stale=new ArrayList<>();
                Enumeration<String> aliases=ks.aliases();
                while(aliases.hasMoreElements()){
                    String candidate=aliases.nextElement();
                    if(candidate.startsWith("MJ.Test.V1.72.")){
                        String id=candidate.substring("MJ.Test.V1.72.".length());
                        try{if(UUID.fromString(id).toString().equals(id)&&!id.equals(keep))stale.add(id);}catch(IllegalArgumentException ignored){}
                    }
                }
                for(String id:stale){
                    validateOwner(r);
                    require(!id.equals(owner().optString("vaultId72","")));
                    require(retired().edit().putBoolean(id,true).commit());
                    ks.deleteEntry(alias(id));require(!ks.containsAlias(alias(id)));
                }
                validateOwner(r);
                if(r.enroll){
                    states=prefix(pw);wipe(pw);
                    check=derive(states,r.salt);
                    if(!MessageDigest.isEqual(MessageDigest.getInstance("SHA-256").digest(check),r.verifierHash)){
                        ui(()->{if(active(r.call)&&passwordDialog!=null)passwordDialog.retry();});return;
                    }
                    ui(()->{if(active(r.call)&&passwordDialog!=null){passwordDialog.dismiss();passwordDialog=null;}});
                    require(epoch==r.generation && !ks.containsAlias(name) && !file(r.id).exists());
                    KeyPairGenerator gen=KeyPairGenerator.getInstance("RSA","AndroidKeyStore");
                    gen.initialize(new KeyGenParameterSpec.Builder(name,KeyProperties.PURPOSE_DECRYPT)
                      .setKeySize(2048).setDigests(KeyProperties.DIGEST_SHA256,KeyProperties.DIGEST_SHA1)
                      .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_RSA_OAEP)
                      .setUserAuthenticationRequired(true).setUserAuthenticationParameters(0,KeyProperties.AUTH_BIOMETRIC_STRONG)
                      .setInvalidatedByBiometricEnrollment(true).build());
                    PublicKey pub=KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(gen.generateKeyPair().getPublic().getEncoded()));
                    r.env=create(r.domain,states,pub);
                }else{
                    AtomicFile f=new AtomicFile(file(r.id));require(file(r.id).length()==424);
                    r.env=new V1Envelope72(r.domain,f.readFully());
                    for(byte[] salt:r.salts)r.env.checkFileSalt(salt,r.salt);
                }
                PrivateKey key=(PrivateKey)ks.getKey(name,null);
                KeyInfo info=KeyFactory.getInstance("RSA","AndroidKeyStore").getKeySpec(key,KeyInfo.class);
                require(info.isInsideSecureHardware() && info.isUserAuthenticationRequirementEnforcedBySecureHardware() &&
                    info.getKeySize()==2048 && info.getPurposes()==KeyProperties.PURPOSE_DECRYPT &&
                    info.getUserAuthenticationValidityDurationSeconds()<=0 &&
                    info.getUserAuthenticationType()==KeyProperties.AUTH_BIOMETRIC_STRONG && info.isUserAuthenticationRequired() && info.isInvalidatedByBiometricEnrollment());
                r.cipher=Cipher.getInstance("RSA/ECB/OAEPWithSHA-256AndMGF1Padding");
                r.cipher.init(Cipher.DECRYPT_MODE,key,params(true));
                ui(()->show(r));
            }catch(Exception e){failure(r);}finally{wipe(pw,states,check);}
        });
    }
    private void ui(Runnable task){new android.os.Handler(android.os.Looper.getMainLooper()).post(task);}
    private void failure(Request r){ui(()->{if(active(r.call))cancel("KEY_UNAVAILABLE");});}

    private static String operation(Approval63.Purpose p){
        switch(p){
            case BACKUP_CHECK:return "备份完整性检查";
            case BACKUP_PREVIEW:return "查看备份概要";
            case BACKUP_DECRYPT_COPY:return "导出解密副本";
            case BACKUP_DECRYPT_LOCAL:return "解密本地备份";
            case BACKUP_ENCRYPT_COPY:return "加密备份副本";
            case RESTORE_PREVIEW:return "预览恢复内容";
            case CONFIG_PREVIEW:return "预览设置";
            case RESTORE_COMMIT:return "确认恢复备份";
            case PROTECTION_CHANGE:return "修改保护设置";
            case FULL_BACKUP:return "创建明文完整备份";
            case FULL_BACKUP_ENCRYPTED:return "创建加密完整备份";
            case DESTINATION_ENCRYPTED:return "向指定位置写入加密备份";
            case EXPORT_ENCRYPTED:return "加密导出";
            case EXPORT:return "明文导出";
            case LOCAL_BACKUP:return "创建本地备份";
            default:throw new IllegalArgumentException();
        }
    }
    private void show(Request r){
        if(!active(r.call))return;
        try{
            prompt=new BiometricPrompt(getActivity(),ContextCompat.getMainExecutor(getContext()),
                new BiometricPrompt.AuthenticationCallback(){
                    @Override public void onAuthenticationError(int code,CharSequence msg){
                        if(active(r.call))cancel("CANCELLED");
                    }
                    @Override public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult result){
                        if(!active(r.call))return;
                        prompt=null;
                        if(result.getCryptoObject()==null || result.getCryptoObject().getCipher()!=r.cipher ||
                           result.getAuthenticationType()!=BiometricPrompt.AUTHENTICATION_RESULT_TYPE_BIOMETRIC){
                            cancel("CRYPTO");return;
                        }
                        io.execute(()->finish(r));
                    }
                });
            String lang85=r.call.getString("language","zh-CN");
            BiometricPrompt.PromptInfo info=new BiometricPrompt.PromptInfo.Builder()
                .setTitle(VaultPassword72.text85(lang85,r.enroll?"注册备份授权密钥":"授权本次备份操作"))
                .setSubtitle(r.enroll?VaultPassword72.text85(lang85,"使用强生物识别完成本机授权"):VaultPassword72.text85(lang85,operation(r.purpose))+" · "+r.call.getString("targetDigest","").substring(0,10))
                .setAllowedAuthenticators(STRONG).setNegativeButtonText(VaultPassword72.text85(lang85,"取消，改用密码")).build();
            prompt.authenticate(info,new BiometricPrompt.CryptoObject(r.cipher));
        }catch(Exception e){cancel("UNAVAILABLE");}
    }
    private void persist(Request r)throws Exception{
        AtomicFile f=new AtomicFile(file(r.id));
        byte[] blob=r.env.pack();
        require(epoch==r.generation);
        FileOutputStream out=f.startWrite();
        try{out.write(blob);require(epoch==r.generation);}
        catch(Exception e){f.failWrite(out);throw e;}
        f.finishWrite(out);
        require(MessageDigest.isEqual(blob,f.readFully()));
    }
    private void finish(Request r){
        byte[] dek=null,states=null,check=null,grantKey=null;
        try{
            require(epoch==r.generation);
            validateOwner(r);
            dek=r.cipher.doFinal(r.env.byDevice);
            states=r.env.unlock(dek);
            if(r.enroll){
                check=derive(states,r.salt);
                require(MessageDigest.isEqual(MessageDigest.getInstance("SHA-256").digest(check),r.verifierHash));
                validateOwner(r);persist(r);
                ui(()->{
                    if(!active(r.call))return;
                    current=null;JSObject result=new JSObject();result.put("id",r.id);r.call.resolve(result);
                });
                return;
            }
            JSONArray items=new JSONArray();
            for(int i=0;i<r.salts.size()+r.fresh;i++){
                require(epoch==r.generation);
                boolean fresh=i>=r.salts.size();
                byte[] salt=fresh?random(16):r.salts.get(i);
                r.env.checkFileSalt(salt,r.salt);
                byte[] key=derive(states,salt);
                try{
                    JSObject item=new JSObject();
                    item.put("salt",b64(salt));item.put("fresh",fresh);
                    item.put("wrapped",b64(wrap(r.receiver,key,false)));items.put(item);
                }finally{wipe(key);}
            }
            validateOwner(r);
            Mac mac=Mac.getInstance("HmacSHA256");mac.init(new SecretKeySpec(dek,"HmacSHA256"));
            grantKey=mac.doFinal(utf("MJ/approval72/"+r.purpose.name()+"/"+r.binding));
            Cipher grant=Cipher.getInstance("AES/GCM/NoPadding");
            grant.init(Cipher.ENCRYPT_MODE,new SecretKeySpec(grantKey,"AES"));
            ui(()->{
                if(!active(r.call))return;
                try{
                    String token=proofs.issue(grant,r.purpose,r.binding,SystemClock.elapsedRealtime());
                    issued=r;r.issuedAt=SystemClock.elapsedRealtime();
                    new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(()->{
                        if(issued==r)clearProof();
                    },10000);
                    sealed=new JSObject();sealed.put("keys",items);
                    JSObject result=new JSObject();result.put("verified",true);result.put("sensitive",true);
                    result.put("purpose",r.purpose.name());result.put("token",token);
                    current=null;r.call.resolve(result);
                }catch(Exception e){cancel("CRYPTO");}
            });
        }catch(Exception e){failure(r);}
        finally{wipe(states,dek,check,grantKey);}
    }
}
