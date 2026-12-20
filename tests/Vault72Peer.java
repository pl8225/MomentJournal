package com.qneruck.momentjournal;
import java.io.*;
import java.security.*;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;
import static com.qneruck.momentjournal.V1Envelope72.*;

// Synthetic-only IPC fixture. The browser sends just its ephemeral SPKI and a salt.
public final class Vault72Peer {
    public static void main(String[] args)throws Exception {
        KeyPairGenerator gen=KeyPairGenerator.getInstance("RSA");gen.initialize(2048);
        KeyPair device=gen.generateKeyPair();
        String id="fixture72";
        byte[] packed=create(id,prefix(utf("synthetic-current-63")),device.getPublic()).pack();
        BufferedReader input=new BufferedReader(new InputStreamReader(System.in));
        Base64.Decoder decode=Base64.getDecoder();
        for(String line;(line=input.readLine())!=null;){
            String[] parts=line.split(" ");
            PublicKey receiver=KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(decode.decode(parts[0])));
            byte[] salt=parts.length==2?decode.decode(parts[1]):random(16);
            V1Envelope72 env=new V1Envelope72(id,packed);
            byte[] dek=Vault72Test.unwrap(device.getPrivate(),env.byDevice,true);
            byte[] state=env.unlock(dek),key=derive(state,salt);
            try{
                System.out.println(Base64.getEncoder().encodeToString(salt)+" "+
                    Base64.getEncoder().encodeToString(wrap(receiver,key,false)));
            }finally{wipe(key,state,dek);}
        }
    }
}
