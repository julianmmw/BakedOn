// Edit each product's name, description, image, category, or price here.
const PRODUCTS = [
  { id: "cafetera-francesa", name: "Cafetera francesa", description: "Prepará un café intenso y aromático para compartir.", category: "Café", price: 16000, image: "products/cafetera_francesa_16000.png", tag: "FAVORITO" },
  { id: "cafetera-italiana", name: "Cafetera italiana", description: "Un clásico simple para disfrutar espresso en casa.", category: "Café", price: 34000, image: "products/cafetera_italiana_34000.png", tag: "" },
  { id: "frasco-vidrio", name: "Frasco de vidrio", description: "Guardá café, té o ingredientes siempre a mano.", category: "Cocina", price: 11600, image: "products/frasco_vidrio_11600.png", tag: "" },
  { id: "fuente-vidrio", name: "Fuente de vidrio templado", description: "Ideal para hornear, servir y llevar a la mesa.", category: "Repostería", price: 16400, image: "products/fuente_vidrio_templado_16400.png", tag: "" },
  { id: "mate-acero", name: "Mate de acero", description: "Un compañero resistente para tu ritual de todos los días.", category: "Mate y Té", price: 16000, image: "products/mate_acero_16000.png", tag: "" },
  { id: "molde-pastelero", name: "Molde pastelero", description: "Para tortas caseras, budines y nuevas recetas.", category: "Repostería", price: 11000, image: "products/molde_pastelero_11000.png", tag: "" },
  { id: "molinillo-pimienta", name: "Molinillo de pimienta", description: "Sumá pimienta recién molida a tus platos favoritos.", category: "Cocina", price: 14000, image: "products/molinillo_de_pimienta_14000.png", tag: "" },
  { id: "tamizador", name: "Tamizador", description: "Aireá la harina para lograr masas más livianas.", category: "Repostería", price: 12000, image: "products/tamizador_12000.png", tag: "ESENCIAL" },
  { id: "tazon-ceramica", name: "Tazón de cerámica", description: "Tu taza favorita para un café o té sin apuro.", category: "Café", price: 8400, image: "products/tazon_ceramica_8400.png", tag: "" },
  { id: "tetera-vidrio", name: "Tetera de vidrio", description: "Prepará y serví tus infusiones con un toque especial.", category: "Mate y Té", price: 18000, image: "products/tetera_vidrio_18000.png", tag: "" }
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
      <p class="product-description">${product.description}</p>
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
