package com.qneruck.momentjournal;

import android.content.Context;
import android.os.Build;
import android.os.SystemClock;
import android.util.AttributeSet;
import android.view.WindowInsets;
import com.getcapacitor.CapacitorWebView;
import com.getcapacitor.JSObject;

/**
 * Leave SystemBars in charge of the decor. At the WebView boundary remove only
 * an IME bottom already reserved in full by that decor. No requestLayout,
 * window mode change, synthetic scroll, focus interception or keyboard control.
 */
public final class ImeWebView125 extends CapacitorWebView {
    private boolean editor;
    private int sequence, received, forwarded, padding, matches, rectangles, heightAtDispatch;
    private long dispatchAt, sizeAt, scrollAt, rectangleAt;

    public ImeWebView125(Context context, AttributeSet attrs) {
        super(context, attrs);
    }

    void editorFocus(boolean active) {
        editor = active;
    }

    static int passBottom(int sdk, boolean focusedRow, boolean visible, int bottom, int decorPadding) {
        return sdk >= 30 && focusedRow && visible && bottom > 0 && bottom == decorPadding ? 0 : bottom;
    }

    @Override public WindowInsets dispatchApplyWindowInsets(WindowInsets source) {
        if (Build.VERSION.SDK_INT >= 30 && editor) {
            final int type = WindowInsets.Type.ime();
            final android.graphics.Insets ime = source.getInsets(type);
            padding = getRootView().getPaddingBottom();
            received = ime.bottom;
            forwarded = passBottom(Build.VERSION.SDK_INT, editor, source.isVisible(type), received, padding);
            heightAtDispatch = getHeight();
            dispatchAt = SystemClock.uptimeMillis();
            sequence++;
            if (forwarded != received) {
                matches++;
                // Keep IME visibility, other edges and unrelated inset types.
                source = new WindowInsets.Builder(source).setInsets(type,
                    android.graphics.Insets.of(ime.left, ime.top, ime.right, forwarded)).build();
            }
        }
        return super.dispatchApplyWindowInsets(source);
    }

    @Override protected void onSizeChanged(int w, int h, int oldW, int oldH) {
        if (editor && h != oldH) sizeAt = SystemClock.uptimeMillis();
        super.onSizeChanged(w, h, oldW, oldH);
    }

    @Override protected void onScrollChanged(int x, int y, int oldX, int oldY) {
        if (editor && y != oldY) scrollAt = SystemClock.uptimeMillis();
        super.onScrollChanged(x, y, oldX, oldY);
    }

    @Override public boolean requestRectangleOnScreen(android.graphics.Rect rect, boolean immediate) {
        if (editor) {
            rectangles++;
            rectangleAt = SystemClock.uptimeMillis();
        }
        return super.requestRectangleOnScreen(rect, immediate);
    }

    // These are counters and ages only. A request to reveal a rectangle is not
    // proof that the WebView scrolled, or of the reason for a compositor scroll.
    void addWindowEvidence(JSObject out) {
        final long now = SystemClock.uptimeMillis();
        out.put("imeB_api", Build.VERSION.SDK_INT);
        out.put("imeB_arm", editor ? 1 : 0);
        out.put("imeB_seq", sequence);
        out.put("imeB_hits", matches);
        out.put("imeB_rects", rectangles);
        if (dispatchAt != 0) {
            out.put("imeB_in", received);
            out.put("imeB_out", forwarded);
            out.put("imeB_pad", padding);
            out.put("imeB_height", heightAtDispatch);
            out.put("imeB_dispatchAge", now - dispatchAt);
        }
        if (sizeAt != 0) out.put("imeB_sizeAge", now - sizeAt);
        if (scrollAt != 0) out.put("imeB_scrollAge", now - scrollAt);
        if (rectangleAt != 0) out.put("imeB_rectAge", now - rectangleAt);
    }
}
