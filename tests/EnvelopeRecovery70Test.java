package com.qneruck.momentjournal;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.nio.file.*;
import java.io.IOException;
import java.util.Arrays;
import static com.qneruck.momentjournal.Approval63Test.*;

// Disposable software-only test vector. Not an app serializer or a database.
public final class EnvelopeRecovery70Test {
    static void write(Path dir, String name, SecretKey key, byte[] payload) throws Exception {
        Box box = wrap(key, payload, "test-only:70:42:"+name);
        Files.write(dir.resolve(name+".iv"),box.iv(),StandardOpenOption.CREATE_NEW);
        Files.write(dir.resolve(name),box.payload(),StandardOpenOption.CREATE_NEW);
    }
    static byte[] read(Path dir,String name,SecretKey key)throws Exception {
        Box box = new Box(Files.readAllBytes(dir.resolve(name+".iv")),Files.readAllBytes(dir.resolve(name)));
        return open(key,box,"test-only:70:42:"+name);
    }
    static void publish(Path dir,SecretKey pw,SecretKey device,boolean full)throws Exception {
        if(Files.exists(dir.resolve("ready")))return;
        byte[] dek=read(dir,"pw",pw);
        if(!Arrays.equals(dek,read(dir,"device",device)))throw new IOException("mismatch");
        byte[] plain=read(dir,"body",new SecretKeySpec(dek,"AES"));
        if(!Arrays.equals(plain,read(dir,"old",pw)))throw new IOException("bad data");
        if(full)throw new IOException("injected disk full");
        Files.writeString(dir.resolve("verified"),"42",StandardOpenOption.CREATE_NEW);
        Files.move(dir.resolve("verified"),dir.resolve("ready"),StandardCopyOption.ATOMIC_MOVE);
    }
    public static void main(String[] args)throws Exception {
        Path dir=Files.createTempDirectory(Path.of("output"),"k03-");
        byte[] data=bytes(16385);
        SecretKey pw=passwordKey("synthetic",bytes(16)),device=key(),dek=key();
        write(dir,"old",pw,data);
        write(dir,"pw",pw,dek.getEncoded());
        write(dir,"body",dek,data);
        for(int fault=0;fault<4;fault++){
            if(fault==1)write(dir,"device",device,dek.getEncoded());
            byte[] original=Files.readAllBytes(dir.resolve("body"));
            if(fault==3){byte[] bad=original.clone();bad[0]^=1;Files.write(dir.resolve("body"),bad);}
            try{publish(dir,pw,fault==2?key():device,fault==1);throw new AssertionError();}
            catch(NoSuchFileException e){if(fault!=0)throw e;}
            catch(IOException e){if(fault!=1||!"injected disk full".equals(e.getMessage()))throw e;}
            catch(javax.crypto.AEADBadTagException e){if(fault!=2&&fault!=3)throw e;}
            check(!Files.exists(dir.resolve("ready"))&&Arrays.equals(data,read(dir,"old",pw)),
                new String[]{"interrupted staging","low storage before publish","device key replaced","damaged ciphertext"}[fault]);
            if(fault==3)Files.write(dir.resolve("body"),original);
        }
        publish(dir,pw,device,false);publish(dir,pw,device,false);
        check("42".equals(Files.readString(dir.resolve("ready")))&&Arrays.equals(data,read(dir,"old",pw)),
            "verified generation published once, original still readable");
    }
}
