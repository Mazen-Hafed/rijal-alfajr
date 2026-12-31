# رجال الفجر — Rijal Al-Fajr

![Rijal Al-Fajr Banner](feature_graphic_1024x500.png)

**Rijal Al-Fajr (رجال الفجر)** is a free, offline-first Islamic companion app designed for individuals and families to build a lasting habit of Fajr and daily prayers — with zero ads and 100% local privacy.

## Download (Android APK)

- **Latest Release:** [`RijalAlFajr.apk`](RijalAlFajr.apk) (`v2.5` · Package: `com.aiham.rijalalfajr` · ~14 MB)
- Works completely offline on Android 7.0+ (API 24+).

## Key Features

- **Daily Prayer Tracker & Fajr Alarm:** Log all five daily prayers, view streaks, monthly calendar, unlockable badges, and share achievement cards.
- **Family Profiles & Leaderboard:** Create local profiles for family members with friendly rankings plus JSON backup & restore.
- **Complete Offline Quran & Tafsir Al-Muyassar:** Full 604-page Uthmani Mushaf, light/sepia/dark themes, smart Khatma planner, tap-any-ayah offline Tafsir Al-Muyassar, and optional online recitation from 5 reciters.
- **Interactive 3D Flower Garden:** Grow 3D `.glb` flowers with every Mosque Fajr prayer, 6 character options (adults, kids, and parent-child pairs), customizable shelves (add/remove/clear), dynamic sky & lighting, and custom SVG iconography.
- **Seasonal Ramadan & Great Umayyad Mosque Experience:** Live Ramadan 1448 AH countdown that automatically unlocks the walkable 3D Great Umayyad Mosque of Damascus, 30-night journey map, and Eid celebration when Ramadan begins.
- **Azkar & Digital Tasbih:** Morning, evening, and post-prayer remembrances plus a 33-33-34 digital tasbih counter with haptic feedback.

---

## المميزات بالعربية

تطبيق **«رجال الفجر»** رفيق إسلامي مجاني بالكامل بدون إنترنت وبدون إعلانات:

- **متابعة الصلوات ومنبّه الفجر:** تسجيل الصلوات الخمس، سلاسل الالتزام، التقويم الشهري، الأوسمة، وملفات العائلة مع نسخ احتياطي واستعادة.
- **القرآن الكريم والتفسير الميسّر بدون إنترنت:** المصحف كاملاً (604 صفحات بالرسم العثماني)، مخطط الختمة الذكي، التفسير الميسّر بلمسة على أي آية، وخيار التلاوة الصوتية لخمسة قراء.
- **بستان الورود ثلاثي الأبعاد:** تنمو ورود ثلاثية الأبعاد مع كل صلاة فجر بالمسجد، مع 6 شخصيات، رفوف قابلة للإضافة والإزالة، ورسومات SVG مخصّصة بالكامل.
- **عدّاد رمضان والجامع الأموي الكبير 3D:** عدّاد تنازلي لرمضان 1448 هـ يفتح تلقائياً الجامع الأموي ثلاثي الأبعاد ورحلة الـ 30 ليلة عند دخول الشهر الكريم.
- **الأذكار والمسبحة الإلكترونية:** أذكار الصباح والمساء وبعد الصلاة ومسبحة رقمية بـ 33-33-34.

---

## Building the Android APK Locally

1. Ensure JDK 21 and Android SDK (`platforms/android-36.1`, `build-tools/36.1.0`) are installed.
2. Provide your own signing keystore at `android-app/rijal-alfajr.keystore` and create `android-app/signing.local.ps1` (git-ignored):
   ```powershell
   $KeyAlias = "your-alias"
   $KeyPass  = "your-password"
   ```
   *(Or set `RIJAL_KEY_ALIAS` and `RIJAL_KEY_PASS` environment variables.)*
3. Run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File android-app/build_apk.ps1
   ```

## Privacy

All user data is stored strictly locally on the device. No analytics, tracking, or ads are included.
