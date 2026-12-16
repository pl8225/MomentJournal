package com.qneruck.momentjournal;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.os.SystemClock;
import java.util.concurrent.atomic.AtomicLong;

/** Only the explicit immutable PendingIntent can launch this private activity externally. */
public final class WidgetLaunch75 extends Activity {
    static final AtomicLong requested = new AtomicLong(-1);
    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        if (state == null) {
            requested.set(SystemClock.elapsedRealtime());
            startActivity(new Intent(this, MainActivity.class)
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP));
        }
        finish();
    }
}
