package com.aiham.rijalalfajr;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import java.util.Calendar;

public class FajrAlarmReceiver extends BroadcastReceiver {
    public static final String PREFS = "rijal_alarm_prefs";
    public static final String CHANNEL_ALARM = "fajr_alarm_ch_v1";
    public static final String CHANNEL_GENTLE = "fajr_gentle_ch_v1";
    private static final int REQ_CODE = 4101;
    private static final int NOTIF_ID = 4102;

    @Override
    public void onReceive(Context context, Intent intent) {
        String sound = intent.getStringExtra("sound");
        int lead = intent.getIntExtra("lead", 15);
        String city = intent.getStringExtra("city");
        String title = "تذكير صلاة الفجر";
        String body = (lead <= 0 ? "حان وقت أذان الفجر" : "باقي " + lead + " دقيقة على أذان الفجر")
                + (city != null && !city.isEmpty() ? " (" + city + ")" : "");
        showNotification(context, title, body, sound != null ? sound : "alarm");
        // Reschedule for tomorrow
        scheduleFromPrefs(context);
    }

    public static void ensureChannels(Context ctx) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        AudioAttributes attrs = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ALARM)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();

        if (nm.getNotificationChannel(CHANNEL_ALARM) == null) {
            NotificationChannel ch = new NotificationChannel(CHANNEL_ALARM, "منبّه الفجر", NotificationManager.IMPORTANCE_HIGH);
            ch.setDescription("تنبيه بصوت منبّه قبل صلاة الفجر");
            ch.enableVibration(true);
            ch.setVibrationPattern(new long[]{0, 500, 250, 500, 250, 700});
            Uri alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (alarmUri == null) alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            ch.setSound(alarmUri, attrs);
            nm.createNotificationChannel(ch);
        }

        if (nm.getNotificationChannel(CHANNEL_GENTLE) == null) {
            NotificationChannel ch = new NotificationChannel(CHANNEL_GENTLE, "تذكير الفجر الهادئ", NotificationManager.IMPORTANCE_HIGH);
            ch.setDescription("تنبيه هادئ قبل صلاة الفجر");
            ch.enableVibration(true);
            ch.setVibrationPattern(new long[]{0, 250, 150, 250});
            Uri notifUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            ch.setSound(notifUri, new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build());
            nm.createNotificationChannel(ch);
        }
    }

    public static void showNotification(Context ctx, String title, String body, String soundMode) {
        ensureChannels(ctx);
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        Intent open = new Intent(ctx, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(ctx, 4103, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        String chId = "gentle".equals(soundMode) ? CHANNEL_GENTLE : CHANNEL_ALARM;
        Notification.Builder nb;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            nb = new Notification.Builder(ctx, chId);
        } else {
            nb = new Notification.Builder(ctx);
            Uri uri = RingtoneManager.getDefaultUri("gentle".equals(soundMode)
                    ? RingtoneManager.TYPE_NOTIFICATION : RingtoneManager.TYPE_ALARM);
            if (uri != null) nb.setSound(uri);
            nb.setPriority(Notification.PRIORITY_HIGH);
        }
        nb.setSmallIcon(ctx.getApplicationInfo().icon)
                .setContentTitle(title)
                .setContentText(body)
                .setContentIntent(pi)
                .setAutoCancel(true);

        nm.notify(NOTIF_ID, nb.build());
    }

    public static void saveAndSchedule(Context ctx, int hour, int minute, int lead, String sound, String city) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        sp.edit()
                .putBoolean("enabled", true)
                .putInt("hour", hour)
                .putInt("minute", minute)
                .putInt("lead", lead)
                .putString("sound", sound != null ? sound : "alarm")
                .putString("city", city != null ? city : "")
                .apply();
        scheduleFromPrefs(ctx);
    }

    public static void cancel(Context ctx) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        sp.edit().putBoolean("enabled", false).apply();
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        PendingIntent pi = buildPending(ctx, 15, "alarm", "");
        am.cancel(pi);
    }

    public static void scheduleFromPrefs(Context ctx) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        if (!sp.getBoolean("enabled", false)) return;
        int hour = sp.getInt("hour", 5);
        int minute = sp.getInt("minute", 0);
        int lead = sp.getInt("lead", 15);
        String sound = sp.getString("sound", "alarm");
        String city = sp.getString("city", "");

        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        cal.set(Calendar.HOUR_OF_DAY, hour);
        cal.set(Calendar.MINUTE, minute);
        if (cal.getTimeInMillis() <= System.currentTimeMillis() + 3000) {
            cal.add(Calendar.DAY_OF_YEAR, 1);
        }

        PendingIntent pi = buildPending(ctx, lead, sound, city);
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), pi);
            } else {
                am.setExact(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), pi);
            }
        } catch (SecurityException se) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), pi);
            } else {
                am.set(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), pi);
            }
        }
    }

    private static PendingIntent buildPending(Context ctx, int lead, String sound, String city) {
        Intent i = new Intent(ctx, FajrAlarmReceiver.class);
        i.putExtra("lead", lead);
        i.putExtra("sound", sound);
        i.putExtra("city", city);
        return PendingIntent.getBroadcast(ctx, REQ_CODE, i,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
