package com.qneruck.momentjournal;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.security.SecureRandom;
import javax.crypto.*;
import javax.crypto.spec.*;

public class Approval63Test {
    private static final SecureRandom random = new SecureRandom();
    static byte[] bytes(int length) {
        byte[] data=new byte[length]; random.nextBytes(data); return data;
    }
    static SecretKey key(){ return new SecretKeySpec(bytes(32),"AES"); }
    static Cipher encryptor(SecretKey key) throws Exception {
        Cipher c=Cipher.getInstance("AES/GCM/NoPadding"); c.init(Cipher.ENCRYPT_MODE,key);return c;
    }
    static void check(boolean condition,String name) {
        if(!condition)throw new AssertionError(name);
        System.out.println("PASS "+name);
    }
    static void approvals() throws Exception {
        Approval63 a=new Approval63();
        String binding="0".repeat(64);
        Approval63.Purpose p=Approval63.Purpose.EXPORT_ENCRYPTED;
        SecretKey k=key();
        String swapped=a.issue(encryptor(k),p,binding,1);
        check(!a.consume(p.name(),swapped,"1".repeat(64),2)&&!a.consume(p.name(),swapped,binding,3),"wrong object consumes proof without authorizing");
        try{a.issue(encryptor(k),p,null,1);throw new AssertionError();}catch(IllegalArgumentException expected){check(true,"unbound authorization rejected");}
        String first=a.issue(encryptor(k),p,binding,2);
        check(first.matches("[a-f0-9]{96}")&&a.consume(p.name(),first,binding,3),"consume authenticated proof");
        check(!a.consume(p.name(),first,binding,4),"single use");
        String next=a.issue(encryptor(k),p,binding,50);
        check(!first.equals(next)&&!a.consume("EXPORT",next,binding,70)&&!a.consume(p.name(),next,binding,71),"purpose binding and invalidation");
        next=a.issue(encryptor(k),p,binding,100);
        check(!a.consume(p.name(),next,binding,10100),"reject expired");
        next=a.issue(encryptor(k),p,binding,100);
        check(!a.consume(p.name(),next,binding,99),"reject clock rollback");
        next=a.issue(encryptor(k),p,binding,100);
        a.clear(); check(!a.consume(p.name(),next,binding,101),"stop invalidates");
        next=a.issue(encryptor(k),p,binding,100);
        a.issue(encryptor(k),p,binding,101);check(!a.consume(p.name(),next,binding,102),"reject superseded");
        next=a.issue(encryptor(k),p,binding,100);
        try { a.issue(Cipher.getInstance("AES/GCM/NoPadding"),p,binding,101); throw new AssertionError(); }
        catch(IllegalStateException expected){check(!a.consume(p.name(),next,binding,102),"unusable cipher cannot issue or retain proof");}
    }

    // Test-only K03 feasibility. This file is NOT compiled into the Android app.
    // Software device key for fault injection, not a simulation of user authentication.
    static SecretKey passwordKey(String pass,byte[] salt)throws Exception{
        PBEKeySpec spec=new PBEKeySpec(pass.toCharArray(),salt,310000,256);
        try{return new SecretKeySpec(SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).getEncoded(),"AES");}
        finally{spec.clearPassword();}
    }
    record Box(byte[] iv,byte[] payload){}
    static Box wrap(SecretKey key,byte[] data,String aad)throws Exception{
        Cipher c=encryptor(key);c.updateAAD(aad.getBytes(StandardCharsets.UTF_8));
        return new Box(c.getIV(),c.doFinal(data));
    }
    static byte[] open(SecretKey key,Box b,String aad)throws Exception{
        Cipher c=Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.DECRYPT_MODE,key,new GCMParameterSpec(128,b.iv));
        c.updateAAD(aad.getBytes(StandardCharsets.UTF_8));return c.doFinal(b.payload);
    }
    static void denied(SecretKey key,Box b,String aad,String label)throws Exception{
        try{open(key,b,aad);throw new AssertionError(label);}
        catch(AEADBadTagException expected){check(true,label);}
    }
    static void envelopes()throws Exception{
        String id="MJ:test:v2:key42:", pw=id+"password",dev=id+"device";
        byte[] salt=bytes(16),data=bytes(8193);
        SecretKey original=passwordKey("original",salt),device=key(),dek=key();
        Box file=wrap(dek,data,id+"data");
        Box portable=wrap(original,dek.getEncoded(),pw),local=wrap(device,dek.getEncoded(),dev);
        byte[] fromPassword=open(original,portable,pw),fromDevice=open(device,local,dev);
        check(Arrays.equals(fromPassword,fromDevice)&&Arrays.equals(open(new SecretKeySpec(fromDevice,"AES"),file,id+"data"),data),"dual wrap and payload roundtrip");
        denied(passwordKey("wrong",salt),portable,pw,"wrong password");
        denied(device,local,pw,"role substitution");
        denied(device,local,"MJ:test:v2:key43:device","key id substitution");
        denied(key(),local,dev,"device key lost");
        SecretKey changed=passwordKey("changed",bytes(16));
        Box replacement=wrap(changed,fromPassword,pw);
        denied(original,replacement,pw,"old password cannot open new wrapper");
        check(Arrays.equals(open(changed,replacement,pw),fromPassword),"password rewrap");
        replacement.payload[0]^=1;
        denied(changed,replacement,pw,"tampered wrapper");
        check(Arrays.equals(open(original,portable,pw),fromPassword),"failed staged rewrap leaves original usable");
        file.payload[0]^=1;denied(dek,file,id+"data","tampered data");
    }
    public static void main(String[] args)throws Exception{
        approvals();envelopes();System.out.println("JVM software providers only. No production K03 migration.");
    }
}
