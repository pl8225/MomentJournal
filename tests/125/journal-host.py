"""Run from project root with JDK 21. Use production Java methods verbatim,
ephemeral JCE key, injected transaction/cursor doubles and synthetic text only.
This is NOT Android, nor an Android Keystore / SQLite durability test."""
import tempfile,subprocess
from pathlib import Path
src=Path("native/MomentDataPlugin.java").read_text('utf8')
def method(start):
 i=src.index(start)
 return src[i:src.index('\n        }',i)+10]
methods='\n'.join(method(sig) for sig in [
 'private byte[] enc(','private String dec(','private byte[] readChunks121(',
 'private byte[] journalCurrent121(','private void storeCipher121(','private void verifyJournal72(',
 'private synchronized String commit121('])
code=r'''
import java.util.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import javax.crypto.*;
import javax.crypto.spec.*;
class Probe121 {
 static final int STORE_LIMIT=32*1024*1024;
 static final Object JOURNAL_FENCE68=new Object();
 String journalSession68="synthetic";
 long journalSequence68;
 final SecretKey key;
 static final String K="momentJournal.v1";
 Probe121()throws Exception{KeyGenerator g=KeyGenerator.getInstance("AES");g.init(256);key=g.generateKey();}
 void open(){}
 boolean migrated(){return true;}
 static void validate(String k,String v)throws IOException{if(!v.startsWith("{"))throw new IOException();}
 static String ok(String s){return s;}
 static String fail(){return "failure";}
 static class ContentValues extends HashMap<String,Object>{}
 static class Cursor implements AutoCloseable {
  byte[] chunk;int size;
  boolean moveToFirst(){return chunk!=null;}
  int getInt(int i){return size;}
  byte[] getBlob(int i){return chunk;}
  public void close(){}
 }
 class SQLiteDatabase {
  static final int CONFLICT_REPLACE=1;
  int reads=0,writes=0;
  byte[] durable,tx;
  boolean success;
  String fault="";
  void beginTransaction(){success=false;tx=durable;}
  void setTransactionSuccessful(){success=true;}
  void endTransaction()throws IOException{
   if(fault.equals("end"))throw new IOException();
   if(success)durable=tx;
   tx=null;
  }
  int insertWithOnConflict(String table,Object ignored,ContentValues values,int mode){
   writes++;if(fault.equals("full"))return -1;
   tx=((byte[])values.get("v")).clone();
   if(fault.equals("verify"))tx[tx.length-1]^=1;
   return 1;
  }
  Cursor rawQuery(String sql,String[] params){
   reads++;Cursor c=new Cursor();if(tx==null)return c;
   c.size=tx.length;
   int offset=sql.contains("substr(v,1,")?0:Integer.parseInt(params[0])-1;
   c.chunk=Arrays.copyOfRange(tx,offset,Math.min(tx.length,offset+262144));
   if(fault.equals("short")||fault.equals("tail")&&offset>0)c.chunk=Arrays.copyOf(c.chunk,c.chunk.length-1);
   return c;
  }
 }
 SQLiteDatabase db=new SQLiteDatabase();
 String send(long seq,String expected,String next){
  return commit121(journalSession68,""+seq,expected,null,next,null);
 }
 static void check(boolean x){if(!x)throw new AssertionError();}
 void run()throws Exception{
  long n=1;String old=null;
  for(int size:new int[]{2,4000,65529,65530,65531,262115,262116,262117,760000,2050000}){
   String value="{\""+"x".repeat(size)+"\":0}";
   long[] times=new long[10];times[0]=System.nanoTime();
   check(commit121(journalSession68,""+n,old,null,value,times).equals("committed"));
   check(times[9]>0&&dec(K,db.durable).equals(value));
   check(send(n,old,value).equals("stale"));n++;
   int writes=db.writes;db.reads=0;
   check(send(n++,value,value).equals("committed")&&db.writes==writes);
   check(db.reads==(db.durable.length+262143)/262144);
   for(String fault:List.of("short","tail","full","verify","end")){
    if(fault.equals("tail")&&db.durable.length<=262144)continue;
    db.fault=fault;
    check(send(n++,value,value+" ").equals("failure"));
    db.fault="";check(dec(K,db.durable).equals(value));
   }
   check(send(n++,"{}",value+" ").equals("conflict"));
   check(send(n++,value,"bad").equals("failure"));
   check(commit121("old",""+n++,value,null,"{}",null).equals("stale"));
   check(dec(K,db.durable).equals(value));
   old=value;
  }
  check(commit121(journalSession68,""+n++,"old",old,"{}",null).equals("committed"));
  check(dec(K,db.durable).equals("{}"));
  final long seq=n;
  // Cross-check V125 output with the original IV/AAD/tag reader.
  for(String value:new String[]{"a".repeat(65535),"b".repeat(65536),"测".repeat(65537)}){
    byte[] data=enc(K,value); check(dec(K,data).equals(value));
    check(data.length==value.getBytes(StandardCharsets.UTF_8).length+28);
    data[data.length-1]^=1;
    try{dec(K,data);throw new AssertionError("bad tag accepted");}catch(javax.crypto.AEADBadTagException expected){}
  }
  String[] outcome=new String[2];
  Thread x=new Thread(()->outcome[0]=send(seq,"{}","{\"a\":1}"));
  Thread y=new Thread(()->outcome[1]=send(seq+1,"{}","{\"b\":1}"));
  x.start();y.start();x.join();y.join();
  check(Collections.frequency(Arrays.asList(outcome),"committed")==1);
  check(dec(K,db.durable).equals(outcome[0].equals("committed")?"{\"a\":1}":"{\"b\":1}"));
  System.out.println("PASS production CAS, JCE authenticated roundtrip, bounded chunks, short read, full, verification and end failure, stale/queued and concurrent CAS");
 }
 public static void main(String[] args)throws Exception{new Probe121().run();}
''' + methods + '\n}'
with tempfile.TemporaryDirectory() as tmp:
 p=Path(tmp)/'Probe121.java'
 p.write_text(code,encoding='utf8')
 subprocess.run(['java','-XX:ActiveProcessorCount=1',str(p)],check=True)
