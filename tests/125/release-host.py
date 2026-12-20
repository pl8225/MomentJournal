"""Run actual release control flow with in-memory preferences, fake responses
and no network. Separate API smoke and DOM tests cover other boundaries."""
from pathlib import Path
import subprocess,tempfile
src=Path('native/MomentDataPlugin.java').read_text('utf8')
part=src[src.index('    private static final String RELEASE_LAST'):src.index('    @PluginMethod public void openExternal')]
start=part.index('    private android.content.SharedPreferences updatePrefsStore122')
part=part[:start]+'    Prefs updatePrefsStore122(){return prefs;}\n'+part[part.index('    @PluginMethod',start):]
part=part.replace('android.content.SharedPreferences','Prefs').replace('@PluginMethod ','').replace('org.json.JSONObject','Json')
code=r'''
import java.net.*;
import java.io.*;
import java.util.*;
import java.util.concurrent.*;
class Release125 {
 static String versionName="1.27.1",tag="v1.28.0",url=null,body="ok";
 static int status=200,bytes=2,calls=0;
 static boolean draft,pre,bad;
 static class Json {
  Json(String text)throws IOException{if(bad)throw new IOException("malformed");}
  String getString(String k){return k.equals("tag_name")?tag:url==null?"https://github.com/pl8225/MomentJournal/releases/tag/"+tag:url;}
  boolean optBoolean(String k){return k.equals("draft")?draft:pre;}
  String optString(String k,String d){return body;}
 }
 static class Prefs extends HashMap<String,Object>{
  class Editor{
   Editor putBoolean(String k,boolean v){put(k,v);return this;}
   Editor putLong(String k,long v){put(k,v);return this;}
   Editor putString(String k,String v){put(k,v);return this;}
   boolean commit(){return true;}
   void apply(){}
  }
  Editor edit(){return new Editor();}
  boolean getBoolean(String k,boolean v){return (boolean)getOrDefault(k,v);}
  String getString(String k,String v){return (String)getOrDefault(k,v);}
  long getLong(String k,long v){return (long)getOrDefault(k,v);}
 }
 static class PluginCall extends Prefs{
  final CompletableFuture<JSObject> done=new CompletableFuture<>();
  void resolve(JSObject v){done.complete(v);}
  void reject(String s,Exception...e){JSObject v=new JSObject();v.put("error",s);resolve(v);}
  Boolean getBoolean(String k){return (Boolean)get(k);}
  String getString(String k){return (String)get(k);}
 }
 static class JSObject extends HashMap<String,Object>{}
 static Prefs prefs=new Prefs();
 Release125 getContext(){return this;}
 Release125 getPackageManager(){return this;}
 String getPackageName(){return "synthetic";}
 Release125 getPackageInfo(String a,int b){return this;}
 static class Conn extends HttpURLConnection {
  Conn(URL u){super(u);}
  public void disconnect(){}
  public boolean usingProxy(){return false;}
  public void connect(){}
  public int getResponseCode()throws IOException{
   calls++;if(getInstanceFollowRedirects()||getConnectTimeout()!=8000||getReadTimeout()!=8000)throw new IOException("invalid HTTP options");
   if(status==-1)throw new SocketTimeoutException();if(status==-2)throw new UnknownHostException();return status;
  }
  public InputStream getInputStream(){return new ByteArrayInputStream(new byte[bytes]);}
 }
''' +part+r'''
 JSObject check(boolean manual)throws Exception{
  PluginCall p=new PluginCall();p.put("manual",manual);checkRelease122(p);
  JSObject r=p.done.get(5,TimeUnit.SECONDS);
  for(int i=0;checkingRelease122.get()&&i<500;i++)Thread.sleep(1);
  if(checkingRelease122.get())throw new AssertionError("busy leak");return r;
 }
 static void ok(boolean v){if(!v)throw new AssertionError();}
 void test()throws Exception{
  prefs.put("last123",System.currentTimeMillis());prefs.put("ignore123",tag);
  ok(true==(Boolean)check(false).get("newer"));
  ok(check(false).containsKey("skipped")&&calls==1);
  PluginCall p=new PluginCall();p.put("ignore",tag);updatePrefs122(p);
  prefs.put(RELEASE_LAST,0L);ok(new Release125().check(false).containsKey("skipped")&&calls==2);
  ok(check(true).containsKey("latest"));tag="v1.28.1";prefs.put(RELEASE_LAST,0L);ok(check(false).containsKey("latest"));
  prefs.put("enabled",false);prefs.put(RELEASE_LAST,0L);ok(check(false).containsKey("skipped"));ok(check(true).containsKey("latest"));
  tag="v1.26.0";ok(false==(Boolean)check(true).get("newer"));versionName="1.0";ok(true==(Boolean)check(true).get("newer"));
  for(int i:new int[]{404,403,429,500,-1,-2}){
   status=i;ok(check(true).get("error").toString().contains(i==-1?"timeout":i==-2?"DNS":"HTTP "+i));
  }
  status=200;bytes=1048577;ok(check(true).containsKey("error"));bytes=2;
  pre=true;ok(check(true).containsKey("error"));pre=false;draft=true;ok(check(true).containsKey("error"));draft=false;
  bad=true;ok(check(true).containsKey("error"));bad=false;
  tag="v12.beta";ok(check(true).containsKey("error"));tag="v1.27.5";
  url="https://github.com/pl8225/MomentJournal/releases/tag/v1.27.6";ok(check(true).containsKey("error"));url=null;
  body="A".repeat(11999)+"\ud83d\ude03";JSObject res=check(true);ok(res.get("body").toString().length()==11999&&res.containsKey("truncated"));
  System.out.println("PASS native release decision path, manual/auto, throttle, ignored prefs, mock HTTP failures, URL, UTF16 and size bounds");
 }
 public static void main(String[] a)throws Exception{
  URL.setURLStreamHandlerFactory(s->s.equals("https")?new URLStreamHandler(){protected URLConnection openConnection(URL u){return new Conn(u);}}:null);
  new Release125().test();
 }
}
'''
with tempfile.TemporaryDirectory() as tmp:
 f=Path(tmp)/'Release125.java'
 f.write_text(code,'utf8')
 subprocess.run(['java','-XX:ActiveProcessorCount=1',str(f)],check=True)
