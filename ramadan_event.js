/* رجال الفجر — v1.5 Transformative Live Event System: Ramadan, Last 10 Nights (Laylat al-Qadr) & Eid al-Fitr */
(function(){
"use strict";

// ---------- 1. Whole-App Event Themes & Animations ----------
const css = document.createElement("style");
css.textContent = `
/* Ramadan whole-app theme */
body[data-event="ramadan"]{background:radial-gradient(circle at 82% 8%,#ffd86b33 0 55px,#0000 180px),linear-gradient(#09162e 0%,#152950 48%,#2b2048 100%) fixed!important}
body[data-event="ramadan"] header{background:linear-gradient(135deg,#091933,#183b60,#2a214a)!important;border:1.5px solid #f4c95d88;box-shadow:0 10px 28px #0006}
body[data-event="ramadan"] .box{border-top-color:#f4c95d!important;box-shadow:0 8px 26px #0005,0 0 0 1px #f4c95d28!important}
body[data-event="ramadan"] nav{border-top:2px solid #f4c95d66}

/* Last 10 Nights (Laylat al-Qadr) theme */
body[data-event="qadr"]{background:radial-gradient(ellipse at 50% 0%,#ffd86b30 0%,#1c1638 42%,#050914 100%) fixed!important}
body[data-event="qadr"] header{background:linear-gradient(160deg,#080b18,#1f1940,#0c1024)!important;border:1.5px solid #ffd86baa;box-shadow:0 0 36px #ffd86b33}
body[data-event="qadr"] .box{border-top-color:#ffd86b!important;box-shadow:0 10px 30px #0007,0 0 18px #ffd86b1c!important}
body[data-event="qadr"] nav{border-top:2px solid #ffd86b88}

/* Eid al-Fitr festive theme */
body[data-event="eid"]{background:radial-gradient(circle at 15% 15%,#ffd86b44 0 40px,#0000 130px),radial-gradient(circle at 85% 12%,#4ff4e433 0 50px,#0000 140px),linear-gradient(160deg,#0d4a4f 0%,#1a7a75 46%,#d9a944 125%) fixed!important}
body[data-event="eid"] header{background:linear-gradient(135deg,#0f5c5c,#1f8a7d,#c9962f)!important;border:2px solid #ffe388;box-shadow:0 10px 28px #0004}
body[data-event="eid"] .box{border-top-color:#ffd86b!important;box-shadow:0 8px 26px #0004,0 0 0 1px #ffd86b44!important}

/* Hanging swaying lantern garland attached to header */
#evGarland{position:relative;margin:-6px -14px 4px;padding:0;pointer-events:none;z-index:2;line-height:0}
#evGarland[hidden]{display:none}
#evGarland svg{width:100%;height:42px;display:block}
@keyframes evSway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.ev-sway{transform-origin:center top;animation:evSway 3.4s ease-in-out infinite}
.ev-sway.d2{animation-delay:-1.2s}
.ev-sway.d3{animation-delay:-2.1s}
#evBadge{display:inline-flex;align-items:center;gap:5px;background:linear-gradient(90deg,#f4c95d,#ffd978);color:#102238;font-weight:700;font-size:12.5px;line-height:1.4;padding:4px 13px;border-radius:99px;margin:2px auto 0;box-shadow:0 4px 12px #0004}

/* Event Control & Interactive Hub Card */
.ev-card{background:linear-gradient(155deg,#102542,#1f3659 55%,#12233d);color:#f3f7fa;border-top:3px solid #ffd86b;border-radius:22px;padding:13px 12px;margin-top:12px;box-shadow:0 10px 28px #0004;direction:rtl}
body[data-event="qadr"] .ev-card{background:linear-gradient(155deg,#090d1f,#1b173d 60%,#0a0e22)}
body[data-event="eid"] .ev-card{background:linear-gradient(155deg,#0e4e52,#166963 60%,#12454c)}
.ev-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap}
.ev-hd b{font:700 22px 'Aref Ruqaa','Amiri',serif;color:#ffd86b}
.ev-modes{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:6px 0 10px}
.ev-modes button{padding:4px 9px;font-size:11.5px;border-radius:16px;background:rgba(255,255,255,0.09);color:#eef5f7;border:1px solid rgba(244,201,93,0.45)}
.ev-modes button[aria-pressed=true]{background:#ffd86b;color:#0e2238;font-weight:700;border-color:#ffd86b}
.ev-cd{background:rgba(0,0,0,0.22);border:1px solid #ffd86b55;border-radius:16px;padding:10px 8px;margin:6px 0;text-align:center}
.ev-cd-lbl{font-size:12.5px;color:#dbe9ef;margin-bottom:3px}
.ev-cd-time{font-size:28px;font-weight:700;color:#ffd86b;font-variant-numeric:tabular-nums;letter-spacing:1px}
.ev-dua{font-family:'Amiri',serif;font-size:15.5px;line-height:1.75;color:#f6ebd1;margin:6px 0 2px;background:rgba(255,255,255,0.07);border-radius:12px;padding:6px 9px}
.ev-qrow{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}
.ev-qrow button{padding:8px 6px;font-size:12.5px;font-weight:700;background:#ffd86b;color:#0e2238;border:0;border-radius:14px}
.ev-qrow button.alt{background:rgba(255,255,255,0.12);color:#fff;border:1px solid #ffd86b77}
.ev-stars{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:8px;padding:7px 10px;border-radius:12px;background:rgba(255,255,255,0.08);font-size:12px}
.ev-stars b{color:#ffd86b}

/* Ramadan Full Hub Modal */
#ramPop{position:fixed;inset:0;z-index:14;display:grid;place-items:center;padding:12px;background:#050c1bee;backdrop-filter:blur(6px);overflow:auto}
#ramPop[hidden]{display:none}
.rm-mod{width:100%;max-width:440px;max-height:88vh;overflow:auto;background:var(--card);color:var(--ink);border:2px solid #ffd86b;border-radius:24px;padding:15px 13px;direction:rtl;box-shadow:0 18px 46px #0009}
.rm-mod h3{margin:0 0 10px;font:700 24px 'Aref Ruqaa',serif;color:var(--gold);display:flex;align-items:center;justify-content:space-between}
.rm-mod h3 button{padding:4px 11px;font-size:13px;font-family:Tajawal,sans-serif}
.rm-tabs{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-bottom:10px}
.rm-tabs button{padding:6px 10px;font-size:12px}
.rm-tabs button[aria-pressed=true]{background:var(--gold);color:var(--bg);font-weight:700}
.rm-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px;margin:7px 0;border-radius:14px;border:1.5px solid #c9962f55;background:#8881;cursor:pointer;text-align:start;transition:.16s}
.rm-item.on{border-color:#2f9e66;background:#2f9e6622}
.rm-item b{font-size:14px}.rm-item small{font-size:11.5px;opacity:.8}
.rm-nights{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:8px 0}
.rm-nt{padding:9px 2px;border-radius:12px;border:1.5px solid #8885;background:#8881;font-size:12px;font-weight:700;cursor:pointer;color:var(--ink)}
.rm-nt.odd{border-color:#ffd86b;background:#ffd86b1a}
.rm-nt.on{background:linear-gradient(150deg,#e9b949,#c9962f);color:#12283f;border-color:#9a6b0f}
.rm-prog{height:11px;background:#8883;border-radius:99px;overflow:hidden;margin:8px 0}
.rm-prog i{display:block;height:100%;background:linear-gradient(90deg,#c9962f,#ffd86b)}
`;
document.head.appendChild(css);

// ---------- 2. Data ----------
const WORSHIP_ITEMS = [
  ["fast","moon","صيام اليوم","Fasting today"],
  ["tarawih","mosque","صلاة التراويح","Tarawih prayer"],
  ["qiyam","sparkles","قيام الليل","Qiyam al-Layl"],
  ["witr","dua","صلاة الوتر","Witr prayer"]
];
const GOOD_DEEDS = [
  ["sadaqa","charity","صدقة اليوم (ولو بسيطة)","Daily charity"],
  ["parents","heart","برّ الوالدين وإدخال السرور","Honor parents"],
  ["iftar","iftar","إفطار صائم أو المساعدة فيه","Help serve Iftar"],
  ["quran","quran","ورد القرآن الكريم","Daily Quran reading"],
  ["azkar","tasbih","أذكار الصباح والمساء","Morning/Evening Azkar"],
  ["kind","smile","كلمة طيبة وتبسّم","Kind word & smile"]
];
const QADR_DUAS = [
  ["دعاء ليلة القدر المأثور", "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي."],
  ["دعاء المغفرة والرحمة", "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ دِقَّهُ وَجِلَّهُ وَأَوَّلَهُ وَآخِرَهُ وَعَلَانِيَتَهُ وَسِرَّهُ."],
  ["دعاء الخيرين", "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ."]
];
const DUA_IFTAR = "اللَّهُمَّ لَكَ صُمْتُ، وَعَلَى رِزْقِكَ أَفْطَرْتُ، ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ.";
const DUA_SUHUR = "وَبِصَوْمِ غَدٍ نَوَيْتُ مِنْ شَهْرِ رَمَضَانَ. (تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً)";

const pad2 = n => String(Math.max(0, Math.floor(n))).padStart(2, "0");
const todayK = () => back(0);
const bridge = () => (window.AndroidBridge || null);
const buzz = ms => { try{ if(bridge()?.vibrate) bridge().vibrate(ms); else if(navigator.vibrate) navigator.vibrate(ms); }catch(e){} };

function getEv(){
  if(typeof getActiveEventMode === "function") return getActiveEventMode();
  return "off";
}
// Clear any legacy manual Ramadan override so everything stays locked until 1 Ramadan (8 Feb 2027)
if(S.eventMode && S.eventMode !== "auto"){ S.eventMode = "auto"; save(); }

// ---------- 3. Header Garland & Theme Sync ----------
const hdr = document.querySelector("header");
const garland = document.createElement("div");
garland.id = "evGarland"; garland.hidden = true;
if(hdr) hdr.after(garland);

let lastCelebratedEid = false;
function applyEventTheme(){
  const ev = getEv();
  if(ev === "off"){
    document.body.removeAttribute("data-event");
    garland.hidden = true;
  }else{
    document.body.dataset.event = ev;
    garland.hidden = false;
    if(ev === "ramadan" || ev === "qadr"){
      const bText = ev === "qadr" ? `${ICO("sparkles",14)} ${L("العشر الأواخر — التمسوا ليلة القدر","Last 10 Nights — Seek Laylat al-Qadr")}` : `${ICO("moon",14)} ${L("رمضان كريم — أجواء مباركة","Ramadan Mubarak")}`;
      garland.innerHTML = `<svg viewBox="0 0 460 42" preserveAspectRatio="none">
        <path d="M0 4 Q115 26 230 6 Q345 26 460 4" fill="none" stroke="#f4c95d" stroke-width="2"/>
        <g class="ev-sway" transform="translate(65,13)"><line y2="10" stroke="#f4c95d" stroke-width="1.5"/><polygon points="-6,10 6,10 8,24 -8,24" fill="#ffb84d" stroke="#f4c95d" stroke-width="1.2"/></g>
        <g class="ev-sway d2" transform="translate(150,15)"><line y2="11" stroke="#f4c95d" stroke-width="1.5"/><circle cy="15" r="5.5" fill="#4ff4e4" stroke="#f4c95d" stroke-width="1.2"/></g>
        <g class="ev-sway d3" transform="translate(230,6)"><line y2="11" stroke="#f4c95d" stroke-width="1.5"/><path d="M0 11 A9 9 0 1 0 6 26 A7 7 0 1 1 0 11 Z" fill="#ffd86b"/></g>
        <g class="ev-sway d2" transform="translate(310,15)"><line y2="11" stroke="#f4c95d" stroke-width="1.5"/><circle cy="15" r="5.5" fill="#4ff4e4" stroke="#f4c95d" stroke-width="1.2"/></g>
        <g class="ev-sway" transform="translate(395,13)"><line y2="10" stroke="#f4c95d" stroke-width="1.5"/><polygon points="-6,10 6,10 8,24 -8,24" fill="#ffb84d" stroke="#f4c95d" stroke-width="1.2"/></g>
      </svg><div style="text-align:center"><span id="evBadge">${bText}</span></div>`;
    }else if(ev === "eid"){
      garland.innerHTML = `<svg viewBox="0 0 460 40" preserveAspectRatio="none">
        <path d="M0 4 Q115 24 230 6 Q345 24 460 4" fill="none" stroke="#ffe388" stroke-width="2"/>
        ${["#ff6b9d","#ffd86b","#4ff4e4","#6be585","#9c7cff","#ff9a52","#ffd86b","#ff6b9d"].map((c,i)=>`<polygon points="${34+i*54},8 ${52+i*54},10 ${43+i*54},28" fill="${c}"/>`).join("")}
      </svg><div style="text-align:center"><span id="evBadge">${ICO("celebrate",14)} ${L("عيد فطر مبارك · تقبّل الله منا ومنكم","Eid Mubarak!")}</span></div>`;
      if(!lastCelebratedEid && typeof party === "function"){
        lastCelebratedEid = true;
        setTimeout(()=>party(3), 250);
      }
    }
  }
  if(ev !== "eid") lastCelebratedEid = false;
}

// ---------- 4. Event Control Card on #home ----------
const evCard = document.createElement("div");
evCard.className = "ev-card"; evCard.id = "v15EventCard";
const ramCard = $("v13RamadanCard");
if(ramCard) ramCard.after(evCard); else $("home").prepend(evCard);

const ramPop = document.createElement("div");
ramPop.id = "ramPop"; ramPop.hidden = true;
document.body.appendChild(ramPop);

let ramHubTab = "worship";

function getIftarSuhurInfo(){
  const t = times();
  const now = Date.now();
  const fajr = t[0].getTime(), maghrib = t[4].getTime();
  if(now < maghrib){
    const diff = Math.max(0, maghrib - now);
    return { kind:"iftar", lbl:L("المتبقي على الإفطار (المغرب)","Until Iftar (Maghrib)"), diff, dua:DUA_IFTAR };
  }
  // After Maghrib: count to next Fajr (Imsak)
  const nextFajr = fajr + (now >= fajr ? 864e5 : 0);
  const diff = Math.max(0, nextFajr - now);
  return { kind:"suhur", lbl:L("المتبقي على الإمساك (الفجر)","Until Imsak (Fajr)"), diff, dua:DUA_SUHUR };
}
function fmtHMS(ms){
  const s = Math.floor(ms/1000);
  return `${pad2(s/3600)}:${pad2((s%3600)/60)}:${pad2(s%60)}`;
}

function renderEvCard(){
  const ev = getEv();
  if(ev === "off"){
    evCard.hidden = true;
    evCard.innerHTML = "";
    return;
  }
  evCard.hidden = false;
  const info = getIftarSuhurInfo();
  const stars = +(S.ramStars || 0);
  const moonUnlocked = stars >= 10 || S.previewDecor;
  const title = ev === "qadr" ? `${ICO("sparkles",19)} ${L("حدث العشر الأواخر","Last 10 Nights Event")}`
    : ev === "eid" ? `${ICO("celebrate",19)} ${L("احتفالية عيد الفطر","Eid al-Fitr Celebration")}`
    : `${ICO("moon",19)} ${L("حدث رمضان المباشر","Live Ramadan Event")}`;
  const ph = (window.RAM_WORLD && RAM_WORLD.getFastingPhase) ? RAM_WORLD.getFastingPhase() : null;
  evCard.innerHTML =
    `<div class="ev-hd"><b>${title}</b><small style="color:#ffd86b">${ICO("star",14)} ${stars}</small></div>`+
    (ph ? `<div class="jn-phase"><b>${ICO(ph.ico,16)} ${ph.title}</b><span>${ph.tip}</span></div>` : "")+
    (ev === "eid"
      ? `<div class="ev-cd"><div class="ev-cd-lbl">${L("تقبّل الله طاعاتكم وكل عام وأنتم بخير","May Allah accept your deeds — Eid Mubarak!")}</div><div class="ev-qrow"><button type="button" id="evEidCardBtn">${ICO("celebrate",16)} ${L("بطاقة تهنئة بالعيد","Eid Greeting Card")}</button><button type="button" class="alt" id="evEidFx">${ICO("fireworks",16)} ${L("ألعاب نارية","Fireworks")}</button></div></div>`
      : `<div class="ev-cd"><div class="ev-cd-lbl" id="evCdLbl">${info.lbl}</div><div class="ev-cd-time" id="evCdTime">${fmtHMS(info.diff)}</div><div class="ev-dua" id="evCdDua">${info.dua}</div></div>`+
        `<div class="ev-stars"><span>${moonUnlocked ? `${ICO("hibiscus",15)} ${L("وردة الهلال مفتوحة ببستانك!","Moon-Flower unlocked!")}` : `${ICO("lock",14)} ${L(`وردة الهلال: ${stars}/10 نجوم`,`Moon-Flower: ${stars}/10 stars`)}`}</span><b>${L("فانوسك يزداد نوراً","Lantern glows brighter")} ${ICO("sparkles",14)}</b></div>`+
        `<div class="ev-qrow">`+
        `<button type="button" id="evEnterMosque">${ICO("mosque",16)} ${L("ادخل المسجد 3D","Enter 3D Mosque")}</button>`+
        `<button type="button" id="evOpenJourney">${ICO("map",16)} ${L("رحلة الـ 30 ليلة","30-Night Map")}</button>`+
        `</div>`+
        `<div class="ev-qrow" style="margin-top:6px">`+
        `<button type="button" class="alt" id="evOpenHub" style="grid-column:1/-1">${ICO("star",16)} ${L("مركز رمضان والتحدي","Ramadan Hub")}</button>`+
        `</div>`
    );

  if($("evEnterMosque")) $("evEnterMosque").onclick = () => { if(window.RAM_WORLD) RAM_WORLD.enterMosqueWorld(); };
  if($("evOpenJourney")) $("evOpenJourney").onclick = () => { if(window.RAM_WORLD) RAM_WORLD.openJourneyMap(); };
  if($("evOpenHub")) $("evOpenHub").onclick = () => openRamHub("worship");
  if($("evEidCardBtn")) $("evEidCardBtn").onclick = exportEidCard;
  if($("evEidFx")) $("evEidFx").onclick = () => { if(typeof party==="function") party(3); };
}

function tickEvent(){
  const elT = $("evCdTime"); if(!elT) return;
  const info = getIftarSuhurInfo();
  elT.textContent = fmtHMS(info.diff);
  const elL = $("evCdLbl"); if(elL) elL.textContent = info.lbl;
  const elD = $("evCdDua"); if(elD) elD.textContent = info.dua;
}

function setEventMode(mode){
  S.eventMode = mode; save();
  applyEventTheme();
  renderEvCard();
  if(typeof pots === "function") pots();
}

// ---------- 5. Ramadan Full Hub Modal ----------
function addStar(delta){
  S.ramStars = Math.max(0, (+(S.ramStars || 0)) + delta);
}
function openRamHub(startTab){
  if(startTab) ramHubTab = startTab;
  renderRamHub();
  ramPop.hidden = false;
}
function renderRamHub(){
  const k = todayK();
  S.ramLog = S.ramLog || {};
  S.ramLog[k] = S.ramLog[k] || {};
  S.ramDeeds = S.ramDeeds || {};
  S.ramDeeds[k] = S.ramDeeds[k] || {};
  S.ramQadr = S.ramQadr || {};
  const wl = S.ramLog[k];
  const dl = S.ramDeeds[k];
  const stars = +(S.ramStars || 0);
  const tabs = [
    ["worship", `${ICO("mosque",15)} ${L("العبادات","Worship")}`],
    ["deeds", `${ICO("star",15)} ${L("حصالة الخير","Deeds Jar")}`],
    ["qadr", `${ICO("sparkles",15)} ${L("العشر الأواخر","Last 10")}`],
    ["family", `${ICO("trophy",15)} ${L("تحدي العائلة","Family")}`]
  ];
  let html = `<div class="rm-mod"><h3><span>${L("مركز رمضان المبارك","Ramadan Hub")}</span><button type="button" id="rmClose">${ICO("cross",15)}</button></h3>`+
    `<div class="rm-tabs">${tabs.map(([id,lb])=>`<button type="button" data-rt="${id}" aria-pressed="${ramHubTab===id}">${lb}</button>`).join("")}</div>`;

  if(ramHubTab === "worship"){
    const totalDays = Object.keys(S.ramLog).filter(x => S.ramLog[x].fast || S.ramLog[x].tarawih).length;
    const pct = Math.min(100, Math.round(totalDays * 100 / 30));
    html += `<div style="text-align:center;font-size:13px"><b>${L("تقدّم وسام فارس رمضان","Ramadan Champion Progress")}: ${totalDays}/30</b> · ${ICO("star",14)} ${stars}</div>`+
      `<div class="rm-prog"><i style="width:${pct}%"></i></div>`;
    WORSHIP_ITEMS.forEach(([id,ic,ar,en])=>{
      const on = !!wl[id];
      html += `<div class="rm-item${on?" on":""}" data-wk="${id}"><span>${ICO(ic,18)} <b>${L(ar,en)}</b></span><b>${on ? `${ICO("check",14)} +1 ${ICO("star",13)}` : L("اضغط للتسجيل","Tap")}</b></div>`;
    });
    const rak = wl.rak || 8;
    html += `<div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:8px;font-size:12.5px"><span>${L("ركعات التراويح:","Tarawih rak'ahs:")}</span>`+
      [8,11,20].map(r=>`<button type="button" data-rk="${r}" style="padding:4px 10px;background:${rak===r?"var(--gold)":"var(--card)"};color:${rak===r?"var(--bg)":"var(--ink)"}">${r}</button>`).join("")+`</div>`;
  }else if(ramHubTab === "deeds"){
    html += `<p style="font-size:12.5px;margin:4px 0 8px">${L(`كل عمل صالح يضيف نجمة تنير فانوس رمضان الكبير في بستانك! (10 نجوم تفتح وردة الهلال الذهبية)`,`Each deed adds a star lighting up your 3D Grand Lantern! (10 stars unlock the Moon-Flower)`)}</p>`;
    GOOD_DEEDS.forEach(([id,ic,ar,en])=>{
      const on = !!dl[id];
      html += `<div class="rm-item${on?" on":""}" data-dk="${id}"><span>${ICO(ic,18)} <b>${L(ar,en)}</b></span><b>${on ? `${ICO("star",13)} تم` : `+1 ${ICO("star",13)}`}</b></div>`;
    });
  }else if(ramHubTab === "qadr"){
    html += `<p style="font-size:12.5px;margin:4px 0 8px">${L("علّم الليالي التي أحييتها في العشر الأواخر (الليالي الوترية مميّزة بالذهب):","Track your Last 10 Nights (Odd nights highlighted in gold):")}</p><div class="rm-nights">`;
    for(let n=21; n<=30; n++){
      const odd = n % 2 === 1;
      const on = !!S.ramQadr[n];
      html += `<button type="button" class="rm-nt${odd?" odd":""}${on?" on":""}" data-qn="${n}">${odd?ICO("sparkles",12)+" ":""}${n}${on?`<br>${ICO("check",12)}`:""}</button>`;
    }
    html += `</div><button type="button" id="rmKhatma10" style="width:100%;margin:8px 0;background:var(--gold);color:var(--bg);font-weight:700">${ICO("quran",16)} ${L("اعتماد ختمة العشر الأواخر (10 أيام)","Start 10-Day Khatma")}</button>`;
    QADR_DUAS.forEach(([ttl,txt])=>{
      html += `<div style="padding:9px;margin:7px 0;border-radius:14px;background:#8881;border:1px solid #ffd86b55;text-align:start"><small style="color:var(--gold);font-weight:700">${ttl}</small><div style="font-family:'Amiri',serif;font-size:17px;line-height:1.85;margin-top:3px">${txt}</div></div>`;
    });
  }else if(ramHubTab === "family"){
    let list = [];
    try{ list = JSON.parse(localStorage.getItem("fajr_profiles")||"{}").list || []; }catch(e){}
    const ranked = list.map(it => {
      const d = it.data || {};
      return { name: d.name || "—", stars: +(d.ramStars || 0), days: Object.keys(d.ramLog||{}).length };
    }).sort((a,b)=>(b.stars-a.stars)||(b.days-a.days));
    html += `<p style="font-size:12.5px;margin:4px 0 8px">${L("تنافس عائلي لطيف في نجوم الخير والطاعات في رمضان:","Friendly family ranking in Ramadan stars & worship:")}</p>`;
    const meds = [ICO("medal1",18), ICO("medal2",18), ICO("medal3",18)];
    ranked.forEach((r,i)=>{
      html += `<div class="rm-item"><span>${meds[i]||i+1} <b>${r.name}</b></span><b>${ICO("star",13)} ${r.stars} · ${r.days} ${L("يوم","d")}</b></div>`;
    });
    if(!ranked.length) html += `<p>${L("أضف أفراد العائلة من زر ملفات العائلة.","Add family members from Family Profiles.")}</p>`;
  }
  html += `</div>`;
  ramPop.innerHTML = html;
  $("rmClose").onclick = () => { ramPop.hidden = true; };
  ramPop.onclick = e => { if(e.target === ramPop) ramPop.hidden = true; };
  ramPop.querySelectorAll("[data-rt]").forEach(b => b.onclick = () => { ramHubTab = b.dataset.rt; renderRamHub(); });
  ramPop.querySelectorAll("[data-wk]").forEach(el => el.onclick = () => {
    const id = el.dataset.wk;
    wl[id] = !wl[id];
    addStar(wl[id] ? 1 : -1);
    buzz(28); save(); renderRamHub(); renderEvCard();
    if(tab==="garden" && typeof pots==="function") pots();
  });
  ramPop.querySelectorAll("[data-rk]").forEach(b => b.onclick = () => { wl.rak = +b.dataset.rk; save(); renderRamHub(); });
  ramPop.querySelectorAll("[data-dk]").forEach(el => el.onclick = () => {
    const id = el.dataset.dk;
    dl[id] = !dl[id];
    addStar(dl[id] ? 1 : -1);
    buzz(28); save(); renderRamHub(); renderEvCard();
    if(tab==="garden" && typeof pots==="function") pots();
  });
  ramPop.querySelectorAll("[data-qn]").forEach(b => b.onclick = () => {
    const n = +b.dataset.qn;
    S.ramQadr[n] = !S.ramQadr[n];
    addStar(S.ramQadr[n] ? 2 : -2);
    buzz(32); save(); renderRamHub(); renderEvCard();
  });
  if($("rmKhatma10")) $("rmKhatma10").onclick = () => {
    S.khatma = { days: 10, done: 0 }; save(); ramPop.hidden = true;
    document.querySelector('nav button[data-t="quran"]').click();
    setTimeout(()=>{ const kh=$("kh"); if(kh) kh.click(); }, 100);
  };
}

// ---------- 6. Eid al-Fitr Greeting Card PNG Generator ----------
function drawEidCard(){
  const W = 1080, H = 1350;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#093a40"); bg.addColorStop(0.52, "#156d6b"); bg.addColorStop(1, "#0a2a36");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  for(let i=0; i<90; i++){
    ctx.fillStyle = i%3===0 ? "rgba(255,216,107,0.72)" : "rgba(255,255,255,0.45)";
    ctx.beginPath(); ctx.arc((i*139)%W, (i*97)%620, 1.8+(i%3), 0, Math.PI*2); ctx.fill();
  }
  // Decorative border
  ctx.strokeStyle = "#ffd86b"; ctx.lineWidth = 10; ctx.strokeRect(38, 38, W-76, H-76);
  ctx.lineWidth = 3; ctx.strokeRect(58, 58, W-116, H-116);

  // Glowing golden crescent
  ctx.fillStyle = "#ffd86b";
  ctx.beginPath(); ctx.arc(W/2, 260, 118, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = "#0e4d51";
  ctx.beginPath(); ctx.arc(W/2 + 46, 232, 102, 0, Math.PI*2); ctx.fill();

  // Mini lanterns left & right
  [210, W-210].forEach(lx => {
    ctx.strokeStyle = "#ffd86b"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(lx, 58); ctx.lineTo(lx, 210); ctx.stroke();
    ctx.fillStyle = "#ffd86b";
    ctx.beginPath(); ctx.moveTo(lx-36, 240); ctx.lineTo(lx, 200); ctx.lineTo(lx+36, 240); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#4ff4e4"; ctx.fillRect(lx-28, 240, 56, 72);
    ctx.strokeStyle = "#ffd86b"; ctx.lineWidth = 5; ctx.strokeRect(lx-28, 240, 56, 72);
  });

  // Main Arabic Eid Greeting
  ctx.textAlign = "center"; ctx.direction = "rtl";
  ctx.fillStyle = "#ffd86b"; ctx.font = "bold 104px 'Aref Ruqaa','Amiri',serif";
  ctx.fillText("عيد فطر مبارك", W/2, 565);

  ctx.fillStyle = "#f2fbfb"; ctx.font = "bold 46px 'Amiri',serif";
  ctx.fillText("تقبّل الله منا ومنكم صالح الأعمال", W/2, 665);
  ctx.font = "bold 40px 'Tajawal',sans-serif";
  ctx.fillText("وكل عام وأنتم وعائلتكم بألف خير وسلام", W/2, 745);

  // Sender pill
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.strokeStyle = "#ffd86baa"; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(210, 860, W-420, 130, 65) : ctx.rect(210, 860, W-420, 130);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ffd86b"; ctx.font = "bold 46px 'Tajawal',sans-serif";
  const sender = S.name ? `من: ${S.name} والعائلة` : "من أسرة رجال الفجر";
  ctx.fillText(sender, W/2, 942);

  // Bottom decorative golden stars motif (zero raw emojis)
  for(let i=0; i<5; i++){
    const cx = W/2 + (i-2)*72, cy = 1105;
    ctx.fillStyle = i===2 ? "#ffd86b" : "#4ff4e4";
    ctx.beginPath();
    for(let k=0; k<10; k++){
      const r = (k%2===0 ? (i===2?26:18) : (i===2?12:8)), a = -Math.PI/2 + k*Math.PI/5;
      const px = cx + Math.cos(a)*r, py = cy + Math.sin(a)*r;
      if(k===0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = "#d9ebeb"; ctx.font = "28px 'Tajawal',sans-serif";
  ctx.fillText("أُرسلت من تطبيق رجال الفجر", W/2, 1225);
  return cv;
}
function exportEidCard(){
  const cv = drawEidCard();
  const dataUrl = cv.toDataURL("image/png");
  const fname = `eid-mubarak-${back(0)}.png`;
  if(bridge()?.saveImageBase64){
    const ok = bridge().saveImageBase64(dataUrl.split(",")[1], fname);
    alert(ok ? L("تم حفظ بطاقة العيد في المعرض","Saved Eid card to gallery") : L("تعذّر حفظ الصورة","Could not save image"));
    return;
  }
  cv.toBlob(blob => {
    if(blob && navigator.canShare && navigator.canShare({ files: [new File([blob], fname, { type:"image/png" })] })){
      navigator.share({ files: [new File([blob], fname, { type:"image/png" })], title:"عيد فطر مبارك" }).catch(()=>{});
      return;
    }
    const a = document.createElement("a"); a.href = dataUrl; a.download = fname;
    document.body.appendChild(a); a.click(); a.remove();
  }, "image/png");
}

// Wrap draw to keep event theme & card synced on language/profile switch
const prevDraw = draw;
draw = () => { prevDraw(); applyEventTheme(); renderEvCard(); };

window.RAM_EV = { setEventMode, openRamHub, drawEidCard, exportEidCard, refresh: () => { applyEventTheme(); renderEvCard(); }, getActiveEventMode: getEv };

applyEventTheme();
renderEvCard();
setInterval(tickEvent, 1000);
})();
