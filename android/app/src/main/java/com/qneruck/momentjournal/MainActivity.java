package com.qneruck.momentjournal;

import androidx.core.splashscreen.SplashScreen;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override public void onCreate(android.os.Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        registerPlugin(MomentSecurityPlugin.class);
        registerPlugin(MomentDataPlugin.class);
        registerPlugin(MomentPerfettoPlugin.class);
        registerPlugin(WidgetEvent75.class);
        VaultEntry72.register(this);
        super.onCreate(savedInstanceState);
    }
}
