/* ============================================================
   SAARAS COFFEE HOUSE — site config
   Everything owner-specific lives in THIS block. Edit here only.
   ============================================================ */
const SITE = {
  name: "Saaras Coffee House",          // confirmed spelling: Saaras (matches live Google listing)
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

  // Signature trio — REAL prices from the Swiggy menu import
  prices: { kaapi: "₹90 · flask ₹150", maska: "₹60", paal: "₹70" },

  menuNote: "Prices as listed on our Swiggy menu — counter prices may differ.", // TODO remove once confirmed

  // Gallery: real photos only
  gallery: [
    { src:"photos/bun-butter-jam.webp",   alt:"Soft bun with butter and jam", cap:"Bun maska, the morning classic" },
    { src:"photos/veg-sandwich.webp",     alt:"Grilled vegetable sandwich",  cap:"Veg sandwich, made to order" },
    { src:"photos/paneer-sandwich.webp",  alt:"Grilled paneer sandwich",     cap:"Paneer sandwich, a regular's pick" },
    { src:"photos/masala-maggi.webp",     alt:"Masala Maggi",                cap:"Maggi, upgraded the Saaras way" },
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
    favKicker:"Most ordered", favTitle:"What the counter knows by heart.",
    revKicker:"Word on the street", revTitle:"Regulars say it better.", revSub:"Real reviews from our Google profile.", revCta:"Read all reviews on Google →",
    aboutKicker:"The shop", aboutTitle:"A coffee stop that became a routine.",
    aboutP1:"Saaras Coffee House sits on T Nagar, Ramanathapuram — close enough to Trichy Road to catch the office crowd, quiet enough for a proper catch-up. From 6:15 AM to 9:30 PM, every single day.",
    aboutP2:"The regulars have their order memorised: filter kaapi for the mornings, bun maska when hunger strikes, badham milk when the day needs slowing down. Add masala Maggi, grilled sandwiches and evening chai, and you've got the whole day covered.",
    aboutP3:"Budget-friendly, veg-friendly, family-friendly — the kind of place where \u201cjust a quick coffee\u201d quietly turns into an hour.",
    faqKicker:"Good to know", faqTitle:"Before you visit.",
    dayKicker:"A day at Saaras", dayTitle:"From first kaapi to last bun.",
    galKicker:"Glimpses", galTitle:"What a regular sees.",
    visitKicker:"Find us", visitTitle:"Come by.",
    footLine:"T Nagar's coffee stop · Ramanathapuram, Coimbatore",
    opensIn:"Opens in", openNow:"Open now · closes", closed:"Closed · opens",
    visitAttr:"Dine-in · Takeaway · Vegetarian · UPI & cash · Free parking nearby",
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
    favKicker:"Athigam order panravargal", favTitle:"Counterukku ellam ellam theriyum.",
    revKicker:"Theru pesudhu", revTitle:"Regulars than pesuvanga.", revSub:"Eng Google profile-la irukkura real reviews.", revCta:"Ellaa reviews-um Google-la paakunga →",
    aboutKicker:"Kadai", aboutTitle:"Oru naal irundhu oru nidakkadi.",
    aboutP1:"Saaras Coffee House T Nagar, Ramanathapuram-la irukku — Trichy Road-ku approaches ah irukku, pesu pesalama irukum. Kaalai 6:15 mMudhal, iravu 9:30 varai, ellaa naalum.",
    aboutP2:"Regularsoda order ellam mugivachu: kaalai filter kaapi, pasi bun maska, naal mattum nuraiya badham paal. Masala Maggi, grilled sandwiches, evening chai — full dayyum oru idathula.",
    aboutP3:"Budget-ah, veg-ah, kudumbam kooda — \u201csimple-ah oru coffee\u201d-nnu solli oru mani neram pesi iruppaar mathiri.",
    faqKicker:"Theriyavum", faqTitle:"Varuva munbu therindhukollunga.",
    dayKicker:"Saaras-la oru naal", dayTitle:"Mudhal kaapi mudhal adutha bun varai.",
    galKicker:"Kannottam", galTitle:"Oru regular paarkuvathu.",
    visitKicker:"Engay irukku", visitTitle:"Vaarunga.",
    footLine:"T Nagar coffee spot · Ramanathapuram, Coimbatore",
    opensIn:"Tirakkudhu", openNow:"Tirandhirukku · mudiyum", closed:"MUDAI · tirakkudhu",
    visitAttr:"Dine-in · Takeaway · Veg · UPI & cash · Pakkathula free parking",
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
  const wa = waNum ? `https://wa.me/91${clean(waNum)}?text=${encodeURIComponent("Hi! I found Saaras Coffee House online.")}` : "#";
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
  $("#menuList").innerHTML = cat.items.map((it,i)=>`
    <details class="mi rv" style="transition-delay:${Math.min(i*45,405)}ms">
      <summary><span class="mi-name"><span class="${isVeg(it.n)?"mi-veg":"mi-nonveg"}" title="${isVeg(it.n)?"Vegetarian":"Contains egg/non-veg"}"></span>${esc(it.n)}${it.f?'<span class="mi-star" title="Popular">★</span>':""}</span><span class="mi-price">₹${it.p}</span></summary>
      <p class="mi-desc">${esc(it.d||"")}</p>
    </details>`).join("") || `<p class="menu-empty">Items coming soon.</p>`;
  $("#menuNote").textContent = SITE.menuNote || "";
  initReveals();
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
  $("#timeline").innerHTML = DAY.map((d,i)=>`
    <div class="tl-item rv" style="transition-delay:${i*70}ms"><span class="tl-dot"></span>
      <span class="tl-time">${d.t}</span>
      <span class="tl-text">${lang==="ta"?d.ta:d.en}</span></div>`).join("");
  initReveals();
}

/* ============ favourites ============ */
const FAVS = [
  { img:"photos/bun-butter-jam.webp",  name:"Bun Maska",          tag:"The classic",     price:"₹60" },
  { img:"photos/masala-maggi.webp",    name:"Masala Maggi",       tag:"The upgrade",     price:"₹100" },
  { img:"photos/paneer-sandwich.webp", name:"Paneer Sandwich",    tag:"Grilled",         price:"₹100" },
  { img:"photos/veg-sandwich.webp",    name:"Veg Sandwich",       tag:"Quick lunch",     price:"₹90" },
  { img:"photos/periperi-maggi.webp",  name:"Peri Peri Maggi",    tag:"For spice lovers",price:"₹90" },
  { img:"photos/plain-maggi.webp",     name:"Plain Maggi",        tag:"Simple & hot",     price:"₹80" },
  { img:"photos/brownie-icecream.webp",name:"Brownie + Ice Cream",tag:"The closer",       price:"₹150" },
];
function renderFavs(){
  $("#favGrid").innerHTML = FAVS.map((f,i)=>`
    <a class="fav-card rv" style="transition-delay:${Math.min(i*55,385)}ms" href="#menu">
      <img src="${f.img}" alt="${esc(f.name)} at Saaras Coffee House" loading="lazy" decoding="async" width="600" height="690">
      <span class="fav-meta"><span><span class="fav-tag">${esc(f.tag)}</span><span class="fav-name">${esc(f.name)}</span></span><span class="fav-price">${f.price}</span></span>
    </a>`).join("");
  initReveals();
}

/* ============ reviews — REAL Google reviews only ============ */
const REVIEWS = [
  { name:"Kaarthigaa", stars:4, src:"Google review · 5 months ago",
    text:"\u201cBudget friendly. Every day go-to spot for a quick tea and sandwich break.\u201d" },
  { name:"Sankar S", stars:5, src:"Google review · 3 months ago",
    text:"\u201cVery good. Opened 2 months back only.\u201d", chips:["Food · 5","Service · 5","Atmosphere · 5"] },
  { name:"Senthil Kumar N S", stars:5, src:"Google review · 4 months ago",
    text:"", chips:["No wait","Highly recommend for vegetarians","Free parking lot"] },
  { name:"Aravind R", stars:5, src:"Google review · 4 months ago",
    text:"", chips:["Quiet, easy to talk","Dine-in"] },
];
function starStr(n){ return "★".repeat(n) + "☆".repeat(5-n); }
function renderReviews(){
  $("#revGrid").innerHTML = REVIEWS.map((r,i)=>`
    <figure class="rev-card rv" style="transition-delay:${Math.min(i*80,240)}ms">
      <div class="rev-top"><span class="rev-name">${esc(r.name)}</span><span class="rev-src">${esc(r.src)}</span></div>
      <div class="rev-stars" aria-label="${r.stars} out of 5 stars">${starStr(r.stars)}</div>
      ${r.text?`<blockquote class="rev-text">${r.text}</blockquote>`:""}
      ${r.chips?`<div class="rev-chips">${r.chips.map(c=>`<span class="rev-chip">${esc(c)}</span>`).join("")}</div>`:""}
    </figure>`).join("");
  $("#revLink").href = SITE.mapsLink;
  initReveals();
}

/* ============ FAQ ============ */
const FAQ = [
  { q:"Is filter coffee available all day?", a:"Yes — filter kaapi, masala tea and badham milk are served every day from 6:15 AM to 9:30 PM." },
  { q:"What's the must-try?", a:"The signature trio: filter kaapi, bun maska and chilled badham milk. Most regulars order all three." },
  { q:"Is it family and veg friendly?", a:"Very. Everything on the menu is vegetarian, seating is calm, and it's a regular family spot in the evenings." },
  { q:"Is parking available?", a:"There's street parking on T Nagar and a free parking lot nearby — spaces can be tight at peak hours." },
  { q:"Can I work or study here?", a:"The seating is quiet and easy to talk in. We're a coffee stop first, so plugs and Wi-Fi aren't guaranteed." },
  { q:"What does it cost?", a:"Budget-friendly — filter coffee from ₹90, bun maska ₹60, most snacks under ₹150." },
];
function renderFaq(){
  $("#faqList").innerHTML = FAQ.map((f,i)=>`
    <details class="faq-item rv" style="transition-delay:${Math.min(i*55,275)}ms">
      <summary>${esc(f.q)}</summary><p>${esc(f.a)}</p>
    </details>`).join("");
  initReveals();
}

/* ============ marquee ============ */
function renderMarquee(){
  const words = ["Filter Kaapi","Bun Maska","Badham Milk","Masala Maggi","Paneer Sandwich","Cold Coffee","Masala Tea"];
  const seq = words.map((w,i)=>`<span class="mq-item ${i%2?"alt":""}">${w}</span><span class="mq-dot">✦</span>`).join("");
  $("#marqueeTrack").innerHTML = seq + seq; // duplicated for seamless loop
}

/* ============ gallery + lightbox ============ */
function renderGallery(){
  $("#galGrid").innerHTML = SITE.gallery.map((g,i)=>`
    <button class="gal-item rv" style="transition-delay:${Math.min(i*60,360)}ms" data-i="${i}" aria-label="View photo: ${esc(g.cap)}">
      <img src="${g.src}" alt="${esc(g.alt)}" loading="lazy" decoding="async" width="600" height="450"></button>`).join("");
  $$(".gal-item").forEach(b=>b.onclick=()=>openLB(+b.dataset.i));
  initReveals();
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
const lightSections = ["#favourites","#menu","#day","#reviews","#about","#faq","#gallery"].map(s=>document.querySelector(s)).filter(Boolean);
const darkSections = ["#top","#story","#gallery","#visit"].map(s=>document.querySelector(s)).filter(Boolean);
let ticking = false;

function frame(){
  ticking = false;
  const y = scrollY, vh = innerHeight;
  nav.classList.toggle("on-cream", navOverLight());

  if(reduced) return;

  // hero: cinematic zoom-out + fade on scroll
  if(y < vh*1.3){
    const p = clamp(y/(vh*0.9), 0, 1);
    if(heroSteam) heroSteam.style.transform = `translateX(-50%) translateY(${-p*120}px) scale(${1+p*0.15})`;
    if(heroSteam) heroSteam.style.opacity = (1 - p*0.9).toFixed(3);
    if(heroCup) heroCup.style.transform = `translateX(-50%) translateY(${-p*80}px) scale(${1+p*0.12})`;
    if(heroCup) heroCup.style.opacity = (1 - p*0.5).toFixed(3);
    if(heroInner) heroInner.style.transform = `translateY(${-p*50}px) scale(${1 - p*0.03})`;
    if(heroInner) heroInner.style.opacity = (1 - p*0.85).toFixed(3);
  }
  // cinematic letterbox expand on scroll
  const lb = document.querySelectorAll('.hero-letterbox');
  lb.forEach(el=>{ el.style.height = (4 + clamp(y/vh,0,1)*2) + 'px'; });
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
  for(const el of lightSections){
    if(y >= el.offsetTop && y <= el.offsetTop + el.offsetHeight) return true;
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

/* ============ cursor glow on dark sections ============ */
let cursorGlow = null;
function initCursorGlow(){
  if(matchMedia("(pointer: coarse)").matches || reduced) return;
  cursorGlow = document.createElement("div");
  cursorGlow.className = "cursor-glow";
  document.body.appendChild(cursorGlow);
  let gx = 0, gy = 0, tx = 0, ty = 0;
  document.addEventListener("mousemove", e=>{ tx = e.clientX; ty = e.clientY; });
  function animateGlow(){
    gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
    cursorGlow.style.left = gx + "px"; cursorGlow.style.top = gy + "px";
    // show only on dark sections
    const overDark = darkSections.some(s=>{
      const r = s.getBoundingClientRect();
      return gy >= r.top && gy <= r.bottom;
    });
    cursorGlow.style.opacity = overDark ? "1" : "0";
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
}

/* ============ magnetic buttons ============ */
function initMagnetic(){
  if(matchMedia("(pointer: coarse)").matches || reduced) return;
  $$(".btn").forEach(btn=>{
    btn.addEventListener("mousemove", e=>{
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2;
      const y = e.clientY - r.top - r.height/2;
      btn.style.transform = `translate(${x*0.15}px,${y*0.15}px)`;
    });
    btn.addEventListener("mouseleave", ()=>{ btn.style.transform = ""; });
  });
}

/* ============ 3D card tilt ============ */
function initTilt(){
  if(matchMedia("(pointer: coarse)").matches || reduced) return;
  $$(".fav-card, .rev-card, .gal-item").forEach(card=>{
    card.addEventListener("mousemove", e=>{
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", ()=>{ card.style.transform = ""; });
  });
}

/* ============ boot ============ */
document.addEventListener("DOMContentLoaded", ()=>{
  // split words
  splitWords($("#heroH1"));
  $$("[data-split]").forEach(splitWords);
  // hero plays on load
  requestAnimationFrame(()=>setTimeout(()=>$("#heroH1")?.classList.add("in"),100));

  initReveals();
  wireLinks(); loadMenu(); renderFavs(); renderReviews(); renderFaq(); renderMarquee(); renderGallery(); renderHours(); renderPrices(); renderDay(); frame();
  initCursorGlow(); initMagnetic(); initTilt();

  $("#langBtn").onclick = ()=>{ lang = lang==="en"?"ta":"en"; applyLang(); };
  setInterval(renderHours, 60000);
});
