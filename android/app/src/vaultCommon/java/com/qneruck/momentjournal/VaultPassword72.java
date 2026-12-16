package com.qneruck.momentjournal;

import android.app.Activity;
import android.app.Dialog;
import android.graphics.*;
import android.graphics.drawable.*;
import android.text.InputType;
import android.text.method.PasswordTransformationMethod;
import android.view.*;
import android.view.inputmethod.EditorInfo;
import android.widget.*;
import org.json.JSONObject;
import java.nio.*;
import java.nio.charset.StandardCharsets;
import java.util.function.Consumer;
import static com.qneruck.momentjournal.V1Envelope72.wipe;

/** Only bounded presentation values cross the bridge. Never send field contents to JS. */
final class VaultPassword72 extends Dialog {
    private final Activity host;
    private final float density,scale;
    private final EditText field;
    private final TextView error,submit,show;
    private final JSONObject palette;
    // Only the locale is selectable. The native operation and wording remain trusted.
    private String msg85(String source){return text85(palette.optString("language","zh-CN"),source);}
    static String text85(String language,String source){
        int i="en".equals(language)?0:"zh-TW".equals(language)?1:"ja".equals(language)?2:-1;
        if(i<0)return source;
        switch(source){
            case "显示":return new String[]{"Show","顯示","表示"}[i];
            case "隐藏":return new String[]{"Hide","隱藏","隠す"}[i];
            case "显示密码":return new String[]{"Show password","顯示密碼","パスワードを表示"}[i];
            case "隐藏密码":return new String[]{"Hide password","隱藏密碼","パスワードを隠す"}[i];
            case "跨重启备份授权":return new String[]{"Backup access after restart","跨重啟備份授權","再起動後のバックアップ認証"}[i];
            case "验证当前安全密码后，再使用系统强生物识别完成本机注册。请保留原密码，以便生物识别失效时恢复备份。":return new String[]{"Enter your current security password, then use strong biometrics to register this device. Keep your password to restore backups if biometrics stop working.","先驗證目前的安全密碼，再使用系統強生物辨識完成本機註冊。請保留原密碼，以便生物辨識失效時還原備份。","現在のセキュリティパスワードを入力してから、強力な生体認証でこの端末を登録します。生体認証が使えないときに備え、復元用のパスワードを保管してください。"}[i];
            case "安全密码":return new String[]{"Security password","安全密碼","セキュリティパスワード"}[i];
            case "当前密码":return new String[]{"Current password","目前密碼","現在のパスワード"}[i];
            case "取消":return new String[]{"Cancel","取消","キャンセル"}[i];
            case "继续":return new String[]{"Continue","繼續","続ける"}[i];
            case "请输入有效的安全密码":return new String[]{"Enter a valid security password.","請輸入有效的安全密碼","有効なパスワードを入力してください"}[i];
            case "密码过长":return new String[]{"Password too long","密碼過長","パスワードが長すぎます"}[i];
            case "验证中…":return new String[]{"Verifying…","驗證中…","確認中…"}[i];
            case "密码不正确，请重试":return new String[]{"Incorrect password. Try again.","密碼錯誤，請重試","パスワードが違います。再度入力してください"}[i];
            case "备份完整性检查":return new String[]{"Check backup integrity","檢查備份完整性","バックアップの整合性確認"}[i];
            case "查看备份概要":return new String[]{"View backup summary","查看備份摘要","バックアップの概要を表示"}[i];
            case "导出解密副本":return new String[]{"Export a decrypted copy","匯出解密副本","復号したコピーを書き出す"}[i];
            case "解密本地备份":return new String[]{"Decrypt local backup","解密本機備份","端末のバックアップを復号"}[i];
            case "加密备份副本":return new String[]{"Encrypt a backup copy","加密備份副本","バックアップのコピーを暗号化"}[i];
            case "预览恢复内容":return new String[]{"Preview restore","預覽還原內容","復元内容を確認"}[i];
            case "预览设置":return new String[]{"Preview settings","預覽設定","設定を確認"}[i];
            case "确认恢复备份":return new String[]{"Restore backup","確認還原備份","バックアップを復元"}[i];
            case "修改保护设置":return new String[]{"Change protection settings","修改保護設定","保護設定を変更"}[i];
            case "创建明文完整备份":return new String[]{"Create an unencrypted full backup","建立未加密的完整備份","暗号化せずに完全バックアップを作成"}[i];
            case "创建加密完整备份":return new String[]{"Create an encrypted full backup","建立加密完整備份","暗号化した完全バックアップを作成"}[i];
            case "向指定位置写入加密备份":return new String[]{"Save encrypted backup to selected location","將加密備份寫入指定位置","指定先に暗号化バックアップを保存"}[i];
            case "加密导出":return new String[]{"Export encrypted data","加密匯出","暗号化して書き出す"}[i];
            case "明文导出":return new String[]{"Export unencrypted data","明文匯出","暗号化せず書き出す"}[i];
            case "创建本地备份":return new String[]{"Create a local backup","建立本機備份","端末にバックアップを作成"}[i];
            case "注册备份授权密钥":return new String[]{"Register backup access","註冊備份授權金鑰","バックアップ認証鍵を登録"}[i];
            case "授权本次备份操作":return new String[]{"Approve this backup operation","授權本次備份操作","今回のバックアップ操作を承認"}[i];
            case "使用强生物识别完成本机授权":return new String[]{"Use strong biometrics to register this device","使用強生物辨識完成本機授權","強力な生体認証でこの端末を登録"}[i];
            case "取消，改用密码":return new String[]{"Use password instead","取消，改用密碼","パスワードを使う"}[i];
            default:return source;
        }
    }
    private boolean busy;
    private int dp(int n){return Math.round(n*density);}
    private int color(String key,String fallback){
        String hex=palette.optString(key,"");
        return Color.parseColor(hex.matches("#[0-9a-fA-F]{6}")?hex:fallback);
    }
    private GradientDrawable tile(int fill,int radius,int line){
        GradientDrawable d=new GradientDrawable();d.setCornerRadius(dp(radius));d.setColor(fill);
        if(line!=0)d.setStroke(dp(1),line);return d;
    }
    private TextView label(String text,int size,int color,boolean bold){
        TextView v=new TextView(host);v.setText(text);v.setTextColor(color);v.setTextSize(size*scale);
        if(bold)v.setTypeface(Typeface.create("sans-serif-medium",Typeface.NORMAL));return v;
    }
    private TextView action(String text,int fg,int bg){
        TextView v=label(text,15,fg,true);v.setGravity(Gravity.CENTER);v.setMinHeight(dp(48));
        v.setPadding(dp(12),dp(8),dp(12),dp(8));v.setBackground(new RippleDrawable(
            android.content.res.ColorStateList.valueOf(0x22000000),tile(bg,15,0),null));
        v.setFocusable(true);v.setFilterTouchesWhenObscured(true);return v;
    }
    private void mask(boolean hidden){
        int pos=field.getSelectionEnd();
        field.setTransformationMethod(hidden?PasswordTransformationMethod.getInstance():null);
        field.setSelection(Math.max(0,Math.min(pos,field.length())));show.setText(hidden?msg85("显示"):msg85("隐藏"));
        show.setContentDescription(hidden?msg85("显示密码"):msg85("隐藏密码"));
    }
    VaultPassword72(Activity a,JSONObject style,Runnable cancel,Consumer<byte[]> accept){
        this(a,style,cancel,accept,"跨重启备份授权","验证当前安全密码后，再使用系统强生物识别完成本机注册。请保留原密码，以便生物识别失效时恢复备份。");
    }
    VaultPassword72(Activity a,JSONObject style,Runnable cancel,Consumer<byte[]> accept,String title,String description){
        super(a,android.R.style.Theme_Material_Dialog_NoActionBar);
        host=a;palette=style==null?new JSONObject():style;density=a.getResources().getDisplayMetrics().density;
        scale=(float)Math.min(1.6,Math.max(.85,palette.optDouble("scale",1)));
        Window w=getWindow();w.addFlags(WindowManager.LayoutParams.FLAG_SECURE);
        w.setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));w.setDimAmount(.46f);
        w.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE|WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE);
        if(!palette.optBoolean("motion",true))w.setWindowAnimations(0);
        int bg=color("surface","#1c1e24"),fg=color("fg","#f0eff5"),muted=color("muted","#a4a5b3");
        int accent=color("accent","#b9b2ef"),sub=color("surface2","#24262e"),line=color("border","#30323b");
        ScrollView scroll=new ScrollView(a);
        LinearLayout box=new LinearLayout(a);box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(21),dp(20),dp(21),dp(20));box.setBackground(tile(bg,24,line));
        scroll.addView(box);box.addView(label(msg85(title),20,fg,true));
        TextView note=label(msg85(description),14,muted,false);
        note.setPadding(0,dp(9),0,dp(16));note.setLineSpacing(0,1.18f);box.addView(note);
        box.addView(label(msg85("安全密码"),14,fg,true));
        LinearLayout row=new LinearLayout(a);row.setGravity(Gravity.CENTER_VERTICAL);
        row.setBackground(tile(sub,15,line));row.setPadding(dp(12),0,dp(2),0);
        LinearLayout.LayoutParams rp=new LinearLayout.LayoutParams(-1,-2);rp.topMargin=dp(7);box.addView(row,rp);
        field=new EditText(a);field.setSingleLine(true);field.setBackground(null);
        field.setInputType(InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_VARIATION_PASSWORD|InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        field.setTextSize(16*scale);field.setMinHeight(dp(50));field.setTextColor(fg);field.setHint(msg85("当前密码"));
        field.setHintTextColor(muted);field.setSaveEnabled(false);field.setFilterTouchesWhenObscured(true);
        field.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
        field.setImportantForContentCapture(View.IMPORTANT_FOR_CONTENT_CAPTURE_NO_EXCLUDE_DESCENDANTS);
        field.setImeOptions(EditorInfo.IME_ACTION_DONE|EditorInfo.IME_FLAG_NO_PERSONALIZED_LEARNING|EditorInfo.IME_FLAG_NO_EXTRACT_UI);
        row.addView(field,new LinearLayout.LayoutParams(0,-2,1));
        show=action(msg85("显示"),accent,sub);row.addView(show);mask(true);
        show.setOnClickListener(v->mask(field.getTransformationMethod()==null));
        error=label("",13,color("danger","#f0a6a8"),false);error.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        error.setPadding(0,dp(5),0,dp(5));box.addView(error);
        LinearLayout actions=new LinearLayout(a);box.addView(actions);
        TextView back=action(msg85("取消"),fg,sub);back.setOnClickListener(v->cancel.run());
        actions.addView(back,new LinearLayout.LayoutParams(0,-2,1));
        submit=action(msg85("继续"),color("accentfg","#211d35"),accent);
        LinearLayout.LayoutParams right=new LinearLayout.LayoutParams(0,-2,1);right.leftMargin=dp(10);actions.addView(submit,right);
        submit.setOnClickListener(v->{
            if(busy)return;
            if(field.length()==0||field.length()>4096){error.setText(msg85("请输入有效的安全密码"));return;}
            ByteBuffer buf=StandardCharsets.UTF_8.encode(CharBuffer.wrap(field.getText()));
            byte[] pw=new byte[buf.remaining()];buf.get(pw);if(buf.hasArray())wipe(buf.array());
            field.getText().clear();mask(true);
            if(pw.length>4096){wipe(pw);error.setText(msg85("密码过长"));return;}
            busy=true;field.setEnabled(false);show.setEnabled(false);submit.setEnabled(false);
            submit.setText(msg85("验证中…"));error.setText("");accept.accept(pw);
        });
        field.setOnEditorActionListener((v,id,event)->id==EditorInfo.IME_ACTION_DONE&&submit.performClick());
        setContentView(scroll);setOnCancelListener(d->cancel.run());setOnDismissListener(d->field.getText().clear());
    }
    @Override public void show(){
        super.show();int width=host.getWindowManager().getCurrentWindowMetrics().getBounds().width();
        getWindow().setLayout(Math.min(dp(440),Math.max(dp(180),width-dp(32))),-2);field.requestFocus();
    }
    void retry(){
        busy=false;error.setText(msg85("密码不正确，请重试"));submit.setText(msg85("继续"));
        submit.setEnabled(true);show.setEnabled(true);field.setEnabled(true);field.requestFocus();
    }
}
