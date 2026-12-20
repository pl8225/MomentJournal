package com.qneruck.momentjournal;

import java.nio.charset.StandardCharsets;
import java.util.*;
import java.security.GeneralSecurityException;
import java.util.zip.CRC32;
import javax.crypto.*;

/** Input is the exact JS serialized state and allowed preferences, never JSONObject reserialization. */
final class PortableV1C {
    static String seal(String data,String time,String salt,SecretKey key)throws Exception {
        if(Base64.getDecoder().decode(salt).length!=16||!time.matches("[0-9T:.Z-]+"))throw new IllegalArgumentException();
        CRC32 crc=new CRC32();crc.update(data.getBytes(StandardCharsets.UTF_8));
        String envelope="{\"format\":\"MomentJournal\",\"schemaVersion\":1,\"appVersion\":\"1.26.3\","+
          "\"exportType\":\"full-backup\",\"exportedAt\":\""+time+"\",\"checksumAlgorithm\":\"CRC32\",\"checksum\":\""+
          String.format(Locale.ROOT,"%08x",crc.getValue())+"\",\"data\":"+data+"}";
        Cipher cipher=Cipher.getInstance("AES/GCM/NoPadding");cipher.init(Cipher.ENCRYPT_MODE,key);
        if(cipher.getIV().length!=12)throw new GeneralSecurityException("Invalid nonce");
        cipher.updateAAD("MomentJournalBackup:1".getBytes(StandardCharsets.UTF_8));
        byte[] bytes=envelope.getBytes(StandardCharsets.UTF_8);
        try{
            Base64.Encoder encoder=Base64.getEncoder();
            return "{\"format\":\"MomentJournalEncrypted\",\"version\":1,\"kdf\":\"PBKDF2-SHA256\","+
              "\"iterations\":600000,\"cipher\":\"AES-256-GCM\",\"salt\":\""+salt+"\",\"iv\":\""+
              encoder.encodeToString(cipher.getIV())+"\",\"data\":\""+encoder.encodeToString(cipher.doFinal(bytes))+"\"}";
        }finally{Arrays.fill(bytes,(byte)0);}
    }
}
