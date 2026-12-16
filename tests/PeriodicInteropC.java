package com.qneruck.momentjournal;
import java.util.Base64;
import java.nio.charset.StandardCharsets;
import javax.crypto.spec.SecretKeySpec;
public class PeriodicInteropC {
 public static void main(String[] args)throws Exception{
  byte[] salt=V1Envelope72.random(16);
  byte[] key=V1Envelope72.derive(V1Envelope72.prefix(V1Envelope72.utf("synthetic-current-63")),salt);
  String data=new String(System.in.readAllBytes(),StandardCharsets.UTF_8);
  System.out.print(PortableV1C.seal(data,"2026-12-14T00:00:00Z",Base64.getEncoder().encodeToString(salt),new SecretKeySpec(key,"AES")));
 }
}
