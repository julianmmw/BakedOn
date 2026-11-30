// Edit this catalog to replace the example products, images, categories, or prices.
const PRODUCTS = [
  { id: "prensa", name: "Prensa francesa", category: "Café", price: 28900, image: "https://images.unsplash.com/photo-1517256673644-36ad11246d21?auto=format&fit=crop&w=700&q=80", tag: "FAVORITO" },
  { id: "molinillo", name: "Molinillo manual", category: "Café", price: 34500, image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=700&q=80", tag: "PARA EL RITUAL" },
  { id: "jarra", name: "Jarra para latte", category: "Café", price: 19800, image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=700&q=80", tag: "NUEVO" },
  { id: "balanza", name: "Balanza de cocina", category: "Cocina", price: 22400, image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80", tag: "" },
  { id: "batidor", name: "Batidor globo", category: "Repostería", price: 8900, image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=700&q=80", tag: "ESENCIAL" },
  { id: "molde", name: "Molde para budín", category: "Repostería", price: 15900, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80", tag: "" },
  { id: "tabla", name: "Tabla de madera", category: "Cocina", price: 26700, image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80", tag: "HECHO PARA DURAR" },
  { id: "espumadera", name: "Set de espátulas", category: "Repostería", price: 13200, image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80", tag: "" }
];

const WHATSAPP_NUMBER = "541141590433";
const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
const cart = new Map();
let activeCategory = "Todo";
let toastTimer;

const productGrid = document.querySelector("#product-grid");
const categoryFilters = document.querySelector("#category-filters");
const searchInput = document.querySelector("#product-search");
const cartDrawer = document.querySelector("#cart-drawer");
const backdrop = document.querySelector("#drawer-backdrop");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const drawerFooter = document.querySelector("#drawer-footer");

function renderFilters() {
  const categories = ["Todo", ...new Set(PRODUCTS.map((product) => product.category))];
  categoryFilters.innerHTML = categories.map((category) => `
    <button class="filter-chip${category === activeCategory ? " active" : ""}" type="button" data-category="${category}" aria-pressed="${category === activeCategory}">
      ${category}
    </button>
  `).join("");
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  const visibleProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === "Todo" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category}`.toLocaleLowerCase("es").includes(query);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <button class="add-product" type="button" data-add="${product.id}" aria-label="Agregar ${product.name} al pedido">+</button>
      </div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p class="product-category">${product.category}</p></div>
        <span class="product-price">${money.format(product.price)}</span>
      </div>
    </article>
  `).join("");
  document.querySelector("#empty-state").hidden = visibleProducts.length > 0;
}

function updateCart() {
  const lines = [...cart.entries()];
  const count = lines.reduce((total, [, quantity]) => total + quantity, 0);
  const subtotal = lines.reduce((total, [id, quantity]) => {
    const product = PRODUCTS.find((item) => item.id === id);
    return total + product.price * quantity;
  }, 0);

  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#cart-count").setAttribute("aria-label", `${count} productos en el pedido`);
  document.querySelector("#cart-subtotal").textContent = money.format(subtotal);
  cartItems.innerHTML = lines.map(([id, quantity]) => {
    const product = PRODUCTS.find((item) => item.id === id);
    return `
      <article class="cart-line">
        <img src="${product.image}" alt="">
        <div>
          <h3>${product.name}</h3>
          <p>${money.format(product.price)} c/u</p>
          <div class="quantity-control" aria-label="Cantidad de ${product.name}">
            <button type="button" data-change="${id}" data-delta="-1" aria-label="Quitar una unidad">−</button>
            <span>${quantity}</span>
            <button type="button" data-change="${id}" data-delta="1" aria-label="Agregar una unidad">+</button>
          </div>
        </div>
        <strong class="cart-line-total">${money.format(product.price * quantity)}</strong>
      </article>
    `;
  }).join("");

  cartEmpty.hidden = count > 0;
  drawerFooter.hidden = count === 0;
}

function setCartOpen(isOpen) {
  cartDrawer.classList.toggle("open", isOpen);
  cartDrawer.setAttribute("aria-hidden", String(!isOpen));
  backdrop.hidden = !isOpen;
  document.body.classList.toggle("drawer-open", isOpen);
  if (isOpen) document.querySelector("#close-cart").focus();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2200);
}

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderProducts();
});

document.querySelectorAll("[data-category-link]").forEach((link) => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.categoryLink;
    renderFilters();
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = PRODUCTS.find((item) => item.id === button.dataset.add);
  cart.set(product.id, (cart.get(product.id) || 0) + 1);
  updateCart();
  showToast(`${product.name} se agregó a tu pedido`);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-change]");
  if (!button) return;
  const id = button.dataset.change;
  const quantity = (cart.get(id) || 0) + Number(button.dataset.delta);
  if (quantity > 0) cart.set(id, quantity);
  else cart.delete(id);
  updateCart();
});

document.querySelector("#open-cart").addEventListener("click", () => setCartOpen(true));
document.querySelector("#close-cart").addEventListener("click", () => setCartOpen(false));
document.querySelector("#keep-shopping").addEventListener("click", () => setCartOpen(false));
backdrop.addEventListener("click", () => setCartOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) setCartOpen(false);
});

document.querySelector("#send-order").addEventListener("click", () => {
  if (cart.size === 0) return;
  const orderLines = [...cart.entries()].map(([id, quantity]) => {
    const product = PRODUCTS.find((item) => item.id === id);
    return `• ${product.name} x${quantity} — ${money.format(product.price * quantity)}`;
  });
  const subtotal = [...cart.entries()].reduce((total, [id, quantity]) => {
    return total + PRODUCTS.find((item) => item.id === id).price * quantity;
  }, 0);
  const message = [
    "¡Hola, BakedOn! Quiero consultar por este pedido:",
    "",
    ...orderLines,
    "",
    `Subtotal estimado: ${money.format(subtotal)}`,
    "",
    "¿Me confirman disponibilidad y opciones de entrega? Entiendo que el pago se coordina por este medio."
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

renderFilters();
renderProducts();
updateCart();
