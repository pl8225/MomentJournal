package com.qneruck.momentjournal;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

/** Static launcher. No database, file or user content access. */
public final class NewWidget75 extends AppWidgetProvider {
    @Override public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        PendingIntent tap = PendingIntent.getActivity(context, 75,
                new Intent(context, WidgetLaunch75.class),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        for (int id : ids) {
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_new75);
            views.setOnClickPendingIntent(R.id.widget_new75, tap);
            manager.updateAppWidget(id, views);
        }
    }
}
