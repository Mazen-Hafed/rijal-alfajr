/* رجال الفجر — v1.3 Features: Profiles, Family Leaderboard, Calendar, Badges, Achievement Card, Azkar & Tasbih, Fajr Alarm, Backup/Restore */
(function(){
"use strict";

// ---------- Inject v1.3 Styles ----------
const css = document.createElement("style");
css.textContent = `
.v13-pbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;margin-top:12px;background:var(--card);border-radius:18px;border:1.5px solid var(--gold);box-shadow:0 6px 18px #0002;direction:rtl}
.v13-pbar b{font-size:14px;display:flex;align-items:center;gap:6px}
.v13-pbar button{padding:5px 11px;font-size:12px}
.v13-quick{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.v13-qbtn{padding:11px 8px;border-radius:18px;font-size:13px;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:3px;background:var(--card);border:1.5px solid var(--gold);color:var(--ink)}
.v13-qbtn small{font-size:11px;opacity:.75;font-weight:400}
.v13-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}
.v13-kpi{background:#8881;border-radius:14px;padding:8px 4px;border:1px solid #c9962f44}
.v13-kpi b{display:block;font-size:20px;color:var(--gold);line-height:1.1}
.v13-kpi small{font-size:10.5px;opacity:.85}
.v13-cal-hd{display:flex;justify-content:space-between;align-items:center;margin:8px 0 6px;direction:rtl}
.v13-cal-hd button{padding:4px 10px;font-size:12px}
.v13-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;direction:rtl;font-size:11px}
.v13-cal .dh{font-weight:700;opacity:.7;padding:3px 0}
.v13-cal .dc{position:relative;padding:6px 0;border-radius:10px;border:1px solid #8883;background:#8881;min-height:34px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05}
.v13-cal .dc.empty{background:transparent;border:0}
.v13-cal .dc.m{background:linear-gradient(150deg,#e7b94a,#c9962f);color:#12283f;font-weight:700;border-color:#9a6b0f}
.v13-cal .dc.h{background:#135e7244;border-color:#3b8a94;font-weight:700}
.v13-cal .dc.today{outline:2px solid var(--gold);outline-offset:1px}
.v13-cal .dc i{font-style:normal;font-size:9px;display:block;margin-top:1px}
.v13-badges{display:grid;grid-template-columns:repeat(2,1fr);gap:7px;margin-top:10px;direction:rtl}
.v13-bdg{padding:8px 7px;border-radius:14px;border:1px solid #8884;background:#8881;opacity:.52;text-align:center;font-size:11.5px;transition:.2s}
.v13-bdg.on{opacity:1;border-color:var(--gold);background:linear-gradient(155deg,#eec36633,#c9962f18)}
.v13-bdg .bi{font-size:22px;display:block;margin-bottom:2px}
.v13-bdg b{display:block;font-size:12px}
.v13-bdg small{font-size:10px;opacity:.85}
.v13-lb{margin-top:8px;direction:rtl}
.v13-lb-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;margin:5px 0;border-radius:14px;background:#8881;border:1px solid #8883;font-size:13px}
.v13-lb-row.me{border-color:var(--gold);background:#eec36624}
.v13-lb-row .rk{font-size:16px;width:26px;text-align:center}
.v13-lb-row .nm{flex:1;text-align:start;font-weight:700}
.v13-lb-row .sc{font-size:11.5px;opacity:.9;white-space:nowrap}
.v13-ov{position:fixed;inset:0;z-index:13;display:grid;place-items:center;padding:12px;background:#06131fee;backdrop-filter:blur(6px);overflow:auto}
.v13-ov[hidden]{display:none}
.v13-modal{width:100%;max-width:440px;max-height:88vh;overflow:auto;background:var(--card);color:var(--ink);border:2px solid var(--gold);border-radius:24px;padding:16px 14px;direction:rtl;box-shadow:0 18px 46px #0009}
.v13-modal h3{margin:0 0 10px;font:700 24px 'Aref Ruqaa',serif;color:var(--gold);display:flex;align-items:center;justify-content:space-between}
.v13-modal h3 button{padding:4px 11px;font-size:13px;font-family:Tajawal,sans-serif}
.v13-tabs{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-bottom:10px}
.v13-tabs button{padding:6px 10px;font-size:12px}
.v13-tabs button[aria-pressed=true]{background:var(--gold);color:var(--bg);font-weight:700}
.v13-tasbih{display:flex;flex-direction:column;align-items:center;gap:10px;padding:6px 0}
.v13-ring{width:186px;height:186px;border-radius:50%;border:6px solid var(--gold);background:radial-gradient(circle at 30% 25%,#eec36633,#0000),var(--card);box-shadow:0 10px 26px #0003;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;user-select:none;transition:transform .08s}
.v13-ring:active{transform:scale(.94)}
.v13-ring .cnt{font-size:48px;font-weight:700;color:var(--gold);line-height:1}
.v13-ring .tgt{font-size:13px;opacity:.75;margin-top:4px}
.v13-dhk{padding:11px;margin:8px 0;border-radius:16px;border:1.5px solid #c9962f66;background:#8881;text-align:start;cursor:pointer;transition:.18s}
.v13-dhk.done{border-color:#2f9e66;background:#2f9e6622;opacity:.85}
.v13-dhk p{margin:0 0 6px;font-family:'Amiri',serif;font-size:19px;line-height:1.9}
.v13-dhk .df{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--gold);font-weight:700}
.v13-dhk.done .df{color:#2f9e66}
.v13-plist{display:flex;flex-direction:column;gap:7px;margin-bottom:10px}
.v13-pitem{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:14px;border:1.5px solid #8884;background:#8881}
.v13-pitem.active{border-color:var(--gold);background:#eec36624}
.v13-pitem .pi-info{flex:1;text-align:start}
.v13-pitem button{padding:5px 9px;font-size:12px}
.v13-form{display:flex;flex-direction:column;gap:8px;margin-top:8px;padding-top:10px;border-top:1px solid #8884}
.v13-form input,.v13-form select{width:100%}
.v13-toast{position:fixed;bottom:84px;left:50%;transform:translateX(-50%);z-index:20;background:#12283f;color:#fff;border:1.5px solid #eec366;padding:8px 16px;border-radius:20px;font-size:13px;box-shadow:0 8px 24px #0006;pointer-events:none;transition:opacity .25s}
.v13-toast[hidden]{display:none}
.v13-row2{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;margin:8px 0}
.v13-alarm-st{font-size:12.5px;margin:6px 0;padding:7px 10px;border-radius:12px;background:#8881;border:1px solid #c9962f55}
.v13-ram{background:linear-gradient(155deg,#0c223b 0%,#163d54 58%,#0d2840 100%);color:#f4f7f9;border-top:3px solid #f4c95d;border-radius:22px;padding:13px 12px 11px;margin-top:12px;box-shadow:0 10px 26px #0004;position:relative;overflow:hidden;direction:rtl}
.v13-ram::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 15% 18%,#ffd86b28 0 28px,#0000 70px),radial-gradient(#fff6cf 1px,#0000 2px) 10px 10px/62px 58px;opacity:.75}
.v13-ram-hd{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;font:700 24px 'Aref Ruqaa','Amiri',serif;color:#ffd86b;margin:0 0 8px}
.v13-ram-grid{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0 8px}
.v13-ram-cell{background:rgba(255,255,255,0.08);border:1px solid rgba(244,201,93,0.45);border-radius:14px;padding:7px 2px}
.v13-ram-cell b{display:block;font-size:24px;font-weight:700;color:#ffd86b;line-height:1.1;font-variant-numeric:tabular-nums}
.v13-ram-cell small{display:block;font-size:11px;color:#dce8ee;margin-top:2px}
.v13-ram-sub{position:relative;font-size:11.5px;color:#d6e4eb;display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;margin-top:4px}
.v13-ram-adj{display:inline-flex;align-items:center;gap:4px;margin-top:2px}
.v13-ram-adj button{padding:2px 8px;font-size:11px;border-radius:14px;background:rgba(255,255,255,0.1);color:#ffd86b;border:1px solid rgba(244,201,93,0.55)}
`;
document.head.appendChild(css);

// ---------- Helpers ----------
const bridge = () => (window.AndroidBridge || null);
const toastEl = document.createElement("div");
toastEl.className = "v13-toast"; toastEl.hidden = true;
document.body.appendChild(toastEl);
let toastTimer = 0;
function toast(msg){
  toastEl.textContent = msg; toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{ toastEl.hidden = true; }, 2400);
}
function buzz(ms=25){
  try{
    if(bridge() && bridge().vibrate){ bridge().vibrate(ms); return; }
    if(navigator.vibrate) navigator.vibrate(ms);
  }catch(e){}
}
const GEN_ICO = {mf:"char_mf",ff:"char_ff",b:"char_b",g:"char_g",m:"char_m",f:"char_f"};
const GEN_LBL = {mf:["رجل وولد","Father & Boy"],ff:["أم وبنتها","Mother & Girl"],b:["ولد ٦ سنين","Boy (6y)"],g:["بنت ٦ سنين","Girl (6y)"],m:["ذكر","Male"],f:["أنثى","Female"]};
const PROF_KEYS = ["name","gender","photo","days","p","at","fl","shelves","colors","skyMode","previewDecor","khatma","qPage","qTheme","qfs","qReciter","qAutoNext","azkarDone","tasbihTotal","ramLog","ramDeeds","ramStars","ramQadr","ramJourney","ramRevealSeen"];

// ---------- 1. Multi-Profile Persistence (synced with localStorage.fajr) ----------
const PROFILES_KEY = "fajr_profiles";
let suppressSync = false;

function extractProfile(obj, fallbackName){
  const out = {};
  PROF_KEYS.forEach(k => {
    if(obj && obj[k] !== undefined) out[k] = JSON.parse(JSON.stringify(obj[k]));
  });
  out.name = (out.name || fallbackName || L("بستاني","My Garden")).trim();
  out.gender = GEN_ICO[out.gender] ? out.gender : "m";
  out.days = Array.isArray(out.days) ? out.days : [];
  out.p = out.p || {};
  out.at = out.at || {};
  out.fl = out.fl || {};
  out.shelves = out.shelves || 0;
  out.tasbihTotal = out.tasbihTotal || 0;
  out.azkarDone = out.azkarDone || {};
  return out;
}

function loadStore(){
  let st = null;
  try{ st = JSON.parse(localStorage.getItem(PROFILES_KEY) || "null"); }catch(e){}
  if(!st || !Array.isArray(st.list) || !st.list.length){
    const id = "p_" + Date.now();
    st = { activeId: id, list: [{ id, data: extractProfile(S, S.name || "الملف الرئيسي") }] };
    try{ localStorage.setItem(PROFILES_KEY, JSON.stringify(st)); }catch(e){}
  }
  if(!st.list.find(x => x.id === st.activeId)) st.activeId = st.list[0].id;
  return st;
}
let PSTORE = loadStore();

function syncActiveToStore(){
  if(suppressSync) return;
  let item = PSTORE.list.find(x => x.id === PSTORE.activeId);
  if(!item){
    item = { id: PSTORE.activeId || ("p_"+Date.now()), data: {} };
    PSTORE.list.push(item); PSTORE.activeId = item.id;
  }
  item.data = extractProfile(S, item.data && item.data.name);
  try{ localStorage.setItem(PROFILES_KEY, JSON.stringify(PSTORE)); }catch(e){}
}

// Intercept localStorage.setItem("fajr", ...) so every existing save() stays synced
let alarmDeb = 0;
const origSetItem = Storage.prototype.setItem;
Storage.prototype.setItem = function(k, v){
  origSetItem.call(this, k, v);
  if(this === localStorage && k === "fajr" && !suppressSync){
    syncActiveToStore();
    if(typeof renderAlarmSummary === "function" || typeof scheduleAlarmIfEnabled === "function"){
      clearTimeout(alarmDeb);
      alarmDeb = setTimeout(()=>{ try{ scheduleAlarmIfEnabled(); }catch(e){} }, 600);
    }
  }
};

function switchProfile(id){
  syncActiveToStore();
  const target = PSTORE.list.find(x => x.id === id);
  if(!target) return;
  PSTORE.activeId = id;
  suppressSync = true;
  try{
    const d = extractProfile(target.data);
    PROF_KEYS.forEach(k => {
      if(d[k] !== undefined) S[k] = JSON.parse(JSON.stringify(d[k]));
      else delete S[k];
    });
    origSetItem.call(localStorage, "fajr", JSON.stringify(S));
    origSetItem.call(localStorage, PROFILES_KEY, JSON.stringify(PSTORE));
  }finally{ suppressSync = false; }
  if(typeof draw === "function") draw();
  refreshV13UI();
  toast(L("تم التبديل إلى: ","Switched to: ") + (S.name || ""));
}

// ---------- 2. Stats, Longest Streak & Badges ----------
function mosqueFajrCount(p){
  const src = p || S;
  const days = Array.isArray(src.days) ? src.days : [];
  const at = src.at || {};
  return days.filter(k => at[k+"-1"] === "m").length;
}
function totalPrayersCount(p){
  const src = p || S;
  let c = (src.days || []).length;
  const P = src.p || {};
  for(const k in P) if(Array.isArray(P[k])) c += P[k].length;
  return c;
}
function streakFor(days){
  const s = new Set(days || []);
  let k = 0, i = s.has(back(0)) ? 0 : 1;
  while(s.has(back(i))){ k++; i++; }
  return k;
}
function longestStreak(days){
  if(!days || !days.length) return 0;
  const uniq = [...new Set(days)].map(k => {
    const [y,m,d] = k.split("-").map(Number);
    return Math.round(Date.UTC(y, m-1, d) / 864e5);
  }).sort((a,b) => a - b);
  let best = 1, cur = 1;
  for(let i=1; i<uniq.length; i++){
    if(uniq[i] === uniq[i-1] + 1){ cur++; if(cur > best) best = cur; }
    else if(uniq[i] > uniq[i-1] + 1) cur = 1;
  }
  return best;
}
function azkarDaysCount(p){
  const src = p || S;
  const ad = src.azkarDone || {};
  return Object.keys(ad).filter(k => {
    const v = ad[k] || {};
    return Object.values(v).some(Boolean);
  }).length;
}
function computeBadges(p){
  const src = p || S;
  const dLen = (src.days || []).length;
  const mLen = mosqueFajrCount(src);
  const best = longestStreak(src.days);
  const tasb = src.tasbihTotal || 0;
  const qDone = (src.qPage || 0) > 1 || (src.khatma && (src.khatma.done || 0) > 0);
  const isPair = src.gender === "mf" || src.gender === "ff";
  const list = [
    { id:"first", ico:"sprout", ar:"أول غرسة", en:"First Seed", descAr:"سجّل أول يوم فجر", descEn:"Log your first Fajr", ok: dLen >= 1, cur: dLen, tgt: 1 },
    { id:"knight7", ico:"sword", ar:"فارس الفجر (7)", en:"Fajr Knight (7)", descAr:"7 أيام فجر بالمسجد", descEn:"7 mosque Fajr days", ok: mLen >= 7, cur: mLen, tgt: 7 },
    { id:"streak7", ico:"fire", ar:"همّة متواصلة", en:"7-Day Streak", descAr:"أطول سلسلة 7 أيام", descEn:"7-day streak", ok: best >= 7, cur: best, tgt: 7 },
    { id:"mosque40", ico:"mosque", ar:"أربعينية المسجد", en:"40 Mosque Days", descAr:"40 يوماً فجر بالمسجد", descEn:"40 mosque Fajr days", ok: mLen >= 40, cur: mLen, tgt: 40 },
    { id:"garden80", ico:"hibiscus", ar:"بستاني ماهر", en:"Master Gardener", descAr:"80 يوم فجر مسجّل", descEn:"80 Fajr days", ok: dLen >= 80, cur: dLen, tgt: 80 },
    { id:"dhikr", ico:"tasbih", ar:"ذاكر الله", en:"Remembrance", descAr:"100 تسبيحة أو ذكر", descEn:"100 tasbih counts", ok: tasb >= 100 || azkarDaysCount(src) >= 3, cur: tasb, tgt: 100 },
    { id:"quran", ico:"quran", ar:"صاحب القرآن", en:"Quran Companion", descAr:"تقدّم في المصحف أو الختمة", descEn:"Read Quran or Khatma", ok: qDone, cur: qDone ? 1 : 0, tgt: 1 },
    { id:"family", ico:"family", ar:"قدوة العائلة", en:"Family Role Model", descAr:"أكثر من ملف أو ثنائي", descEn:"Pair or multi-profile", ok: isPair || PSTORE.list.length >= 2, cur: (isPair||PSTORE.list.length>=2)?1:0, tgt: 1 }
  ];
  const ramOpen = (typeof getActiveEventMode === "function" && getActiveEventMode() !== "off") || ((src.ramStars||0) > 0);
  if(ramOpen){
    list.push({ id:"ramadan30", ico:"moon", ar:"فارس رمضان", en:"Ramadan Champion", descAr:"30 نجمة أو يوم رمضاني", descEn:"30 Ramadan stars/days", ok: ((src.ramStars||0) >= 30) || (Object.keys(src.ramLog||{}).length >= 30), cur: Math.max(src.ramStars||0, Object.keys(src.ramLog||{}).length), tgt: 30 });
  }
  return list;
}

// ---------- 3. Azkar & Tasbih Data ----------
const AZKAR = {
  morning: [
    ["أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", 1],
    ["اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", 1],
    ["رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.", 3],
    ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", 10],
    ["بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", 3],
    ["يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", 1]
  ],
  evening: [
    ["أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", 1],
    ["اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", 1],
    ["أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", 3],
    ["رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.", 3],
    ["اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ.", 3],
    ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", 10]
  ],
  after: [
    ["أَسْتَغْفِرُ اللَّهَ (ثلاثاً)، اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ، تَبَارَكْتَ يَا ذَا الْجَلاَلِ وَالإِكْرَامِ.", 1],
    ["لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", 1],
    ["اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ.", 1],
    ["آية الكرسي: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...﴾.", 1],
    ["سُبْحَانَ اللَّهِ.", 33],
    ["الْحَمْدُ لِلَّهِ.", 33],
    ["اللَّهُ أَكْبَرُ.", 34]
  ]
};
const TASBIH_STEPS = [
  { txt:"سُبْحَانَ اللَّهِ", tgt:33 },
  { txt:"الْحَمْدُ لِلَّهِ", tgt:33 },
  { txt:"اللَّهُ أَكْبَرُ", tgt:34 },
  { txt:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ...", tgt:1 }
];
let tasbihStep = 0, tasbihCount = 0, tasbihFree = false;
let azkarTab = "tasbih";

// ---------- 4. Fajr Alarm Integration ----------
function getNextFajrLocalHM(){
  const t = times()[0];
  const tz = (CN[(G[S.g]||G[0])[4]]||CN.J)[2];
  const parts = new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:tz}).formatToParts(t);
  let hh = +(parts.find(x=>x.type==="hour")?.value || 5);
  let mm = +(parts.find(x=>x.type==="minute")?.value || 0);
  if(hh === 24) hh = 0;
  const lead = Math.max(0, Math.min(120, +(S.alarm?.lead ?? 15)));
  let total = hh*60 + mm - lead;
  while(total < 0) total += 1440;
  total %= 1440;
  return { fajrH:hh, fajrM:mm, alarmH:Math.floor(total/60), alarmM:total%60, lead };
}
function pad2(n){ return String(n).padStart(2,"0"); }
function scheduleAlarmIfEnabled(){
  const al = S.alarm || { on:false, lead:15, sound:"alarm" };
  if(!bridge()) return;
  try{
    if(al.on){
      const hm = getNextFajrLocalHM();
      const city = L((G[S.g]||G[0])[0], (G[S.g]||G[0])[1]);
      bridge().scheduleFajrAlarm(hm.alarmH, hm.alarmM, hm.lead, al.sound || "alarm", city);
    }else{
      bridge().cancelFajrAlarm();
    }
  }catch(e){}
}
function playChime(){
  try{
    const AC = window.AudioContext || window.webkitAudioContext;
    if(!AC) return;
    const ctx = new AC(), now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq,i)=>{
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = freq;
      g.gain.setValueAtTime(0.001, now + i*0.16);
      g.gain.exponentialRampToValueAtTime(0.18, now + i*0.16 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, now + i*0.16 + 0.55);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now + i*0.16); osc.stop(now + i*0.16 + 0.6);
    });
  }catch(e){}
}
function triggerTestAlarm(){
  const hm = getNextFajrLocalHM();
  const title = L("تذكير صلاة الفجر", "Fajr Prayer Reminder");
  const body = L(`باقي ${hm.lead} دقيقة على أذان الفجر (${pad2(hm.fajrH)}:${pad2(hm.fajrM)})`, `${hm.lead} min until Fajr (${pad2(hm.fajrH)}:${pad2(hm.fajrM)})`);
  if(bridge() && bridge().testFajrNotification){
    try{ bridge().testFajrNotification(title, body, (S.alarm?.sound)||"alarm"); toast(L("تم إرسال تنبيه تجريبي","Test notification sent")); return; }catch(e){}
  }
  playChime(); buzz(60);
  if("Notification" in window){
    if(Notification.permission === "granted"){ new Notification(title, { body }); }
    else if(Notification.permission !== "denied"){
      Notification.requestPermission().then(p => { if(p === "granted") new Notification(title, { body }); });
    }
  }
  toast(title + " — " + body);
}

// ---------- 5. Achievement Card PNG Generator ----------
function drawAchievementCard(){
  const W = 1080, H = 1350;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#081c2e"); bg.addColorStop(0.55, "#114357"); bg.addColorStop(1, "#081826");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // Twinkling stars
  for(let i=0; i<75; i++){
    ctx.fillStyle = `rgba(255,240,180,${0.25 + (i%5)*0.12})`;
    ctx.beginPath(); ctx.arc((i*173)%W, (i*97)%540, 1.5+(i%3), 0, Math.PI*2); ctx.fill();
  }

  // Gold double border
  ctx.strokeStyle = "#eec366"; ctx.lineWidth = 8; ctx.strokeRect(36, 36, W-72, H-72);
  ctx.lineWidth = 2.5; ctx.strokeRect(52, 52, W-104, H-104);

  // Crescent & dome silhouette
  ctx.fillStyle = "#f4c95d";
  ctx.beginPath(); ctx.arc(W/2, 230, 82, Math.PI, 0); ctx.fill();
  ctx.fillRect(W/2-3, 118, 6, 32);
  ctx.beginPath(); ctx.arc(W/2, 112, 10, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = "#1f5f9e"; ctx.fillRect(W/2-82, 230, 164, 34);
  ctx.fillStyle = "#e8e2d2"; ctx.fillRect(W/2-118, 264, 236, 54);
  ctx.fillStyle = "#174a6e";
  [-70,0,70].forEach(ox=>{ ctx.beginPath(); ctx.arc(W/2+ox, 318, 18, Math.PI, 0); ctx.fill(); });

  ctx.textAlign = "center"; ctx.direction = "rtl";
  ctx.fillStyle = "#ffd86b"; ctx.font = "bold 76px 'Aref Ruqaa','Amiri',serif";
  ctx.fillText("رجال الفجر", W/2, 415);

  ctx.fillStyle = "#dcebf0"; ctx.font = "bold 40px 'Tajawal',sans-serif";
  ctx.fillText(S.name || L("بطل الفجر","Fajr Hero"), W/2, 495);

  const mCnt = mosqueFajrCount(), st = streakFor(S.days), best = longestStreak(S.days);
  const bdgs = computeBadges().filter(b => b.ok);
  const stats = [
    [String(S.days.length), L("يوم فجر","Fajr Days")],
    [String(mCnt), L("في المسجد","At Mosque")],
    [String(st), L("السلسلة الحالية","Current Streak")],
    [String(best), L("أطول سلسلة","Best Streak")]
  ];
  stats.forEach(([val, lbl], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 110 + col * 440, y = 555 + row * 195;
    ctx.fillStyle = "rgba(255,255,255,0.09)";
    ctx.strokeStyle = "#eec36688"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, 420, 165, 28) : ctx.rect(x, y, 420, 165);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffd86b"; ctx.font = "bold 74px 'Tajawal',sans-serif";
    ctx.fillText(val, x + 210, y + 86);
    ctx.fillStyle = "#eef5f7"; ctx.font = "bold 28px 'Tajawal',sans-serif";
    ctx.fillText(lbl, x + 210, y + 136);
  });

  // Badges strip (clean vector stars instead of raw emoji glyphs)
  const totalB = computeBadges().length;
  ctx.fillStyle = "#ffd86b"; ctx.font = "bold 36px 'Tajawal',sans-serif";
  ctx.fillText(L(`الأوسمة المفتوحة (${bdgs.length}/${totalB})`, `Unlocked Badges (${bdgs.length}/${totalB})`), W/2, 1020);
  const cntB = Math.max(1, bdgs.length), gapB = 64, startX = W/2 - (cntB - 1) * gapB / 2;
  for(let i=0; i<cntB; i++){
    const cx = startX + i * gapB, cy = 1090;
    ctx.fillStyle = bdgs.length ? "#ffd86b" : "rgba(255,216,107,0.28)";
    ctx.beginPath();
    for(let k=0; k<10; k++){
      const r = k%2===0 ? 22 : 10, a = -Math.PI/2 + k*Math.PI/5;
      const px = cx + Math.cos(a)*r, py = cy + Math.sin(a)*r;
      if(k===0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  }

  // Footer
  ctx.fillStyle = "#c9dce3"; ctx.font = "28px 'Tajawal',sans-serif";
  const dt = new Date().toLocaleDateString(L("ar","en"));
  ctx.fillText(L(`بستاني الصغير يكبر مع كل صلاة فجر • ${dt}`, `My garden grows with every Fajr • ${dt}`), W/2, 1215);
  ctx.fillStyle = "#eec366"; ctx.font = "bold 26px 'Tajawal',sans-serif";
  ctx.fillText("تطبيق رجال الفجر — v1.3", W/2, 1265);
  return cv;
}
function exportAchievementCard(){
  const cv = drawAchievementCard();
  const dataUrl = cv.toDataURL("image/png");
  const fname = `rijal-alfajr-card-${back(0)}.png`;
  if(bridge() && bridge().saveImageBase64){
    try{
      const ok = bridge().saveImageBase64(dataUrl.split(",")[1], fname);
      toast(ok ? L("تم حفظ بطاقة الإنجاز في المعرض","Saved card to gallery") : L("تعذّر حفظ الصورة","Could not save image"));
      return;
    }catch(e){}
  }
  cv.toBlob(blob => {
    if(blob && navigator.canShare && navigator.canShare({ files: [new File([blob], fname, { type:"image/png" })] })){
      navigator.share({ files: [new File([blob], fname, { type:"image/png" })], title: "رجال الفجر" }).catch(()=>{});
      return;
    }
    const a = document.createElement("a"); a.href = dataUrl; a.download = fname;
    document.body.appendChild(a); a.click(); a.remove();
    toast(L("تم تحميل بطاقة الإنجاز","Achievement card downloaded"));
  }, "image/png");
}

// ---------- 6. Backup & Restore JSON ----------
function exportBackup(){
  syncActiveToStore();
  const payload = {
    app: "RijalAlFajr",
    version: "1.3",
    exportedAt: new Date().toISOString(),
    activeProfile: extractProfile(S),
    profiles: PSTORE,
    alarm: S.alarm || { on:false, lead:15, sound:"alarm" }
  };
  const json = JSON.stringify(payload, null, 2);
  const fname = `rijal-alfajr-backup-${back(0)}.json`;
  if(bridge() && bridge().exportBackupJson){
    try{
      const ok = bridge().exportBackupJson(json, fname);
      toast(ok ? L("تم حفظ النسخة الاحتياطية","Backup saved") : L("تعذّر حفظ النسخة الاحتياطية","Backup failed"));
      return;
    }catch(e){}
  }
  const blob = new Blob([json], { type:"application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = fname;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 1000);
  toast(L("تم تحميل النسخة الاحتياطية","Backup downloaded"));
}
function handleRestoreFile(file){
  if(!file) return;
  const r = new FileReader();
  r.onload = () => {
    try{
      const data = JSON.parse(r.result);
      if(!data || data.app !== "RijalAlFajr" || !data.activeProfile || !Array.isArray(data.activeProfile.days)){
        toast(L("ملف النسخة الاحتياطية غير صالح","Invalid backup file"));
        return;
      }
      const pCount = (data.profiles && Array.isArray(data.profiles.list)) ? data.profiles.list.length : 1;
      const dCount = data.activeProfile.days.length;
      if(!confirm(L(`استعادة النسخة الاحتياطية؟\n• الملفات: ${pCount}\n• أيام الفجر في الملف النشط: ${dCount}`, `Restore backup?\n• Profiles: ${pCount}\n• Fajr days: ${dCount}`))) return;
      suppressSync = true;
      try{
        if(data.profiles && Array.isArray(data.profiles.list) && data.profiles.list.length){
          PSTORE = data.profiles;
          origSetItem.call(localStorage, PROFILES_KEY, JSON.stringify(PSTORE));
        }
        const ap = extractProfile(data.activeProfile);
        PROF_KEYS.forEach(k => { if(ap[k] !== undefined) S[k] = ap[k]; });
        if(data.alarm) S.alarm = data.alarm;
        origSetItem.call(localStorage, "fajr", JSON.stringify(S));
      }finally{ suppressSync = false; }
      scheduleAlarmIfEnabled();
      if(typeof draw === "function") draw();
      refreshV13UI();
      toast(L("تمت استعادة البيانات بنجاح","Backup restored"));
    }catch(e){
      toast(L("تعذّر قراءة ملف النسخة الاحتياطية","Failed to parse backup"));
    }
  };
  r.readAsText(file);
}

// ---------- 7. Build DOM Cards & Modals ----------
const homeSec = $("home");
const placeSec = $("place");

// Profile Switcher Bar at top of #home
const profBar = document.createElement("div");
profBar.className = "v13-pbar"; profBar.id = "v13ProfBar";
homeSec.prepend(profBar);

// Live Ramadan Countdown Card right after profile bar on #home
const ramCard = document.createElement("div");
ramCard.className = "v13-ram"; ramCard.id = "v13RamadanCard";
profBar.after(ramCard);

// Quick Action Buttons (Azkar/Tasbih + Stats/Calendar/Card) right after first box in #home
const quickRow = document.createElement("div");
quickRow.className = "v13-quick";
quickRow.innerHTML = `<button type="button" class="v13-qbtn" id="openAzkarBtn"><span>${ICO("tasbih",18)} الأذكار والمسبحة</span><small id="azkarQuickSub">33-33-34</small></button><button type="button" class="v13-qbtn" id="openStatsBtn"><span>${ICO("medal",18)} التقويم والأوسمة</span><small id="statsQuickSub">0 / 8</small></button>`;
const firstBox = homeSec.querySelector(".box");
if(firstBox) firstBox.after(quickRow); else homeSec.appendChild(quickRow);

// Family Leaderboard Card on #home
const lbCard = document.createElement("div");
lbCard.className = "box"; lbCard.id = "v13LbCard";
homeSec.appendChild(lbCard);

// Stats & Monthly Calendar & Badges Card on #home
const statsCard = document.createElement("div");
statsCard.className = "box"; statsCard.id = "v13StatsCard";
homeSec.appendChild(statsCard);

// Fajr Alarm Card on #place
const alarmCard = document.createElement("div");
alarmCard.className = "box"; alarmCard.id = "v13AlarmCard";
placeSec.appendChild(alarmCard);

// Backup & Restore Card on #place
const backupCard = document.createElement("div");
backupCard.className = "box"; backupCard.id = "v13BackupCard";
placeSec.appendChild(backupCard);

// Overlays: Profiles, Azkar/Tasbih, Full Stats/Calendar (reusing compact modal)
const profPop = document.createElement("div"); profPop.id = "profPop"; profPop.className = "v13-ov"; profPop.hidden = true;
const azkarPop = document.createElement("div"); azkarPop.id = "azkarPop"; azkarPop.className = "v13-ov"; azkarPop.hidden = true;
const statsPop = document.createElement("div"); statsPop.id = "statsPop"; statsPop.className = "v13-ov"; statsPop.hidden = true;
document.body.append(profPop, azkarPop, statsPop);

let calOffset = 0; // 0 = current month

function renderProfBar(){
  const ico = GEN_ICO[S.gender] || "char_m";
  const nm = S.name || L("الملف الرئيسي","Main Profile");
  profBar.innerHTML = `<b>${ICO(ico,20)} <span>${nm}</span> <small style="opacity:.7">(${PSTORE.list.length})</small></b><button type="button" id="v13ProfBtn">${ICO("family",17)} ${L("ملفات العائلة","Family Profiles")}</button>`;
  $("v13ProfBtn").onclick = () => { renderProfModal(); profPop.hidden = false; };
}

function renderProfModal(){
  syncActiveToStore();
  let html = `<div class="v13-modal"><h3><span>${L("ملفات العائلة","Family Profiles")}</span><button type="button" id="prClose">${ICO("cross",16)}</button></h3><div class="v13-plist">`;
  PSTORE.list.forEach(item => {
    const d = item.data || {};
    const act = item.id === PSTORE.activeId;
    html += `<div class="v13-pitem${act?" active":""}">`+
      `<span>${ICO(GEN_ICO[d.gender]||"char_m",26)}</span>`+
      `<div class="pi-info"><b>${d.name || L("بدون اسم","Unnamed")}</b><br><small>${(d.days||[]).length} ${L("يوم فجر","Fajr days")} · ${mosqueFajrCount(d)} ${ICO("mosque",14)}</small></div>`+
      (act ? `<small style="color:var(--gold);font-weight:700">${L("نشط","Active")}</small>` : `<button type="button" data-sw="${item.id}">${L("تبديل","Switch")}</button>`)+
      `<button type="button" data-rn="${item.id}" title="تعديل الاسم">${ICO("edit",16)}</button>`+
      (PSTORE.list.length > 1 ? `<button type="button" data-dl="${item.id}" title="حذف">${ICO("trash",16)}</button>` : "")+
      `</div>`;
  });
  html += `</div><form class="v13-form" id="prAddForm"><b>${L("إضافة فرد جديد للعائلة","Add Family Member")}</b>`+
    `<input id="prNewName" placeholder="${L("الاسم (مثلاً: أحمد، سارة، أبي)","Name (e.g. Ahmad, Sara)")}" required>`+
    `<select id="prNewGen">${Object.keys(GEN_ICO).map(k=>`<option value="${k}">${L(...GEN_LBL[k])}</option>`).join("")}</select>`+
    `<button type="submit" style="background:var(--gold);color:var(--bg);font-weight:700">${ICO("plus",16)} ${L("إنشاء ملف جديد","Create Profile")}</button></form></div>`;
  profPop.innerHTML = html;
  $("prClose").onclick = () => { profPop.hidden = true; };
  profPop.onclick = e => { if(e.target === profPop) profPop.hidden = true; };
  profPop.querySelectorAll("[data-sw]").forEach(b => b.onclick = () => { switchProfile(b.dataset.sw); profPop.hidden = true; });
  profPop.querySelectorAll("[data-rn]").forEach(b => b.onclick = () => {
    const it = PSTORE.list.find(x => x.id === b.dataset.rn); if(!it) return;
    const nn = prompt(L("الاسم الجديد:","New name:"), it.data.name || "");
    if(!nn || !nn.trim()) return;
    it.data.name = nn.trim();
    if(it.id === PSTORE.activeId){ S.name = nn.trim(); save(); }
    else origSetItem.call(localStorage, PROFILES_KEY, JSON.stringify(PSTORE));
    renderProfModal(); refreshV13UI();
  });
  profPop.querySelectorAll("[data-dl]").forEach(b => b.onclick = () => {
    if(PSTORE.list.length <= 1) return;
    const it = PSTORE.list.find(x => x.id === b.dataset.dl); if(!it) return;
    if(!confirm(L(`حذف ملف "${it.data.name}" نهائياً؟`,`Delete "${it.data.name}"?`))) return;
    PSTORE.list = PSTORE.list.filter(x => x.id !== it.id);
    if(PSTORE.activeId === it.id){ PSTORE.activeId = PSTORE.list[0].id; switchProfile(PSTORE.activeId); }
    else origSetItem.call(localStorage, PROFILES_KEY, JSON.stringify(PSTORE));
    renderProfModal(); refreshV13UI();
  });
  $("prAddForm").onsubmit = e => {
    e.preventDefault();
    const nm = $("prNewName").value.trim(); if(!nm) return;
    const gd = $("prNewGen").value || "m";
    const id = "p_" + Date.now();
    PSTORE.list.push({ id, data: extractProfile({ name:nm, gender:gd, days:[], p:{}, at:{}, fl:{}, shelves:0, tasbihTotal:0, azkarDone:{} }, nm) });
    origSetItem.call(localStorage, PROFILES_KEY, JSON.stringify(PSTORE));
    switchProfile(id);
    profPop.hidden = true;
  };
}

function renderLeaderboard(){
  syncActiveToStore();
  const ranked = PSTORE.list.map(item => {
    const d = item.data || {};
    return {
      id: item.id,
      name: d.name || L("بدون اسم","Unnamed"),
      gender: d.gender || "m",
      mosque: mosqueFajrCount(d),
      streak: streakFor(d.days),
      prayers: totalPrayersCount(d)
    };
  }).sort((a,b) => (b.mosque - a.mosque) || (b.streak - a.streak) || (b.prayers - a.prayers));
  const medals = [ICO("medal1",20), ICO("medal2",20), ICO("medal3",20)];
  let html = `<h2 style="margin:0 0 6px;font-size:20px">${ICO("trophy",20)} ${L("لوحة المنافسة العائلية","Family Leaderboard")}</h2><div class="v13-lb">`;
  ranked.forEach((r, i) => {
    html += `<div class="v13-lb-row${r.id===PSTORE.activeId?" me":""}">`+
      `<span class="rk">${medals[i] || (i+1)}</span>`+
      `<span class="nm">${ICO(GEN_ICO[r.gender]||"char_m",18)} ${r.name}</span>`+
      `<span class="sc">${r.mosque} ${ICO("mosque",14)} · ${r.streak} ${ICO("fire",14)} · ${r.prayers} ${ICO("check",13)}</span></div>`;
  });
  html += `</div>`;
  lbCard.innerHTML = html;
}

function renderMonthlyCalHtml(){
  const now = new Date();
  const ref = new Date(now.getFullYear(), now.getMonth() + calOffset, 1);
  const y = ref.getFullYear(), m = ref.getMonth();
  const mName = ref.toLocaleDateString(L("ar","en"), { month:"long", year:"numeric" });
  const daysInMonth = new Date(y, m+1, 0).getDate();
  const startDow = ref.getDay(); // 0=Sun
  const dayNames = S.en ? ["S","M","T","W","T","F","S"] : ["ح","ن","ث","ر","خ","ج","س"];
  const dSet = new Set(S.days || []);
  const at = S.at || {};
  const todayK = back(0);
  let h = `<div class="v13-cal-hd"><button type="button" data-cm="-1">${ICO("prev",15)}</button><b>${mName}</b><button type="button" data-cm="1">${ICO("next",15)}</button></div><div class="v13-cal">`;
  dayNames.forEach(d => h += `<span class="dh">${d}</span>`);
  for(let i=0; i<startDow; i++) h += `<span class="dc empty"></span>`;
  for(let d=1; d<=daysInMonth; d++){
    const k = `${y}-${m+1}-${d}`;
    const hasF = dSet.has(k);
    const isM = hasF && at[k+"-1"] === "m";
    const cls = "dc" + (isM?" m":(hasF?" h":"")) + (k===todayK?" today":"");
    const extra = isM ? ICO("rose",12) : (hasF ? ICO("home",12) : ((S.p&&S.p[k]&&S.p[k].length) ? "·" : ""));
    h += `<span class="${cls}">${d}<i>${extra}</i></span>`;
  }
  h += `</div>`;
  return h;
}

function renderStatsInto(container, withClose){
  const curSt = streakFor(S.days), bestSt = longestStreak(S.days), mCnt = mosqueFajrCount();
  const bdgs = computeBadges(), unl = bdgs.filter(b => b.ok).length;
  const subEl = $("statsQuickSub"); if(subEl) subEl.textContent = `${unl} / ${bdgs.length} ${L("وسام","badges")}`;
  let html = (withClose ? `<h3><span>${L("التقويم والأوسمة","Calendar & Badges")}</span><button type="button" id="stClose">${ICO("cross",16)}</button></h3>` : `<h2 style="margin:0 0 4px;font-size:20px">${ICO("calendar",20)} ${L("الإحصائيات والتقويم والأوسمة","Stats, Calendar & Badges")}</h2>`);
  html += `<div class="v13-kpis">`+
    `<div class="v13-kpi"><b>${curSt}</b><small>${L("سلسلة حالية","Streak")}</small></div>`+
    `<div class="v13-kpi"><b>${bestSt}</b><small>${L("أطول سلسلة","Best")}</small></div>`+
    `<div class="v13-kpi"><b>${mCnt}</b><small>${L("بالمسجد","Mosque")}</small></div>`+
    `<div class="v13-kpi"><b>${unl}/${bdgs.length}</b><small>${L("أوسمة","Badges")}</small></div>`+
    `</div>`+
    renderMonthlyCalHtml()+
    `<div class="v13-badges">${bdgs.map(b => `<div class="v13-bdg${b.ok?" on":""}"><span class="bi">${ICO(b.ico,24)}</span><b>${L(b.ar,b.en)}</b><small>${b.ok?L("مفتوح","Unlocked"):L(b.descAr,b.descEn)}</small></div>`).join("")}</div>`+
    `<div class="v13-row2"><button type="button" class="v13-save-card" style="background:var(--gold);color:var(--bg);font-weight:700;padding:10px 18px">${ICO("camera",17)} ${L("حفظ بطاقة الإنجاز كصورة","Save Achievement Card")}</button></div>`;
  container.innerHTML = html;
  container.querySelectorAll("[data-cm]").forEach(b => b.onclick = () => {
    calOffset += +b.dataset.cm;
    renderStatsInto(container, withClose);
  });
  const sc = container.querySelector(".v13-save-card");
  if(sc) sc.onclick = exportAchievementCard;
  if(withClose){
    const cl = container.querySelector("#stClose");
    if(cl) cl.onclick = () => { statsPop.hidden = true; };
  }
}

function renderAzkarModal(){
  const todayK = back(0);
  S.azkarDone = S.azkarDone || {};
  S.azkarDone[todayK] = S.azkarDone[todayK] || {};
  const td = S.azkarDone[todayK];
  const tabs = [
    ["tasbih", `${ICO("tasbih",16)} ${L("المسبحة","Tasbih")}`],
    ["morning", `${ICO("sun",16)} ${L("الصباح","Morning")}`],
    ["evening", `${ICO("moon",16)} ${L("المساء","Evening")}`],
    ["after", `${ICO("mosque",16)} ${L("بعد الصلاة","After Prayer")}`]
  ];
  let html = `<div class="v13-modal"><h3><span>${L("الأذكار والمسبحة","Azkar & Tasbih")}</span><button type="button" id="azClose">${ICO("cross",16)}</button></h3>`+
    `<div class="v13-tabs">${tabs.map(([k,lb])=>`<button type="button" data-at="${k}" aria-pressed="${azkarTab===k}">${lb}</button>`).join("")}</div>`;
  if(azkarTab === "tasbih"){
    const step = TASBIH_STEPS[tasbihStep] || TASBIH_STEPS[0];
    html += `<div class="v13-tasbih">`+
      `<div style="font-family:'Amiri',serif;font-size:21px;font-weight:700;min-height:36px">${tasbihFree ? L("تسبيح حر","Free Tasbih") : step.txt}</div>`+
      `<div class="v13-ring" id="tsRing"><span class="cnt">${tasbihCount}</span><span class="tgt">${tasbihFree ? "∞" : `/ ${step.tgt}`}</span></div>`+
      `<small>${L("إجمالي التسبيحات:","Total counts:")} <b>${S.tasbihTotal||0}</b></small>`+
      `<div class="v13-row2"><button type="button" id="tsMode">${tasbihFree?L("نظام 33-33-34","33-33-34 Mode"):L("تسبيح حر ∞","Free Mode ∞")}</button><button type="button" id="tsReset">↺ ${L("تصفير","Reset")}</button></div>`+
      `</div>`;
  }else{
    const list = AZKAR[azkarTab] || [];
    list.forEach(([txt, target], i) => {
      const id = azkarTab + "_" + i;
      const cur = td[id] || 0;
      const done = cur >= target;
      html += `<div class="v13-dhk${done?" done":""}" data-dk="${id}" data-tgt="${target}">`+
        `<p>${txt}</p><div class="df"><span>${done ? `${ICO("check",14)} اكتمل` : `${cur} / ${target}`}</span><span>${done ? L("أحسنت","Done") : L("اضغط للتكرار","Tap to count")}</span></div></div>`;
    });
  }
  html += `</div>`;
  azkarPop.innerHTML = html;
  $("azClose").onclick = () => { azkarPop.hidden = true; };
  azkarPop.onclick = e => { if(e.target === azkarPop) azkarPop.hidden = true; };
  azkarPop.querySelectorAll("[data-at]").forEach(b => b.onclick = () => { azkarTab = b.dataset.at; renderAzkarModal(); });
  if(azkarTab === "tasbih"){
    $("tsRing").onclick = () => {
      buzz(24);
      tasbihCount++; S.tasbihTotal = (S.tasbihTotal || 0) + 1;
      if(!tasbihFree){
        const step = TASBIH_STEPS[tasbihStep];
        if(tasbihCount >= step.tgt){
          buzz(65);
          tasbihCount = 0;
          tasbihStep = (tasbihStep + 1) % TASBIH_STEPS.length;
          if(tasbihStep === 0) toast(L("تقبّل الله تسبيحك","Accepted, inshallah"));
        }
      }
      save(); renderAzkarModal();
    };
    $("tsMode").onclick = () => { tasbihFree = !tasbihFree; tasbihCount = 0; tasbihStep = 0; renderAzkarModal(); };
    $("tsReset").onclick = () => { tasbihCount = 0; tasbihStep = 0; renderAzkarModal(); };
  }else{
    azkarPop.querySelectorAll("[data-dk]").forEach(el => el.onclick = () => {
      const id = el.dataset.dk, tgt = +el.dataset.tgt;
      const cur = td[id] || 0;
      if(cur >= tgt) return;
      td[id] = cur + 1; S.tasbihTotal = (S.tasbihTotal || 0) + 1;
      buzz(td[id] >= tgt ? 60 : 22);
      save(); renderAzkarModal();
    });
  }
}

function renderAlarmCard(){
  const al = S.alarm || { on:false, lead:15, sound:"alarm" };
  const hm = getNextFajrLocalHM();
  const isAnd = !!bridge();
  alarmCard.innerHTML =
    `<h2 style="margin:0 0 6px">${ICO("clock",20)} ${L("منبّه وتنبيه الفجر","Fajr Alarm & Reminder")}</h2>`+
    `<div class="v13-alarm-st">${al.on ? `${ICO("bell",16)} ${L(`مفعّل — ينبّه الساعة ${pad2(hm.alarmH)}:${pad2(hm.alarmM)} (قبل الفجر بـ ${hm.lead} دقيقة)`, `ON — alerts at ${pad2(hm.alarmH)}:${pad2(hm.alarmM)} (${hm.lead}m before Fajr)`)}` : `${ICO("bellOff",16)} ${L("المنبّه متوقف حالياً","Alarm is currently off")}`}</div>`+
    `<div class="v13-row2">`+
    `<button type="button" id="alToggle" style="background:${al.on?"var(--gold)":"var(--card)"};color:${al.on?"var(--bg)":"var(--ink)"};font-weight:700">${al.on?L("إيقاف المنبّه","Turn Off"):L("تفعيل المنبّه","Enable Alarm")}</button>`+
    `<select id="alLead">${[0,5,10,15,20,30,45,60].map(m=>`<option value="${m}"${(+al.lead===m)?" selected":""}>${m===0?L("عند الأذان تماماً","At Fajr time"):L(`قبل الفجر بـ ${m} د`,`${m} min before`)}</option>`).join("")}</select>`+
    `<select id="alSound"><option value="alarm"${al.sound==="alarm"?" selected":""}>${L("صوت منبّه","Alarm sound")}</option><option value="gentle"${al.sound==="gentle"?" selected":""}>${L("تنبيه هادئ","Gentle chime")}</option></select>`+
    `</div>`+
    `<div class="v13-row2"><button type="button" id="alTest">${ICO("bell",16)} ${L("تجربة التنبيه الآن","Test Notification")}</button></div>`+
    `<small>${isAnd ? L("يعمل حتى والتطبيق مغلق عبر نظام الأندرويد.","Works even when app is closed via Android alarm.") : L("على المتصفح يعمل عند فتح الصفحة، وعلى تطبيق APK يعمل في الخلفية.","On APK, triggers even when app is closed.")}</small>`;
  $("alToggle").onclick = () => {
    S.alarm = Object.assign({ on:false, lead:15, sound:"alarm" }, S.alarm || {});
    S.alarm.on = !S.alarm.on; save(); scheduleAlarmIfEnabled(); renderAlarmCard();
    toast(S.alarm.on ? L("تم تفعيل منبّه الفجر","Fajr alarm enabled") : L("تم إيقاف منبّه الفجر","Fajr alarm disabled"));
  };
  $("alLead").onchange = e => { S.alarm = Object.assign({ on:false, lead:15, sound:"alarm" }, S.alarm||{}); S.alarm.lead = +e.target.value; save(); scheduleAlarmIfEnabled(); renderAlarmCard(); };
  $("alSound").onchange = e => { S.alarm = Object.assign({ on:false, lead:15, sound:"alarm" }, S.alarm||{}); S.alarm.sound = e.target.value; save(); scheduleAlarmIfEnabled(); renderAlarmCard(); };
  $("alTest").onclick = triggerTestAlarm;
}

function renderBackupCard(){
  backupCard.innerHTML =
    `<h2 style="margin:0 0 6px">${ICO("save",20)} ${L("النسخ الاحتياطي والاستعادة","Backup & Restore")}</h2>`+
    `<p style="margin:4px 0 8px;font-size:13px">${L("احفظ ملفاً بكل صلواتك وورودك ورفوفك وملفات العائلة لاستعادتها في أي وقت.","Save a JSON file with all profiles, prayers, flowers, and shelves.")}</p>`+
    `<div class="v13-row2">`+
    `<button type="button" id="bkExp" style="background:var(--gold);color:var(--bg);font-weight:700">${ICO("save",16)} ${L("تصدير نسخة احتياطية","Export Backup")}</button>`+
    `<label class="btn">${ICO("folder",16)} ${L("استعادة نسخة","Restore Backup")}<input id="bkImp" type="file" accept=".json,application/json" hidden></label>`+
    `</div>`;
  $("bkExp").onclick = exportBackup;
  $("bkImp").onchange = e => { handleRestoreFile(e.target.files && e.target.files[0]); e.target.value = ""; };
}

$("openAzkarBtn").onclick = () => { renderAzkarModal(); azkarPop.hidden = false; };
$("openStatsBtn").onclick = () => {
  const m = document.createElement("div"); m.className = "v13-modal";
  statsPop.innerHTML = ""; statsPop.appendChild(m);
  renderStatsInto(m, true);
  statsPop.hidden = false;
  statsPop.onclick = e => { if(e.target === statsPop) statsPop.hidden = true; };
};

// ---------- Live Ramadan Countdown (Umm al-Qura + fallback) ----------
const HIJRI_AR = ["","محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
const HIJRI_EN = ["","Muharram","Safar","Rabi' I","Rabi' II","Jumada I","Jumada II","Rajab","Sha'ban","Ramadan","Shawwal","Dhu al-Qi'dah","Dhu al-Hijjah"];
const RAM_FALLBACK = ["2025-03-01","2026-02-18","2027-02-08","2028-01-28","2029-01-16","2030-01-06","2031-12-26","2032-12-14","2033-12-03","2034-11-23"];
let hijriFmt = null;
try{
  hijriFmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { year:"numeric", month:"numeric", day:"numeric" });
}catch(e){ hijriFmt = null; }
function getHijriParts(date){
  if(hijriFmt){
    try{
      const p = hijriFmt.formatToParts(date);
      const y = +(p.find(x=>x.type==="year")?.value);
      const m = +(p.find(x=>x.type==="month")?.value);
      const d = +(p.find(x=>x.type==="day")?.value);
      if(y && m && d) return { y, m, d };
    }catch(e){}
  }
  return null;
}
function getRamadanInfo(nowDate){
  const now = nowDate || new Date();
  const adj = Math.max(-2, Math.min(2, Math.round(+(S.ramadanAdj || 0))));
  const shiftedNow = new Date(now.getFullYear(), now.getMonth(), now.getDate() - adj, 12, 0, 0);
  const todayH = getHijriParts(shiftedNow);
  let isRamadan = false, target = null, targetHijriY = todayH ? todayH.y : 1448, ramDay = 0;

  if(todayH){
    if(todayH.m === 9){
      isRamadan = true; ramDay = todayH.d;
      for(let i=1; i<=35; i++){
        const cand = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, 0, 0, 0);
        const h = getHijriParts(new Date(cand.getFullYear(), cand.getMonth(), cand.getDate() - adj, 12, 0, 0));
        if(h && h.m === 10 && h.d === 1){ target = cand; break; }
      }
    }else{
      for(let i=1; i<=370; i++){
        const cand = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, 0, 0, 0);
        const h = getHijriParts(new Date(cand.getFullYear(), cand.getMonth(), cand.getDate() - adj, 12, 0, 0));
        if(h && h.m === 9 && h.d === 1){ target = cand; targetHijriY = h.y; break; }
      }
    }
  }
  if(!target){
    for(const iso of RAM_FALLBACK){
      const [yy,mm,dd] = iso.split("-").map(Number);
      const dt = new Date(yy, mm-1, dd + adj, 0, 0, 0);
      if(dt.getTime() > now.getTime()){ target = dt; break; }
    }
    if(!target) target = new Date(now.getFullYear()+1, 1, 8, 0, 0, 0);
  }
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / 864e5);
  const hours = Math.floor((diff % 864e5) / 36e5);
  const minutes = Math.floor((diff % 36e5) / 6e4);
  const seconds = Math.floor((diff % 6e4) / 1000);
  return { isRamadan, ramDay, todayH, target, targetHijriY, adj, days, hours, minutes, seconds };
}
let ramNodes = null;
function renderRamadanCard(){
  const info = getRamadanInfo();
  const title = info.isRamadan
    ? `${ICO("moon",18)} ${L(`رمضان مبارك — اليوم ${info.ramDay} من رمضان ${info.todayH ? info.todayH.y : ""} هـ`, `Ramadan Mubarak — Day ${info.ramDay}`)}`
    : `${ICO("moon",18)} ${L(`العد التنازلي لرمضان ${info.targetHijriY} هـ`, `Countdown to Ramadan ${info.targetHijriY} AH`)}`;
  const todayStr = info.todayH
    ? L(`${info.todayH.d} ${HIJRI_AR[info.todayH.m]} ${info.todayH.y} هـ`, `${info.todayH.d} ${HIJRI_EN[info.todayH.m]} ${info.todayH.y} AH`)
    : "";
  const tgtStr = info.target.toLocaleDateString(L("ar","en"), { day:"numeric", month:"long", year:"numeric" });
  const subLabel = info.isRamadan
    ? L(`المتبقي لعيد الفطر (${tgtStr})`, `Until Eid al-Fitr (${tgtStr})`)
    : L(`بإذن الله يوم ${tgtStr} · ${todayStr}`, `Expected ${tgtStr} · ${todayStr}`);
  const adjLbl = info.adj === 0 ? L("حسب التقويم","Default") : (info.adj > 0 ? `+${info.adj}` : `${info.adj}`);
  ramCard.innerHTML =
    `<div class="v13-ram-hd"><span>${title}</span></div>`+
    `<div class="v13-ram-grid">`+
    `<div class="v13-ram-cell"><b id="rmD">${info.days}</b><small>${L("يوم","Days")}</small></div>`+
    `<div class="v13-ram-cell"><b id="rmH">${pad2(info.hours)}</b><small>${L("ساعة","Hours")}</small></div>`+
    `<div class="v13-ram-cell"><b id="rmM">${pad2(info.minutes)}</b><small>${L("دقيقة","Min")}</small></div>`+
    `<div class="v13-ram-cell"><b id="rmS">${pad2(info.seconds)}</b><small>${L("ثانية","Sec")}</small></div>`+
    `</div>`+
    `<div class="v13-ram-sub"><span>${subLabel}</span>`+
    `<span class="v13-ram-adj"><button type="button" id="rmMinus" title="-1">-1</button><span>${L("الرؤية:","Sight:")} ${adjLbl}</span><button type="button" id="rmPlus" title="+1">+1</button></span></div>`;
  ramNodes = { d:$("rmD"), h:$("rmH"), m:$("rmM"), s:$("rmS"), lastDay:info.days, lastRam:info.isRamadan };
  $("rmMinus").onclick = () => { S.ramadanAdj = Math.max(-2, (+(S.ramadanAdj||0)) - 1); save(); renderRamadanCard(); };
  $("rmPlus").onclick = () => { S.ramadanAdj = Math.min(2, (+(S.ramadanAdj||0)) + 1); save(); renderRamadanCard(); };
}
function tickRamadan(){
  if(!ramNodes || !ramNodes.s || !document.body.contains(ramNodes.s)) return;
  const info = getRamadanInfo();
  if(info.isRamadan !== ramNodes.lastRam){
    const arrived = !ramNodes.lastRam && info.isRamadan;
    renderRamadanCard();
    if(arrived){
      if(window.RAM_EV && RAM_EV.refresh) RAM_EV.refresh();
      if(window.RAM_WORLD && RAM_WORLD.renderWorldBar) RAM_WORLD.renderWorldBar();
      if(typeof pots === "function") pots();
      if(window.RAM_WORLD && RAM_WORLD.openGrandReveal) RAM_WORLD.openGrandReveal();
    }
    return;
  }
  ramNodes.d.textContent = String(info.days);
  ramNodes.h.textContent = pad2(info.hours);
  ramNodes.m.textContent = pad2(info.minutes);
  ramNodes.s.textContent = pad2(info.seconds);
}

function refreshV13UI(){
  renderProfBar();
  renderRamadanCard();
  renderLeaderboard();
  renderStatsInto(statsCard, false);
  renderAlarmCard();
  renderBackupCard();
  const aq = $("azkarQuickSub");
  if(aq) aq.textContent = `${S.tasbihTotal||0} ${L("تسبيحة","counts")}`;
}

// Wrap draw & status so v1.3 UI stays always in sync
const origDraw = draw;
draw = () => { origDraw(); refreshV13UI(); };
const origStatus = status;
status = () => { origStatus(); renderLeaderboard(); renderStatsInto(statsCard, false); };

// Expose helpers for testing/bridge
window.V13 = {
  switchProfile,
  exportBackup,
  exportAchievementCard,
  drawAchievementCard,
  computeBadges,
  longestStreak,
  getRamadanInfo,
  refreshV13UI,
  openAzkar: () => { renderAzkarModal(); azkarPop.hidden = false; },
  openProfiles: () => { renderProfModal(); profPop.hidden = false; },
  openStats: () => { $("openStatsBtn").click(); }
};

refreshV13UI();
scheduleAlarmIfEnabled();
setInterval(tickRamadan, 1000);
})();
