package org.example.mjtestime;
import android.inputmethodservice.InputMethodService;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.widget.*;
/** Dedicated emulator only. No reads from InputConnection. No permissions, networking or logs. */
public final class TestIme extends InputMethodService {
    boolean tall;
    boolean allowed(){
        EditorInfo field=getCurrentInputEditorInfo();
        return field!=null&&"com.qneruck.momentjournal".equals(field.packageName);
    }
    @Override public boolean onEvaluateInputViewShown(){return allowed();}
    @Override public boolean onEvaluateFullscreenMode(){return false;}
    @Override public View onCreateInputView(){
        LinearLayout pane=new LinearLayout(this);
        pane.setOrientation(LinearLayout.VERTICAL);
        pane.setBackgroundColor(0xff424450);
        LinearLayout keys=new LinearLayout(this);
        String[] names={"Height","Compose","Commit","Enter"};
        for(int i=0;i<4;i++){
            final int k=i;
            Button b=new Button(this);b.setText(names[i]);b.setAllCaps(false);
            b.setOnClickListener(v->{
                if(!allowed())return;
                if(k==0){tall=!tall;pane.setMinimumHeight(dp(tall?344:292));pane.requestLayout();return;}
                android.view.inputmethod.InputConnection c=getCurrentInputConnection();
                if(c==null)return;
                if(k==1)c.setComposingText("shi",1);
                if(k==2)c.commitText("时",1);
                if(k==3)sendDownUpKeyEvents(android.view.KeyEvent.KEYCODE_ENTER);
            });
            keys.addView(b,new LinearLayout.LayoutParams(0,dp(64),1));
        }
        pane.addView(keys);
        TextView label=new TextView(this);
        label.setText("  MJ  /  isolated keyboard test");
        label.setTextColor(0xffffffff);
        pane.addView(label);
        pane.setMinimumHeight(dp(292));
        return pane;
    }
    int dp(int n){return Math.round(n*getResources().getDisplayMetrics().density);}
}
