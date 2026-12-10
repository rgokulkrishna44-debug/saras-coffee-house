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

  // Signature trio prices — real menu prices where known, else "" (hidden)
  prices: { kaapi: "", maska: "₹60", paal: "" },           // TODO confirm counter prices (Maska Bun ₹60 = Swiggy menu)

  menuNote: "Prices as listed on our Swiggy menu — counter prices may differ.", // TODO remove once confirmed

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

/* ============ i18n ============ */
const I18N = {
  en: {
    navStory:"Signatures", navMenu:"Menu", navDay:"A day here", navVisit:"Visit",
    heroKicker:"T Nagar · Ramanathapuram · Coimbatore",
    heroSub:"Filter kaapi, bun maska and badham milk — the everyday ritual of this neighbourhood, brewed fresh from 6:15 AM to 9:30 PM.",
    btnCall:"Call", btnWa:"WhatsApp", btnDir:"Directions",
    ch1:"Strong decoction, slow pour, served the way it should be — no fuss, full flavour.",
    ch2:"A soft bun, good butter, sometimes jam — the snack that built this shop's morning crowd.",
    ch3:"Creamy, gently sweet milk that turns a bun into a proper evening treat.",
    menuKicker:"The menu", menuTitle:"What we serve.",
    dayKicker:"A day at Saras", dayTitle:"From first kaapi to last bun.",
    galKicker:"Glimpses", galTitle:"What a regular sees.",
    visitKicker:"Find us", visitTitle:"Come by.",
    footLine:"T Nagar's coffee stop · Ramanathapuram, Coimbatore",
    opensIn:"Opens in", openNow:"Open now · closes", closed:"Closed · opens",
  },
  ta: {
    navStory:"Specials", navMenu:"Menu", navDay:"Oru Naal", navVisit:"Varuga",
    heroKicker:"T Nagar · Ramanathapuram · Coimbatore",
    heroSub:"Filter kaapi, bun maska, badham paal — indha theruvoda anraiya saangu. Kaalai 6:15 mMudhal, iravu 9:30 varai.",
    btnCall:"Azhae", btnWa:"WhatsApp panunga", btnDir:"Vazhi paakunga",
    ch1:"Strong decoction, slow pour — simple-ah irukum, full-aagum.",
    ch2:"Menmai-aana bun, nalla venney — kaalai crowd-ai avangal build pannurathu.",
    ch3:"Kettiyana, mel-ayinja paal — bun-ai oru evening treat-a maathudum.",
    menuKicker:"Menu", menuTitle:"Naanga virukum.",
    dayKicker:"Saras-la oru naal", dayTitle:"Mudhal kaapi mudhal adutha bun varai.",
    galKicker:"Kannottam", galTitle:"Oru regular paarkuvathu.",
    visitKicker:"Engay irukku", visitTitle:"Vaarunga.",
    footLine:"T Nagar coffee spot · Ramanathapuram, Coimbatore",
    opensIn:"Tirakkudhu", openNow:"Tirandhirukku · mudiyum", closed:"MUDAI · tirakkudhu",
  }
};

/* ============ helpers ============ */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s??"").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtTime = t => { const [h,m]=t.split(":").map(Number); const ap=h>=12?"PM":"AM"; return `${h%12||12}:${String(m).padStart(2,"0")} ${ap}`; };
const clamp = (v,a,b) => Math.min(b, Math.max(a, v));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

let lang = "en";
function t(key){ return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
function applyLang(){
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $("#langBtn").textContent = lang==="en" ? "தமிழ்" : "EN";
  renderPrices(); renderHours(); renderMenu(); renderDay();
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
  $("#heroDir").href = dir; $("#visitDir").href = dir; $("#bbDir2").href = dir;
  $("#visitIg").href = SITE.instagram || "#";
  $("#visitAddr").innerHTML = `${esc(SITE.address)}<br><a href="${dir}" target="_blank" rel="noopener">Open in Google Maps →</a>`;
  if(!SITE.phone){ ["heroCall","bbCall","visitCall"].forEach(id=>$("#"+id).classList.add("is-hidden")); }
  if(!waNum){ ["heroWa","bbWa","visitWa"].forEach(id=>$("#"+id).classList.add("is-hidden")); }
}

/* ============ signature prices ============ */
function renderPrices(){
  $$("[data-price]").forEach(el=>{
    const p = SITE.prices[el.dataset.price];
    el.textContent = p ? p : "";
  });
}

/* ============ menu ============ */
let menuData = null, activeCat = 0;
async function loadMenu(){
  try{ menuData = await (await fetch("menu.json")).json(); }
  catch(e){ menuData = { categories:[{name:"Coming soon",items:[]}] }; }
  renderMenuTabs(); renderMenu();
}
const isVeg = n => !/egg|chicken|meat|mutton|fish|prawn/i.test(n||"");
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
  $("#menuList").innerHTML = cat.items.map(it=>`
    <details class="mi">
      <summary><span class="mi-name"><span class="${isVeg(it.n)?"mi-veg":"mi-nonveg"}" title="${isVeg(it.n)?"Vegetarian":"Contains egg/non-veg"}"></span>${esc(it.n)}${it.f?'<span class="mi-star" title="Popular">★</span>':""}</span><span class="mi-price">₹${it.p}</span></summary>
      <p class="mi-desc">${esc(it.d||"")}</p>
    </details>`).join("") || `<p class="menu-empty">Items coming soon.</p>`;
  $("#menuNote").textContent = SITE.menuNote || "";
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
    <div class="tl-item"><span class="tl-dot"></span>
      <span class="tl-time">${d.t}</span>
      <span class="tl-text">${lang==="ta"?d.ta:d.en}</span></div>`).join("");
}

/* ============ gallery + lightbox ============ */
function renderGallery(){
  $("#galGrid").innerHTML = SITE.gallery.map((g,i)=>`
    <button class="gal-item" data-i="${i}" aria-label="View photo: ${esc(g.cap)}">
      <img src="${g.src}" alt="${esc(g.alt)}" loading="lazy" decoding="async" width="600" height="450"></button>`).join("");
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

/* ============ split-word system (luvias-style, own timing) ============ */
function splitWords(el){
  if(!el || el.dataset.done) return;
  el.dataset.done = "1";
  const wrapText = text => {
    const f = document.createDocumentFragment();
    text.split(/(\s+)/).forEach(tok=>{
      if(!tok.trim()){ f.appendChild(document.createTextNode(tok)); return; }
      const s = document.createElement("span"); s.className="w";
      const inner = document.createElement("span"); inner.textContent = tok;
      s.appendChild(inner); f.appendChild(s);
    });
    return f;
  };
  const process = node => {
    if(node.nodeType === Node.TEXT_NODE) return wrapText(node.textContent);
    if(node.nodeName === "BR") return node.cloneNode(true);
    const clone = node.cloneNode(false);
    [...node.childNodes].forEach(child=>clone.appendChild(process(child)));
    return clone;
  };
  const frag = document.createDocumentFragment();
  [...el.childNodes].forEach(node=>frag.appendChild(process(node)));
  el.textContent = ""; el.appendChild(frag);
  [...el.querySelectorAll(".w>span")].forEach((s,i)=> s.style.transitionDelay = (i*55)+"ms");
}

/* ============ scroll-linked frame (reads scroll, writes transforms) ============ */
const heroSteam = $("#heroSteam"), heroCup = $("#heroCup"), heroInner = $("#heroInner");
const parallaxEls = $$("[data-parallax]");
const nav = $("#nav");
const lightSections = ["#menu","#day","#gallery"];
let ticking = false;

function frame(){
  ticking = false;
  const y = scrollY, vh = innerHeight;
  nav.classList.toggle("on-cream", navOverLight());

  if(reduced) return;

  // hero: steam rises + fades, cup lifts slightly, inner drifts up — all scroll progress
  if(y < vh*1.2){
    const p = clamp(y/(vh*0.9), 0, 1);
    if(heroSteam) heroSteam.style.transform = `translateX(-50%) translateY(${-p*90}px)`;
    if(heroSteam) heroSteam.style.opacity = (1 - p*0.85).toFixed(3);
    if(heroCup) heroCup.style.transform = `translateX(-50%) translateY(${-p*60}px) scale(${1+p*0.05})`;
    if(heroInner) heroInner.style.transform = `translateY(${-p*40}px)`;
    if(heroInner) heroInner.style.opacity = (1 - p*0.9).toFixed(3);
  }
  // chapter parallax: visuals drift slower than scroll
  parallaxEls.forEach(el=>{
    const r = el.getBoundingClientRect();
    if(r.top < vh && r.bottom > 0){
      const off = (r.top + r.height/2 - vh/2) * -0.12;
      el.style.transform = `translate3d(0,${off.toFixed(1)}px,0)`;
    }
  });
}
function navOverLight(){
  const y = scrollY + 40;
  for(const sel of lightSections){
    const el = document.querySelector(sel);
    if(el && y >= el.offsetTop && y <= el.offsetTop + el.offsetHeight) return true;
  }
  return false;
}
function onScroll(){ if(!ticking){ ticking=true; requestAnimationFrame(frame); } }
addEventListener("scroll", onScroll, {passive:true});
addEventListener("resize", onScroll, {passive:true});

/* ============ reveal on view ============ */
function initReveals(){
  const targets = $$(".rv, [data-split]");
  if("IntersectionObserver" in window){
    const io = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, {rootMargin:"0px 0px -10% 0px", threshold:0.12});
    targets.forEach(el=>io.observe(el));
  } else {
    targets.forEach(el=>el.classList.add("in"));
  }
}

/* ============ boot ============ */
document.addEventListener("DOMContentLoaded", ()=>{
  // split words
  splitWords($("#heroH1"));
  $$("[data-split]").forEach(splitWords);
  // hero plays on load
  requestAnimationFrame(()=>setTimeout(()=>$("#heroH1")?.classList.add("in"),100));

  initReveals();
  wireLinks(); loadMenu(); renderGallery(); renderHours(); renderPrices(); renderDay(); frame();

  $("#langBtn").onclick = ()=>{ lang = lang==="en"?"ta":"en"; applyLang(); };
  setInterval(renderHours, 60000);
});
