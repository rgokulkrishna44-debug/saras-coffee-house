/* ============================================================
   SARAS COFFEE HOUSE — site config
   Everything owner-specific lives in THIS block. Edit here only.
   ============================================================ */
const SITE = {
  name: "Saras Coffee House",          // TODO confirm signboard spelling (Google shows "Saaras")
  nameTa: "சாரஸ் காபி ஹவுஸ்",
  tagline: "T Nagar's coffee stop",

  address: "58, T Nagar, Ramanathapuram, Coimbatore 641045",
  mapsQuery: "58 T Nagar Ramanathapuram Coimbatore 641045",
  mapsLink: "https://www.google.com/maps/place/?q=place_id:ChIJr8DYBABZqDsRd0JlF5SQ1rk",

  // TODO NEEDS OWNER: real phone & WhatsApp. Leave "" to hide the buttons.
  phone: "",
  whatsapp: "",

  instagram: "https://www.instagram.com/saarascoffeehouse/",

  hours: { open: "06:15", close: "21:30", days: "Mo-Su" }, // daily

  // Signature trio — real menu prices where known, else "" (hidden)
  signatures: [
    { num:"01", name:"Filter Kaapi", price:"",
      line:"Strong decoction, slow pour, served the way it should be — no fuss, full flavour.",
      art:"kaapi" },
    { num:"02", name:"Bun Maska", price:"₹60",          // real: Maska Bun on Swiggy menu
      line:"A soft bun, good butter, sometimes jam — the snack that built this shop's morning crowd.",
      img:"photos/bun-butter-jam.webp", alt:"Soft bun with butter and jam" },
    { num:"03", name:"Badham Milk", price:"",
      line:"Creamy, gently sweet milk that turns a bun into a proper evening treat.",
      art:"paal" },
  ],

  menuNote: "Prices as listed on our Swiggy menu — counter prices may differ.", // TODO remove once confirmed

  about: "A coffee shop in T Nagar, Ramanathapuram — filter kaapi, bun maska and badham milk, served fresh every day from early morning to night. Budget-friendly, veg-safe, and quiet enough to talk. Open daily 6:15 AM to 9:30 PM.",

  // Gallery: real photos only
  gallery: [
    { src:"photos/bun-butter-jam.webp",   alt:"Soft bun with butter and jam", cap:"Bun maska, the morning classic" },
    { src:"photos/veg-sandwich.webp",     alt:"Grilled vegetable sandwich",  cap:"Veg sandwich, made to order" },
    { src:"photos/paneer-sandwich.webp",  alt:"Grilled paneer sandwich",     cap:"Paneer sandwich, a regular's pick" },
    { src:"photos/masala-maggi.webp",     alt:"Masala Maggi",                cap:"Maggi, upgraded the Saras way" },
    { src:"photos/plain-maggi.webp",      alt:"Plain Maggi",                 cap:"Simple, hot, quick" },
    { src:"photos/periperi-maggi.webp",   alt:"Peri peri Maggi",             cap:"Peri peri for the spice crowd" },
    { src:"photos/brownie-icecream.webp", alt:"Brownie with ice cream",      cap:"Brownie dessert, ending well" },
  ],
};

/* ============ signature art (SVG, no external images) ============ */
const SIG_ART = {
  kaapi: `<svg viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="100" cy="176" rx="64" ry="8" fill="#ECE8DF" opacity=".18"/>
    <path d="M52 82 h96 v62 c0 24 -21 40 -48 40 s-48 -16 -48 -40 z" fill="#F7F5F0"/>
    <path d="M148 92 h12 a14 14 0 0 1 0 28 h-13" fill="none" stroke="#F7F5F0" stroke-width="6"/>
    <ellipse cx="100" cy="82" rx="48" ry="8" fill="#0F0F0E"/>
    <ellipse cx="100" cy="82" rx="39" ry="6" fill="#4A2C18"/>
    <path d="M78 74 C74 56 88 44 80 24" fill="none" stroke="#F7F5F0" stroke-width="5" stroke-linecap="round" opacity=".6"/>
    <path d="M104 76 C100 58 114 46 106 26" fill="none" stroke="#F7F5F0" stroke-width="5" stroke-linecap="round" opacity=".4"/>
    <path d="M128 74 C124 56 138 44 130 24" fill="none" stroke="#F7F5F0" stroke-width="5" stroke-linecap="round" opacity=".25"/>
  </svg>`,
  paal: `<svg viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="100" cy="176" rx="64" ry="8" fill="#ECE8DF" opacity=".18"/>
    <path d="M64 60 h72 l-7 108 a13 13 0 0 1 -13 11 h-32 a13 13 0 0 1 -13 -11 z" fill="#F7F5F0" opacity=".95"/>
    <path d="M64 84 h72 l-2 30 h-68 z" fill="#E4DCCB"/>
    <rect x="60" y="52" width="80" height="11" rx="5.5" fill="#2C2B28"/>
    <path d="M100 34 q13 -11 4 -22 q-8 -7 2 -16" fill="none" stroke="#F7F5F0" stroke-width="5" stroke-linecap="round" opacity=".55"/>
  </svg>`,
};

/* ============ i18n ============ */
const I18N = {
  en: {
    navSig:"Signatures", navMenu:"Menu", navAbout:"About", navVisit:"Visit",
    heroKicker:"T Nagar · Ramanathapuram · Coimbatore",
    heroSub:"Filter kaapi, bun maska and badham milk — the everyday ritual of this neighbourhood, brewed fresh from 6:15 AM to 9:30 PM.",
    btnCall:"Call", btnWa:"WhatsApp", btnDir:"Directions",
    sigKicker:"The signatures", sigTitle:"Three things we are known for.",
    menuKicker:"The menu", menuTitle:"What we serve.",
    aboutKicker:"Our story", aboutTitle:"A small shop with a regular crowd.",
    dayKicker:"A day at Saras", dayTitle:"From first kaapi to last bun.",
    galKicker:"Glimpses", galTitle:"What a regular sees.",
    visitKicker:"Find us", visitTitle:"Come by.",
    footLine:"T Nagar's coffee stop · Ramanathapuram, Coimbatore",
    opensIn:"Opens in", openNow:"Open now · closes", closed:"Closed · opens",
    factHoursL:"Open every day", factAreaL:"Ramanathapuram, Coimbatore",
    factPriceL:"Budget-friendly prices", factVegL:"All items vegetarian",
  },
  ta: {
    navSig:"Specials", navMenu:"Menu", navAbout:"Patimai", navVisit:"Varuga",
    heroKicker:"T Nagar · Ramanathapuram · Coimbatore",
    heroSub:"Filter kaapi, bun maska, badham paal — indha theruvoda anraiya saangu. Kaalai 6:15 mMudhal, iravu 9:30 varai.",
    btnCall:"Azhae", btnWa:"WhatsApp panunga", btnDir:"Vazhi paakunga",
    sigKicker:"Special items", sigTitle:"Naamaip.Param inum inum virukum moonu.",
    menuKicker:"Menu", menuTitle:"Naanga virukum.",
    aboutKicker:"Nam kadhai", aboutTitle:"Oru chinna Kadai, oru regular crowd.",
    dayKicker:"Saras-la oru naal", dayTitle:"Mudhal kaapi mudhal adutha bun varai.",
    galKicker:"Kannottam", galTitle:"Oru regular paarkuvathu.",
    visitKicker:"Engay irukku", visitTitle:"Vaarunga.",
    footLine:"T Nagar coffee spot · Ramanathapuram, Coimbatore",
    opensIn:"Tirakkudhu", openNow:"Tirandhirukku · mudiyum", closed:"MUDAI · tirakkudhu",
    factHoursL:"Roja varum", factAreaL:"Ramanathapuram, Coimbatore",
    factPriceL:"Budget price", factVegL:"Ellam veg items",
  }
};

/* ============ helpers ============ */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s??"").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtTime = t => { const [h,m]=t.split(":").map(Number); const ap=h>=12?"PM":"AM"; return `${h%12||12}:${String(m).padStart(2,"0")} ${ap}`; };

let lang = "en";
function t(key){ return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
function applyLang(){
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $("#langBtn").textContent = lang==="en" ? "தமிழ்" : "EN";
  renderSigCards(); renderHours(); renderMenu(); renderDay(); renderAbout();
}

/* ============ open/closed badge ============ */
function hoursState(){
  const now = new Date();
  const [oh,om] = SITE.hours.open.split(":").map(Number);
  const [ch,cm] = SITE.hours.close.split(":").map(Number);
  const cur = now.getHours()*60 + now.getMinutes();
  const open = oh*60+om, close = ch*60+cm;
  if (cur >= open && cur < close) return { open:true, label:`${t("openNow")} ${fmtTime(SITE.hours.close)}` };
  if (cur < open){
    const diff = open - cur, h = Math.floor(diff/60), m = diff%60;
    return { open:false, label:`${t("opensIn")} ${h>0?`${h}h `:""}${m}m` };
  }
  const diff = (24*60 + open) - cur, h = Math.floor(diff/60), m = diff%60;
  return { open:false, label:`${t("closed")} ${fmtTime(SITE.hours.open)} · ${t("opensIn")} ${h}h ${m}m` };
}
function renderHours(){
  const badge = $("#openBadge"), hs = hoursState();
  badge.textContent = (hs.open?"● ":"○ ") + hs.label;
  badge.classList.toggle("is-open", hs.open);
  const daily = SITE.hours.days==="Mo-Su" ? "Open daily" : "Open";
  const line = `${daily} · ${fmtTime(SITE.hours.open)} – ${fmtTime(SITE.hours.close)}`;
  $("#heroHours").textContent = line;
  $("#footHours").textContent = line;
  $("#factHours").textContent = line;
  $("#visitHours").innerHTML = `<b>${esc(SITE.hours.days==="Mo-Su"?"Every day":"Daily")}</b><br>${fmtTime(SITE.hours.open)} – ${fmtTime(SITE.hours.close)}`;
}

/* ============ links ============ */
function wireLinks(){
  const dir = SITE.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`;
  const clean = v => v.replace(/\D/g,"").replace(/^91/,"");
  const tel = SITE.phone ? `tel:+91${clean(SITE.phone)}` : "#";
  const waNum = SITE.whatsapp || SITE.phone;
  const wa = waNum ? `https://wa.me/91${clean(waNum)}?text=${encodeURIComponent("Hi! I found Saras Coffee House online.")}` : "#";
  $("#heroCall").href = tel; $("#bbCall").href = tel; $("#visitCall").href = tel;
  $("#heroWa").href = wa; $("#bbWa").href = wa; $("#visitWa").href = wa;
  $("#heroDir").href = dir; $("#visitDir").href = dir;
  $("#visitIg").href = SITE.instagram || "#";
  $("#footIg").href = SITE.instagram || "#";
  $("#footIg").textContent = "@" + (SITE.instagram||"").split("instagram.com/").pop().replace(/\/$/,"");
  $("#visitAddr").innerHTML = `${esc(SITE.address)}<br><a href="${dir}" target="_blank" rel="noopener">Open in Google Maps →</a>`;
  if(!SITE.phone){ ["heroCall","bbCall","visitCall"].forEach(id=>$("#"+id).classList.add("is-hidden")); }
  if(!waNum){ ["heroWa","bbWa","visitWa"].forEach(id=>$("#"+id).classList.add("is-hidden")); }
}

/* ============ signatures ============ */
function renderSigCards(){
  $("#sigCards").innerHTML = SITE.signatures.map(s=>{
    const visual = s.img
      ? `<div class="sig-visual"><img src="${s.img}" alt="${esc(s.alt||s.name)}" loading="lazy" decoding="async" width="800" height="600"></div>`
      : `<div class="sig-visual sig-art" aria-hidden="true">${SIG_ART[s.art]||""}</div>`;
    const line = s.line; // EN copy until owner provides Tamil version
    return `<article class="sig-card">
      ${visual}
      <div class="sig-body">
        <span class="sig-num">${s.num}</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(line)}</p>
        <span class="sig-price">${s.price||""}</span>
      </div>
    </article>`;
  }).join("");
}

/* ============ menu ============ */
let menuData = null, activeCat = 0;
async function loadMenu(){
  try{
    const r = await fetch("menu.json");
    menuData = await r.json();
  }catch(e){
    menuData = { categories:[{name:"Coming soon",items:[]}] };
  }
  renderMenuTabs(); renderMenu();
}
function renderMenuTabs(){
  if(!menuData) return;
  const tabs = $("#menuTabs");
  tabs.innerHTML = menuData.categories.map((c,i)=>
    `<button class="mtab ${i===activeCat?"active":""}" role="tab" aria-selected="${i===activeCat}" data-i="${i}">${esc(c.name)}</button>`).join("");
  tabs.querySelectorAll(".mtab").forEach(b=>b.onclick=()=>{activeCat=+b.dataset.i;renderMenuTabs();renderMenu();});
}
function renderMenu(){
  if(!menuData) return;
  const cat = menuData.categories[activeCat]; if(!cat) return;
  $("#menuList").innerHTML = cat.items.map((it)=>`
    <details class="mi">
      <summary><span class="mi-name">${esc(it.n)}${it.f?'<span class="mi-star" title="Popular">★</span>':""}</span><span class="mi-price">₹${it.p}</span></summary>
      <p class="mi-desc">${esc(it.d||"")}</p>
    </details>`).join("") || `<p class="menu-empty">Items coming soon.</p>`;
  $("#menuNote").textContent = SITE.menuNote || "";
}

/* ============ about ============ */
function renderAbout(){
  $("#aboutText").textContent = SITE.about || "";
}

/* ============ day timeline ============ */
const DAY = [
  {t:"6:15 AM",  en:"First filter kaapi of the day", ta:"Kaalai mudhal filter kaapi"},
  {t:"8:00 AM",  en:"Office crowd on Trichy Road", ta:"Trichy Road-la velai crowd"},
  {t:"12:30 PM", en:"Maggi & sandwiches at lunch", ta:"Madhugam Maggi + sandwiches"},
  {t:"4:00 PM",  en:"Evening chai & bun maska", ta:"Maalai chai + bun maska"},
  {t:"7:30 PM",  en:"Badham milk & late conversations", ta:"Badham paal + pesu"},
  {t:"9:30 PM",  en:"Last orders, lights low", ta:"Adutha order, mood konjam"},
];
function renderDay(){
  $("#timeline").innerHTML = DAY.map(d=>`
    <div class="tl-item">
      <span class="tl-dot"></span>
      <span class="tl-time">${d.t}</span>
      <span class="tl-text">${lang==="ta"?d.ta:d.en}</span>
    </div>`).join("");
}

/* ============ gallery + lightbox ============ */
function renderGallery(){
  $("#galGrid").innerHTML = SITE.gallery.map((g,i)=>`
    <button class="gal-item" data-i="${i}" aria-label="View photo: ${esc(g.cap)}">
      <img src="${g.src}" alt="${esc(g.alt)}" loading="lazy" decoding="async" width="600" height="450">
    </button>`).join("");
  $$(".gal-item").forEach(b=>b.onclick=()=>openLB(+b.dataset.i));
}
function openLB(i){
  const g = SITE.gallery[i]; if(!g) return;
  $("#lbImg").src = g.src; $("#lbImg").alt = g.alt;
  $("#lbCap").textContent = g.cap;
  $("#lightbox").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeLB(){ $("#lightbox").hidden = true; document.body.style.overflow = ""; }
$("#lbClose").onclick = closeLB;
$("#lightbox").onclick = e => { if(e.target.id==="lightbox") closeLB(); };
document.addEventListener("keydown", e => { if(e.key==="Escape") closeLB(); });

/* ============ split-word hero ============ */
function splitHero(){
  const h = $("#heroH1"); if(!h || h.dataset.done) return;
  h.dataset.done = "1";
  const frag = document.createDocumentFragment();
  [...h.childNodes].forEach(node=>{
    if(node.nodeType === Node.TEXT_NODE){
      node.textContent.split(/(\s+)/).forEach(tok=>{
        if(!tok.trim()){ frag.appendChild(document.createTextNode(tok)); return; }
        const s = document.createElement("span"); s.className="w";
        const inner = document.createElement("span"); inner.textContent = tok;
        s.appendChild(inner); frag.appendChild(s);
      });
    } else {
      frag.appendChild(node.cloneNode(true)); // <br>, <span class="mu">
    }
  });
  h.textContent = ""; h.appendChild(frag);
  requestAnimationFrame(()=>setTimeout(()=>h.classList.add("in"),80));
}

/* ============ nav scroll state ============ */
addEventListener("scroll", ()=>{
  $("#nav")?.classList.toggle("nav-scrolled", scrollY>40);
},{passive:true});

/* ============ custom cursor (desktop, non-reduced-motion) ============ */
const fine = matchMedia("(pointer:fine)").matches;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
if(fine && !reduced){
  document.body.classList.add("has-cursor");
  const cur = document.createElement("div");
  cur.className = "cursor"; cur.setAttribute("aria-hidden","true");
  document.body.appendChild(cur);
  let cx=innerWidth/2, cy=innerHeight/2, tx=cx, ty=cy;
  addEventListener("mousemove", e=>{tx=e.clientX;ty=e.clientY;});
  (function loop(){ cx+=(tx-cx)*.18; cy+=(ty-cy)*.18;
    cur.style.transform=`translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  document.addEventListener("mouseover", e=>{
    document.body.classList.toggle("cur-hover", !!e.target.closest("a,button,summary"));
  });
}

/* ============ boot ============ */
document.addEventListener("DOMContentLoaded", ()=>{
  renderAbout(); renderSigCards(); wireLinks(); loadMenu(); renderGallery(); renderHours(); splitHero();
  $("#langBtn").onclick = ()=>{ lang = lang==="en"?"ta":"en"; applyLang(); };
  setInterval(renderHours, 60000);
});
