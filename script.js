/* ===== DATOS EDITABLES (valores de ejemplo) ===== */
const CONFIG = {
  name: "Soda Casa Tica",
  slogan: "Sabor casero, de la cocina a su mesa",
  url: "https://www.example.com",
  phone: "50688888888",
  phoneLabel: "8888-8888",
  email: "hola@sodacasatica.example",
  address: "Avenida Central, San José, Costa Rica",
  mapQuery: "Avenida Central, San José, Costa Rica",
  deliveryFee: 1500,
  deliveryNote: "Entrega en un radio de 3 km",
  heroImg: "img/hero.jpg",
  aboutImg: "img/nosotros.jpg",
  about: [
    "Abrimos en 1998 con una cocina pequeña, una olla grande y la receta de arroz de doña Marta.",
    "Hoy seguimos cocinando igual: frijoles al fuego lento, tortillas palmeadas a mano y frescos de fruta de temporada."
  ],
  stats: [["1998", "año de apertura"], ["3", "generaciones en cocina"], ["100%", "fruta natural en frescos"]],
  hours: [
    { days: [1, 2, 3, 4, 5], label: "Lunes a viernes", open: "06:30", close: "18:00" },
    { days: [6], label: "Sábados", open: "07:00", close: "15:00" },
    { days: [0], label: "Domingos", open: "07:00", close: "13:00" }
  ],
  social: { Instagram: "https://instagram.com/", Facebook: "https://facebook.com/", TikTok: "https://tiktok.com/" }
};

const CATEGORIES = [["todos", "Todos"], ["desayunos", "Desayunos"], ["casados", "Casados"], ["almuerzos", "Almuerzos"], ["bebidas", "Bebidas"], ["extras", "Extras"]];

const PRODUCTS = [
  { id: "gallo", cat: "desayunos", name: "Gallo pinto tradicional", desc: "Con huevo al gusto, natilla y plátano maduro.", price: 3500, img: "img/gallo-pinto.jpg", emoji: "🍳" },
  { id: "tortilla", cat: "desayunos", name: "Tortillas palmeadas con queso", desc: "Tres tortillas de maíz con queso Turrialba.", price: 2800, img: "img/tortillas.jpg", emoji: "🫓" },
  { id: "combo-des", cat: "desayunos", name: "Combo desayuno", desc: "Gallo pinto, huevo y café chorreado.", price: 4200, img: "img/combo-desayuno.jpg", emoji: "☕", promo: "Ahorre ₡400" },
  { id: "casado-pollo", cat: "casados", name: "Casado con pollo", desc: "Arroz, frijoles, ensalada, picadillo, plátano y pollo a la plancha.", price: 4200, img: "img/casado-pollo.jpg", emoji: "🍛" },
  { id: "casado-carne", cat: "casados", name: "Casado con carne en salsa", desc: "Carne desmenuzada en salsa criolla con todo el acompañamiento.", price: 4500, img: "img/casado-carne.jpg", emoji: "🍛" },
  { id: "casado-pescado", cat: "casados", name: "Casado con pescado frito", desc: "Filete de tilapia dorado, limón y el acompañamiento de la casa.", price: 4800, img: "img/casado-pescado.jpg", emoji: "🐟" },
  { id: "casado-veg", cat: "casados", name: "Casado vegetariano", desc: "Huevo, queso frito, aguacate y verduras salteadas.", price: 3900, img: "img/casado-vegetariano.jpg", emoji: "🥑" },
  { id: "olla", cat: "almuerzos", name: "Olla de carne", desc: "Res, yuca, ñampí, chayote, plátano y maíz tierno.", price: 4800, img: "img/olla-carne.jpg", emoji: "🍲" },
  { id: "arroz-pollo", cat: "almuerzos", name: "Arroz con pollo", desc: "Arroz amarillo con verduras, pollo y chile dulce.", price: 3800, img: "img/arroz-pollo.jpg", emoji: "🍗" },
  { id: "sopa-negra", cat: "almuerzos", name: "Sopa negra", desc: "Frijoles negros con huevo poché, cilantro y tortilla.", price: 3200, img: "img/sopa-negra.jpg", emoji: "🥣" },
  { id: "combo-fam", cat: "almuerzos", name: "Combo familiar (4 casados)", desc: "Cuatro casados a elegir y un fresco de litro.", price: 16000, img: "img/combo-familiar.jpg", emoji: "👨‍👩‍👧‍👦", promo: "Fresco de litro gratis" },
  { id: "fresco", cat: "bebidas", name: "Fresco natural", desc: "Cas, mora o tamarindo, según la temporada.", price: 1200, img: "img/fresco.jpg", emoji: "🥤" },
  { id: "cafe", cat: "bebidas", name: "Café chorreado", desc: "Café de altura colado en chorreador de tela.", price: 1100, img: "img/cafe.jpg", emoji: "☕" },
  { id: "batido", cat: "bebidas", name: "Batido en leche", desc: "Fresa, banano o papaya, a elegir.", price: 2000, img: "img/batido.jpg", emoji: "🥛" },
  { id: "maduro", cat: "extras", name: "Plátano maduro frito", desc: "Porción de cuatro rodajas caramelizadas.", price: 1000, img: "img/maduro.jpg", emoji: "🍌" },
  { id: "natilla", cat: "extras", name: "Natilla y queso fresco", desc: "Para acompañar tortillas o gallo pinto.", price: 900, img: "img/natilla.jpg", emoji: "🧀" }
];

const DAILY = { id: "olla", note: "Incluye tortilla y fresco natural. Hasta agotar existencias." };

/* ===== LÓGICA ===== */
const $ = (s, r = document) => r.querySelector(s);
const money = n => new Intl.NumberFormat("es-CR", { style: "currency", currency: "CRC", maximumFractionDigits: 0 }).format(n);
const byId = id => PRODUCTS.find(p => p.id === id);
const waUrl = text => `https://wa.me/${CONFIG.phone}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const KEY = "soda-casa-tica:cart";
const fmtTime = t => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "a. m." : "p. m."}`; };

const media = (src, emoji, alt) => `<div class="media" data-e="${emoji}"><img src="${src}" alt="${alt}" loading="lazy" width="640" height="480"></div>`;

const card = p => `<article class="card">${media(p.img, p.emoji, p.name)}
  <div class="card-body"><h3>${p.name}</h3><p>${p.desc}</p>
  <div class="card-foot"><strong>${money(p.price)}</strong><button class="btn btn-sm" data-add="${p.id}" aria-label="Agregar ${p.name} al pedido">Agregar</button></div></div></article>`;

let cart = {};
try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { cart = {}; }
Object.keys(cart).forEach(id => { if (!byId(id) || !(cart[id] > 0)) delete cart[id]; });
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* sin almacenamiento */ } };

function change(id, d) {
  const q = (cart[id] || 0) + d;
  q > 0 ? cart[id] = q : delete cart[id];
  persist(); renderCart();
}

const form = $("#order");
const mode = () => form.elements.mode.value;
const totals = () => {
  const sub = Object.entries(cart).reduce((s, [id, q]) => s + byId(id).price * q, 0);
  const fee = sub && mode() === "entrega" ? CONFIG.deliveryFee : 0;
  return { sub, fee, total: sub + fee };
};

function renderCart() {
  const entries = Object.entries(cart);
  const qty = entries.reduce((s, [, q]) => s + q, 0);
  const t = totals();
  $("#count").textContent = qty;
  $("#empty").hidden = qty > 0;
  $("#send").disabled = qty === 0;
  $("#lines").innerHTML = entries.map(([id, q]) => {
    const p = byId(id);
    return `<li><div><strong>${p.name}</strong><small>${money(p.price)} c/u</small></div>
      <div class="qty" role="group" aria-label="Cantidad de ${p.name}"><button data-dec="${id}" aria-label="Quitar uno">−</button><output>${q}</output><button data-inc="${id}" aria-label="Agregar uno">+</button></div>
      <span class="sub">${money(p.price * q)}</span></li>`;
  }).join("");
  $("#totals").innerHTML = `<div><dt>Subtotal</dt><dd>${money(t.sub)}</dd></div>` +
    (mode() === "entrega" ? `<div><dt>Envío <small>${CONFIG.deliveryNote}</small></dt><dd>${money(t.fee)}</dd></div>` : "") +
    `<div class="grand"><dt>Total</dt><dd>${money(t.total)}</dd></div>`;
  const bar = $("#cartbar");
  bar.hidden = qty === 0;
  bar.innerHTML = `<span>${qty} ${qty === 1 ? "producto" : "productos"}</span><strong>Ver pedido · ${money(t.sub)}</strong>`;
}

function toggleCart(open) {
  $("#drawer").inert = !open;
  $("#drawer").classList.toggle("open", open);
  $("#overlay").hidden = !open;
  document.body.classList.toggle("locked", open);
  if (open) $("#closeCart").focus(); else $("#cartBtn").focus();
}

function buildMessage(data) {
  const t = totals();
  const lines = Object.entries(cart).map(([id, q]) => `• ${q} × ${byId(id).name} — ${money(byId(id).price * q)}`);
  return [
    `*Nuevo pedido · ${CONFIG.name}*`,
    `Cliente: ${data.get("name").trim()}`,
    mode() === "entrega" ? `Entrega en: ${data.get("addr").trim()}` : "Modalidad: Recoger en la soda",
    "", ...lines, "",
    `Subtotal: ${money(t.sub)}`,
    t.fee ? `Envío: ${money(t.fee)}` : "",
    `*Total: ${money(t.total)}*`,
    data.get("notes").trim() ? `\nNotas: ${data.get("notes").trim()}` : ""
  ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
}

function renderStatic() {
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = CONFIG[e.dataset.t]);
  $("#year").textContent = new Date().getFullYear();
  $("#heroImg").innerHTML = media(CONFIG.heroImg, "🍛", "Casado costarricense servido en la mesa");
  $("#aboutImg").innerHTML = media(CONFIG.aboutImg, "👩‍🍳", "Cocina de la soda");
  $("#aboutText").innerHTML = CONFIG.about.map(t => `<p>${t}</p>`).join("");
  $("#stats").innerHTML = CONFIG.stats.map(([n, l]) => `<li><strong>${n}</strong>${l}</li>`).join("");
  $("#hours").innerHTML = CONFIG.hours.map(h => `<div data-days="${h.days}"><dt>${h.label}</dt><dd>${fmtTime(h.open)} a ${fmtTime(h.close)}</dd></div>`).join("");
  $("#address").textContent = CONFIG.address;
  $("#dirLink").href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONFIG.mapQuery)}`;
  $("#map").src = `https://www.google.com/maps?q=${encodeURIComponent(CONFIG.mapQuery)}&output=embed`;
  $("#waFloat").href = $("#waContact").href = waUrl(`Hola, quisiera consultar en ${CONFIG.name}.`);
  $("#tel").textContent = CONFIG.phoneLabel; $("#tel").href = `tel:+${CONFIG.phone}`;
  $("#mail").textContent = CONFIG.email; $("#mail").href = `mailto:${CONFIG.email}`;
  $("#social").innerHTML = Object.entries(CONFIG.social).map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join("");

  const d = byId(DAILY.id);
  $("#daily").innerHTML = `${media(d.img, d.emoji, d.name)}<div class="daily-body"><span class="tag">Platillo del día</span><h3>${d.name}</h3><p>${d.desc}</p><p class="note">${DAILY.note}</p>
    <div class="card-foot"><strong>${money(d.price)}</strong><button class="btn" data-add="${d.id}">Agregar al pedido</button></div></div>`;
  $("#promos").innerHTML = PRODUCTS.filter(p => p.promo).map(p => `<article class="promo"><span class="tag tag-y">${p.promo}</span><div><h3>${p.name}</h3><p>${p.desc}</p></div>
    <div class="card-foot"><strong>${money(p.price)}</strong><button class="btn btn-sm" data-add="${p.id}" aria-label="Agregar ${p.name} al pedido">Agregar</button></div></article>`).join("");

  const ld = { "@context": "https://schema.org", "@type": "Restaurant", name: CONFIG.name, url: CONFIG.url, telephone: "+" + CONFIG.phone, servesCuisine: "Costarricense", priceRange: "₡₡",
    address: { "@type": "PostalAddress", streetAddress: CONFIG.address, addressCountry: "CR" },
    openingHoursSpecification: CONFIG.hours.map(h => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days.map(i => ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][i]), opens: h.open, closes: h.close })) };
  const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.append(s);
}

function renderStatus() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Costa_Rica" }));
  const mins = now.getHours() * 60 + now.getMinutes();
  const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const h = CONFIG.hours.find(x => x.days.includes(now.getDay()));
  const open = h && mins >= toMin(h.open) && mins < toMin(h.close);
  const el = $("#status");
  el.classList.toggle("is-open", !!open);
  el.textContent = open ? `Abierto ahora, hasta las ${fmtTime(h.close)}` : "Cerrado ahora. Puede dejar su pedido listo por WhatsApp";
  document.querySelectorAll("#hours div").forEach(r => r.classList.toggle("today", r.dataset.days.split(",").includes(String(now.getDay()))));
}

function renderMenu(cat = "todos") {
  $("#chips").innerHTML = CATEGORIES.map(([k, l]) => `<button class="chip" data-cat="${k}" aria-pressed="${k === cat}">${l}</button>`).join("");
  $("#grid").innerHTML = PRODUCTS.filter(p => cat === "todos" || p.cat === cat).map(card).join("");
}

document.addEventListener("error", e => { if (e.target.tagName === "IMG") e.target.hidden = true; }, true);

document.addEventListener("click", e => {
  const el = e.target.closest("button");
  if (!el) return;
  if (el.dataset.add) { change(el.dataset.add, 1); el.classList.add("added"); setTimeout(() => el.classList.remove("added"), 600); }
  else if (el.dataset.inc) change(el.dataset.inc, 1);
  else if (el.dataset.dec) change(el.dataset.dec, -1);
  else if (el.dataset.cat) renderMenu(el.dataset.cat);
});

$("#cartBtn").onclick = $("#cartbar").onclick = () => toggleCart(true);
$("#closeCart").onclick = $("#overlay").onclick = () => toggleCart(false);
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#drawer").classList.contains("open")) toggleCart(false); });

$("#burger").onclick = e => {
  const open = document.body.classList.toggle("nav-open");
  e.currentTarget.setAttribute("aria-expanded", open);
};
$("#nav").addEventListener("click", () => { document.body.classList.remove("nav-open"); $("#burger").setAttribute("aria-expanded", false); });

form.addEventListener("change", e => {
  if (e.target.name === "mode") {
    const delivery = mode() === "entrega";
    $("#addrField").hidden = !delivery;
    form.elements.addr.required = delivery;
    renderCart();
  }
});

form.addEventListener("submit", e => {
  e.preventDefault();
  if (!Object.keys(cart).length || !form.reportValidity()) return;
  window.open(waUrl(buildMessage(new FormData(form))), "_blank", "noopener");
});

renderStatic(); renderStatus(); renderMenu(); renderCart();
setInterval(renderStatus, 60000);
