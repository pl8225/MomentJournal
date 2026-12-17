package com.qneruck.momentjournal;

import android.os.Build;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.Looper;
import android.os.SystemClock;
import android.os.Trace;
import android.view.FrameMetrics;
import android.view.Window;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayDeque;

/** Opt-in, memory-only app-window metrics and ATrace correlation markers.
 * Never opens the privileged Perfetto consumer socket or reads journal data. */
@CapacitorPlugin(name = "MomentPerfetto")
public class MomentPerfettoPlugin extends Plugin {
    private static final int LIMIT = 4096;
    private static final long TIME_LIMIT = 120000L;
    private final Object guard = new Object();
    private final Handler main = new Handler(Looper.getMainLooper());
    private final ArrayDeque<JSObject> frames = new ArrayDeque<>();
    private HandlerThread worker;
    private Window.OnFrameMetricsAvailableListener listener;
    private Window window;
    private String token;
    private long dropped, callbackDrops;
    private boolean timedOut;
    private final Runnable timeout = () -> { synchronized (guard) { timedOut = true; } detach(); };

    private JSObject anchor(String id, String stage) {
        final String name = "MJ109." + id + "." + stage;
        Trace.beginSection(name);
        try {
            JSObject a = new JSObject();
            a.put("marker", name);
            a.put("bootNs", Long.toString(SystemClock.elapsedRealtimeNanos()));
            a.put("monoNs", Long.toString(System.nanoTime()));
            a.put("traceEnabled", Build.VERSION.SDK_INT >= 29 && Trace.isEnabled());
            return a;
        } finally { Trace.endSection(); }
    }
    private void detach() {
        main.removeCallbacks(timeout);
        Window w = window;
        Window.OnFrameMetricsAvailableListener l = listener;
        listener = null; window = null;
        if (w != null && l != null) { try { w.removeOnFrameMetricsAvailableListener(l); } catch (RuntimeException ignored) {} }
        if (worker != null) { worker.quitSafely(); worker = null; }
    }
    private void clear() {
        synchronized (guard) { token = null; frames.clear(); dropped = callbackDrops = 0; timedOut = false; }
        detach();
    }
    @PluginMethod public void start(PluginCall call) {
        String id = call.getString("token", "");
        if (!id.matches("[a-f0-9]{16}")) { call.reject("Invalid trace token"); return; }
        getActivity().runOnUiThread(() -> {
            clear();
            if (Build.VERSION.SDK_INT < 24) { call.reject("FrameMetrics unsupported"); return; }
            try {
                synchronized (guard) { token = id; }
                window = getActivity().getWindow();
                worker = new HandlerThread("MJ109-metrics"); worker.start();
                listener = (w, metrics, missed) -> {
                    synchronized (guard) {
                        if (!id.equals(token) || timedOut) return;
                        long now = System.nanoTime();
                        JSObject r = new JSObject();
                        r.put("observedMonoNs", Long.toString(now));
                        r.put("totalNs", metrics.getMetric(FrameMetrics.TOTAL_DURATION));
                        r.put("layoutNs", metrics.getMetric(FrameMetrics.LAYOUT_MEASURE_DURATION));
                        r.put("drawNs", metrics.getMetric(FrameMetrics.DRAW_DURATION));
                        r.put("syncNs", metrics.getMetric(FrameMetrics.SYNC_DURATION));
                        r.put("swapNs", metrics.getMetric(FrameMetrics.SWAP_BUFFERS_DURATION));
                        if (Build.VERSION.SDK_INT >= 31) r.put("gpuNs", metrics.getMetric(FrameMetrics.GPU_DURATION));
                        callbackDrops += Math.max(0, missed);
                        if (frames.size() == LIMIT) { frames.removeFirst(); dropped++; }
                        frames.addLast(r);
                    }
                };
                window.addOnFrameMetricsAvailableListener(listener, new Handler(worker.getLooper()));
                JSObject out = anchor(id, "start");
                main.postDelayed(timeout, TIME_LIMIT);
                call.resolve(out);
            } catch (RuntimeException e) { clear(); call.reject("Native sampling unavailable"); }
        });
    }
    @PluginMethod public void stop(PluginCall call) {
        String id = call.getString("token", "");
        getActivity().runOnUiThread(() -> {
            JSObject out;
            synchronized (guard) {
                if (!id.equals(token)) { call.reject("No matching native session"); return; }
                out = anchor(id, "stop");
                JSArray rows = new JSArray();
                for (JSObject r : frames) rows.put(r);
                out.put("frames", rows); out.put("dropped", dropped);
                out.put("callbackDrops", callbackDrops); out.put("timedOut", timedOut);
                token = null; frames.clear();
            }
            detach(); call.resolve(out);
        });
    }
    @PluginMethod public void discard(PluginCall call) {
        getActivity().runOnUiThread(() -> { clear(); call.resolve(); });
    }
    @Override protected void handleOnStop() { clear(); super.handleOnStop(); }
    @Override protected void handleOnDestroy() { clear(); super.handleOnDestroy(); }
}
