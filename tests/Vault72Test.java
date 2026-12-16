package com.qneruck.momentjournal;
import java.security.*;
import java.nio.file.*;
import javax.crypto.*;
import javax.crypto.spec.*;
import static com.qneruck.momentjournal.V1Envelope72.*;
import static com.qneruck.momentjournal.Approval63.Purpose.*;

public final class Vault72Test {
    interface Task{void run()throws Exception;}
    static void rejects(Task t)throws Exception{
        try{t.run();}catch(GeneralSecurityException expected){return;}
        throw new AssertionError("unexpected success");
    }
    static byte[] standard(String pw,byte[] salt)throws Exception{
        return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
            .generateSecret(new PBEKeySpec(pw.toCharArray(),salt,600000,256)).getEncoded();
    }
    static byte[] unwrap(PrivateKey key,byte[] wrapped,boolean device)throws Exception{
        Cipher c=Cipher.getInstance("RSA/ECB/OAEPWithSHA-256AndMGF1Padding");
        c.init(Cipher.DECRYPT_MODE,key,params(device));return c.doFinal(wrapped);
    }
    public static void main(String[] args)throws Exception{
        String password="合成密碼🔒"+"abc123".repeat(15);
        byte[] salt=random(16);
        for(String pw:new String[]{"demo","测试🔑","p".repeat(64),password})
            require(MessageDigest.isEqual(standard(pw,salt),derive(prefix(utf(pw)),salt)));
        System.out.println("PASS V1 PBKDF2 600000 ASCII/Unicode/64/long");
        KeyPairGenerator gen=KeyPairGenerator.getInstance("RSA");gen.initialize(2048);
        KeyPair device=gen.generateKeyPair(),receiver=gen.generateKeyPair();
        String domain="synthetic/72";
        byte[] states=prefix(utf(password));
        byte[] packed=create(domain,states,device.getPublic()).pack();
        wipe(states);
        Path tmp=Files.createTempFile(Path.of("output"),"synthetic72",".bin");
        Files.write(tmp,packed);
        V1Envelope72 v=new V1Envelope72(domain,Files.readAllBytes(tmp));
        Files.delete(tmp);
        rejects(()->v.checkFileSalt(v.salt,salt));
        rejects(()->v.checkFileSalt(salt,salt));
        checkPlan(DESTINATION_ENCRYPTED,1,1);
        rejects(()->checkPlan(DESTINATION_ENCRYPTED,0,0));
        byte[] dek=unwrap(device.getPrivate(),v.byDevice,true);
        require(MessageDigest.isEqual(dek,v.password(prefix(utf(password)))));
        byte[] k=derive(v.unlock(dek),salt);
        require(MessageDigest.isEqual(standard(password,salt),unwrap(receiver.getPrivate(),wrap(receiver.getPublic(),k,false),false)));
        require(MessageDigest.isEqual(utf("test"),open(standard(password,salt),"MomentJournalBackup:1",seal(k,"MomentJournalBackup:1",utf("test")))));
        rejects(()->v.password(prefix(utf("other"))));
        rejects(()->unwrap(receiver.getPrivate(),v.byDevice,true));
        rejects(()->new V1Envelope72("wrong",packed).unlock(dek));
        rejects(()->new V1Envelope72(domain,new byte[423]));
        for(int pos:new int[]{0,16,76,332,423}){
            byte[] bad=packed.clone();bad[pos]^=1;
            rejects(()->new V1Envelope72(domain,bad).unlock(dek));
        }
        System.out.println("PASS disk reopen, dual wrap, V1 GCM, OAEP, rejection of tamper/device/owner/password");
        checkPlan(RESTORE_COMMIT,1,1);checkPlan(BACKUP_PREVIEW,1,0);
        rejects(()->checkPlan(BACKUP_ENCRYPT_COPY,1,1));
        rejects(()->checkPlan(BACKUP_PREVIEW,1,1));
        rejects(()->checkPlan(PROTECTION_CHANGE,0,5));
        rejects(()->checkPlan(DISABLE_LOCK,0,0));
        require(binding72(BACKUP_PREVIEW,"hash","id","salt","user","rsa","read",0).equals("93047f4d6d93d6187e1ef1ebd6bc0e54f99a56a37e8affe468c467f17309c216"));
        require(!binding72(BACKUP_PREVIEW,"hash","id","salt","user","other","read",0).equals("93047f4d6d93d6187e1ef1ebd6bc0e54f99a56a37e8affe468c467f17309c216"));
        System.out.println("PASS limited key plans and receiver binding");
    }
}
