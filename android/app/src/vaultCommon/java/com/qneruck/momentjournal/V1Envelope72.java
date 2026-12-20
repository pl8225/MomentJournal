package com.qneruck.momentjournal;

import org.bouncycastle.crypto.digests.SHA256Digest;
import java.io.*;
import java.security.*;
import java.security.spec.MGF1ParameterSpec;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import javax.crypto.*;
import javax.crypto.spec.*;

// Experimental V1 compatibility. Both prefix states together are a password-
// equivalent secret. Never persist them outside the authenticated envelope.
final class V1Envelope72 {
    static final int ROUNDS=600000;
    static byte[] random(int n){byte[] v=new byte[n];new SecureRandom().nextBytes(v);return v;}
    static void wipe(byte[]... arrays){for(byte[] a:arrays)if(a!=null)Arrays.fill(a,(byte)0);}
    static void require(boolean ok) throws GeneralSecurityException {
        if(!ok)throw new GeneralSecurityException("Invalid vault");
    }
    static byte[] utf(String x){return x.getBytes(StandardCharsets.UTF_8);}
    static byte[] prefix(byte[] pw) throws Exception {
        byte[] block=new byte[64],hashed=null;
        try {
            if(pw.length>64)pw=hashed=MessageDigest.getInstance("SHA-256").digest(pw);
            System.arraycopy(pw,0,block,0,pw.length);
            byte[] states=new byte[64];
            // Only take the eight chaining words, never an input buffer.
            for(int i=0;i<2;i++){
                for(int j=0;j<64;j++)block[j]^=(i==0?0x36:0x36^0x5c);
                SHA256Digest d=new SHA256Digest();d.update(block,0,64);
                byte[] state=d.getEncodedState();
                require(state.length==53 && state[15]==64 && state[51]==0);
                System.arraycopy(state,16,states,i*32,32);
                d.reset();wipe(state);
            }
            return states;
        }finally{wipe(block,hashed);}
    }
    private static SHA256Digest resume(byte[] states,int start){
        SHA256Digest zero=new SHA256Digest();zero.update(new byte[64],0,64);
        byte[] s=zero.getEncodedState();
        System.arraycopy(states,start,s,16,32);
        try{return new SHA256Digest(s);}finally{wipe(s);}
    }
    // PBKDF2-HMAC-SHA256, exactly one output block. Fixed V1 parameters.
    static byte[] derive(byte[] states,byte[] salt)throws Exception{
        require(states.length==64 && salt.length==16);
        SHA256Digest inner=resume(states,0),outer=resume(states,32),d=new SHA256Digest();
        byte[] u=new byte[32],result=new byte[32];
        System.arraycopy(salt,0,u,0,16);u[19]=1;
        try {
            for(int i=0;i<ROUNDS;i++){
                if((i&8191)==0 && Thread.currentThread().isInterrupted())throw new InterruptedException();
                d.reset(inner);d.update(u,0,i==0?20:32);d.doFinal(u,0);
                d.reset(outer);d.update(u,0,32);d.doFinal(u,0);
                for(int j=0;j<32;j++)result[j]^=u[j];
            }
            return result;
        }catch(Exception e){wipe(result);throw e;}
        finally{inner.reset();outer.reset();d.reset();wipe(u);}
    }
    static String binding72(Approval63.Purpose purpose,String target,String id,String salt,
                            String owner,String receiver,String read,int fresh)throws Exception{
        String transcript=String.join("|","MJ72B",purpose.name(),target,id,salt,owner,receiver,read,Integer.toString(fresh));
        StringBuilder out=new StringBuilder();
        for(byte b:MessageDigest.getInstance("SHA-256").digest(utf(transcript)))
            out.append(Character.forDigit((b>>>4)&15,16)).append(Character.forDigit(b&15,16));
        return out.toString();
    }
    static void checkPlan(Approval63.Purpose p,int read,int fresh)throws Exception{
        switch(p){
            case BACKUP_CHECK: case RESTORE_PREVIEW: case CONFIG_PREVIEW:
            case BACKUP_DECRYPT_LOCAL: case BACKUP_DECRYPT_COPY: case BACKUP_PREVIEW:
                require(read==1&&fresh==0);break;
            case FULL_BACKUP_ENCRYPTED: case EXPORT_ENCRYPTED: case BACKUP_ENCRYPT_COPY:
                require(read==0&&fresh==1);break;
            case PROTECTION_CHANGE:require(read==0&&fresh>=0&&fresh<=4);break;
            case DESTINATION_ENCRYPTED:require((read==0||read==1)&&fresh==1);break;
            case RESTORE_COMMIT: case LOCAL_BACKUP:
                require((read==0||read==1)&&fresh>=read&&fresh<=1);break;
            case FULL_BACKUP: case EXPORT:require(read==0&&fresh==0);break;
            default:throw new GeneralSecurityException("Unsupported purpose");
        }
    }
    static byte[] wrap(PublicKey pub,byte[] key,boolean android)throws Exception{
        Cipher c=Cipher.getInstance("RSA/ECB/OAEPWithSHA-256AndMGF1Padding");
        c.init(Cipher.ENCRYPT_MODE,pub,params(android));return c.doFinal(key);
    }
    static OAEPParameterSpec params(boolean android){
        return new OAEPParameterSpec("SHA-256","MGF1",android?MGF1ParameterSpec.SHA1:MGF1ParameterSpec.SHA256,PSource.PSpecified.DEFAULT);
    }
    static byte[] seal(byte[] key,String aad,byte[] pt)throws Exception{
        byte[] iv=random(12);
        Cipher cipher=Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.ENCRYPT_MODE,new SecretKeySpec(key,"AES"),new GCMParameterSpec(128,iv));
        cipher.updateAAD(utf(aad));byte[] ct=cipher.doFinal(pt),out=Arrays.copyOf(iv,12+ct.length);
        System.arraycopy(ct,0,out,12,ct.length);return out;
    }
    static byte[] open(byte[] key,String aad,byte[] blob)throws Exception{
        require(key.length==32&&blob.length>=28);
        Cipher cipher=Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.DECRYPT_MODE,new SecretKeySpec(key,"AES"),new GCMParameterSpec(128,blob,0,12));
        cipher.updateAAD(utf(aad));return cipher.doFinal(blob,12,blob.length-12);
    }
    // Stable random generation ID plus verifier identity are authenticated, not stored here.
    final byte[] salt,byPassword,byDevice,secret;
    final String domain;
    V1Envelope72(String domain,byte[] blob)throws Exception{
        require(blob.length==424);
        this.domain=domain;
        salt=Arrays.copyOfRange(blob,0,16);byPassword=Arrays.copyOfRange(blob,16,76);
        byDevice=Arrays.copyOfRange(blob,76,332);secret=Arrays.copyOfRange(blob,332,424);
    }
    static V1Envelope72 create(String domain,byte[] states,PublicKey pub)throws Exception{
        byte[] dek=random(32),salt=random(16),pw=derive(states,salt),recovered=null,check=null;
        try{
            ByteArrayOutputStream b=new ByteArrayOutputStream();
            b.write(salt);b.write(seal(pw,domain+"/password",dek));b.write(wrap(pub,dek,true));
            b.write(seal(dek,aad(domain,b.toByteArray()),states));
            V1Envelope72 env=new V1Envelope72(domain,b.toByteArray());
            recovered=env.password(states);check=env.unlock(recovered);
            require(MessageDigest.isEqual(check,states));return env;
        }finally{wipe(dek,pw,recovered,check);}
    }
    byte[] pack()throws Exception{
        ByteArrayOutputStream b=new ByteArrayOutputStream();
        b.write(salt);b.write(byPassword);b.write(byDevice);b.write(secret);return b.toByteArray();
    }
    // Never export a KDF output used for the owner verifier or the password wrapper.
    void checkFileSalt(byte[] fileSalt,byte[] ownerSalt)throws Exception{
        require(fileSalt.length==16 && !MessageDigest.isEqual(fileSalt,salt) && !MessageDigest.isEqual(fileSalt,ownerSalt));
    }
    byte[] password(byte[] states)throws Exception{
        byte[] pw=derive(states,salt);
        try{return open(pw,domain+"/password",byPassword);}finally{wipe(pw);}
    }
    private static String aad(String domain,byte[] header)throws Exception{
        return domain+"/v1/"+java.util.Base64.getEncoder().encodeToString(MessageDigest.getInstance("SHA-256").digest(header));
    }
    byte[] unlock(byte[] dek)throws Exception{return open(dek,aad(domain,Arrays.copyOf(pack(),332)),secret);}
}
