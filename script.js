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
grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add");
  if (!btn) return;
  toast.textContent = `${btn.dataset.name} added to your bag ✿`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
});

document.getElementById("year").textContent = new Date().getFullYear();
render();
