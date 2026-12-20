package com.qneruck.momentjournal;

import android.app.Activity;
import android.content.res.Configuration;
import android.graphics.drawable.ColorDrawable;
import android.graphics.Color;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import java.security.KeyStore;
import java.security.SecureRandom;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import android.content.ComponentName;
import android.content.pm.PackageManager;
import java.util.ArrayList;
import java.util.List;
import android.os.Build;
import android.os.SystemClock;
import android.view.View;
import android.view.ViewTreeObserver;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.graphics.Insets;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "MomentSecurity")
public class MomentSecurityPlugin extends Plugin {
    private final Approval63 approvals = new Approval63();
    private boolean destroyed63;
    private boolean active63() {
        return !destroyed63 && stoppedAt < 0 && getActivity()!=null && !getActivity().isFinishing();
    }
    @PluginMethod public void consumeApproval(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            if (!active63() || !approvals.consume(call.getString("purpose"),call.getString("token"),call.getString("binding"),SystemClock.elapsedRealtime())) {
                approvals.clear();
                call.reject("Approval expired", "EXPIRED");
                return;
            }
            JSObject result=new JSObject();
            result.put("consumed",true);
            call.resolve(result);
        });
    }
    private void invalidatePrompt63() {
        approvals.clear();
        PluginCall current=pending;
        pending=null;
        BiometricPrompt old=prompt;
        prompt=null;
        if (old!=null && current!=null) old.cancelAuthentication();
        if (current!=null) current.reject("Authentication cancelled","CANCELLED");
    }
    private BiometricPrompt prompt;
    private PluginCall pending;
    private long stoppedAt = -1;
    private boolean privacy = false, screenshots = false;
    private int bg = Color.rgb(21,22,25), nav = bg;
    private boolean light = false;
    private static final int AUTH = BiometricManager.Authenticators.BIOMETRIC_STRONG;
    private int authenticator(PluginCall call) { return Boolean.TRUE.equals(call.getBoolean("weak",false)) ? BiometricManager.Authenticators.BIOMETRIC_WEAK : AUTH; }
    private int lastTop=-1,lastBottom=-1;
    private View observedDecor;
    private ViewTreeObserver observedTree;
    private boolean insetReportPending=false;
    private boolean appearanceApplied=false;
    // Geometry observation must never repaint the window or request another inset dispatch.
    // Capacitor SystemBars owns native inset application; we report only residual overlap.
    private final Runnable reportWindowInsets = () -> {
        insetReportPending=false;
        Activity act=getActivity();if(observedDecor!=null && act!=null && !act.isFinishing() && !act.isDestroyed())reportInsets();
    };
    private void scheduleInsetReport() {
        if(observedDecor==null || insetReportPending)return;
        insetReportPending=true;
        observedDecor.postOnAnimation(reportWindowInsets);
    }
    private final ViewTreeObserver.OnGlobalLayoutListener windowLayout = this::scheduleInsetReport;
    private final ViewTreeObserver.OnWindowFocusChangeListener windowFocus = hasFocus -> {
        if(hasFocus)scheduleInsetReport();
    };

    private JSObject insetsResult() {
        WebView web=getBridge().getWebView();
        View decor=getActivity().getWindow().getDecorView();
        WindowInsetsCompat wi=ViewCompat.getRootWindowInsets(decor);
        if(wi==null || !web.isAttachedToWindow() || web.getWidth()<=0 || web.getHeight()<=0
                || web.isLayoutRequested() || decor.isLayoutRequested())return null;
        Insets i=wi.getInsets(WindowInsetsCompat.Type.systemBars()|WindowInsetsCompat.Type.displayCutout());
        int[] w=new int[2],d=new int[2];web.getLocationOnScreen(w);decor.getLocationOnScreen(d);
        int top=Math.max(0,i.top-Math.max(0,w[1]-d[1]));
        int bottom=Math.max(0,i.bottom-Math.max(0,d[1]+decor.getHeight()-w[1]-web.getHeight()));
        if(wi!=null&&wi.isVisible(WindowInsetsCompat.Type.ime()))bottom=0;
        float density=getContext().getResources().getDisplayMetrics().density;
        JSObject out=new JSObject();out.put("top",Math.round(top/density));out.put("bottom",Math.round(bottom/density));
        // Numeric diagnostic context only. Do not repaint or request a layout.
        if(web.getParent() instanceof android.view.View){
            android.view.View parent=(android.view.View)web.getParent();
            out.put("parentBottomPx",parent.getPaddingBottom());
            out.put("parentHeightPx",parent.getHeight());
        }
        if (web instanceof ImeWebView125) ((ImeWebView125)web).addWindowEvidence(out);
        out.put("webScrollPx",web.getScrollY());
        out.put("webHeightPx",web.getHeight()); out.put("decorHeightPx",decor.getHeight());
        out.put("webY",w[1]); out.put("decorY",d[1]); out.put("barsTop",i.top);
        out.put("statusTop",wi.getInsets(WindowInsetsCompat.Type.statusBars()).top);
        out.put("cutoutTop",wi.getInsets(WindowInsetsCompat.Type.displayCutout()).top);
        out.put("ime",wi.isVisible(WindowInsetsCompat.Type.ime()));
        out.put("imeBottomPx",wi.getInsets(WindowInsetsCompat.Type.ime()).bottom);
        out.put("softInputMode",getActivity().getWindow().getAttributes().softInputMode);
        out.put("focus",decor.hasWindowFocus()); out.put("density",density);
        out.put("statusArgb",getActivity().getWindow().getStatusBarColor());
        return out;
    }
    private int editorEpoch, editorHeight;
    private void reportInsets(){
        JSObject r=insetsResult();
        if(r==null)return;
        int top=r.optInt("top"),bottom=r.optInt("bottom");
        // Only hand over a fully resized native frame. Heights are in physical
        // pixels. Closing the keyboard or switching focus invalidates this token.
        int height=r.optInt("webHeightPx"), ime=r.optInt("imeBottomPx");
        if (editorEpoch!=0 && height!=editorHeight) {
            editorHeight=height;
            int covered=r.optInt("decorHeightPx")+r.optInt("decorY")-r.optInt("webY")-height;
            if (ime>0 && r.optBoolean("ime") && Math.abs(covered-ime)<=1) {
                JSObject frame=new JSObject();
                frame.put("epoch",editorEpoch);
                frame.put("height",height);
                notifyListeners("editorFrame125",frame);
            }
        }
        if(top!=lastTop||bottom!=lastBottom){
            lastTop=top;
            lastBottom=bottom;
            notifyListeners("safeInsets",r);
        }
    }
    // Focus state only. This method does not accept dimensions or issue layout requests.
    @PluginMethod public void editorIme125(PluginCall call) {
        final Activity act = getActivity();
        final boolean active = Boolean.TRUE.equals(call.getBoolean("active", false));
        final int epoch = call.getInt("epoch",0);
        if (act == null) { call.resolve(); return; }
        act.runOnUiThread(() -> {
            if (!act.isDestroyed() && !act.isFinishing() && getBridge() != null) {
                WebView web = getBridge().getWebView();
                editorEpoch=active?epoch:0;
                editorHeight=0;
                if (web instanceof ImeWebView125) ((ImeWebView125)web).editorFocus(active);
                if (active) scheduleInsetReport();
            }
            call.resolve();
        });
    }
    @PluginMethod public void safeInsets(PluginCall call){
        Activity act=getActivity();
        if(act==null){call.resolve(cachedInsets());return;}
        act.runOnUiThread(()->{
            try{
                JSObject r=insetsResult();
                if(r!=null){android.view.Display d=act.getWindowManager().getDefaultDisplay();if(d!=null)r.put("refreshRateHz",(double)d.getRefreshRate());}
                call.resolve(r==null?cachedInsets():r);
            }catch(Exception e){call.resolve(cachedInsets());}
        });
    }
    private JSObject cachedInsets(){
        JSObject out=new JSObject();
        out.put("top",Math.max(0,lastTop));
        out.put("bottom",Math.max(0,lastBottom));
        return out;
    }

    @Override public void load() {
        getActivity().runOnUiThread(() -> {
            observedDecor=getActivity().getWindow().getDecorView();
            observedTree=observedDecor.getViewTreeObserver();
            observedTree.addOnGlobalLayoutListener(windowLayout);
            observedTree.addOnWindowFocusChangeListener(windowFocus);
            scheduleInsetReport();
            getActivity().getOnBackPressedDispatcher().addCallback(getActivity(), new OnBackPressedCallback(true) {
                @Override public void handleOnBackPressed() { notifyListeners("systemBack", new JSObject()); }
            });
        });
    }
    @PluginMethod public void available(PluginCall call) {
        int code = BiometricManager.from(getContext()).canAuthenticate(authenticator(call));
        JSObject out = new JSObject(); out.put("available", code == BiometricManager.BIOMETRIC_SUCCESS); out.put("code", code); call.resolve(out);
    }
    // This auth-per-use key approves UI operations only. It never contains the journal password or database key.
    private static final String SENSITIVE_KEY = "MomentJournalSensitiveApprovalA6";
    private Cipher sensitiveCipher(boolean enroll) throws Exception {
        KeyStore ks = KeyStore.getInstance("AndroidKeyStore"); ks.load(null);
        if (enroll) {
            if (ks.containsAlias(SENSITIVE_KEY)) ks.deleteEntry(SENSITIVE_KEY);
            KeyGenParameterSpec.Builder b = new KeyGenParameterSpec.Builder(SENSITIVE_KEY, KeyProperties.PURPOSE_ENCRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                .setUserAuthenticationRequired(true);
            if (Build.VERSION.SDK_INT >= 30) b.setUserAuthenticationParameters(0, KeyProperties.AUTH_BIOMETRIC_STRONG);
            else b.setUserAuthenticationValidityDurationSeconds(-1);
            if (Build.VERSION.SDK_INT >= 24) b.setInvalidatedByBiometricEnrollment(true);
            KeyGenerator gen=KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES,"AndroidKeyStore"); gen.init(b.build()); gen.generateKey();
        }
        SecretKey key=(SecretKey)ks.getKey(SENSITIVE_KEY,null);
        if(key==null)throw new IllegalStateException("Sensitive approval not enrolled");
        Cipher cipher=Cipher.getInstance("AES/GCM/NoPadding"); cipher.init(Cipher.ENCRYPT_MODE,key); return cipher;
    }
    @PluginMethod public void authenticate(PluginCall call) {
        final boolean timing96=Boolean.TRUE.equals(call.getBoolean("diagnosticTiming96",false)) && !Boolean.TRUE.equals(call.getBoolean("sensitive",false));
        final long request96=timing96?SystemClock.elapsedRealtimeNanos():0;
        final long[] prompt96={0};
        getActivity().runOnUiThread(() -> {
            if (pending != null) { call.reject("Authentication already running", "BUSY"); return; }
            final boolean sensitive=Boolean.TRUE.equals(call.getBoolean("sensitive",false));
            final boolean enroll=sensitive&&Boolean.TRUE.equals(call.getBoolean("enroll",false));
            final int auth=sensitive?AUTH:authenticator(call);
            if (BiometricManager.from(getContext()).canAuthenticate(auth) != BiometricManager.BIOMETRIC_SUCCESS) { call.reject("Biometric unavailable", "UNAVAILABLE"); return; }
            if (!active63()) { call.reject("App not active","INACTIVE"); return; }
            approvals.clear();
            pending = call;
            try {
                final Approval63.Purpose purpose = sensitive && !enroll
                    ? Approval63.Purpose.valueOf(call.getString("purpose","")) : null;
                final String binding = call.getString("binding","");
                if (purpose!=null && !binding.matches("[0-9a-f]{64}")) throw new IllegalArgumentException("Missing authorization context");
                final Cipher expected = sensitive ? sensitiveCipher(enroll) : null;
                prompt = new BiometricPrompt(getActivity(), ContextCompat.getMainExecutor(getContext()), new BiometricPrompt.AuthenticationCallback() {
                    @Override public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult result) {
                        final long callback96=timing96?SystemClock.elapsedRealtimeNanos():0;
                        if (pending!=call) return;
                        PluginCall c = pending; pending = null; prompt=null;
                        if (c != null) {
                            try {
                                if(!active63())throw new IllegalStateException("Inactive");
                                JSObject out = new JSObject();
                                if(sensitive){
                                    BiometricPrompt.CryptoObject object=result.getCryptoObject();
                                    if(object==null||object.getCipher()==null||object.getCipher()!=expected)throw new IllegalStateException("Missing authenticated cipher");
                                    if (enroll) {
                                        byte[] challenge=new byte[32];new SecureRandom().nextBytes(challenge);
                                        expected.doFinal(challenge);
                                    } else {
                                        out.put("token",approvals.issue(expected,purpose,binding,SystemClock.elapsedRealtime()));
                                        out.put("purpose",purpose.name());
                                    }
                                }
                                out.put("verified", true);out.put("sensitive",sensitive);
                                if(timing96 && prompt96[0]>0){
                                    JSObject timings96=new JSObject();
                                    timings96.put("requestToPromptMs",(prompt96[0]-request96)/1e6);
                                    timings96.put("promptToCallbackMs",(callback96-prompt96[0])/1e6);
                                    timings96.put("callbackWorkMs",(SystemClock.elapsedRealtimeNanos()-callback96)/1e6);
                                    out.put("diagnosticTiming96",timings96);
                                }
                                c.resolve(out);
                            }catch(Exception ex){c.reject("Approval key unavailable; use password", "KEY_UNAVAILABLE", ex);}
                        }
                    }
                    @Override public void onAuthenticationError(int code, CharSequence message) {
                        if (pending!=call) return;
                        PluginCall c = pending; pending = null; prompt=null;
                        if (c != null) c.reject(message.toString(), String.valueOf(code));
                    }
                });
                BiometricPrompt.PromptInfo info = new BiometricPrompt.PromptInfo.Builder()
                    .setTitle(call.getString("title", "时记"))
                    .setSubtitle(call.getString("subtitle", "验证身份以继续"))
                    .setAllowedAuthenticators(auth)
                    .setNegativeButtonText(call.getString("cancel", "使用应用密码"))
                    .build();
                if(timing96)prompt96[0]=SystemClock.elapsedRealtimeNanos();
                if(sensitive)prompt.authenticate(info,new BiometricPrompt.CryptoObject(expected));else prompt.authenticate(info);
            } catch (Exception e) {
                pending=null; prompt=null; approvals.clear();
                boolean invalid = e instanceof java.security.InvalidKeyException ||
                    e instanceof java.security.UnrecoverableKeyException || e instanceof IllegalStateException;
                call.reject("Use application password", invalid ? "KEY_UNAVAILABLE" : "PROMPT_FAILED", e);
            }
        });
    }
    @PluginMethod public void appearance(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            try {
                int nextBg = Color.parseColor(call.getString("background", "#151619"));
                int nextNav = Color.parseColor(call.getString("navigation", "#151619"));
                boolean nextLight = Boolean.TRUE.equals(call.getBoolean("light", false));
                if(!appearanceApplied || nextBg!=bg || nextNav!=nav || nextLight!=light){
                    boolean backgroundChanged=!appearanceApplied||bg!=nextBg;
                    bg=nextBg; nav=nextNav; light=nextLight;
                    paint(backgroundChanged);
                    appearanceApplied=true;
                }
                scheduleInsetReport(); call.resolve();
            } catch (Exception e) { call.reject("Invalid appearance", e); }
        });
    }
    @SuppressWarnings("deprecation") private void paint(boolean backgroundChanged) {
        Window w=getActivity().getWindow();
        View decor=w.getDecorView();
        if(backgroundChanged){
            WebView web=getBridge().getWebView();
            web.setBackgroundColor(bg);
            if(web.getParent() instanceof View)((View)web.getParent()).setBackgroundColor(bg);
        }
        if(!(decor.getBackground() instanceof ColorDrawable)
                || ((ColorDrawable)decor.getBackground()).getColor()!=bg)decor.setBackgroundColor(bg);
        int statusColor=Build.VERSION.SDK_INT<35?bg:Color.TRANSPARENT;
        int navigationColor=Build.VERSION.SDK_INT<35?nav:Color.TRANSPARENT;
        if(w.getStatusBarColor()!=statusColor)w.setStatusBarColor(statusColor);
        if(w.getNavigationBarColor()!=navigationColor)w.setNavigationBarColor(navigationColor);
        if(Build.VERSION.SDK_INT>=29 && !appearanceApplied){
            w.setStatusBarContrastEnforced(false);
            w.setNavigationBarContrastEnforced(false);
        }
        WindowInsetsControllerCompat c=WindowCompat.getInsetsController(w,decor);
        if(c.isAppearanceLightStatusBars()!=light)c.setAppearanceLightStatusBars(light);
        if(c.isAppearanceLightNavigationBars()!=light)c.setAppearanceLightNavigationBars(light);
    }
    private void restoreSystemBarAppearance(){
        if(observedDecor==null)return;
        observedDecor.removeCallbacks(restoreBars);
        observedDecor.post(restoreBars);
    }
    private final Runnable restoreBars=()->{
        Activity act=getActivity();
        if(appearanceApplied && act!=null && !act.isDestroyed() && !act.isFinishing())paint(false);
        scheduleInsetReport();
    };
    @Override protected void handleOnConfigurationChanged(Configuration configuration){
        // SystemBars updates its own theme style during configuration dispatch.
        restoreSystemBarAppearance();
    }
    @PluginMethod public void protectRecents(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            privacy = Boolean.TRUE.equals(call.getBoolean("enabled", false));
            screenshots = Boolean.TRUE.equals(call.getBoolean("screenshots", false));
            if (Build.VERSION.SDK_INT >= 33) getActivity().setRecentsScreenshotEnabled(!(privacy || screenshots));
            if (screenshots || (Build.VERSION.SDK_INT < 33 && privacy)) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
            else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
            call.resolve();
        });
    }
    @Override protected void handleOnStop() {
        stoppedAt = SystemClock.elapsedRealtime();
        invalidatePrompt63();
        notifyListeners("background", new JSObject());
    }
    @Override protected void handleOnResume() {
        if (stoppedAt >= 0) { JSObject event = new JSObject(); event.put("elapsedMs", SystemClock.elapsedRealtime() - stoppedAt); stoppedAt = -1; notifyListeners("foreground", event); }
        restoreSystemBarAppearance();
    }
    @Override protected void handleOnDestroy() {
        destroyed63=true; invalidatePrompt63();
        if(observedDecor!=null){
            observedDecor.removeCallbacks(reportWindowInsets);
            observedDecor.removeCallbacks(restoreBars);
            ViewTreeObserver tree=observedTree;
            if(tree!=null && tree.isAlive()){
                tree.removeOnGlobalLayoutListener(windowLayout);
                tree.removeOnWindowFocusChangeListener(windowFocus);
            }else{
                tree=observedDecor.getViewTreeObserver();
                if(tree.isAlive()){
                    tree.removeOnGlobalLayoutListener(windowLayout);
                    tree.removeOnWindowFocusChangeListener(windowFocus);
                }
            }
        }
        observedDecor=null; observedTree=null; insetReportPending=false;
        super.handleOnDestroy();
    }
    // The launcher alias does not change the activity, package, database, or signing identity.
    private static final String[] ICONS = {"original", "dark", "glass", "lavender", "light", "mono", "theme_classic", "theme_midnight", "theme_ocean", "theme_forest", "theme_rose", "theme_paper", "theme_mistteal", "theme_dustrose", "theme_graphite", "theme_ambertea", "theme_duskindigo", "theme_morningmist"};
    private android.content.SharedPreferences iconPrefs67(){return getContext().getSharedPreferences("mj_launcher_options",0);}
    private ComponentName iconComponent(String key) {
        return new ComponentName(getContext().getPackageName(), getContext().getPackageName()+".LauncherIcon_"+key);
    }
    private String activeIcon() {
        PackageManager pm=getContext().getPackageManager();
        for(String key:ICONS){int v=pm.getComponentEnabledSetting(iconComponent(key));if(v==PackageManager.COMPONENT_ENABLED_STATE_ENABLED)return key;}
        return "original";
    }
    @PluginMethod public void launcherIcon(PluginCall call){
        try { JSObject out=new JSObject();out.put("icon",activeIcon());out.put("followTheme",iconPrefs67().getBoolean("followTheme",false));call.resolve(out); }
        catch(Exception e){call.reject("Unable to query launcher icon",e);}
    }
    @PluginMethod public void setLauncherIcon(PluginCall call){
        String key=call.getString("icon", ""); boolean valid=false;
        boolean follow=Boolean.TRUE.equals(call.getBoolean("followTheme",false));
        for(String k:ICONS)if(k.equals(key))valid=true;
        if(!valid){call.reject("Unknown icon");return;}
        getActivity().runOnUiThread(()->{
            PackageManager pm=getContext().getPackageManager();
            int flag=PackageManager.DONT_KILL_APP;
            String previous="original";
            try{
                previous=activeIcon();
                if(previous.equals(key)){iconPrefs67().edit().putBoolean("followTheme",follow).apply();JSObject out=new JSObject();out.put("icon",previous);out.put("followTheme",follow);call.resolve(out);return;}
                // API 33+ changes all aliases atomically. On older versions enable the new entry first.
                if(Build.VERSION.SDK_INT>=33){
                    List<PackageManager.ComponentEnabledSetting> changes=new ArrayList<>();
                    for(String k:ICONS)changes.add(new PackageManager.ComponentEnabledSetting(iconComponent(k),k.equals(key)?PackageManager.COMPONENT_ENABLED_STATE_ENABLED:PackageManager.COMPONENT_ENABLED_STATE_DISABLED,flag));
                    pm.setComponentEnabledSettings(changes);
                }else{
                    pm.setComponentEnabledSetting(iconComponent(key),PackageManager.COMPONENT_ENABLED_STATE_ENABLED,flag);
                    for(String k:ICONS)if(!k.equals(key))pm.setComponentEnabledSetting(iconComponent(k),PackageManager.COMPONENT_ENABLED_STATE_DISABLED,flag);
                }
                iconPrefs67().edit().putBoolean("followTheme",follow).apply();
                JSObject out=new JSObject();out.put("icon",activeIcon());out.put("followTheme",follow);call.resolve(out);
            }catch(Exception e){
                // Keep at least the previous launcher entry usable if the platform rejects the switch.
                try{pm.setComponentEnabledSetting(iconComponent(previous),PackageManager.COMPONENT_ENABLED_STATE_ENABLED,flag);}catch(Exception ignored){}
                call.reject("Unable to change launcher icon",e);
            }
        });
    }
    @PluginMethod public void minimize(PluginCall call) { getActivity().runOnUiThread(() -> { call.resolve(); getActivity().moveTaskToBack(true); }); }
}
