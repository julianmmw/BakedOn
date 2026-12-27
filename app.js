// Edit each product's name, description, image, categories, or price here.
const PRODUCTS = [
  { id: "asian-tea-pot-hario", name: "Tetera Hario para té", description: "Prepará y serví tus infusiones con esta tetera Hario.", categories: ["Mate y Té"], price: 58000, image: "products/asian_tea_pot_hario_58000.png", tag: "" },
  { id: "balanza-wadfow", name: "Balanza digital Wadfow", description: "Pesá tus ingredientes con precisión de 1 g y hasta 5 kg.", categories: ["Cocina", "Repostería"], price: 26400, image: "products/balanza_wadfow_26400.png", tag: "" },
  { id: "cafetera-francesa", name: "Cafetera francesa", description: "Prepará un café intenso y usalo como espumador para un buen cortado.", categories: ["Café"], price: 16000, image: "products/cafetera_francesa_16000.png", tag: "FAVORITO" },
  { id: "cafetera-italiana", name: "Cafetera italiana", description: "Un clásico simple para disfrutar un espresso equilibrado.", categories: ["Café"], price: 34000, image: "products/cafetera_italiana_34000.png", tag: "" },
  { id: "frasco-vidrio", name: "Frasco de vidrio", description: "Guardá café, té o ingredientes siempre a mano.", categories: ["Cocina"], price: 11600, image: "products/frasco_vidrio_11600.png", tag: "" },
  { id: "fuente-vidrio", name: "Fuente de vidrio templado", description: "Ideal para hornear budines y llevarlos directo a la mesa.", categories: ["Repostería"], price: 16400, image: "products/fuente_vidrio_templado_16400.png", tag: "" },
  { id: "prensa-francesa-hudson", name: "Prensa francesa Hudson", description: "Disfrutá un café con cuerpo preparado con prensa francesa.", categories: ["Café"], price: 28000, image: "products/hudson_prensa_francesa_28000.png", tag: "" },
  { id: "mate-acero", name: "Mate de acero", description: "Un compañero resistente para tu ritual de todos los días.", categories: ["Mate y Té"], price: 16000, image: "products/mate_acero_16000.png", tag: "" },
  { id: "mate-discovery", name: "Mate acero Discovery", description: "Un mate resistente y cómodo para todos los días.", categories: ["Mate y Té"], price: 24000, image: "products/mate_discovery_24000.png", tag: "" },
  { id: "molde-pastelero", name: "Molde pastelero", description: "Para tartas caseras, cheesecakes, bizcochuelos y más.", categories: ["Repostería"], price: 11000, image: "products/molde_pastelero_11000.png", tag: "" },
  { id: "molinillo-cafe", name: "Molinillo de café", description: "Moler granos en el momento te asegura disfrutar un café más fresco y aromático.", categories: ["Café"], price: 18600, image: "products/molinillo_cafe_18600.png", tag: "" },
  { id: "molinillo-pimienta", name: "Molinillo de pimienta", description: "Sumá pimienta recién molida a tus platos favoritos.", categories: ["Cocina"], price: 14000, image: "products/molinillo_de_pimienta_14000.png", tag: "" },
  { id: "nespresso-aeroccino", name: "Espumador Nespresso Aeroccino", description: "Prepará espuma de leche cremosa para tus cafés favoritos.", categories: ["Café"], price: 164000, image: "products/nespresso_aeroccino_164000.png", tag: "" },
  { id: "tamizador", name: "Tamizador", description: "Para tamizar la harina y el cacao y así lograr una consistencia correcta.", categories: ["Repostería"], price: 12000, image: "products/tamizador_12000.png", tag: "ESENCIAL" },
  { id: "tazon-ceramica", name: "Tazón de cerámica", description: "Tu taza bien grande para un café con leche o un buen té.", categories: ["Café", "Mate y Té"], price: 8400, image: "products/tazon_ceramica_8400.png", tag: "" },
  { id: "tetera-vidrio", name: "Tetera de vidrio", description: "Prepará y serví tus infusiones con un toque especial.", categories: ["Mate y Té"], price: 18000, image: "products/tetera_vidrio_18000.png", tag: "" },
  { id: "bombilla-alpaca", name: "Bombilla de alpaca", description: "Una bombilla de alpaca realmente hace la diferencia en tus mates.", categories: ["Mate y Té"], price: 24200, image: "products/bombilla_alpaca_24200.png", tag: "" },
  { id: "espatula-acero", name: "Espátula de acero", description: "Llevá el control de tus preparaciones con esta espátula fuerte.", categories: ["Cocina"], price: 16800, image: "products/espatula_acero_16800.png", tag: "" },
  { id: "jarra-barista-350", name: "Jarra barista 350 ml", description: "Batir leche y hacer espuma para preparar lattes y cappuccinos.", categories: ["Café"], price: 21000, image: "products/jarra_barista_350ml_21000.png", tag: "" },
  { id: "jarra-barista-600", name: "Jarra barista 600 ml", description: "Más capacidad para espumar y preparar café con leche.", categories: ["Café"], price: 24000, image: "products/jarra_barista_600ml_24000.png", tag: "" },
  { id: "platito-bambu", name: "Platito de bambú", description: "Una base natural para acompañar tus tazas de café o matcha.", categories: ["Café"], price: 4400, image: "products/platito_bambu_4400.png", tag: "" },
  { id: "plato-vidrio-durax", name: "Platito de vidrio Café Durax", description: "El platito justo para servir un café con estilo.", categories: ["Café"], price: 4200, image: "products/plato_vidrio_cafe_durax_4200.png", tag: "" },
  { id: "sarten-hierro", name: "Sartén de hierro", description: "Retiene el calor para cocinar y servir tus platos favoritos.", categories: ["Cocina"], price: 16800, image: "products/sarten_hierro_16800.png", tag: "" },
  { id: "taza-doble-vidrio", name: "Taza de doble vidrio", description: "Diseñada para disfrutar tus bebidas calientes por más tiempo.", categories: ["Café"], price: 6400, image: "products/taza_doble_vidrio_6400.png", tag: "" },
  { id: "taza-vidrio-tango", name: "Taza de vidrio Café Tango", description: "Una taza de diseño para servir el café espresso ideal.", categories: ["Café"], price: 4800, image: "products/taza_vidrio_cafe_tango_4800.png", tag: "" },
  { id: "taza-plato-tango", name: "Taza y plato de vidrio Café Tango", description: "Un set de taza y platito de diseño para café espresso.", categories: ["Café"], price: 6800, image: "products/taza_y_plato_vidrio_cafe_tango_6800.png", tag: "" },
  { id: "termo-cebador", name: "Termo cebador de 1 litro", description: "Mantené el agua caliente a mano para preparar infusiones o cebar mate.", categories: ["Mate y Té"], price: 28200, image: "products/termo_cebador_litro_28200.png", tag: "" }
];

const COMBOS = [
  { id: "combo-01", name: "Una pausa en buena compañía", price: 34000, image: "products/tazon_ceramica_8400.png" },
  { id: "combo-02", name: "Set de café espresso Tango", price: 42000, image: "products/taza_y_plato_vidrio_cafe_tango_6800.png" },
  { id: "combo-03", name: "Para el café de todos los días", price: 32000, image: "products/taza_doble_vidrio_6400.png" },
  { id: "combo-04", name: "Todo listo para hornear", price: 44000, image: "products/fuente_vidrio_templado_16400.png" },
  { id: "combo-05", name: "Un mate resistente y seguro", price: 40000, image: "products/mate_acero_16000.png" },
  { id: "combo-06", name: "El café con leche perfecto", price: 54000, image: "products/cafetera_italiana_34000.png" },
  { id: "combo-07", name: "Prensa y jarra para filtrar, espumar y servir", price: 36000, image: "products/cafetera_francesa_16000.png" },
  { id: "combo-08", name: "Los elementos clave para tus desayunos o almuerzos", price: 28400, image: "products/sarten_hierro_16800.png" }
];

const WHATSAPP_NUMBER = "541141590433";
const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
const cart = new Map();
const CART_CATALOG = new Map([...PRODUCTS, ...COMBOS].map((item) => [item.id, item]));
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
  const categories = ["Todo", ...new Set(PRODUCTS.flatMap((product) => product.categories))];
  categoryFilters.innerHTML = categories.map((category) => `
    <button class="filter-chip${category === activeCategory ? " active" : ""}" type="button" data-category="${category}" aria-pressed="${category === activeCategory}">
      ${category}
    </button>
  `).join("");
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  const visibleProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === "Todo" || product.categories.includes(activeCategory);
    const matchesSearch = `${product.name} ${product.categories.join(" ")}`.toLocaleLowerCase("es").includes(query);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <button class="add-product" type="button" data-add="${product.id}" aria-label="Agregar ${product.name} al pedido">+</button>
      </div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p class="product-category">${product.categories.join(", ")}</p></div>
        <span class="product-price">${money.format(product.price)}</span>
      </div>
      <p class="product-description">${product.description}</p>
    </article>
  `).join("");
  document.querySelector("#empty-state").hidden = visibleProducts.length > 0;
}

function getCartItem(id) {
  const item = CART_CATALOG.get(id);
  if (!item) throw new Error(`Unknown cart item: ${id}`);
  return item;
}

function addToCart(item) {
  cart.set(item.id, (cart.get(item.id) || 0) + 1);
  updateCart();
  showToast(`${item.name} se agregó a tu pedido`);
}

function updateCart() {
  const lines = [...cart.entries()];
  const count = lines.reduce((total, [, quantity]) => total + quantity, 0);
  const subtotal = lines.reduce((total, [id, quantity]) => {
    const item = getCartItem(id);
    return total + item.price * quantity;
  }, 0);

  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#cart-count").setAttribute("aria-label", `${count} productos en el pedido`);
  document.querySelector("#cart-subtotal").textContent = money.format(subtotal);
  cartItems.innerHTML = lines.map(([id, quantity]) => {
    const item = getCartItem(id);
    return `
      <article class="cart-line">
        <img src="${item.image}" alt="">
        <div>
          <h3>${item.name}</h3>
          <p>${money.format(item.price)} c/u</p>
          <div class="quantity-control" aria-label="Cantidad de ${item.name}">
            <button type="button" data-change="${id}" data-delta="-1" aria-label="Quitar una unidad">−</button>
            <span>${quantity}</span>
            <button type="button" data-change="${id}" data-delta="1" aria-label="Agregar una unidad">+</button>
          </div>
        </div>
        <strong class="cart-line-total">${money.format(item.price * quantity)}</strong>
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
  addToCart(getCartItem(button.dataset.add));
});

document.querySelector(".gift-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-combo]");
  if (!button) return;
  addToCart(getCartItem(button.dataset.addCombo));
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
  const order = [...cart.entries()].map(([id, quantity]) => {
    const item = getCartItem(id);
    const lineTotal = item.price * quantity;
    return {
      message: `${quantity} x ${item.name} — ${money.format(lineTotal)}`,
      lineTotal
    };
  });
  const subtotal = order.reduce((total, item) => total + item.lineTotal, 0);
  const message = [
    "¡Hola, BakedOn! Quiero consultar por este pedido:",
    "",
    ...order.map((item) => item.message),
    "",
    `Subtotal estimado: ${money.format(subtotal)}`
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

renderFilters();
renderProducts();
updateCart();
