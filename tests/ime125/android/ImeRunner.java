package com.qneruck.imefixture;

import android.app.Activity;
import android.app.Instrumentation;
import android.content.Intent;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.InputDevice;
import android.view.MotionEvent;
import android.view.inputmethod.InputMethodManager;
import android.webkit.WebView;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.TimeUnit;

// Local androidTest APK. No dynamic scripts, files, network or user-entered text.
// The caller must verify an isolated disposable instance before installation.
public final class ImeRunner extends Instrumentation {
    Activity activity;
    WebView web;
    String profile;
    @Override public void onCreate(Bundle b) {
        if (b == null || !"MJ-IME125-Synthetic".equals(b.getString("isolated"))) {
            finish(Activity.RESULT_CANCELED, new Bundle());return;
        }
        profile=b.getString("profile","basic");
        start();
    }
    private void log(String value) {
        Bundle b = new Bundle(); b.putString("ime125",value); sendStatus(1,b);
    }
    private String js(String body) throws Exception {
        ArrayBlockingQueue<String> q=new ArrayBlockingQueue<>(1);
        runOnMainSync(()->web.evaluateJavascript("(()=>{"+body+"})()",q::offer));
        String reply=q.poll(6,TimeUnit.SECONDS);
        if(reply==null||reply.equals("null"))throw new IllegalStateException("missing JS result");
        return reply;
    }
    private void hide() throws Exception {
        js("document.activeElement?.blur();return true");
        runOnMainSync(()->((InputMethodManager)activity.getSystemService(Activity.INPUT_METHOD_SERVICE))
            .hideSoftInputFromWindow(web.getWindowToken(),0));
        SystemClock.sleep(450);
    }
    private void tap(float x,float y) {
        long t=SystemClock.uptimeMillis();
        for(int action:new int[]{MotionEvent.ACTION_DOWN, MotionEvent.ACTION_UP}){
            MotionEvent m=MotionEvent.obtain(t,SystemClock.uptimeMillis(),action,x,y,0);
            m.setSource(InputDevice.SOURCE_TOUCHSCREEN);sendPointerSync(m);m.recycle();
            if(action==MotionEvent.ACTION_DOWN)SystemClock.sleep(58);
        }
    }
    private void keyboardKey(int index,int height) {
        String ime=android.provider.Settings.Secure.getString(activity.getContentResolver(),android.provider.Settings.Secure.DEFAULT_INPUT_METHOD);
        if(!"org.example.mjtestime/.TestIme".equals(ime))throw new IllegalStateException("test IME required");
        final int[] xy=new int[3];
        runOnMainSync(()->{web.getLocationOnScreen(xy);xy[2]=web.getWidth();});
        long start=SystemClock.uptimeMillis();
        for(int action:new int[]{MotionEvent.ACTION_DOWN,MotionEvent.ACTION_UP}){
            MotionEvent m=MotionEvent.obtain(start,SystemClock.uptimeMillis(),action,xy[2]*(index+.5f)/4,xy[1]+height+84,0);
            m.setSource(InputDevice.SOURCE_TOUCHSCREEN);
            if(!getUiAutomation().injectInputEvent(m,true))throw new IllegalStateException("IME key rejected");
            m.recycle();SystemClock.sleep(45);
        }
    }
    private void sample(String mode,String format,int position,boolean smooth,boolean sticky) throws Exception {
        hide();
        js("diagSet57(false);diagClear57();mode885='target';scopesOn885=new Set(['editor','layout']);"+
           "Object.assign(state.settings,{editorLocateA2:'"+mode+"',editorSmoothA2:"+smooth+",bodySticky47:"+sticky+","+
           "editorNeighborA6:false,uiZoom:100,glass41:true,toolbarPosition:'sticky-smart',defaultEditorMode:'"+format+"',restorePos32:false});"+
           "const e=state.entries[0];e.mode=e.editorMode='"+format+"';applyTheme();openEntry(e.id);return true");
        SystemClock.sleep(650);
        js("const row=app.querySelector('.journal-line[data-line=\"14\"]');window.testRow125=row;"+
            "window.testField125=row.querySelector('textarea,[contenteditable=true]');"+
            "scrollTo({top:scrollY+row.getBoundingClientRect().top-innerHeight*"+position+"/100,behavior:'instant'});return true");
        if(profile.equals("arm"))js("window.MJSecurityNative.editorIme125({active:true});return true");
        SystemClock.sleep(200);
        JSONArray a=new JSONArray(js("diagSet57(true);const r=testField125.getBoundingClientRect();"+
            "return [r.left+r.width/2,r.top+Math.min(r.height/2,20),devicePixelRatio,innerHeight,scrollY,testRow125.getBoundingClientRect().top]"));
        int[] xy=new int[2];
        runOnMainSync(()->web.getLocationOnScreen(xy));
        tap((float)(xy[0]+a.getDouble(0)*a.getDouble(2)),(float)(xy[1]+a.getDouble(1)*a.getDouble(2)));
        SystemClock.sleep(profile.equals("inspect")?14000:1050);
        if(profile.equals("typing")){
            int h=Integer.parseInt(js("return Math.round(innerHeight*devicePixelRatio)"));
            if(h!=1386)throw new IllegalStateException("initial keyboard height");
            keyboardKey(0,h);SystemClock.sleep(400);
            int tall=Integer.parseInt(js("return Math.round(innerHeight*devicePixelRatio)"));
            if(tall!=1230)throw new IllegalStateException("candidate row height");
            keyboardKey(1,tall);SystemClock.sleep(200);
            keyboardKey(2,tall);SystemClock.sleep(200);
            keyboardKey(3,tall);SystemClock.sleep(320);
            keyboardKey(0,tall);SystemClock.sleep(400);
            log("typing "+js("return [innerHeight,app.querySelectorAll('.journal-line').length,!!document.activeElement?.closest('.journal-line'),state.entries[0].body.includes('时')]"));
        }
        String result=js("const r=testRow125.getBoundingClientRect(),d=diagReport57();"+
            "const rec=d.details.filter(x=>x.name==='ime118'||x.name==='editor-locate117');"+
            "window.testRows125=rec;diagSet57(false);return [testField125===document.activeElement,innerHeight,visualViewport.height,scrollY,r.top,r.bottom,rec.length]");
        int count=new JSONArray(result).getInt(6);
        log(new JSONObject().put("mode",mode).put("format",format).put("position",position).put("smooth",smooth)
            .put("sticky",sticky).put("start",a).put("end",new JSONArray(result)).toString());
        for(int i=0;i<count;i+=10){
            log(js("return testRows125.slice("+i+","+(i+10)+").map(x=>[x.at,x.stage,x.y,x.inner,x.vh,x.rowTop,x.rowBottom,x.usableTop,x.usableBottom,x.caretVisible,x.actualY,x.delta,x.imeBottomPx,x.webHeightPx,x.webScrollPx,x.imeB_arm,x.imeB_in,x.imeB_out,x.imeB_hits,x.imeB_pad,x.imeB_rects,x.imeB_dispatchAge,x.imeB_sizeAge,x.imeB_scrollAge])"));
        }
    }
    @Override public void onStart() {
        Bundle done=new Bundle();
        try{
            Intent launch=getTargetContext().getPackageManager().getLaunchIntentForPackage(getTargetContext().getPackageName());
            activity=startActivitySync(launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            runOnMainSync(()->web=activity.findViewById(activity.getResources().getIdentifier("webview","id",activity.getPackageName())));
            if(web==null)throw new IllegalStateException("no webview");
            log("webview "+web.getClass().getSimpleName());
            for(int i=0;i<25;i++){
                if("true".equals(js("try{return typeof state!=='undefined'&&view==='home'&&!!state.settings}catch{return false}")))break;
                SystemClock.sleep(300);
            }
            SystemClock.sleep(600);
            if(!"true".equals(js("return view==='home'&&!startupLocked39&&state.entries.every(x=>x.id==='mj-ime-synthetic')")))throw new IllegalStateException("fixture guard");
            js("const t=Date.now();state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN'},"+
              "entries:[{id:'mj-ime-synthetic',title:'Synthetic',date:day(),created:t,updated:t,body:Array(46).fill('Synthetic sample').join('\\n')}]});"+
              "closeModal();go('home');return true");
            if(profile.equals("smoke")||profile.equals("inspect")||profile.equals("arm"))sample("off","rich",48,false,true);
            else if(profile.equals("typing"))for(String fmt:new String[]{"rich","markdown"})sample("smart",fmt,48,true,true);
            else if(profile.equals("bottom"))for(String fmt:new String[]{"rich","markdown"})for(boolean smooth:new boolean[]{true,false})sample("center",fmt,76,smooth,true);
            else for(String fmt:new String[]{"rich","markdown"})for(String mode:new String[]{"off","smart","center"})
                for(int pos:new int[]{48,76,27})sample(mode,fmt,pos,pos!=48,pos!=27);
            hide();done.putString("status","COMPLETE");finish(Activity.RESULT_OK,done);
        }catch(Throwable t){
            done.putString("status",t.getClass().getSimpleName()+" line "+t.getStackTrace()[0].getLineNumber());
            finish(Activity.RESULT_CANCELED,done);
        }
    }
}
