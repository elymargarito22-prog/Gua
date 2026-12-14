// Where orders are emailed. Change this to the shop's address.
const SHOP_EMAIL = "orders@example.com";

const SKY = "#87CEEB";
const LAV = "#B497D6";
const LAV_DEEP = "#5B4B8A";
const SKY_LIGHT = "#DDF3FC";
const LAV_LIGHT = "#EFE7FA";

const art = {
  tote: (a, b) => `
    <svg viewBox="0 0 200 220" aria-hidden="true">
      <path d="M65 70 C65 25, 135 25, 135 70" fill="none" stroke="${LAV_DEEP}" stroke-width="8" stroke-linecap="round"/>
      <rect x="35" y="65" width="130" height="140" rx="14" fill="#fff" stroke="${b}" stroke-width="3"/>
      <circle cx="100" cy="135" r="32" fill="${a}"/>
      <circle cx="115" cy="122" r="18" fill="${b}"/>
    </svg>`,
  sticker: (a, b, glyph) => `
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="80" fill="#fff" stroke="${a}" stroke-width="6" stroke-dasharray="10 8"/>
      <circle cx="100" cy="100" r="60" fill="${b}"/>
      <text x="100" y="122" text-anchor="middle" font-size="60" fill="#fff">${glyph}</text>
    </svg>`,
  cup: (a, b) => `
    <svg viewBox="0 0 160 170" aria-hidden="true">
      <path d="M22 30 H118 L108 145 Q106 156 95 156 H45 Q34 156 32 145 Z" fill="${a}"/>
      <path d="M116 58 Q145 58 142 86 Q139 112 110 112" fill="none" stroke="${a}" stroke-width="11"/>
      <path d="M28 74 H112" stroke="${b}" stroke-width="12"/>
      <path d="M55 10 Q62 20 55 26 M75 6 Q82 16 75 24 M95 10 Q102 20 95 26" stroke="${b}" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,
};

const products = [
  { name: "Clear Sky Tote", type: "tote", price: 28, desc: "Heavy organic canvas with a sun-and-lavender print. Fits a laptop and a loaf.", bg: SKY_LIGHT, a: SKY, b: LAV },
  { name: "Lavender Field Tote", type: "tote", price: 32, desc: "Screen-printed by a two-person studio. Inside pocket for keys.", bg: LAV_LIGHT, a: LAV, b: SKY },
  { name: "Market Day Tote", type: "tote", price: 24, desc: "Lightweight, foldable and strong enough for the farmers' market haul.", bg: SKY_LIGHT, a: LAV_DEEP, b: SKY },
  { name: "Cloud Sticker", type: "sticker", price: 4, desc: "Matte vinyl, waterproof and made to last on bottles and laptops.", bg: SKY_LIGHT, a: LAV, b: SKY, glyph: "☁" },
  { name: "Bloom Sticker", type: "sticker", price: 4, desc: "A little lavender flower for notebooks and phone cases.", bg: LAV_LIGHT, a: SKY, b: LAV, glyph: "✿" },
  { name: "Starlight Sticker Pack", type: "sticker", price: 12, desc: "Five holographic stickers that shimmer blue to purple.", bg: LAV_LIGHT, a: SKY, b: LAV_DEEP, glyph: "★" },
  { name: "Morning Sky Mug", type: "cup", price: 22, desc: "Hand-thrown stoneware with a glossy sky-blue glaze. 12 oz.", bg: SKY_LIGHT, a: SKY, b: LAV },
  { name: "Lavender Latte Cup", type: "cup", price: 24, desc: "Speckled lavender ceramic, dishwasher safe. 10 oz.", bg: LAV_LIGHT, a: LAV, b: SKY },
  { name: "Dusk Travel Tumbler", type: "cup", price: 30, desc: "Double-walled and leak-proof. Keeps drinks warm for 6 hours.", bg: SKY_LIGHT, a: LAV_DEEP, b: SKY },
];

const labels = { tote: "Tote bag", sticker: "Sticker", cup: "Cup" };
const grid = document.getElementById("product-grid");

function render(filter = "all") {
  grid.innerHTML = products
    .filter((p) => filter === "all" || p.type === filter)
    .map((p, i) => `
      <article class="card" style="animation-delay:${i * 50}ms">
        <div class="card-art" style="background:${p.bg}">${art[p.type](p.a, p.b, p.glyph)}</div>
        <div class="card-body">
          <span class="card-tag">${labels[p.type]}</span>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="card-foot">
            <span class="price">$${p.price}</span>
            <button class="add" data-name="${p.name}">Add to bag</button>
          </div>
        </div>
      </article>`)
    .join("");
}

document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", b === btn);
    });
    render(btn.dataset.filter);
  });
});

const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// ---- Bag ----
const BAG_KEY = "gua-bag";
const byName = Object.fromEntries(products.map((p) => [p.name, p]));
let bag = {};
try {
  bag = JSON.parse(localStorage.getItem(BAG_KEY)) || {};
} catch (_) {
  bag = {};
}
for (const name of Object.keys(bag)) if (!byName[name]) delete bag[name];

const bagItems = document.getElementById("bag-items");
const bagEmpty = document.getElementById("bag-empty");
const bagTotal = document.getElementById("bag-total");
const bagTotalRow = document.getElementById("bag-total-row");
const bagCount = document.getElementById("bag-count");

function saveBag() {
  try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch (_) {}
}

function bagLines() {
  return Object.entries(bag).map(([name, qty]) => ({ p: byName[name], qty }));
}

function renderBag() {
  const lines = bagLines();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((n, l) => n + l.qty * l.p.price, 0);
  bagCount.textContent = count;
  bagEmpty.hidden = lines.length > 0;
  bagTotalRow.hidden = lines.length === 0;
  bagTotal.textContent = `$${total}`;
  bagItems.innerHTML = lines.map(({ p, qty }) => `
    <li class="bag-item">
      <div class="bag-thumb" style="background:${p.bg}">${art[p.type](p.a, p.b, p.glyph)}</div>
      <div>
        <strong>${p.name}</strong>
        <small>$${p.price} each</small>
        <div class="qty">
          <button type="button" data-act="dec" data-name="${p.name}" aria-label="One fewer ${p.name}">−</button>
          <span>${qty}</span>
          <button type="button" data-act="inc" data-name="${p.name}" aria-label="One more ${p.name}">+</button>
          <button type="button" class="remove" data-act="remove" data-name="${p.name}">Remove</button>
        </div>
      </div>
      <span class="line-price">$${qty * p.price}</span>
    </li>`).join("");
  document.getElementById("order-items").value = lines.map((l) => `${l.qty} x ${l.p.name} ($${l.p.price})`).join("; ");
  document.getElementById("order-subtotal").value = `$${total}`;
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add");
  if (!btn) return;
  const name = btn.dataset.name;
  bag[name] = (bag[name] || 0) + 1;
  saveBag();
  renderBag();
  bagCount.classList.remove("bump");
  void bagCount.offsetWidth;
  bagCount.classList.add("bump");
  showToast(`${name} added to your bag ✿`);
});

bagItems.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const name = btn.dataset.name;
  if (btn.dataset.act === "inc") bag[name] += 1;
  if (btn.dataset.act === "dec") bag[name] -= 1;
  if (btn.dataset.act === "remove" || bag[name] <= 0) delete bag[name];
  saveBag();
  renderBag();
});

// ---- Customer details form ----
const orderForm = document.getElementById("order-form");
const addressFields = document.getElementById("address-fields");
const orderError = document.getElementById("order-error");

orderForm.querySelectorAll('input[name="delivery"]').forEach((r) =>
  r.addEventListener("change", () => {
    const ship = orderForm.delivery.value === "Shipping";
    addressFields.hidden = !ship;
    addressFields.querySelectorAll("input[required], input[data-required]").forEach((i) => {
      i.dataset.required = "1";
      i.required = ship;
    });
  })
);

orderForm.querySelector('button[type="submit"]').addEventListener("click", (e) => {
  orderError.textContent = "";
  if (Object.keys(bag).length === 0) {
    e.preventDefault();
    orderError.textContent = "Your bag is empty. Add something from the collection first.";
  }
});

document.querySelectorAll(".shop-email").forEach((a) => {
  a.href = `mailto:${SHOP_EMAIL}`;
  a.textContent = SHOP_EMAIL;
});

function orderText(data) {
  const lines = bagLines();
  const total = lines.reduce((n, l) => n + l.qty * l.p.price, 0);
  const get = (k) => (data.get(k) || "").toString().trim();
  const out = [
    "Hello Gua! I'd like to place this order:",
    "",
    ...lines.map((l) => `- ${l.qty} x ${l.p.name} ($${l.p.price} each) = $${l.qty * l.p.price}`),
    `Subtotal: $${total}`,
    "",
    `Name: ${get("first-name")} ${get("last-name")}`,
    `Email: ${get("email")}`,
  ];
  if (get("phone")) out.push(`Phone: ${get("phone")}`);
  out.push(`Delivery: ${get("delivery")}`);
  if (get("delivery") === "Shipping") {
    out.push(
      "Address:",
      `  ${get("address-1")}${get("address-2") ? ", " + get("address-2") : ""}`,
      `  ${get("city")}, ${get("state")} ${get("postal-code")}`,
      `  ${get("country")}`
    );
  }
  if (get("notes")) out.push("", `Notes: ${get("notes")}`);
  if (get("newsletter")) out.push("", "Please email me when new pieces arrive.");
  return out.join("\n");
}

const orderSent = document.getElementById("order-sent");
const orderCopy = document.getElementById("order-copy");

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (Object.keys(bag).length === 0) return;
  renderBag();
  const data = new FormData(orderForm);
  const body = orderText(data);
  const name = `${data.get("first-name")} ${data.get("last-name")}`.trim();
  const subject = `New order from ${name}`;

  // Keep a copy in Netlify Forms (works once the site is on Netlify).
  fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(data).toString(),
  }).catch(() => {});

  window.location.href =
    `mailto:${SHOP_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  orderCopy.value = `To: ${SHOP_EMAIL}\nSubject: ${subject}\n\n${body}`;
  orderForm.hidden = true;
  orderSent.hidden = false;
  orderSent.scrollIntoView({ behavior: "smooth", block: "center" });
  bag = {};
  saveBag();
  renderBag();
});

document.getElementById("copy-order").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(orderCopy.value);
  } catch (_) {
    orderCopy.select();
    document.execCommand("copy");
  }
  showToast("Order copied ✿");
});

document.getElementById("new-order").addEventListener("click", () => {
  orderForm.reset();
  addressFields.hidden = false;
  addressFields.querySelectorAll("input[data-required]").forEach((i) => (i.required = true));
  orderSent.hidden = true;
  orderForm.hidden = false;
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("year").textContent = new Date().getFullYear();
render();
renderBag();
