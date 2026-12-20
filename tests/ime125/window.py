"""Compile the production decision and dispatch functions against explicit fakes, no Android runtime."""
import subprocess,tempfile
from pathlib import Path
source=Path('android/app/src/main/java/com/qneruck/momentjournal/ImeWebView125.java').read_text('utf8')
part=source[source.index('    static int passBottom'):source.index('    @Override protected void onSizeChanged')]
code=r'''
class Base {
 int deliveries;
 WindowTest.WindowInsets dispatchApplyWindowInsets(WindowTest.WindowInsets w){deliveries++;return w;}
}
class WindowTest extends Base {
 static class Build{static class VERSION{static int SDK_INT;}}
 static class SystemClock{static long uptimeMillis(){return 1;}}
 static class android{static class graphics{
  record Insets(int left,int top,int right,int bottom){
   static Insets of(int l,int t,int r,int b){return new Insets(l,t,r,b);}
  }
 }}
 static class WindowInsets {
  boolean visible;android.graphics.Insets edge;int other=123;
  static class Type{static int ime(){return 8;}}
  WindowInsets(int n,boolean v){edge=android.graphics.Insets.of(1,2,3,n);visible=v;}
  boolean isVisible(int t){return visible;}
  android.graphics.Insets getInsets(int t){return edge;}
  static class Builder {
   WindowInsets copy;
   Builder(WindowInsets s){copy=new WindowInsets(-1,s.visible);copy.other=s.other;}
   Builder setInsets(int type,android.graphics.Insets e){if(type!=8)throw new AssertionError();copy.edge=e;return this;}
   WindowInsets build(){return copy;}
  }
 }
 boolean editor;int padding,received,forwarded,heightAtDispatch,sequence,matches,pad;
 long dispatchAt;
 int getHeight(){return 2640;}
 int getPaddingBottom(){return pad;}
 WindowTest getRootView(){return this;}
'''+part+r'''
 public static void main(String[] a){
  int n=0;
  for(int api:new int[]{24,29,30,35,36})for(boolean focused:new boolean[]{true,false})
  for(boolean visible:new boolean[]{true,false})for(int bottom:new int[]{0,1022,840})
  for(int padding:new int[]{0,140,840,1022,1150}){
   Build.VERSION.SDK_INT=api;
   WindowTest web=new WindowTest();web.editor=focused;web.pad=padding;
   WindowInsets w=new WindowInsets(bottom,visible);w.other=912;
   WindowInsets r=web.dispatchApplyWindowInsets(w);
   boolean filtered=api>=30&&focused&&visible&&bottom!=0&&padding==bottom;
   if(web.deliveries!=1||r.other!=912||w.edge.bottom!=bottom||r.visible!=visible||
      r.edge.left!=1||r.edge.right!=3||r.edge.top!=2||r.edge.bottom!=(filtered?0:bottom)||
      (filtered==(w==r)))throw new AssertionError();
   n++;
  }
  System.out.println("PASS "+n+" synthetic dispatch cases; no Android/Chromium emulation");
 }
}
'''
with tempfile.TemporaryDirectory() as d:
 p=Path(d)/'WindowTest.java';p.write_text(code,'utf8')
 subprocess.run(['javac','-encoding','UTF-8',str(p)],check=True)
 subprocess.run(['java','-cp',d,'WindowTest'],check=True)
