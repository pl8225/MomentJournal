package com.qneruck.momentjournal;

import android.os.SystemClock;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name="WidgetEvent75")
public final class WidgetEvent75 extends Plugin {
    @Override protected void handleOnResume() {
        long at = WidgetLaunch75.requested.getAndSet(-1);
        if (at < 0 || SystemClock.elapsedRealtime() - at > 30000) return;
        JSObject event = new JSObject();
        event.put("at", System.currentTimeMillis());
        notifyListeners("newMenu", event, true);
    }
}
