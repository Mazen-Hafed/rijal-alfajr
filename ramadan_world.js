/* رجال الفجر — v2.0 Radical Ramadan Expansion:
   1) Cinematic Grand Reveal at 00:00:00
   2) Fully Walkable 3D Ramadan Courtyard & Mosque Interior (walk through the grand arch to the Mihrab!)
   3) 30-Night Interactive Journey Map & Daily Surprise Box with progressive 3D rewards
   4) 4 Live Fasting-Day Phases
*/
(function(){
"use strict";

// ---------- 1. Styles ----------
const css = document.createElement("style");
css.textContent = `
.world-bar{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0 8px;direction:rtl}
.world-bar button{padding:7px 12px;font-size:12.5px;font-weight:700;border-radius:20px;border:1.5px solid #ffd86b;background:linear-gradient(135deg,#0f2b3d,#1a485f);color:#ffd86b;box-shadow:0 4px 12px #0003}
.world-bar button.primary{background:linear-gradient(135deg,#e9b949,#f7d978);color:#102238}
.world-bar button:active{transform:scale(.95)}

#ramRevealPop{position:fixed;inset:0;z-index:16;display:grid;place-items:center;background:#040814;overflow:hidden;color:#fff}
#ramRevealPop[hidden]{display:none}
#ramRevealPop canvas{position:absolute;inset:0;width:100%;height:100%}
.rv-box{position:relative;z-index:2;max-width:410px;width:92%;text-align:center;padding:24px 18px;border-radius:28px;background:rgba(8,22,42,0.72);border:2px solid #ffd86b;backdrop-filter:blur(8px);box-shadow:0 0 60px #ffd86b44;direction:rtl;animation:rvIn 1.1s cubic-bezier(.16,1,.3,1) both}
@keyframes rvIn{from{opacity:0;transform:scale(.82) translateY(28px)}to{opacity:1;transform:scale(1) translateY(0)}}
.rv-box h2{margin:6px 0 8px;font:700 40px 'Aref Ruqaa','Amiri',serif;color:#ffd86b;text-shadow:0 0 24px #ffd86b66}
.rv-box p{margin:6px 0 14px;font-size:15.5px;line-height:1.8;color:#eef5f7}
.rv-acts{display:flex;flex-direction:column;gap:8px}
.rv-acts button{padding:12px 14px;font-size:14.5px;font-weight:700;border-radius:22px;border:1.5px solid #ffd86b;background:rgba(255,255,255,0.08);color:#fff}
.rv-acts button.go{background:linear-gradient(90deg,#e9b949,#ffd978);color:#0e2238}

#journeyPop{position:fixed;inset:0;z-index:15;display:grid;place-items:center;padding:12px;background:#040a18ee;backdrop-filter:blur(6px);overflow:auto}
#journeyPop[hidden]{display:none}
.jn-mod{width:100%;max-width:440px;max-height:88vh;overflow:auto;background:var(--card);color:var(--ink);border:2px solid #ffd86b;border-radius:24px;padding:15px 13px;direction:rtl;box-shadow:0 18px 46px #0009}
.jn-mod h3{margin:0 0 8px;font:700 24px 'Aref Ruqaa',serif;color:var(--gold);display:flex;align-items:center;justify-content:space-between}
.jn-mod h3 button{padding:4px 11px;font-size:13px;font-family:Tajawal,sans-serif}
.jn-stage{font-size:12px;font-weight:700;color:var(--gold);margin:10px 0 5px;text-align:start;border-right:3px solid var(--gold);padding-right:8px}
.jn-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.jn-node{position:relative;padding:8px 2px;border-radius:14px;border:1.5px solid #c9962f55;background:#8881;color:var(--ink);font-size:12px;font-weight:700;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}
.jn-node.done{background:linear-gradient(155deg,#e9b949,#c9962f);color:#102238;border-color:#9a6b0f}
.jn-node.rew{border-color:#4ff4e4;box-shadow:0 0 0 1px #4ff4e455}
.jn-node.odd{outline:1.5px dashed #ffd86b}
.jn-box{margin-top:10px;padding:12px;border-radius:18px;border:2px solid #ffd86b;background:linear-gradient(155deg,#133049,#0c1f32);color:#f3f7fa;text-align:start}
.jn-box h4{margin:0 0 6px;font:700 20px 'Amiri',serif;color:#ffd86b}
.jn-box p{margin:4px 0 8px;font-size:13.5px;line-height:1.75}
.jn-rew{display:inline-block;padding:3px 10px;border-radius:12px;background:#4ff4e422;border:1px solid #4ff4e477;color:#8cf7eb;font-size:12px;margin-bottom:8px}
.jn-phase{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 10px;border-radius:13px;background:rgba(255,216,107,0.14);border:1px solid #ffd86b55;font-size:12px;margin-bottom:8px}
.jn-phase b{color:#ffd86b}
`;
document.head.appendChild(css);

// ---------- 2. 30-Night Journey Data ----------
const JOURNEY_DAYS = [
  ["بداية النور", "من صام رمضان إيماناً واحتساباً غُفر له ما تقدّم من ذنبه.", "أكمل صلواتك الخمس اليوم مع الفجر بالمسجد.", "القنديل الأول على الشجرة"],
  ["النية الصادقة", "إنما الأعمال بالنيات؛ جدّد نيتك كل ليلة في الخير.", "تصدّق ولو بشق تمرة أو كلمة طيبة.", "القنديل الثاني"],
  ["بركة السحور", "تسحّروا فإن في السحور بركة.", "أيقظ أهلك للسحور وشاركهم الدعاء.", "القنديل الثالث"],
  ["أذكار الصباح", "ألا بذكر الله تطمئن القلوب.", "أتمم أذكار الصباح والمساء اليوم.", "القنديل الرابع"],
  ["نخيل البستان", "إن في الجنة لشجرة يسير الراكب في ظلها مئة عام.", "ساعد في تحضير مائدة الإفطار.", "فتح 4 نخلات في الساحة!"],
  ["صلة الرحم", "من أحب أن يُبسط له في رزقه فليصل رحمه.", "تواصل مع أحد أقاربك وبارك له بالشهر.", "القنديل السادس"],
  ["ساعة الإجابة", "للصائم دعوة عند فطره لا تُردّ.", "ادعُ لعائلتك وللمسلمين قبل المغرب بـ 10 دقائق.", "القنديل السابع"],
  ["اللسان الطيب", "الكلمة الطيبة صدقة.", "احفظ لسانك اليوم وأكثر من الابتسامة.", "القنديل الثامن"],
  ["ورد القرآن", "اقرؤوا القرآن فإنه يأتي يوم القيامة شفيعاً لأصحابه.", "اقرأ صفحتين إضافيتين مع التفسير الميسّر.", "القنديل التاسع"],
  ["خيمة الإفطار", "من فطّر صائماً كان له مثل أجره.", "شارك طعاماً أو ماءً مع جار أو محتاج.", "فتح خيمة الإفطار في الساحة!"],
  ["ليالي المغفرة", "دخلت العشر الأواسط، فأكثر من الاستغفار.", "استغفر الله 100 مرة اليوم.", "القنديل الحادي عشر"],
  ["برّ الوالدين", "وقضى ربك ألا تعبدوا إلا إياه وبالوالدين إحساناً.", "أدخل سروراً على قلب والديك اليوم.", "القنديل الثاني عشر"],
  ["حفظ البصر والقلب", "القلب السليم أغلى زاد إلى الله.", "خصّص 15 دقيقة بلا هاتف للذكر والتفكّر.", "القنديل الثالث عشر"],
  ["الصدق والوفاء", "عليكم بالصدق فإن الصدق يهدي إلى البرّ.", "أنفذ وعداً أو واجباً كنت تؤجله.", "القنديل الرابع عشر"],
  ["سجاد النور", "الصلاة نورٌ في الوجه والقلب والقبر.", "صلِّ ركعتي الضحى أو التراويح بخشوع.", "سجاد الصلاة المضيء بالساحة!"],
  ["التسامح والعفو", "فمن عفا وأصلح فأجره على الله.", "سامح شخصاً في قلبك وادعُ له بالخير.", "القنديل السادس عشر"],
  ["ذكرى بدر العظمى", "النصر مع الصبر، والفرج مع الكرب.", "ادعُ بالثبات والفرج لأمتك.", "القنديل السابع عشر"],
  ["صدقة السرّ", "صدقة السرّ تطفئ غضب الرب.", "اعمل معروفاً دون أن يراك أحد.", "القنديل الثامن عشر"],
  ["التواضع والرفق", "ما كان الرفق في شيء إلا زانه.", "كن لطيفاً رفيقاً بالصغير والكبير.", "القنديل التاسع عشر"],
  ["الاستعداد للعشر", "كان النبي ﷺ إذا دخل العشر شدّ مئزره وأحيا ليله.", "خطّط لوردك في العشر الأواخر.", "القنديل العشرون"],
  ["الليلة الوترية ٢١", "اللهم إنك عفو تحب العفو فاعف عني.", "أحيِ جزءاً من الليل بالصلاة والدعاء.", "نور ليلة القدر الأولى"],
  ["الإكثار من التوبة", "يا أيها الذين آمنوا توبوا إلى الله توبة نصوحاً.", "جدّد توبتك وأكثر من سيد الاستغفار.", "القنديل الثاني والعشرون"],
  ["الليلة الوترية ٢٣", "التمسوا ليلة القدر في الوتر من العشر الأواخر.", "اقرأ سورة الملك وتدبّر آياتها.", "نور الليلة الوترية ٢٣"],
  ["الدعاء الجامع", "ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة.", "اكتب 3 دعوات وألحّ بها على الله.", "القنديل الرابع والعشرون"],
  ["الليلة الوترية ٢٥", "خيرٌ من ألف شهر — لا تفوّتها.", "تصدّق الليلة ولو بمبلغ بسيط.", "نور الليلة الوترية ٢٥"],
  ["جبر الخواطر", "أحب الأعمال إلى الله سرور تدخله على مسلم.", "ارسل رسالة شكر وتشجيع لمن تحب.", "القنديل السادس والعشرون"],
  ["الليلة الوترية ٢٧", "سلامٌ هي حتى مطلع الفجر.", "أكثر من دعاء العفو والقيام والقرآن.", "وردة القدر الأسطورية بالساحة!"],
  ["تلاوة وتدبّر", "أفلا يتدبرون القرآن.", "احفظ آية قصيرة أو سورة جديدة.", "القنديل الثامن والعشرون"],
  ["الليلة الوترية ٢٩", "العبرة بالخواتيم — أحسن ختام شهرك.", "أدِّ زكاة الفطر أو ذكّر أهلك بها.", "نور الختام المبارك"],
  ["فرحة الإتمام", "للصائم فرحتان: فرحة عند فطره وفرحة عند لقاء ربه.", "اشكر الله على إتمام الشهر وتجهّز للعيد!", "اكتمال شجرة الـ 30 قنديلاً!"]
];

const pad2 = n => String(Math.max(0, Math.floor(n))).padStart(2,"0");
let mwRefs = null; // Animated refs inside mosque world
let portalRef = null; // Glowing portal inside garden
let selectedJourneyDay = 1;

// ---------- 3. Live Fasting-Day Phase ----------
function getFastingPhase(){
  const t = times(), now = Date.now();
  const fajr = t[0].getTime(), sunrise = t[1].getTime(), maghrib = t[4].getTime(), isha = t[5].getTime();
  if(now >= fajr - 90*6e4 && now < sunrise + 30*6e4)
    return { id:"suhur", ico:"moon", title:L("وقت السحور والفجر","Suhur & Fajr Time"), tip:L("تسنّم بركة السحور وفجر المسجد وأذكار الصباح.","Bless your Suhur, Fajr prayer & morning Azkar.") };
  if(now >= sunrise + 30*6e4 && now < maghrib - 60*6e4)
    return { id:"fast", ico:"sun", title:L("ساعات الصيام والورد","Fasting & Quran Hours"), tip:L("وقت مبارك لورد القرآن وحصالة الأعمال الصالحة.","Great time for Quran reading & good deeds.") };
  if(now >= maghrib - 60*6e4 && now < maghrib + 25*6e4)
    return { id:"golden", ico:"sunset", title:L("الساعة الذهبية قبل الإفطار","Golden Pre-Iftar Hour"), tip:L("وقت استجابة الدعاء — أكثر من الدعاء الآن!","Answered prayer time — supplicate now!") };
  return { id:"night", ico:"sparkles", title:L("ليل التراويح والقيام","Tarawih & Qiyam Night"), tip:L("وقتك المثالي للتراويح والوتر وزيارة ساحة المسجد.","Ideal time for Tarawih, Witr & Mosque Courtyard.") };
}

// ---------- 4. Cinematic Grand Reveal Overlay ----------
const revealPop = document.createElement("div");
revealPop.id = "ramRevealPop"; revealPop.hidden = true;
document.body.appendChild(revealPop);
let rvRaf = 0;

function playRevealChime(){
  try{
    const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
    const ctx = new AC(), now = ctx.currentTime;
    [392, 493.88, 587.33, 783.99].forEach((f,i)=>{
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "triangle"; osc.frequency.value = f;
      g.gain.setValueAtTime(0.001, now + i*0.2);
      g.gain.exponentialRampToValueAtTime(0.16, now + i*0.2 + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + i*0.2 + 1.1);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now + i*0.2); osc.stop(now + i*0.2 + 1.2);
    });
  }catch(e){}
}

function openGrandReveal(){
  cancelAnimationFrame(rvRaf);
  const nm = S.name ? ` يا ${S.name}` : "";
  revealPop.innerHTML = `<canvas id="rvCv"></canvas><div class="rv-box">`+
    `<div style="filter:drop-shadow(0 0 18px #ffd86b);display:flex;justify-content:center">${ICO("moon",54)}</div>`+
    `<h2>${L("رمضان مبارك 1448 هـ","Ramadan Mubarak 1448 AH")}</h2>`+
    `<p>${L(`أهلاً بك${nm}… وصل العدّاد إلى الصفر!<br>لقد فُتحت الآن <b>بوابة الجامع الأموي الكبير 3D</b> وخريطة <b>رحلة الـ 30 ليلة</b>.`,`Welcome! The countdown reached zero!<br>The <b>Great Umayyad Mosque 3D</b> and <b>30-Night Journey</b> are now unlocked!`)}</p>`+
    `<div class="rv-acts">`+
    `<button type="button" class="go" id="rvEnterMosque">${ICO("mosque",18)} ${L("ادخل الجامع الأموي الكبير الآن","Enter Great Umayyad Mosque")}</button>`+
    `<button type="button" id="rvOpenJourney">${ICO("map",18)} ${L("افتح خريطة رحلة الـ 30 ليلة","Open 30-Night Journey")}</button>`+
    `<button type="button" id="rvClose">${ICO("cross",15)} ${L("إغلاق","Close")}</button>`+
    `</div></div>`;
  revealPop.hidden = false;
  playRevealChime();

  const cv = $("rvCv"), ctx = cv.getContext("2d");
  const W = cv.width = innerWidth, H = cv.height = innerHeight;
  const stars = Array.from({length:120}, (_,i)=>({ x:Math.random()*W, y:Math.random()*H, r:1+Math.random()*2.2, p:i*0.4 }));
  const t0 = performance.now();
  const loop = now => {
    if(revealPop.hidden) return;
    const t = (now - t0) / 1000;
    const g = ctx.createRadialGradient(W/2, H*0.32, 20, W/2, H*0.45, Math.max(W,H)*0.75);
    g.addColorStop(0, "#1d3d68"); g.addColorStop(0.5, "#0b1a33"); g.addColorStop(1, "#040814");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // Radiant golden halo pulse
    const rad = Math.min(W,H) * (0.28 + 0.04*Math.sin(t*2));
    const h = ctx.createRadialGradient(W/2, H*0.32, 10, W/2, H*0.32, rad);
    h.addColorStop(0, "rgba(255,216,107,0.42)"); h.addColorStop(1, "rgba(255,216,107,0)");
    ctx.fillStyle = h; ctx.fillRect(0, 0, W, H);
    stars.forEach(s => {
      const a = 0.35 + 0.65*Math.abs(Math.sin(t*1.8 + s.p));
      ctx.fillStyle = `rgba(255,244,195,${a})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill();
    });
    rvRaf = requestAnimationFrame(loop);
  };
  rvRaf = requestAnimationFrame(loop);

  const close = () => { revealPop.hidden = true; cancelAnimationFrame(rvRaf); };
  $("rvClose").onclick = close;
  $("rvEnterMosque").onclick = () => { close(); enterMosqueWorld(); };
  $("rvOpenJourney").onclick = () => { close(); openJourneyMap(); };
}

// ---------- 5. 30-Night Journey Map & Surprise Box ----------
const journeyPop = document.createElement("div");
journeyPop.id = "journeyPop"; journeyPop.hidden = true;
document.body.appendChild(journeyPop);

function getCompletedJourneyCount(){
  const j = S.ramJourney || {};
  return Object.keys(j).filter(k => j[k]).length;
}
function openJourneyMap(day){
  if(typeof getActiveEventMode === "function" && getActiveEventMode() === "off") return;
  if(day) selectedJourneyDay = day;
  renderJourneyMap();
  journeyPop.hidden = false;
}
function renderJourneyMap(){
  S.ramJourney = S.ramJourney || {};
  const doneCnt = getCompletedJourneyCount();
  const stages = [
    [L("العشر الأوائل — أيام الرحمة","Days 1–10: Mercy"), 1, 10],
    [L("العشر الأواسط — أيام المغفرة","Days 11–20: Forgiveness"), 11, 20],
    [L("العشر الأواخر — العتق من النار","Days 21–30: Last 10 Nights"), 21, 30]
  ];
  let html = `<div class="jn-mod"><h3><span>${ICO("map",20)} ${L("رحلة الـ 30 ليلة","30-Night Journey")}</span><button type="button" id="jnClose">${ICO("cross",15)}</button></h3>`+
    `<div style="font-size:12.5px;text-align:center;margin-bottom:6px">${L(`مفتوح ومُكتمل: <b>${doneCnt}/30</b> · نجومك: <b>${ICO("star",13)} ${S.ramStars||0}</b>`, `Completed: <b>${doneCnt}/30</b> · Stars: <b>${ICO("star",13)} ${S.ramStars||0}</b>`)}</div>`;
  stages.forEach(([title, a, b]) => {
    html += `<div class="jn-stage">${title}</div><div class="jn-grid">`;
    for(let d=a; d<=b; d++){
      const isDone = !!S.ramJourney[d];
      const isRew = [5,10,15,27,30].includes(d);
      const isOdd = d >= 21 && d % 2 === 1;
      const ico = isDone ? "check" : (d===5?"palm":d===10?"tent":d===15?"mosque":d===27?"rose":d===30?"celebrate":(isOdd?"sparkles":"lantern"));
      html += `<button type="button" class="jn-node${isDone?" done":""}${isRew?" rew":""}${isOdd?" odd":""}" data-jd="${d}"><span>${ICO(ico,18)}</span><span>${d}</span></button>`;
    }
    html += `</div>`;
  });
  // Active surprise box details
  const item = JOURNEY_DAYS[selectedJourneyDay - 1] || JOURNEY_DAYS[0];
  const isDone = !!S.ramJourney[selectedJourneyDay];
  html += `<div class="jn-box">`+
    `<h4>${ICO("gift",18)} ${L(`صندوق اليوم ${selectedJourneyDay}: ${item[0]}`, `Day ${selectedJourneyDay}: ${item[0]}`)}</h4>`+
    `<p><b>${L("وقفة اليوم:","Reflection:")}</b> ${item[1]}</p>`+
    `<p><b>${L("تحدّي اليوم:","Challenge:")}</b> ${item[2]}</p>`+
    `<span class="jn-rew">${L("المكافأة بالساحة:","Courtyard Reward:")} ${item[3]}</span><br>`+
    `<button type="button" id="jnClaim" style="width:100%;padding:10px;font-weight:700;background:${isDone?"#2f9e66":"#ffd86b"};color:${isDone?"#fff":"#102238"};border:0;border-radius:16px">${isDone?`${ICO("check",15)} ${L("مكتمل (اضغط للتراجع)","Completed")}`:`${ICO("sparkles",15)} ${L("أتممت تحدّي اليوم (+2 نجمة)","Complete Today's Box (+2 stars)")}`}</button>`+
    `</div></div>`;
  journeyPop.innerHTML = html;
  $("jnClose").onclick = () => { journeyPop.hidden = true; };
  journeyPop.onclick = e => { if(e.target === journeyPop) journeyPop.hidden = true; };
  journeyPop.querySelectorAll("[data-jd]").forEach(b => b.onclick = () => { selectedJourneyDay = +b.dataset.jd; renderJourneyMap(); });
  $("jnClaim").onclick = () => {
    S.ramJourney[selectedJourneyDay] = !S.ramJourney[selectedJourneyDay];
    S.ramStars = Math.max(0, (+(S.ramStars || 0)) + (S.ramJourney[selectedJourneyDay] ? 2 : -2));
    save(); renderJourneyMap();
    if(tab === "garden" && typeof pots === "function") pots();
    if(window.RAM_EV && document.querySelector("#v15EventCard")) draw();
  };
}

// ---------- 6. Walkable 3D Ramadan Courtyard & Mosque Interior ----------
function makeStoneTex(){
  return makeCanvasTex(512, 512, (g,w,h)=>{
    g.fillStyle = "#dfd2b5"; g.fillRect(0,0,w,h);
    for(let y=0; y<h; y+=64){
      const off = (y/64)%2 ? 32 : 0;
      g.fillStyle = "rgba(130,108,74,0.28)"; g.fillRect(0,y,w,3);
      for(let x=off; x<w; x+=64){
        g.fillStyle = ((x+y)/64)%2 ? "rgba(255,250,235,0.16)" : "rgba(160,136,96,0.1)";
        g.fillRect(x,y,62,62);
        g.fillStyle = "rgba(120,98,66,0.25)"; g.fillRect(x,y,2,64);
      }
    }
    // Delicate Islamic geometric corner stars
    g.strokeStyle = "rgba(180,140,68,0.22)"; g.lineWidth = 2;
    for(let x=32; x<w; x+=128) for(let y=32; y<h; y+=128){
      g.strokeRect(x-12,y-12,24,24);
      g.save(); g.translate(x,y); g.rotate(Math.PI/4); g.strokeRect(-12,-12,24,24); g.restore();
    }
  }, 3, 3);
}
function makeCarpetTex(){
  return makeCanvasTex(512, 512, (g,w,h)=>{
    g.fillStyle = "#0e5a46"; g.fillRect(0,0,w,h);
    // Subtle woven texture
    for(let y=0; y<h; y+=6){ g.fillStyle = y%12===0?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.05)"; g.fillRect(0,y,w,2); }
    // Aligned prayer-row gold bands & arched niches
    for(let row=0; row<2; row++){
      const ry0 = row*256;
      g.fillStyle = "#d9b252"; g.fillRect(0, ry0, w, 10);
      g.fillStyle = "#8a1e2e"; g.fillRect(0, ry0+10, w, 12);
      g.fillStyle = "#d9b252"; g.fillRect(0, ry0+22, w, 4);
      for(let col=0; col<4; col++){
        const cx = col*128 + 64;
        g.strokeStyle = "#e6c367"; g.lineWidth = 4;
        g.beginPath();
        g.moveTo(cx-44, ry0+236); g.lineTo(cx-44, ry0+92);
        g.quadraticCurveTo(cx-44, ry0+46, cx, ry0+34);
        g.quadraticCurveTo(cx+44, ry0+46, cx+44, ry0+92);
        g.lineTo(cx+44, ry0+236); g.closePath(); g.stroke();
        g.fillStyle = "#f2d67a";
        g.beginPath(); g.arc(cx, ry0+70, 8, 0, Math.PI*2); g.fill();
      }
    }
  }, 2, 2);
}

function addGardenPortal(){
  const T = THREE;
  const pg = new T.Group(); pg.position.set(0, 0, -154); GR.add(pg);
  const goldM = new T.MeshStandardMaterial({color:"#e8be54",emissive:"#7a520c",emissiveIntensity:0.25,metalness:0.72,roughness:0.26});
  const glowM = new T.MeshBasicMaterial({color:"#4ff4e4",transparent:true,opacity:0.42,side:T.DoubleSide});
  for(const d of [-1,1]){
    const pil = new T.Mesh(new T.CylinderGeometry(4.2,5.0,68,12), goldM); pil.position.set(d*28, 34, 0); pg.add(pil);
    const fin = new T.Mesh(new T.SphereGeometry(5.2,12,10), goldM); fin.position.set(d*28, 70, 0); pg.add(fin);
  }
  const arch = new T.Mesh(new T.TorusGeometry(28, 4.0, 12, 28, Math.PI), goldM); arch.position.set(0, 62, 0); pg.add(arch);
  const veil = new T.Mesh(new T.CircleGeometry(24, 24), glowM); veil.position.set(0, 56, 0); veil.scale.set(1, 1.3, 1); pg.add(veil);
  const lbl = new T.Sprite(numMat("3D")); lbl.position.set(0, 96, 0); lbl.scale.set(22, 22, 1); pg.add(lbl);
  portalRef = { veil };
}

function buildDatePalm(parent, x, z, scale=1){
  const T = THREE, g = new T.Group(); g.position.set(x,0,z); g.scale.setScalar(scale); parent.add(g);
  const trunkM = new T.MeshStandardMaterial({color:"#7c5333",roughness:0.88});
  const leafM = new T.MeshStandardMaterial({color:"#2e7d45",roughness:0.65,side:T.DoubleSide});
  const dateM = new T.MeshStandardMaterial({color:"#c98628",roughness:0.5});
  for(let i=0; i<10; i++){
    const seg = new T.Mesh(new T.CylinderGeometry(3.2-i*0.18, 3.8-i*0.18, 8.8, 10), trunkM);
    seg.position.set(Math.sin(i*0.14)*2.2, 4+i*8, 0); seg.rotation.z = -0.06; g.add(seg);
  }
  const topX = Math.sin(0.9*1.4)*2.2, topY = 82;
  for(let i=0; i<9; i++){
    const a = i * Math.PI * 2 / 9;
    const fg = new T.Group(); fg.position.set(topX, topY, 0); fg.rotation.y = a;
    const blade = new T.Mesh(new T.SphereGeometry(1, 10, 6), leafM);
    blade.scale.set(16, 1.2, 3.6); blade.position.set(13, 3.5, 0); blade.rotation.z = 0.25; fg.add(blade);
    const tip = new T.Mesh(new T.SphereGeometry(1, 10, 6), leafM);
    tip.scale.set(14, 1.0, 2.8); tip.position.set(28, -2.5, 0); tip.rotation.z = -0.45; fg.add(tip);
    g.add(fg);
  }
  for(let d=0; d<4; d++){
    const a = d*Math.PI/2+0.4;
    const cl = new T.Mesh(new T.SphereGeometry(2.6,8,8), dateM);
    cl.position.set(topX+Math.cos(a)*5, topY-5, Math.sin(a)*5); g.add(cl);
  }
}

// ---------- 6. 4× MONUMENTAL GREAT UMAYYAD MOSQUE OF DAMASCUS (3,300 × 2,080 units!) ----------
function makeUmayyadCourtyardTex(){
  return makeCanvasTex(512, 512, (g,w,h)=>{
    g.fillStyle = "#e8dfc9"; g.fillRect(0,0,w,h);
    for(let y=0; y<h; y+=64){
      const off = (y/64)%2 ? 32 : 0;
      g.fillStyle = "rgba(115,98,74,0.2)"; g.fillRect(0,y,w,2);
      for(let x=off; x<w; x+=64){
        g.fillStyle = ((x+y)/64)%2 ? "rgba(255,252,242,0.22)" : "rgba(170,152,120,0.12)";
        g.fillRect(x,y,62,62);
        g.fillStyle = "rgba(105,90,68,0.18)"; g.fillRect(x,y,2,64);
      }
    }
    g.fillStyle = "rgba(44,46,52,0.42)"; g.fillRect(0,0,w,10); g.fillRect(0,h-10,w,10);
    g.fillStyle = "rgba(212,175,78,0.32)"; g.fillRect(0,12,w,4); g.fillRect(0,h-16,w,4);
  }, 12, 9);
}
function makeAblaqTex(rx=6, ry=3){
  return makeCanvasTex(256, 256, (g,w,h)=>{
    const rows = 8, rh = h / rows;
    for(let r=0; r<rows; r++){
      g.fillStyle = r%2===0 ? "#e6d4b2" : "#3a3d42";
      g.fillRect(0, r*rh, w, rh);
      g.fillStyle = "rgba(0,0,0,0.2)"; g.fillRect(0, r*rh, w, 2);
      const off = (r%2)*32;
      for(let x=off; x<w; x+=64) g.fillRect(x, r*rh, 2, rh);
    }
  }, rx, ry);
}
function makeBaradaMosaicTex(){
  return makeCanvasTex(512, 256, (g,w,h)=>{
    const gr = g.createLinearGradient(0,0,0,h);
    gr.addColorStop(0,"#f0c44d"); gr.addColorStop(0.55,"#d4a238"); gr.addColorStop(1,"#b88224");
    g.fillStyle = gr; g.fillRect(0,0,w,h);
    g.fillStyle = "#196c7d"; g.fillRect(0, h*0.78, w, h*0.22);
    g.fillStyle = "rgba(120,235,230,0.35)";
    for(let x=0; x<w; x+=40) g.fillRect(x, h*0.84, 24, 5);
    for(let i=0; i<9; i++){
      const tx = 28 + i*58;
      g.fillStyle = "#5c3b1d"; g.fillRect(tx-4, h*0.46, 8, h*0.32);
      g.fillStyle = i%2===0 ? "#186b42" : "#247d4e";
      g.beginPath(); g.ellipse(tx, h*0.38, 18, 34, 0, 0, Math.PI*2); g.fill();
      g.strokeStyle = "#f7d972"; g.lineWidth = 2; g.stroke();
    }
    for(let i=0; i<4; i++){
      const px = 86 + i*116;
      g.fillStyle = "#f7ecd2"; g.fillRect(px-18, h*0.58, 36, h*0.2);
      g.fillStyle = "#1b7a78"; g.beginPath(); g.arc(px, h*0.58, 18, Math.PI, 0); g.fill();
      g.strokeStyle = "#ffe28a"; g.lineWidth = 2.5; g.stroke();
    }
    for(let i=0; i<180; i++){
      g.fillStyle = i%2?"rgba(255,250,210,0.22)":"rgba(110,72,12,0.16)";
      g.fillRect((i*73)%w, (i*47)%h, 4, 4);
    }
  }, 1, 1);
}
function makeUmayyadCarpetTex(){
  return makeCanvasTex(512, 512, (g,w,h)=>{
    g.fillStyle = "#6e1726"; g.fillRect(0,0,w,h);
    for(let y=0; y<h; y+=6){ g.fillStyle = y%12===0?"rgba(255,220,170,0.04)":"rgba(0,0,0,0.07)"; g.fillRect(0,y,w,2); }
    for(let row=0; row<2; row++){
      const ry0 = row*256;
      g.fillStyle = "#e0b752"; g.fillRect(0, ry0, w, 9);
      g.fillStyle = "#135a4a"; g.fillRect(0, ry0+9, w, 12);
      g.fillStyle = "#e0b752"; g.fillRect(0, ry0+21, w, 4);
      for(let col=0; col<4; col++){
        const cx = col*128 + 64;
        g.strokeStyle = "#edd078"; g.lineWidth = 4;
        g.beginPath();
        g.moveTo(cx-44, ry0+236); g.lineTo(cx-44, ry0+92);
        g.quadraticCurveTo(cx-44, ry0+46, cx, ry0+34);
        g.quadraticCurveTo(cx+44, ry0+46, cx+44, ry0+92);
        g.lineTo(cx+44, ry0+236); g.closePath(); g.stroke();
        g.fillStyle = "#f7df8d";
        g.beginPath(); g.arc(cx, ry0+70, 7.5, 0, Math.PI*2); g.fill();
      }
    }
  }, 18, 7);
}
function makeMarquetryTex(){
  return makeCanvasTex(256, 256, (g,w,h)=>{
    g.fillStyle = "#4d2b16"; g.fillRect(0,0,w,h);
    for(let x=0; x<w; x+=64) for(let y=0; y<h; y+=64){
      const cx=x+32, cy=y+32;
      g.strokeStyle = "#e2b955"; g.lineWidth = 2.6;
      g.strokeRect(x+4,y+4,56,56);
      g.save(); g.translate(cx,cy); g.rotate(Math.PI/4);
      g.fillStyle = "#6c3f22"; g.fillRect(-16,-16,32,32); g.strokeRect(-16,-16,32,32);
      g.restore();
      g.fillStyle = "#1a5c53"; g.beginPath(); g.arc(cx,cy,9,0,Math.PI*2); g.fill();
      g.fillStyle = "#f7d972"; g.beginPath(); g.arc(cx,cy,4,0,Math.PI*2); g.fill();
    }
  }, 2, 2);
}
function makeOpenMushafTex(){
  return makeCanvasTex(256, 160, (g,w,h)=>{
    g.fillStyle = "#fbf2d8"; g.fillRect(0,0,w,h);
    // Center book spine crease
    const sg = g.createLinearGradient(w/2-10,0,w/2+10,0);
    sg.addColorStop(0,"rgba(90,60,20,0)"); sg.addColorStop(0.5,"rgba(70,42,12,0.45)"); sg.addColorStop(1,"rgba(90,60,20,0)");
    g.fillStyle = sg; g.fillRect(w/2-10,0,20,h);
    // Twin ornate gold borders
    [[8,8,w/2-14,h-16],[w/2+6,8,w/2-14,h-16]].forEach(([x,y,pw,ph])=>{
      g.strokeStyle = "#b88924"; g.lineWidth = 3; g.strokeRect(x,y,pw,ph);
      g.fillStyle = "#13615b"; g.fillRect(x+4,y+4,pw-8,18);
      g.fillStyle = "#f4cf6a"; g.fillRect(x+14,y+9,pw-28,8);
      g.fillStyle = "#2b2016";
      for(let ly=y+32; ly<y+ph-10; ly+=10){
        g.fillRect(x+10,ly,pw-20,2.5);
        g.fillStyle = "#c9962f"; g.beginPath(); g.arc(x+22+(ly%30),ly+1,2,0,7); g.fill();
        g.fillStyle = "#2b2016";
      }
    });
  }, 1, 1);
}

// ---------- Collider & Platform Registration Helpers ----------
function addCylCol(x, z, r, maxY){ window.WORLD_COLLIDERS.push({type:"cyl", x, z, r, maxY}); }
function addBoxCol(cx, cz, w, d, maxY){ window.WORLD_COLLIDERS.push({type:"box", minX:cx-w/2, maxX:cx+w/2, minZ:cz-d/2, maxZ:cz+d/2, maxY}); }
function addPlat(cx, cz, w, d, y){ window.WORLD_PLATFORMS.push({minX:cx-w/2, maxX:cx+w/2, minZ:cz-d/2, maxZ:cz+d/2, y}); }

// ---------- Masterpiece Carved Walnut & Marquetry Minbar ----------
function buildRealisticMinbar(parent, x, z, walnutMat, trimMat, marbleMat){
  const T = THREE, mb = new T.Group(); mb.position.set(x, 0, z); parent.add(mb);
  const marqMat = new T.MeshStandardMaterial({map:makeMarquetryTex(), roughness:0.46, metalness:0.08});
  const darkW = new T.MeshStandardMaterial({color:"#3b2010", roughness:0.5});

  // Portal Entrance Gate at front (z = +56)
  for(const d of [-1, 1]){
    const p = new T.Mesh(new T.BoxGeometry(5, 62, 6), walnutMat); p.position.set(d*19, 31, 56); mb.add(p);
    const col = new T.Mesh(new T.CylinderGeometry(2.0, 2.2, 52, 10), trimMat); col.position.set(d*15.5, 26, 58); mb.add(col);
  }
  const pArch = new T.Mesh(new T.TorusGeometry(15.5, 2.4, 10, 22, Math.PI), trimMat); pArch.position.set(0, 48, 57); mb.add(pArch);
  const plaque = new T.Mesh(new T.BoxGeometry(44, 12, 7), marqMat); plaque.position.set(0, 66, 56); mb.add(plaque);
  const crown = new T.Mesh(new T.BoxGeometry(48, 4, 9), trimMat); crown.position.set(0, 73, 56); mb.add(crown);

  // 11 Carved Walnut Steps ascending from z=+52 to z=-28 (height 0..88)
  const steps = 11, sH = 8.0, sD = 7.4;
  for(let s=0; s<steps; s++){
    const hh = (s+1)*sH;
    const sz = 52 - s*sD;
    const st = new T.Mesh(new T.BoxGeometry(34, sH, sD+0.5), s%2===0?walnutMat:darkW);
    st.position.set(0, hh - sH/2, sz); mb.add(st);
    const nosing = new T.Mesh(new T.BoxGeometry(35, 1.2, 1.2), trimMat);
    nosing.position.set(0, hh, sz+sD/2); mb.add(nosing);
  }

  // Solid Sloped Marquetry Side Panels flanking the staircase!
  const shape = new T.Shape();
  shape.moveTo(-54, 0); shape.lineTo(36, 0); shape.lineTo(36, 90); shape.lineTo(-54, 10); shape.closePath();
  const panelGeo = new T.ExtrudeGeometry(shape, { depth: 3.4, bevelEnabled: false });
  panelGeo.rotateY(Math.PI/2);
  for(const d of [-1, 1]){
    const sp = new T.Mesh(panelGeo, marqMat);
    sp.position.set(d*18.5 - 1.7, 0, -2);
    mb.add(sp);
    // Continuous sloped brass-trimmed handrail & balusters
    const railLen = Math.hypot(86, 78);
    const rail = new T.Mesh(new T.BoxGeometry(2.6, 2.4, railLen), trimMat);
    rail.position.set(d*18.5, 62, 9);
    rail.rotation.x = Math.atan2(78, 86);
    mb.add(rail);
    for(let b=0; b<=6; b++){
      const u = b/6;
      const bal = new T.Mesh(new T.CylinderGeometry(0.9, 1.1, 22, 6), walnutMat);
      bal.position.set(d*18.5, 22 + u*76, 48 - u*78);
      mb.add(bal);
    }
  }

  // Top Preacher's Canopy Platform (z = -38..-72, y = 88)
  const plat = new T.Mesh(new T.BoxGeometry(40, 88, 36), marqMat); plat.position.set(0, 44, -52); mb.add(plat);
  const throneBack = new T.Mesh(new T.BoxGeometry(36, 36, 3.5), marqMat); throneBack.position.set(0, 106, -68); mb.add(throneBack);
  for(const dx of [-16, 16]) for(const dz of [-38, -66]){
    const c = new T.Mesh(new T.CylinderGeometry(2.1, 2.5, 58, 10), walnutMat); c.position.set(dx, 117, dz); mb.add(c);
    const cap = new T.Mesh(new T.CylinderGeometry(3.4, 2.2, 4, 8), trimMat); cap.position.set(dx, 146, dz); mb.add(cap);
  }
  const cornice = new T.Mesh(new T.BoxGeometry(42, 8, 40), trimMat); cornice.position.set(0, 150, -52); mb.add(cornice);
  const cupola = new T.Mesh(new T.SphereGeometry(18, 20, 14, 0, Math.PI*2, 0, Math.PI*0.58), trimMat);
  cupola.position.set(0, 154, -52); cupola.scale.set(1, 1.25, 1); mb.add(cupola);
  const spire = new T.Mesh(new T.CylinderGeometry(0.8, 1.6, 20, 6), trimMat); spire.position.set(0, 184, -52); mb.add(spire);
  const cres = new T.Mesh(new T.TorusGeometry(4.5, 0.9, 8, 16, Math.PI*1.35), trimMat);
  cres.position.set(0, 198, -52); cres.rotation.z = 0.9; mb.add(cres);

  // Register clean solid bounding box collider
  addBoxCol(x, z - 6, 42, 134);
}

// ---------- Realistic Wudu / Ablution Hall (الموضأ الأموي) ----------
function buildWuduHall(parent, x, z, ablaqMat, marbleMat, tealMat, trimMat){
  const T = THREE, wg = new T.Group(); wg.position.set(x, 0, z); parent.add(wg);
  // Raised Marble Step Platform (walkable!)
  const base = new T.Mesh(new T.BoxGeometry(280, 6, 175), marbleMat); base.position.y = 3; wg.add(base);
  addPlat(x, z, 280, 175, 6);

  // 8 Ablaq Corner/Perimeter Pillars + Arched Timber Canopy Roof
  for(const px of [-125, -42, 42, 125]) for(const pz of [-74, 74]){
    const p = new T.Mesh(new T.CylinderGeometry(5.5, 6.2, 92, 12), marbleMat); p.position.set(px, 52, pz); wg.add(p);
    const cp = new T.Mesh(new T.CylinderGeometry(8.5, 6.0, 6, 10), trimMat); cp.position.set(px, 96, pz); wg.add(cp);
    addCylCol(x+px, z+pz, 8);
  }
  const fascia = new T.Mesh(new T.BoxGeometry(290, 16, 184), ablaqMat); fascia.position.y = 106; wg.add(fascia);
  const roof = new T.Mesh(new T.ConeGeometry(165, 34, 4), new T.MeshStandardMaterial({color:"#64707a",roughness:0.45,metalness:0.4}));
  roof.position.y = 130; roof.rotation.y = Math.PI/4; roof.scale.set(1.22, 1, 0.78); wg.add(roof);

  // Central Turquoise-Tiled Partition Wall & Marble Basin Trough
  const wall = new T.Mesh(new T.BoxGeometry(210, 44, 12), tealMat); wall.position.y = 28; wg.add(wall);
  const wTop = new T.Mesh(new T.BoxGeometry(216, 5, 16), marbleMat); wTop.position.y = 51; wg.add(wTop);
  const waterMat = new T.MeshStandardMaterial({color:"#46cdf2",transparent:true,opacity:0.86,roughness:0.08});
  const streamMat = new T.MeshBasicMaterial({color:"#9cf0ff",transparent:true,opacity:0.78});
  const streams = [];

  for(const side of [-1, 1]){
    // Continuous marble trough basin
    const trough = new T.Mesh(new T.BoxGeometry(210, 14, 24), marbleMat);
    trough.position.set(0, 13, side*18); wg.add(trough);
    const water = new T.Mesh(new T.BoxGeometry(202, 1.5, 18), waterMat);
    water.position.set(0, 20.5, side*18); wg.add(water);

    // 6 Stations per side (12 total!): brass faucet + running water stream + stone sitting stool!
    for(let i=0; i<6; i++){
      const sx = -82 + i*33;
      const pipe = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, 10, 8), trimMat);
      pipe.rotation.x = Math.PI/2; pipe.position.set(sx, 34, side*10); wg.add(pipe);
      const spout = new T.Mesh(new T.CylinderGeometry(0.9, 1.2, 6, 8), trimMat);
      spout.position.set(sx, 31, side*14.5); wg.add(spout);
      const stream = new T.Mesh(new T.CylinderGeometry(0.65, 0.85, 13, 6), streamMat);
      stream.position.set(sx, 24.5, side*14.5); wg.add(stream);
      streams.push({m:stream, ph:i*0.5+side});
      // Marble sitting stool
      const stool = new T.Mesh(new T.CylinderGeometry(7.2, 6.2, 13, 12), marbleMat);
      stool.position.set(sx, 12.5, side*44); wg.add(stool);
      const sCap = new T.Mesh(new T.CylinderGeometry(7.8, 7.8, 2.2, 12), tealMat);
      sCap.position.set(sx, 19.5, side*44); wg.add(sCap);
    }
  }
  addBoxCol(x, z, 218, 62);
  // Warm Hanging Wudu Sign Sprite
  const sign = new T.Sprite(numMat("W")); sign.position.set(0, 120, 94); sign.scale.set(28, 28, 1); wg.add(sign);
  return streams;
}

// ---------- Carved Mushaf Cabinet (خزانة المصاحف) ----------
function buildMushafCabinet(parent, x, z, rotY, walnutMat, trimMat){
  const T = THREE, cg = new T.Group(); cg.position.set(x, 0, z); cg.rotation.y = rotY; parent.add(cg);
  const body = new T.Mesh(new T.BoxGeometry(58, 76, 18), walnutMat); body.position.y = 38; cg.add(body);
  const top = new T.Mesh(new T.BoxGeometry(64, 5, 22), trimMat); top.position.y = 77; cg.add(top);
  const qCols = ["#155c42","#6e1b2c","#173b66","#7a5216","#1b524f"];
  for(let sh=0; sh<4; sh++){
    const sy = 16 + sh*16;
    const shelf = new T.Mesh(new T.BoxGeometry(54, 1.8, 16), trimMat); shelf.position.set(0, sy-6, 2); cg.add(shelf);
    for(let b=0; b<9; b++){
      const bx = -22 + b*5.4;
      const bm = new T.MeshStandardMaterial({color:qCols[(sh+b)%qCols.length], roughness:0.5});
      const bk = new T.Mesh(new T.BoxGeometry(3.8, 11.2, 11), bm);
      bk.position.set(bx, sy, 4); cg.add(bk);
      const sp = new T.Mesh(new T.BoxGeometry(4.0, 1.2, 11.3), trimMat);
      sp.position.set(bx, sy+1.5, 4); cg.add(sp);
    }
  }
  const cos = Math.abs(Math.cos(rotY)) > 0.5;
  addBoxCol(x, z, cos?60:20, cos?20:60);
}

// ---------- Open Illuminated Quran on Folding Wooden Rehal ----------
function buildOpenRehal(parent, x, z, rotY, walnutMat, mushafMat){
  const T = THREE, rg = new T.Group(); rg.position.set(x, 0, z); rg.rotation.y = rotY; parent.add(rg);
  const r1 = new T.Mesh(new T.BoxGeometry(20, 1.6, 14), walnutMat); r1.position.set(0, 10, 0); r1.rotation.z = 0.52; rg.add(r1);
  const r2 = new T.Mesh(new T.BoxGeometry(20, 1.6, 14), walnutMat); r2.position.set(0, 10, 0); r2.rotation.z = -0.52; rg.add(r2);
  const pg = new T.Mesh(new T.BoxGeometry(20, 1.4, 13), mushafMat); pg.position.set(0, 15.8, 0); rg.add(pg);
  const pgL = new T.Mesh(new T.BoxGeometry(10, 0.8, 12.6), mushafMat); pgL.position.set(-4.6, 16.4, 0); pgL.rotation.z = 0.14; rg.add(pgL);
  const pgR = new T.Mesh(new T.BoxGeometry(10, 0.8, 12.6), mushafMat); pgR.position.set(4.6, 16.4, 0); pgR.rotation.z = -0.14; rg.add(pgR);
  addCylCol(x, z, 11);
}

function buildShoeRack(parent, x, z, walnutMat, trimMat){
  const T = THREE, sr = new T.Group(); sr.position.set(x, 0, z); parent.add(sr);
  for(const d of [-1,1]){ const s = new T.Mesh(new T.BoxGeometry(3, 30, 16), walnutMat); s.position.set(d*32, 15, 0); sr.add(s); }
  for(let k=0; k<3; k++){ const sh = new T.Mesh(new T.BoxGeometry(66, 2, 16), k===2?trimMat:walnutMat); sh.position.set(0, 6+k*11, 0); sr.add(sh); }
  addBoxCol(x, z, 68, 18);
}

function buildOctPavilion(parent, x, z, isFountain, mosaicMat, marbleMat, leadMat, trimMat){
  const T = THREE, pg = new T.Group(); pg.position.set(x, 0, z); parent.add(pg);
  if(isFountain){
    const basin = new T.Mesh(new T.CylinderGeometry(72, 78, 16, 8), marbleMat); basin.position.y = 8; pg.add(basin);
    const wMat = new T.MeshStandardMaterial({color:"#3ec5e8",emissive:"#14667d",emissiveIntensity:0.28,transparent:true,opacity:0.88,roughness:0.08});
    const water = new T.Mesh(new T.CylinderGeometry(64, 64, 2.5, 8), wMat); water.position.y = 16.2; pg.add(water);
    const ped = new T.Mesh(new T.CylinderGeometry(10, 14, 44, 12), marbleMat); ped.position.y = 32; pg.add(ped);
    const top = new T.Mesh(new T.SphereGeometry(8.5, 14, 12), trimMat); top.position.y = 58; pg.add(top);
    for(let i=0; i<8; i++){
      const a = i*Math.PI/4;
      const col = new T.Mesh(new T.CylinderGeometry(4.2, 4.8, 118, 10), marbleMat);
      col.position.set(Math.cos(a)*58, 72, Math.sin(a)*58); pg.add(col);
    }
    const ring = new T.Mesh(new T.CylinderGeometry(62, 64, 20, 8), marbleMat); ring.position.y = 138; pg.add(ring);
    const dome = new T.Mesh(new T.SphereGeometry(60, 24, 16, 0, Math.PI*2, 0, Math.PI*0.52), leadMat); dome.position.y = 146; pg.add(dome);
    const fin = new T.Mesh(new T.SphereGeometry(5.5, 10, 8), trimMat); fin.position.y = 212; pg.add(fin);
    const dMat = new T.MeshBasicMaterial({color:"#8be9ff",transparent:true,opacity:0.88});
    const cDrops = [];
    for(let i=0; i<18; i++){
      const d = new T.Mesh(new T.SphereGeometry(2.2, 6, 6), dMat); pg.add(d);
      cDrops.push({m:d, a:(i/18)*Math.PI*2, ph:(i%6)/6});
    }
    addCylCol(x, z, 78);
    return cDrops;
  }
  for(let i=0; i<8; i++){
    const a = i*Math.PI/4;
    const col = new T.Mesh(new T.CylinderGeometry(5.2, 6.2, 112, 12), marbleMat);
    col.position.set(Math.cos(a)*46, 56, Math.sin(a)*46); pg.add(col);
    const bs = new T.Mesh(new T.CylinderGeometry(8.2, 9.0, 9, 10), trimMat); bs.position.set(Math.cos(a)*46, 4.5, Math.sin(a)*46); pg.add(bs);
    const cp = new T.Mesh(new T.CylinderGeometry(8.6, 5.4, 9, 10), trimMat); cp.position.set(Math.cos(a)*46, 110, Math.sin(a)*46); pg.add(cp);
  }
  const body = new T.Mesh(new T.CylinderGeometry(52, 52, 74, 8), mosaicMat); body.position.y = 152; pg.add(body);
  const cornice = new T.Mesh(new T.CylinderGeometry(56, 54, 9, 8), trimMat); cornice.position.y = 190; pg.add(cornice);
  const dome = new T.Mesh(new T.SphereGeometry(50, 24, 16, 0, Math.PI*2, 0, Math.PI*0.52), leadMat); dome.position.y = 194; dome.scale.set(1, 0.96, 1); pg.add(dome);
  const spire = new T.Mesh(new T.CylinderGeometry(1.4, 2.8, 30, 6), trimMat); spire.position.y = 252; pg.add(spire);
  const orb = new T.Mesh(new T.SphereGeometry(4.2, 10, 8), trimMat); orb.position.y = 268; pg.add(orb);
  addCylCol(x, z, 54);
  return null;
}

function buildMosqueWorld(){
  const T = THREE;
  window.WORLD_COLLIDERS = [];
  window.WORLD_PLATFORMS = [];
  const g = new T.Group(); GR.add(g);
  const doneCnt = getCompletedJourneyCount();
  const preview = !!(S.previewDecor || show);
  const litLanterns = preview ? 30 : Math.min(30, Math.max(doneCnt, Math.floor((S.ramStars||0)/2) + 1));

  const cyMat = new T.MeshStandardMaterial({map:makeUmayyadCourtyardTex(), roughness:0.68, metalness:0.05});
  const ablaqMat = new T.MeshStandardMaterial({map:makeAblaqTex(8,3), roughness:0.74, metalness:0.04, side:T.DoubleSide});
  const wallMat = new T.MeshStandardMaterial({color:"#e8d8b8", roughness:0.72, metalness:0.03, side:T.DoubleSide});
  const mosaicMat = new T.MeshStandardMaterial({map:makeBaradaMosaicTex(), roughness:0.42, metalness:0.18, side:T.DoubleSide});
  const marbleMat = new T.MeshStandardMaterial({color:"#f5efe2", roughness:0.32, metalness:0.08});
  const leadMat = new T.MeshStandardMaterial({color:"#64707a", roughness:0.42, metalness:0.48, side:T.DoubleSide});
  const trimMat = new T.MeshStandardMaterial({color:"#e0b854", emissive:"#6e4b0a", emissiveIntensity:0.2, metalness:0.72, roughness:0.28});
  const tealMat = new T.MeshStandardMaterial({color:"#145e68", roughness:0.36, metalness:0.14, side:T.DoubleSide});
  const walnutMat = new T.MeshStandardMaterial({color:"#5a361d", roughness:0.56});
  const carpetMat = new T.MeshStandardMaterial({map:makeUmayyadCarpetTex(), roughness:0.86, metalness:0.02});
  const mushafMat = new T.MeshStandardMaterial({map:makeOpenMushafTex(), roughness:0.55});

  const addBox = (x,y,z,w,h,d,m=wallMat) => { const o=new T.Mesh(new T.BoxGeometry(w,h,d),m); o.position.set(x,y,z); g.add(o); return o; };

  // 1. 4× Monumental Ground & Courtyard (3,300 × 2,160)
  addBox(0, -5, 40, 3360, 10, 2240, cyMat);

  // Outer Fortress Walls (Ablaq Damascus Masonry)
  addBox(-1600, 190, 20, 42, 380, 2100, ablaqMat); addBoxCol(-1600, 20, 42, 2100);
  addBox(1600, 190, 20, 42, 380, 2100, ablaqMat);  addBoxCol(1600, 20, 42, 2100);
  addBox(0, 190, -1010, 3242, 380, 42, ablaqMat);  addBoxCol(0, -1010, 3242, 42);
  addBox(-860, 190, 1030, 1520, 380, 40, ablaqMat); addBoxCol(-860, 1030, 1520, 40);
  addBox(860, 190, 1030, 1520, 380, 40, ablaqMat);  addBoxCol(860, 1030, 1520, 40);
  addBox(0, 285, 1030, 220, 190, 40, ablaqMat);

  // Two-story Courtyard Porticoes (الرواق الأموي)
  const colPositions = [];
  for(let x=-1480; x<=1480; x+=148) if(Math.abs(x)>110){ colPositions.push([x, 920]); addCylCol(x, 920, 16); }
  for(let z=160; z<=840; z+=148){ colPositions.push([-1480, z]); addCylCol(-1480, z, 16); colPositions.push([1480, z]); addCylCol(1480, z, 16); }
  addBox(0, 260, 975, 3160, 22, 110, wallMat);
  addBox(-1535, 260, 520, 110, 22, 980, wallMat);
  addBox(1535, 260, 520, 110, 22, 980, wallMat);
  addBox(0, 138, 970, 3160, 16, 95, wallMat);
  addBox(-1530, 138, 520, 95, 16, 980, wallMat);
  addBox(1530, 138, 520, 95, 16, 980, wallMat);

  // 2. COLOSSAL PRAYER HALL (حرم الجامع الأموي: X:-1580..+1580, Z:-990..+30, Ceiling: 440!)
  addBox(0, 1.0, -480, 3150, 2.0, 1020, carpetMat);

  // Front Transept Facade (Z=+30) with Barada Mosaic Gable & 3 Monumental Open Arches!
  addBox(0, 345, 30, 540, 150, 30, mosaicMat);
  addBox(-255, 220, 30, 38, 440, 40, marbleMat); addBoxCol(-255, 30, 38, 40);
  addBox(255, 220, 30, 38, 440, 40, marbleMat);  addBoxCol(255, 30, 38, 40);
  const gable = new T.Mesh(new T.ConeGeometry(340, 210, 4), mosaicMat);
  gable.rotation.y = Math.PI/4; gable.scale.set(1.22, 1, 0.14); gable.position.set(0, 520, 30); g.add(gable);
  addBox(0, 422, 34, 570, 14, 42, trimMat);

  for(const ax of [-152, 0, 152]){
    const rad = ax===0 ? 74 : 52;
    const trArch = new T.Mesh(new T.TorusGeometry(rad, 8.2, 12, 28, Math.PI), trimMat);
    trArch.position.set(ax, ax===0?196:172, 40); g.add(trArch);
    const pH = ax===0?196:172;
    const pilL = new T.Mesh(new T.CylinderGeometry(10, 11.5, pH, 12), marbleMat); pilL.position.set(ax-rad, pH/2, 32); g.add(pilL);
    const pilR = new T.Mesh(new T.CylinderGeometry(10, 11.5, pH, 12), marbleMat); pilR.position.set(ax+rad, pH/2, 32); g.add(pilR);
    addCylCol(ax-rad, 32, 12); addCylCol(ax+rad, 32, 12);
  }
  // Open grand bronze-studded wooden mosque doors flanking central entrance
  for(const d of [-1, 1]){
    const dr = new T.Mesh(new T.BoxGeometry(4, 150, 58), walnutMat);
    dr.position.set(d*98, 75, 0); dr.rotation.y = d*0.25; g.add(dr);
  }
  // Flanking double-tiered walkable side colonnades
  for(const side of [-1, 1]){
    addBox(side*925, 345, 30, 1310, 180, 26, mosaicMat);
    addBox(side*925, 196, 30, 1310, 22, 30, wallMat);
    for(let x=390; x<=1480; x+=156){ colPositions.push([side*x, 30]); addCylCol(side*x, 30, 16); }
  }

  // Lofted Ceiling & Lead Exterior Pitched Roofs
  const ceilM = new T.MeshStandardMaterial({color:"#f2e6cf",roughness:0.8,side:T.DoubleSide});
  addBox(-940, 440, -480, 1320, 12, 1030, ceilM);
  addBox(940, 440, -480, 1320, 12, 1030, ceilM);
  addBox(0, 446, -480, 580, 12, 1030, new T.MeshStandardMaterial({color:"#d9b252",roughness:0.58,side:T.DoubleSide}));
  addBox(-940, 456, -480, 1320, 20, 1036, leadMat);
  addBox(940, 456, -480, 1320, 20, 1036, leadMat);

  // Stained-Glass Clerestory Windows along high South Qibla Wall
  const stGlassCols = ["#4ff4e4","#ffd86b","#ff6b9d","#6bc8ff"];
  for(let wx=-1320; wx<=1320; wx+=220){
    if(Math.abs(wx)<120) continue;
    const wg = new T.Mesh(new T.CircleGeometry(34, 16, 0, Math.PI), new T.MeshBasicMaterial({color:stGlassCols[Math.abs(Math.round(wx/220))%4]}));
    wg.position.set(wx, 290, -986); g.add(wg);
    const wFrm = new T.Mesh(new T.TorusGeometry(35, 3.6, 8, 16, Math.PI), trimMat);
    wFrm.position.set(wx, 290, -985); g.add(wFrm);
  }

  // 2 Monumental Longitudinal Rows of Interior Marble Columns (3 vast aisles!)
  for(const cz of [-310, -660]){
    for(let x=-1400; x<=1400; x+=156){
      if(Math.abs(x)<230) continue;
      colPositions.push([x, cz]);
      addCylCol(x, cz, 16);
    }
    addBox(-920, 296, cz, 1320, 32, 22, wallMat);
    addBox(920, 296, cz, 1320, 32, 22, wallMat);
    addBox(-920, 316, cz, 1320, 10, 26, trimMat);
    addBox(920, 316, cz, 1320, 10, 26, trimMat);
  }

  // Batch render ALL columns in 3 InstancedMesh draw calls!
  const cCount = colPositions.length;
  const colIM = new T.InstancedMesh(new T.CylinderGeometry(11.5, 13.5, 250, 12), marbleMat, cCount);
  const capIM = new T.InstancedMesh(new T.CylinderGeometry(19, 12, 18, 10), trimMat, cCount);
  const baseIM = new T.InstancedMesh(new T.CylinderGeometry(16, 19, 14, 10), trimMat, cCount);
  const dm = new T.Object3D();
  colPositions.forEach(([cx, cz], i) => {
    dm.position.set(cx, 125, cz); dm.updateMatrix(); colIM.setMatrixAt(i, dm.matrix);
    dm.position.set(cx, 252, cz); dm.updateMatrix(); capIM.setMatrixAt(i, dm.matrix);
    dm.position.set(cx, 7, cz); dm.updateMatrix(); baseIM.setMatrixAt(i, dm.matrix);
  });
  colIM.instanceMatrix.needsUpdate = capIM.instanceMatrix.needsUpdate = baseIM.instanceMatrix.needsUpdate = true;
  g.add(colIM, capIM, baseIM);

  // 3. SOARING DOME OF THE EAGLE (قبة النسر — rises to y=780 at center (0, 0, -485)!)
  for(const dx of [-225, 225]) for(const dz of [-295, -675]){
    addBox(dx, 225, dz, 46, 450, 46, wallMat);
    addBoxCol(dx, dz, 48, 48);
  }
  const dDrum = new T.Mesh(new T.CylinderGeometry(188, 196, 86, 8), mosaicMat); dDrum.position.set(0, 486, -485); g.add(dDrum);
  const dCorn = new T.Mesh(new T.CylinderGeometry(200, 192, 18, 8), trimMat); dCorn.position.set(0, 534, -485); g.add(dCorn);
  const eagleDome = new T.Mesh(new T.SphereGeometry(184, 32, 22, 0, Math.PI*2, 0, Math.PI*0.52), leadMat);
  eagleDome.position.set(0, 540, -485); eagleDome.scale.set(1, 0.96, 1); g.add(eagleDome);
  const eSpire = new T.Mesh(new T.CylinderGeometry(3.2, 5.2, 68, 8), trimMat); eSpire.position.set(0, 745, -485); g.add(eSpire);
  const eCres = new T.Mesh(new T.TorusGeometry(19, 3.2, 8, 20, Math.PI*1.35), trimMat);
  eCres.position.set(0, 795, -485); eCres.rotation.z = Math.PI*0.35; g.add(eCres);

  // 4. ALL 3 SOARING HISTORICAL MINARETS!
  const mkMin = (px, pz, h1, h2, style) => {
    const mg = new T.Group(); mg.position.set(px, 0, pz); g.add(mg);
    const b1 = new T.Mesh(new T.BoxGeometry(88, h1, 88), ablaqMat); b1.position.y = h1/2; mg.add(b1);
    const bl = new T.Mesh(new T.BoxGeometry(108, 24, 108), trimMat); bl.position.y = h1+4; mg.add(bl);
    const sh = new T.Mesh(style==="bride"?new T.BoxGeometry(68, h2, 68):new T.CylinderGeometry(36, 44, h2, 8), style==="qait"?ablaqMat:wallMat);
    sh.position.y = h1 + h2/2 + 12; mg.add(sh);
    const glow = new T.Mesh(new T.CylinderGeometry(34, 34, 24, 8), new T.MeshBasicMaterial({color:"#ffd86b"}));
    glow.position.y = h1 + h2 + 22; mg.add(glow);
    const cap = style==="qait"
      ? new T.Mesh(new T.SphereGeometry(36, 16, 12), trimMat)
      : new T.Mesh(new T.ConeGeometry(42, 180, style==="bride"?4:8), leadMat);
    cap.position.y = h1 + h2 + (style==="qait"?58:118); if(style==="bride") cap.rotation.y = Math.PI/4; if(style==="qait") cap.scale.set(0.9,1.5,0.9); mg.add(cap);
    const cr = new T.Mesh(new T.TorusGeometry(18, 3, 8, 18, Math.PI*1.35), trimMat);
    cr.position.y = h1 + h2 + (style==="qait"?132:222); cr.rotation.z = 0.9; mg.add(cr);
  };
  mkMin(0, 1060, 490, 240, "bride");       // مئذنة العروس (960)
  mkMin(1640, -990, 560, 380, "jesus");    // مئذنة عيسى (1180 — الأطول!)
  mkMin(-1640, -990, 460, 340, "qait");    // مئذنة قايتباي (940)

  // 5. ALL 3 ICONIC COURTYARD PAVILIONS + REALISTIC WUDU HALL (الموضأ الأموي)!
  buildOctPavilion(g, -520, 460, false, mosaicMat, marbleMat, leadMat, trimMat); // قبة الخزنة
  const cDrops = buildOctPavilion(g, 0, 480, true, mosaicMat, marbleMat, leadMat, trimMat) || []; // قبة النوفرة
  buildOctPavilion(g, 520, 460, false, mosaicMat, marbleMat, leadMat, trimMat);  // قبة الساعات
  const wuduStreams = buildWuduHall(g, 760, 560, ablaqMat, marbleMat, tealMat, trimMat);

  // 6. SHRINE OF PROPHET YAHYA عليه السلام (East Hall +490, 0, -485)
  const yahya = new T.Group(); yahya.position.set(490, 0, -485); g.add(yahya);
  const yBase = new T.Mesh(new T.BoxGeometry(116, 14, 86), marbleMat); yBase.position.y = 7; yahya.add(yBase);
  const yCh = new T.Mesh(new T.BoxGeometry(98, 86, 68), new T.MeshStandardMaterial({color:"#114d3d",emissive:"#0b3a2e",emissiveIntensity:0.35,roughness:0.4}));
  yCh.position.y = 57; yahya.add(yCh);
  for(const dx of [-48, 0, 48]) for(const dz of [-33, 33]){
    const yc = new T.Mesh(new T.CylinderGeometry(3.8, 4.2, 92, 10), trimMat); yc.position.set(dx, 57, dz); yahya.add(yc);
  }
  const yCorn = new T.Mesh(new T.BoxGeometry(112, 12, 82), trimMat); yCorn.position.y = 104; yahya.add(yCorn);
  const yDome = new T.Mesh(new T.SphereGeometry(38, 24, 16, 0, Math.PI*2, 0, Math.PI*0.52), new T.MeshStandardMaterial({color:"#1f7a5a",emissive:"#145e45",emissiveIntensity:0.28,roughness:0.3}));
  yDome.position.y = 108; yDome.scale.set(1.15, 1.05, 0.92); yahya.add(yDome);
  const yFin = new T.Mesh(new T.SphereGeometry(5, 10, 8), trimMat); yFin.position.y = 152; yahya.add(yFin);
  const yLight = new T.PointLight(0x88ffd0, 1.2, 320, 1.2); yLight.position.set(0, 80, 48); yahya.add(yLight);
  addBoxCol(490, -485, 118, 88);

  // 7. GRAND MIHRAB (المحراب الكبير) + MASTERPIECE CARVED MINBAR!
  const mih = new T.Group(); mih.position.set(0, 0, -982); g.add(mih);
  const mFrame = new T.Mesh(new T.BoxGeometry(148, 224, 18), mosaicMat); mFrame.position.y = 112; mih.add(mFrame);
  const mArch = new T.Mesh(new T.TorusGeometry(50, 7.2, 12, 28, Math.PI), trimMat); mArch.position.set(0, 132, 10.5); mih.add(mArch);
  const mPanel = new T.Mesh(new T.BoxGeometry(92, 132, 3), new T.MeshStandardMaterial({color:"#0a3040",emissive:"#145e66",emissiveIntensity:0.55}));
  mPanel.position.set(0, 66, 9.2); mih.add(mPanel);
  const mSemi = new T.Mesh(new T.CircleGeometry(46, 28, 0, Math.PI), new T.MeshStandardMaterial({color:"#0f4654",emissive:"#1d7c85",emissiveIntensity:0.5}));
  mSemi.position.set(0, 132, 9.4); mih.add(mSemi);
  const mStar = new T.Mesh(new T.OctahedronGeometry(8.5, 0), new T.MeshBasicMaterial({color:"#ffd86b"})); mStar.position.set(0, 152, 11.5); mih.add(mStar);
  for(const d of [-1, 1]){
    const mc = new T.Mesh(new T.CylinderGeometry(4.2, 4.8, 132, 10), trimMat); mc.position.set(d*50, 66, 11); mih.add(mc);
    const fl = new T.Mesh(new T.CylinderGeometry(7.2, 9.2, 48, 8), new T.MeshBasicMaterial({color:"#ffd86b"})); fl.position.set(d*88, 36, 18); mih.add(fl);
    const flb = new T.Mesh(new T.CylinderGeometry(9.6, 11.5, 14, 8), trimMat); flb.position.set(d*88, 7, 18); mih.add(flb);
  }
  const mLight = new T.PointLight(0xffd27a, 1.55, 520, 1.1); mLight.position.set(0, 102, 58); mih.add(mLight);

  buildRealisticMinbar(g, 145, -895, walnutMat, trimMat, marbleMat);

  // 8. 6 CARVED MUSHAF CABINETS, 14 OPEN ILLUMINATED QURAN REHALS & SHOE RACKS!
  [[-195,-960,0],[195,-960,0],[-460,-960,0],[460,-960,0],[-255,-295,Math.PI/2],[255,-295,-Math.PI/2]]
    .forEach(([cx,cz,ry0]) => buildMushafCabinet(g, cx, cz, ry0, walnutMat, trimMat));

  [[-95,-880,0],[-145,-820,0.2],[95,-760,-0.2],[-115,-640,0],[115,-640,0],[-320,-485,0.4],[340,-485,-0.4],
   [-110,-380,0],[110,-380,0],[-360,-840,0],[360,-840,0],[560,-390,-0.5],[-560,-390,0.5],[0,-740,0]]
    .forEach(([rx,rz,ry0]) => buildOpenRehal(g, rx, rz, ry0, walnutMat, mushafMat));

  // Wooden Shoe Racks outside entrance arches
  [[-310,92],[310,92]].forEach(([sx,sz]) => buildShoeRack(g, sx, sz, walnutMat, trimMat));

  // 9. MULTI-TIERED BRASS CHANDELIERS (1 shared warm PointLight under Dome of the Eagle!)
  const lampM = new T.MeshBasicMaterial({color:"#ffe899"});
  let chand = null;
  [[0,-485,220,2.2],[-520,-485,195,1.4],[520,-485,195,1.4],[-980,-485,195,1.4],[980,-485,195,1.4],[0,-190,195,1.5],[0,-790,195,1.5]]
    .forEach(([cx,cz,cy,sc],idx)=>{
      const cg = new T.Group(); cg.position.set(cx, cy, cz); cg.scale.setScalar(sc); g.add(cg);
      const chn = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, 190, 6), trimMat); chn.position.y = 95; cg.add(chn);
      const r1 = new T.Mesh(new T.TorusGeometry(36, 2.2, 10, 28), trimMat); r1.rotation.x = Math.PI/2; cg.add(r1);
      const r2 = new T.Mesh(new T.TorusGeometry(20, 1.8, 8, 22), trimMat); r2.rotation.x = Math.PI/2; r2.position.y = 14; cg.add(r2);
      for(let i=0; i<12; i++){
        const a = i*Math.PI*2/12;
        const lp = new T.Mesh(new T.SphereGeometry(2.8, 8, 8), lampM); lp.position.set(Math.cos(a)*36, -4, Math.sin(a)*36); cg.add(lp);
      }
      if(idx===0){
        chand = cg;
        const chL = new T.PointLight(0xffd27a, 2.1, 860, 0.9); chL.position.set(0, -18, 0); cg.add(chL);
      }
    });

  // 10. RAMADAN COURTYARD FEATURES (Tree of 30 Lanterns, Palms, Iftar Tent, Qadr Rose)
  const tg = new T.Group(); tg.position.set(980, 0, 740); g.add(tg);
  const tTrunk = new T.Mesh(new T.CylinderGeometry(8.5, 12, 92, 10), walnutMat); tTrunk.position.y = 46; tg.add(tTrunk);
  const litMat = new T.MeshBasicMaterial({color:"#ffd86b"});
  const dimMat = new T.MeshStandardMaterial({color:"#4d5866", roughness:0.6});
  const treeLanterns = [];
  for(let i=0; i<30; i++){
    const tier = Math.floor(i/10), ang = (i%10)*Math.PI*2/10 + tier*0.35, rr = 66 - tier*15, y = 86 + tier*32;
    const br = new T.Mesh(new T.CylinderGeometry(1.2, 2.0, rr, 6), walnutMat);
    br.position.set(Math.cos(ang)*rr*0.5, y+7, Math.sin(ang)*rr*0.5); br.rotation.z = Math.PI/2; br.rotation.y = -ang; tg.add(br);
    const isLit = i < litLanterns;
    const lp = new T.Mesh(new T.CylinderGeometry(4.8, 3.6, 10.5, 6), isLit ? litMat : dimMat);
    lp.position.set(Math.cos(ang)*rr, y-3, Math.sin(ang)*rr); tg.add(lp);
    treeLanterns.push({m:lp, ph:i*0.4, lit:isLit});
  }
  const tBadge = new T.Sprite(numMat(`${litLanterns}/30`)); tBadge.position.set(0, 196, 0); tBadge.scale.set(42, 42, 1); tg.add(tBadge);
  addCylCol(980, 740, 22);

  if(preview || doneCnt >= 5){
    buildDatePalm(g, -1180, 280, 1.9); buildDatePalm(g, -1180, 760, 1.8);
    buildDatePalm(g, 1260, 240, 1.85); buildDatePalm(g, 1260, 760, 1.75);
    buildDatePalm(g, -820, 820, 1.65); buildDatePalm(g, 380, 840, 1.65);
  }
  if(preview || doneCnt >= 10){
    const tent = new T.Group(); tent.position.set(-980, 0, 620); g.add(tent);
    const tRoof = new T.Mesh(new T.ConeGeometry(92, 56, 4), new T.MeshStandardMaterial({color:"#8f1f33",roughness:0.75}));
    tRoof.position.y = 104; tRoof.rotation.y = Math.PI/4; tent.add(tRoof);
    for(const dx of [-58,58]) for(const dz of [-58,58]){
      const p = new T.Mesh(new T.CylinderGeometry(3.2,3.6,82,8), trimMat); p.position.set(dx,41,dz); tent.add(p);
    }
    const tbl = new T.Mesh(new T.BoxGeometry(72, 6, 32), walnutMat); tbl.position.set(0, 18, 0); tent.add(tbl);
    addBoxCol(-980, 620, 80, 38);
  }
  if(preview || doneCnt >= 15){
    for(const mx of [-170,-85,0,85,170]){
      const m = new T.Mesh(new T.BoxGeometry(44, 1.2, 68), tealMat); m.position.set(mx, 0.8, 160); g.add(m);
    }
  }
  let qadrRose = null;
  if(preview || doneCnt >= 27){
    const rg = new T.Group(); rg.position.set(900, 0, 220); g.add(rg);
    const alt = new T.Mesh(new T.CylinderGeometry(24, 28, 30, 8), marbleMat); alt.position.y = 15; rg.add(alt);
    const pMat = new T.MeshStandardMaterial({color:"#ffd86b",emissive:"#ffae2e",emissiveIntensity:0.8,side:T.DoubleSide});
    for(let j=0; j<10; j++){
      const a = j*Math.PI*2/10;
      const pet = new T.Mesh(new T.SphereGeometry(9,10,8), pMat);
      pet.position.set(Math.cos(a)*16, 48, Math.sin(a)*16); pet.scale.set(1.6,0.35,0.8); pet.rotation.y=-a; rg.add(pet);
    }
    const core = new T.Mesh(new T.SphereGeometry(9.5,12,10), new T.MeshBasicMaterial({color:"#4ff4e4"})); core.position.y = 50; rg.add(core);
    qadrRose = rg;
    addCylCol(900, 220, 30);
  }

  // Painted Butterflies & White Damascus Doves
  if(typeof createButterfly === "function"){
    vFlies = [0,1,2,3,4,5].map(i => { const b = createButterfly(i); b.position.set((i-2.5)*160, 78, 480); g.add(b); return b; });
  }
  if(typeof createDove === "function"){
    vBirds = [0,1,2].map(i => { const d = createDove(i); g.add(d); return d; });
  }

  // Expansive Starry Sky Dome, Moon & Sun
  const sPts = [];
  for(let i=0; i<320; i++){
    const th = (i*2.3999)%(Math.PI*2), ph = 0.14+((i*0.618)%0.72)*Math.PI*0.44, rr = 3200;
    sPts.push(Math.cos(th)*Math.cos(ph)*rr, 520+Math.sin(ph)*rr*0.46, Math.sin(th)*Math.cos(ph)*rr);
  }
  const sGeo = new T.BufferGeometry(); sGeo.setAttribute("position", new T.Float32BufferAttribute(sPts, 3));
  const stars = new T.Points(sGeo, new T.PointsMaterial({color:0xfff6d6, size:18, transparent:true, opacity:0.9, depthWrite:false})); g.add(stars);
  const moon = new T.Mesh(new T.SphereGeometry(120,20,16), new T.MeshBasicMaterial({color:0xfff2c2})); moon.position.set(-1050, 1450, -1650); g.add(moon);
  const sun = new T.Mesh(new T.SphereGeometry(126,20,16), new T.MeshBasicMaterial({color:0xffe484})); sun.position.set(1100, 1420, -1650); g.add(sun);
  skyDecor = { group:g, stars, moon, sun };

  mwRefs = { chand, cDrops, treeLanterns, qadrRose, wuduStreams };
}

function tick(t, heroObj, mode){
  if(portalRef && portalRef.veil){
    portalRef.veil.material.opacity = 0.32 + 0.16*Math.sin(t/450);
  }
  if(mode !== "mosque" || !mwRefs) return;
  if(mwRefs.chand) mwRefs.chand.rotation.y = t/4800;
  if(mwRefs.cDrops) mwRefs.cDrops.forEach(d => {
    const u = (t/850 + d.ph)%1, rr = 6 + u*52, yy = 54 + Math.sin(u*Math.PI)*26 - u*38;
    d.m.position.set(Math.cos(d.a)*rr, yy, Math.sin(d.a)*rr);
  });
  if(mwRefs.wuduStreams) mwRefs.wuduStreams.forEach(s => {
    s.m.scale.y = 0.88 + 0.2*Math.sin(t/90 + s.ph);
  });
  if(mwRefs.treeLanterns) mwRefs.treeLanterns.forEach(l => {
    if(l.lit) l.m.scale.setScalar(0.9 + 0.14*Math.sin(t/420 + l.ph));
  });
  if(mwRefs.qadrRose) mwRefs.qadrRose.rotation.y = t/2000;
}

// ---------- 7. World Switching & Tour Toolbar ----------
function _tp(x, z, dir, nry, nrx){
  worldMode = "mosque";
  hero.x = x; hero.z = z; hero.dir = dir;
  if(typeof heroPhys !== "undefined"){ heroPhys.vx=0; heroPhys.vz=0; heroPhys.vy=0; heroPhys.y=0; heroPhys.onGround=true; }
  ry = nry; rx = nrx; until = 0;
  if(tab !== "garden"){ tab = "garden"; draw(); } else pots();
}
function enterMosqueWorld(){
  if(typeof getActiveEventMode === "function" && getActiveEventMode() === "off") return;
  _tp(0, 740, Math.PI, 0, -12); $("scene").scrollIntoView({block:"center"});
}
function enterGardenWorld(){
  worldMode = "garden";
  hero.x = 0; hero.z = 105; hero.dir = Math.PI;
  if(typeof heroPhys !== "undefined"){ heroPhys.vx=0; heroPhys.vz=0; heroPhys.vy=0; heroPhys.y=0; heroPhys.onGround=true; }
  ry = 0; rx = -16; until = 0; pots();
}
function teleportInsideMosque(){ _tp(0, -680, Math.PI, 0, -8); }
function teleportCourtyard(){ _tp(0, 740, Math.PI, 0, -12); }
function teleportWudu(){ _tp(600, 620, Math.PI*0.35, -55, -12); }
function teleportYahya(){ _tp(340, -485, Math.PI/2, -90, -10); }

function renderWorldBar(){
  const wb = $("worldBar"); if(!wb) return;
  const ev = typeof getActiveEventMode === "function" ? getActiveEventMode() : "off";
  if(ev === "off"){
    wb.hidden = true;
    wb.innerHTML = "";
    if(worldMode === "mosque") worldMode = "garden";
    return;
  }
  wb.hidden = false;
  if(worldMode === "mosque"){
    wb.innerHTML = `<button type="button" id="wbGarden">${ICO("pot",16)} ${L("البستان","Garden")}</button>`+
      `<button type="button" class="primary" id="wbCourt">${ICO("courtyard",16)} ${L("الصحن","Courtyard")}</button>`+
      `<button type="button" class="primary" id="wbHall">${ICO("mosque",16)} ${L("الحرم والمنبر","Hall & Minbar")}</button>`+
      `<button type="button" id="wbWudu">${ICO("water",16)} ${L("الموضأ","Wudu Hall")}</button>`+
      `<button type="button" id="wbYahya">${ICO("sparkles",16)} ${L("مقام يحيى","Yahya Shrine")}</button>`+
      `<button type="button" id="wbJourney">${ICO("map",16)} ${L("رحلة 30","30 Nights")}</button>`;
    $("wbGarden").onclick = enterGardenWorld;
    $("wbCourt").onclick = teleportCourtyard;
    $("wbHall").onclick = teleportInsideMosque;
    $("wbWudu").onclick = teleportWudu;
    $("wbYahya").onclick = teleportYahya;
    $("wbJourney").onclick = () => openJourneyMap();
  }else{
    wb.innerHTML = `<button type="button" class="primary" id="wbMosque">${ICO("mosque",16)} ${L("ادخل الجامع الأموي الكبير 3D","Enter Great Umayyad Mosque")}</button>`+
      `<button type="button" id="wbJourney">${ICO("map",16)} ${L("رحلة 30 ليلة","30-Night Map")}</button>`;
    $("wbMosque").onclick = enterMosqueWorld;
    $("wbJourney").onclick = () => openJourneyMap();
  }
}

// Auto-trigger Grand Reveal once when Ramadan actually begins!
setTimeout(()=>{
  if(window.V13 && V13.getRamadanInfo){
    const info = V13.getRamadanInfo();
    if(info.isRamadan && !S.ramRevealSeen){
      S.ramRevealSeen = true; save();
      openGrandReveal();
    }
  }
}, 900);

window.RAM_WORLD = {
  openGrandReveal,
  openJourneyMap,
  getFastingPhase,
  addGardenPortal,
  buildMosqueWorld,
  tick,
  enterMosqueWorld,
  enterGardenWorld,
  teleportInsideMosque,
  teleportCourtyard,
  teleportWudu,
  teleportYahya,
  renderWorldBar,
  getWorldMode: () => worldMode
};

renderWorldBar();
})();
