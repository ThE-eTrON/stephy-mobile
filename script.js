// Product catalogue — edit names, specs and prices to match your stock.
const products = [
  { name: "iPhone 16", tier: "flagship", specs: "6.1\" OLED · A18 chip · 48MP camera", price: "Ask in store", colors: ["#fbcfe8", "#a78bfa"] },
  { name: "Samsung Galaxy S25", tier: "flagship", specs: "6.2\" AMOLED · 120Hz · 50MP triple camera", price: "Ask in store", colors: ["#bfdbfe", "#6366f1"] },
  { name: "Google Pixel 9", tier: "flagship", specs: "6.3\" Actua display · Tensor G4", price: "Ask in store", colors: ["#d9f99d", "#14b8a6"] },
  { name: "OnePlus Nord 4", tier: "mid", specs: "6.74\" AMOLED · 100W charging", price: "Ask in store", colors: ["#fde68a", "#f97316"] },
  { name: "Samsung Galaxy A55", tier: "mid", specs: "6.6\" AMOLED · 5000mAh battery", price: "Ask in store", colors: ["#c7d2fe", "#0ea5e9"] },
  { name: "Redmi Note 14", tier: "mid", specs: "6.67\" AMOLED · 108MP camera", price: "Ask in store", colors: ["#fecaca", "#e11d48"] },
  { name: "Realme Narzo", tier: "budget", specs: "6.7\" display · 5000mAh · 5G", price: "Ask in store", colors: ["#a7f3d0", "#22c55e"] },
  { name: "Samsung Galaxy M15", tier: "budget", specs: "6.5\" sAMOLED · 6000mAh battery", price: "Ask in store", colors: ["#e9d5ff", "#9333ea"] },
];

const tierLabel = { flagship: "Flagship", mid: "Mid-range", budget: "Budget" };
const grid = document.getElementById("productGrid");

function render(filter = "all") {
  grid.innerHTML = "";
  products
    .filter((p) => filter === "all" || p.tier === filter)
    .forEach((p) => {
      const card = document.createElement("article");
      card.className = "card product";
      card.innerHTML = `
        <div class="product-img" style="background:linear-gradient(135deg, ${p.colors[0]}, #fff)">
          <div class="mini-phone" style="background:linear-gradient(160deg, ${p.colors[0]}, ${p.colors[1]})"></div>
        </div>
        <span class="tag">${tierLabel[p.tier]}</span>
        <h3>${p.name}</h3>
        <p class="specs">${p.specs}</p>
        <div class="row">
          <span class="price">${p.price}</span>
          <a href="#contact" class="btn btn-outline enquire">Enquire</a>
        </div>`;
      grid.appendChild(card);
    });
}

document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  render(btn.dataset.filter);
});

// Mobile menu
const navLinks = document.getElementById("navLinks");
document.getElementById("menuToggle").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Repair form (front-end only — connect to WhatsApp, email or a backend to receive bookings)
document.getElementById("repairForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  document.getElementById("formMsg").textContent =
    `Thanks ${data.get("name")}! We'll call you shortly about your ${data.get("model")}.`;
  e.target.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
render();
