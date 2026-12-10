/* ============================================================
   CONFIG — fill these placeholders before launch.
   All client-specific values live here. Nothing else is hard-coded.
   ============================================================ */
const CONFIG = {
  brand: {
    nameEn: "Saras Coffee House",
    nameTa: "சாராஸ் காபி ஹவுஸ்",
    // "Saras" or "Saaras" — pick one and update nameEn/nameTa above.
    spelling: "[PLACEHOLDER: Saras or Saaras]",
  },
  contact: {
    phone: "[PLACEHOLDER: +91 XXXXX XXXXX]",
    phoneTel: "[PLACEHOLDER: +91XXXXXXXXXX]",
    whatsapp: "[PLACEHOLDER: 91XXXXXXXXXX]",
    instagram: "[PLACEHOLDER: https://www.instagram.com/PLACEHOLDER/]",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=10.9951975,76.9999345",
    mapsEmbed: "https://www.google.com/maps?q=10.9951975,76.9999345&z=16&output=embed",
  },
  // Prices are placeholders until real ones are supplied.
  signature: [
    { emoji: "☕", nameEn: "Filter kaapi", nameTa: "பில்டர் காபி", descEn: "Decoction brewed slow, milk boiled hot, poured high for froth.", descTa: "மெதுவாக காய்ச்சிய கஷாயம், சூடான பால், நுரை வர உயரத்தில் ஊற்றப்படும்." },
    { emoji: "🧈", nameEn: "Bun maska", nameTa: "பன் மாஸ்கா", descEn: "Soft bun, generous butter, a touch of sugar. The house favourite.", descTa: "மென்மையான பன், ஏராளமான வெண்ணெய், சிறிது சர்க்கரை. வீட்டின் விருப்பம்." },
    { emoji: "🥛", nameEn: "Badham milk", nameTa: "பாதாம் பால்", descEn: "Almond milk, warm and lightly sweet. Loved by all ages.", descTa: "பாதாம் பால், சூடானது, இலேசான இனிப்பு. அனைத்து வயதினருக்கும் பிடித்தது." },
  ],
  menu: [
    { catEn: "Coffee", catTa: "காபி", items: [
      { nameEn: "Filter kaapi", nameTa: "பில்டர் காபி", price: "[PRICE]" },
      { nameEn: "Badham milk", nameTa: "பாதாம் பால்", price: "[PRICE]" },
      { nameEn: "Tea", nameTa: "டீ", price: "[PRICE]" },
    ]},
    { catEn: "Buns & snacks", catTa: "பன் & சிற்றுண்டி", items: [
      { nameEn: "Bun maska", nameTa: "பன் மாஸ்கா", price: "[PRICE]" },
      { nameEn: "Bun butter jam", nameTa: "பன் பட்டர் ஜாம்", price: "[PRICE]" },
      { nameEn: "Veg sandwich", nameTa: "வெஜ் சாண்ட்விச்", price: "[PRICE]" },
    ]},
    { catEn: "Cold drinks", catTa: "குளிர் பானங்கள்", items: [
      { nameEn: "Cold coffee", nameTa: "கோல்ட் காபி", price: "[PRICE]" },
      { nameEn: "Fresh lime", nameTa: "புதிய எலுமிச்சை", price: "[PRICE]" },
    ]},
  ],
  why: [
    { titleEn: "Open early, late", titleTa: "அதிகாலை முதல் இரவு வரை", descEn: "6:15 AM to 9:30 PM, every single day.", descTa: "காலை 6:15 முதல் இரவு 9:30 வரை, தினமும்." },
    { titleEn: "Quiet dine-in", titleTa: "அமைதியான உணவு", descEn: "A calm room to sit, sip and talk.", descTa: "அமர்ந்து அருந்தவும் பேசவும் அமைதியான இடம்." },
    { titleEn: "No wait", titleTa: "காத்திருப்பு இல்லை", descEn: "Orders move fast, even at peak hours.", descTa: "உச்ச நேரத்திலும் ஆர்டர்கள் வேகமாக வரும்." },
    { titleEn: "Veg safe", titleTa: "சைவ உணவு", descEn: "Pure vegetarian kitchen, no non-veg served.", descTa: "முழு சைவ சமையல், அசைவம் இல்லை." },
  ],
  gallerySlots: 6,
};

/* ============================================================
   i18n STRINGS
   ============================================================ */
const I18N = {
  en: {
    brandWord: "Saras", brandSub: "Coffee House",
    navMenu: "Menu", navVisit: "Visit",
    heroEyebrow: "T Nagar's coffee stop",
    heroName1: "Saras", heroName2: "Coffee House",
    heroPos: "Filter kaapi, bun maska and badham milk. Made fresh, served fast.",
    btnCall: "Call", btnWa: "WhatsApp", btnDir: "Get directions",
    heroStatus: "Open every day, 6:15 AM to 9:30 PM",
    sigEyebrow: "Signature trio", sigTitle: "Three things we are known for.",
    menuTitle: "The menu.", menuSub: "Clean list, honest prices. Ask at the counter for the day's special.",
    menuNote: "Prices are placeholders until real ones are added.",
    whyEyebrow: "Why locals come", whyTitle: "Simple, and that is the point.",
    galEyebrow: "Gallery", galTitle: "A few glimpses.",
    visitTitle: "Visit us.", visitTamil: "சாராஸ் காபி ஹவுஸ்",
    visitWhereLabel: "Where", visitAddress: "58, T Nagar, Ramanathapuram,<br>Coimbatore 641045",
    visitWhenLabel: "When", visitHours: "Every day<br>6:15 AM to 9:30 PM",
    footCall: "Call", footWa: "WhatsApp", footIg: "Instagram",
    footCredit: "Made with care in Coimbatore.",
    langBtn: "தமிழ்",
  },
  ta: {
    brandWord: "சாராஸ்", brandSub: "காபி ஹவுஸ்",
    navMenu: "மெனு", navVisit: "வருகை",
    heroEyebrow: "T நகரின் காபி நிறுத்தம்",
    heroName1: "சாராஸ்", heroName2: "காபி ஹவுஸ்",
    heroPos: "பில்டர் காபி, பன் மாஸ்கா, பாதாம் பால். புதிதாக தயாரிக்கப்பட்டு, வேகமாக பரிமாறப்படும்.",
    btnCall: "அழைப்பு", btnWa: "வாட்ஸ்அப்", btnDir: "வழிகாட்டு",
    heroStatus: "தினமும், காலை 6:15 முதல் இரவு 9:30 வரை",
    sigEyebrow: "கையொப்ப முத்திரை", sigTitle: "நாங்கள் அறியப்படும் மூன்று விஷயங்கள்.",
    menuTitle: "மெனு.", menuSub: "சுத்தமான பட்டியல், நேர்மையான விலை. சிறப்பு உணவுக்கு கவுண்டரில் கேளுங்கள்.",
    menuNote: "உண்மையான விலைகள் சேர்க்கப்படும் வரை இடம் பிடிப்பான்கள்.",
    whyEyebrow: "ஏன் உள்ளூர்வாசிகள் வருகிறார்கள்", whyTitle: "எளிமையானது, அதுவே சாரம்.",
    galEyebrow: "கேலரி", galTitle: "சில காட்சிகள்.",
    visitTitle: "எங்களை பார்க்க வாருங்கள்.", visitTamil: "சாராஸ் காபி ஹவுஸ்",
    visitWhereLabel: "எங்கே", visitAddress: "58, T நகர், ராமநாதபுரம்,<br>கோயம்புத்தூர் 641045",
    visitWhenLabel: "எப்போது", visitHours: "தினமும்<br>காலை 6:15 முதல் இரவு 9:30 வரை",
    footCall: "அழைப்பு", footWa: "வாட்ஸ்அப்", footIg: "இன்ஸ்டாகிராம்",
    footCredit: "கோயம்புத்தூரில் அன்புடன் தயாரிக்கப்பட்டது.",
    langBtn: "English",
  },
};

let lang = "en";

function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }

function applyLang() {
  document.documentElement.lang = lang === "ta" ? "ta" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (val.includes("<br>")) el.innerHTML = val; else el.textContent = val;
  });
  const btn = document.getElementById("langBtn");
  if (btn) btn.textContent = t("langBtn");
  renderSignature();
  renderMenu();
  renderWhy();
}

/* ============================================================
   RENDER
   ============================================================ */
function renderSignature() {
  const root = document.getElementById("sigCards");
  if (!root) return;
  root.innerHTML = CONFIG.signature.map((s) => {
    const name = lang === "ta" ? s.nameTa : s.nameEn;
    const desc = lang === "ta" ? s.descTa : s.descEn;
    return `<article class="sig-card reveal"><span class="emoji">${s.emoji}</span><h3>${escapeHtml(name)}</h3><p>${escapeHtml(desc)}</p></article>`;
  }).join("");
  observeReveals();
}

function renderMenu() {
  const root = document.getElementById("menuList");
  if (!root) return;
  root.innerHTML = CONFIG.menu.map((g) => {
    const cat = lang === "ta" ? g.catTa : g.catEn;
    const rows = g.items.map((it) => {
      const name = lang === "ta" ? it.nameTa : it.nameEn;
      return `<div class="menu-row"><div class="name">${escapeHtml(name)}<span class="desc"></span></div><span class="price">${escapeHtml(it.price)}</span></div>`;
    }).join("");
    return `<div class="menu-group"><h3>${escapeHtml(cat)}</h3>${rows}</div>`;
  }).join("");
}

function renderWhy() {
  const root = document.getElementById("whyList");
  if (!root) return;
  root.innerHTML = CONFIG.why.map((w) => {
    const title = lang === "ta" ? w.titleTa : w.titleEn;
    const desc = lang === "ta" ? w.descTa : w.descEn;
    return `<li class="reveal"><span class="dot"></span><div><b>${escapeHtml(title)}</b><span>${escapeHtml(desc)}</span></div></li>`;
  }).join("");
  observeReveals();
}

function renderGallery() {
  const root = document.getElementById("galGrid");
  if (!root) return;
  root.innerHTML = Array.from({ length: CONFIG.gallerySlots }).map((_, i) =>
    `<div class="gal-slot"><span>Photo ${i + 1}</span></div>`
  ).join("");
}

function escapeHtml(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }

/* ============================================================
   WIRING
   ============================================================ */
function wireLinks() {
  const c = CONFIG.contact;
  const tel = "tel:" + c.phoneTel;
  const wa = "https://wa.me/" + c.whatsapp;
  const dir = c.directionsUrl;
  const ig = c.instagram;
  const set = (id, href) => { const el = document.getElementById(id); if (el) el.href = href; };
  set("btnCall", tel); set("bbCall", tel); set("footPhone", tel);
  set("btnWa", wa); set("bbWa", wa); set("footWa", wa);
  set("btnDir", dir); set("btnDir2", dir);
  set("footIg", ig);
}

function observeReveals() {
  const els = document.querySelectorAll(".reveal:not(.is-in)");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach((e) => io.observe(e));
}

function setupNav() {
  const nav = document.getElementById("nav");
  const onScroll = () => { if (window.scrollY > 12) nav.classList.add("is-stuck"); else nav.classList.remove("is-stuck"); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupLang() {
  const btn = document.getElementById("langBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    lang = lang === "en" ? "ta" : "en";
    applyLang();
  });
}

function init() {
  wireLinks();
  renderGallery();
  applyLang();
  setupNav();
  setupLang();
  observeReveals();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
