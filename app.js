const FALLBACK_IMAGE = "assets/placeholder-boot.png";

const els = {};
let activeGallery = {
  productId: null,
  index: 0
};

const quickReplyQuestions = [
  "¿Tienen tienda física?",
  "¿Dónde están ubicados?",
  "¿Cuánto demora mi pedido?",
  "¿Cómo consulto mi talla?",
  "¿El precio es fijo?",
  "¿Cómo compro?",
  "¿Tienen stock inmediato?",
  "Busco otro modelo CAT",
  "Quiero hablar con un asesor"
];

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  populateFilters();
  renderProducts();
  bindEvents();
  renderQuickReplies();
});

function cacheElements() {
  els.productGrid = document.querySelector("#productGrid");
  els.productCount = document.querySelector("#productCount");
  els.emptyState = document.querySelector("#emptyState");
  els.searchInput = document.querySelector("#searchInput");
  els.modelFilter = document.querySelector("#modelFilter");
  els.priceFilter = document.querySelector("#priceFilter");
  els.sizeFilter = document.querySelector("#sizeFilter");
  els.resetFilters = document.querySelector("#resetFilters");
  els.navToggle = document.querySelector(".nav-toggle");
  els.mainNav = document.querySelector("#main-nav");
  els.chatbotToggle = document.querySelector("#chatbotToggle");
  els.chatbotPanel = document.querySelector("#chatbotPanel");
  els.chatbotClose = document.querySelector("#chatbotClose");
  els.chatbotMessages = document.querySelector("#chatbotMessages");
  els.quickReplies = document.querySelector("#quickReplies");
  els.chatbotForm = document.querySelector("#chatbotForm");
  els.chatbotInput = document.querySelector("#chatbotInput");
  els.galleryModal = document.querySelector("#galleryModal");
  els.galleryImage = document.querySelector("#galleryImage");
  els.galleryTitle = document.querySelector("#galleryTitle");
  els.galleryMeta = document.querySelector("#galleryMeta");
  els.galleryThumbs = document.querySelector("#galleryThumbs");
  els.galleryWhatsapp = document.querySelector("#galleryWhatsapp");
}

function populateFilters() {
  const models = [...new Set(window.CUERO_NOBLE_PRODUCTS.map((product) => product.model))].sort();
  const sizes = [...new Set(window.CUERO_NOBLE_PRODUCTS.flatMap((product) => product.sizes))].sort(sortSizes);

  models.forEach((model) => {
    els.modelFilter.insertAdjacentHTML("beforeend", `<option value="${escapeHTML(model)}">${escapeHTML(model)}</option>`);
  });

  sizes.forEach((size) => {
    els.sizeFilter.insertAdjacentHTML("beforeend", `<option value="${escapeHTML(size)}">${escapeHTML(size)}</option>`);
  });
}

function bindEvents() {
  [els.searchInput, els.modelFilter, els.priceFilter, els.sizeFilter].forEach((control) => {
    control.addEventListener("input", renderProducts);
    control.addEventListener("change", renderProducts);
  });

  els.resetFilters.addEventListener("click", () => {
    els.searchInput.value = "";
    els.modelFilter.value = "all";
    els.priceFilter.value = "all";
    els.sizeFilter.value = "all";
    renderProducts();
  });

  els.productGrid.addEventListener("click", handleCatalogClick);

  els.navToggle.addEventListener("click", () => {
    const expanded = els.navToggle.getAttribute("aria-expanded") === "true";
    els.navToggle.setAttribute("aria-expanded", String(!expanded));
    els.mainNav.classList.toggle("is-open", !expanded);
  });

  els.mainNav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      els.mainNav.classList.remove("is-open");
      els.navToggle.setAttribute("aria-expanded", "false");
    }
  });

  els.chatbotToggle.addEventListener("click", openChatbot);
  els.chatbotClose.addEventListener("click", closeChatbot);

  els.chatbotForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = els.chatbotInput.value.trim();

    if (!question) {
      return;
    }

    addChatMessage(question, "user");
    addBotResponse(question);
    els.chatbotInput.value = "";
  });

  els.galleryModal.addEventListener("click", handleGalleryModalClick);

  document.addEventListener("keydown", (event) => {
    if (els.galleryModal.hidden) {
      return;
    }

    if (event.key === "Escape") {
      closeGallery();
    }

    if (event.key === "ArrowLeft") {
      moveGallery(-1);
    }

    if (event.key === "ArrowRight") {
      moveGallery(1);
    }
  });
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  els.productGrid.innerHTML = filteredProducts.map(createProductCard).join("");
  els.emptyState.hidden = filteredProducts.length > 0;
  els.productCount.textContent = `${filteredProducts.length} ${filteredProducts.length === 1 ? "modelo encontrado" : "modelos encontrados"}`;
}

function getFilteredProducts() {
  const query = normalizeText(els.searchInput.value);
  const selectedModel = els.modelFilter.value;
  const selectedPrice = els.priceFilter.value;
  const selectedSize = els.sizeFilter.value;

  return window.CUERO_NOBLE_PRODUCTS.filter((product) => {
    const searchable = normalizeText(`${product.name} ${product.model} ${product.material} ${product.color || ""} ${product.code}`);
    const matchesSearch = !query || searchable.includes(query);
    const matchesModel = selectedModel === "all" || product.model === selectedModel;
    const matchesPrice =
      selectedPrice === "all" ||
      (selectedPrice === "confirmed" && product.listPrice !== null) ||
      (selectedPrice === "pending" && product.listPrice === null);
    const matchesSize = selectedSize === "all" || product.sizes.includes(selectedSize);

    return matchesSearch && matchesModel && matchesPrice && matchesSize;
  });
}

function createProductCard(product) {
  const hasConfirmedPrice = product.listPrice !== null;
  const discountPrice = window.calculateDiscountPrice(product.listPrice);
  const listPrice = hasConfirmedPrice ? formatCurrency(product.listPrice) : null;
  const cueroPrice = hasConfirmedPrice ? formatCurrency(discountPrice) : "Consultar disponibilidad";
  const savings = hasConfirmedPrice ? formatCurrency(product.listPrice - discountPrice) : null;
  const sizes = product.sizes.length ? product.sizes.join(", ") : "Consultar tallas disponibles";
  const images = getProductImages(product);
  const badgeText = hasConfirmedPrice ? "OFERTA -35%" : "Disponibilidad";
  const priceClass = hasConfirmedPrice ? "price-box" : "price-box is-pending";
  const variantText = product.color ? `Variante: ${product.color}` : "Disponibilidad por WhatsApp";
  const colorSpec = product.color ? `<div><dt>Variante</dt><dd>${escapeHTML(product.color)}</dd></div>` : "";
  const priceContent = hasConfirmedPrice
    ? `
      <p>Precio lista <span>${escapeHTML(listPrice)}</span></p>
      <strong>Oferta Cuero Noble: ${escapeHTML(cueroPrice)}</strong>
      <small>Ahorro referencial: ${escapeHTML(savings)}</small>
    `
    : `
      <p>Precio y tallas</p>
      <strong>Consultar por WhatsApp</strong>
      <small>Te confirmamos disponibilidad antes de coordinar.</small>
    `;
  const details = product.details.map((detail) => `<li>${escapeHTML(detail)}</li>`).join("");
  const thumbnails = images
    .map((image, index) => {
      const selected = index === 0 ? "is-active" : "";
      return `
        <button class="thumb ${selected}" type="button" data-product-id="${escapeHTML(product.id)}" data-image="${escapeHTML(image)}" aria-label="Ver foto ${index + 1} de ${escapeHTML(product.name)}">
          <img src="${escapeHTML(image)}" alt="" loading="lazy" onerror="this.src='${getFallbackImage(product)}'" />
        </button>
      `;
    })
    .join("");

  return `
    <article class="product-card" data-product-card="${escapeHTML(product.id)}">
      <div class="product-badge">${escapeHTML(badgeText)}</div>
      <button class="product-media" type="button" data-gallery-open="${escapeHTML(product.id)}" data-gallery-index="0" aria-label="Abrir fotos de ${escapeHTML(product.name)}">
        <img
          class="product-image"
          data-main-image="${escapeHTML(product.id)}"
          src="${escapeHTML(images[0])}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
          onerror="this.onerror=null; this.src='${getFallbackImage(product)}'; this.classList.add('image-fallback');"
        />
        <span class="photo-pill">Ver fotos (${images.length})</span>
      </button>

      <div class="thumbs" aria-label="Miniaturas del producto">
        ${thumbnails}
      </div>

      <div class="product-body">
        <div class="product-topline">
          <span class="brand-chip">${escapeHTML(product.brand)}</span>
          <span class="stock-chip ${hasConfirmedPrice ? "is-offer" : "is-consult"}">${hasConfirmedPrice ? "Oferta" : "Disponibilidad"}</span>
        </div>

        <h3>${escapeHTML(product.name)}</h3>

        <div class="product-meta-row">
          <span>Modelo ${escapeHTML(product.code)}</span>
          <span class="color-pill">${escapeHTML(variantText)}</span>
        </div>

        <dl class="product-specs">
          <div><dt>Material</dt><dd>${escapeHTML(product.material)}</dd></div>
          ${colorSpec}
          <div><dt>Tallas</dt><dd>${escapeHTML(sizes)}</dd></div>
        </dl>

        <ul class="detail-list">${details}</ul>

        <div class="${priceClass}">
          ${priceContent}
        </div>

        <p class="price-note">Precio especial sujeto a stock, talla y disponibilidad.</p>

        <div class="product-actions">
          <a class="btn btn-primary" href="${createWhatsAppLink(product)}" target="_blank" rel="noopener">Consultar disponibilidad</a>
          <a class="btn btn-dark" href="${createWhatsAppLink(product)}" target="_blank" rel="noopener">Preguntar por mi talla</a>
          <button class="btn btn-soft" type="button" data-gallery-open="${escapeHTML(product.id)}" data-gallery-index="0">Ver galería</button>
        </div>
      </div>
    </article>
  `;
}

function handleCatalogClick(event) {
  const galleryTrigger = event.target.closest("[data-gallery-open]");

  if (galleryTrigger) {
    openGallery(galleryTrigger.dataset.galleryOpen, Number(galleryTrigger.dataset.galleryIndex || 0));
    return;
  }

  const thumb = event.target.closest(".thumb");

  if (!thumb) {
    return;
  }

  const productId = thumb.dataset.productId;
  const nextImage = thumb.dataset.image;
  const mainImage = els.productGrid.querySelector(`[data-main-image="${CSS.escape(productId)}"]`);
  const siblingThumbs = els.productGrid.querySelectorAll(`[data-product-id="${CSS.escape(productId)}"]`);

  if (mainImage) {
    mainImage.src = nextImage;
    mainImage.classList.remove("image-fallback");
  }

  siblingThumbs.forEach((button) => button.classList.toggle("is-active", button === thumb));
}

function openGallery(productId, index) {
  const product = getProductById(productId);

  if (!product) {
    return;
  }

  activeGallery = {
    productId,
    index: Number.isNaN(index) ? 0 : index
  };

  els.galleryModal.hidden = false;
  document.body.classList.add("has-modal");
  renderGallery();
}

function closeGallery() {
  els.galleryModal.hidden = true;
  document.body.classList.remove("has-modal");
}

function renderGallery() {
  const product = getProductById(activeGallery.productId);

  if (!product) {
    closeGallery();
    return;
  }

  const images = getProductImages(product);
  const safeIndex = ((activeGallery.index % images.length) + images.length) % images.length;
  activeGallery.index = safeIndex;

  els.galleryImage.src = images[safeIndex];
  els.galleryImage.onerror = () => {
    els.galleryImage.onerror = null;
    els.galleryImage.src = getFallbackImage(product);
  };
  els.galleryImage.alt = product.name;
  els.galleryTitle.textContent = product.name;
  els.galleryMeta.textContent = [product.brand, product.model, product.material, product.color].filter(Boolean).join(" | ");
  els.galleryWhatsapp.href = createWhatsAppLink(product);
  els.galleryThumbs.innerHTML = images
    .map((image, index) => {
      const selected = index === safeIndex ? "is-active" : "";
      return `
        <button class="gallery-thumb ${selected}" type="button" data-gallery-jump="${index}" aria-label="Ver foto ${index + 1}">
          <img src="${escapeHTML(image)}" alt="" loading="lazy" onerror="this.src='${getFallbackImage(product)}'" />
        </button>
      `;
    })
    .join("");
}

function handleGalleryModalClick(event) {
  if (event.target.closest("[data-gallery-close]")) {
    closeGallery();
    return;
  }

  if (event.target.closest("[data-gallery-prev]")) {
    moveGallery(-1);
    return;
  }

  if (event.target.closest("[data-gallery-next]")) {
    moveGallery(1);
    return;
  }

  const thumb = event.target.closest("[data-gallery-jump]");

  if (thumb) {
    activeGallery.index = Number(thumb.dataset.galleryJump);
    renderGallery();
  }
}

function moveGallery(direction) {
  activeGallery.index += direction;
  renderGallery();
}

function getProductById(productId) {
  return window.CUERO_NOBLE_PRODUCTS.find((product) => product.id === productId);
}

function getProductImages(product) {
  return product.images && product.images.length ? product.images : [product.fallbackImage || FALLBACK_IMAGE];
}

function getFallbackImage(product) {
  return escapeHTML(product.fallbackImage || FALLBACK_IMAGE);
}

function createWhatsAppLink(product) {
  const message = `Hola Cuero Noble, estoy interesado en el modelo ${product.name}. Quisiera consultar disponibilidad, tallas y precio actual. Estoy en [indicar ciudad o distrito].`;
  return `${window.WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

function renderQuickReplies() {
  els.quickReplies.innerHTML = quickReplyQuestions
    .map((question) => `<button type="button" data-question="${escapeHTML(question)}">${escapeHTML(question)}</button>`)
    .join("");

  els.quickReplies.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) {
      return;
    }

    const question = button.dataset.question;
    addChatMessage(question, "user");
    addBotResponse(question);
  });
}

function openChatbot() {
  els.chatbotPanel.hidden = false;
  els.chatbotToggle.setAttribute("aria-expanded", "true");
  els.chatbotInput.focus();
}

function closeChatbot() {
  els.chatbotPanel.hidden = true;
  els.chatbotToggle.setAttribute("aria-expanded", "false");
}

function addBotResponse(question) {
  const response = getBotResponse(question);
  addChatMessage(response.text, "bot", response.showWhatsAppButton);
}

function addChatMessage(text, type, showWhatsAppButton = false) {
  const message = document.createElement("div");
  message.className = type === "user" ? "user-message" : "bot-message";
  message.textContent = text;

  if (showWhatsAppButton) {
    const button = document.createElement("a");
    button.href = window.WHATSAPP_BASE_URL;
    button.target = "_blank";
    button.rel = "noopener";
    button.className = "chat-whatsapp";
    button.textContent = "Hablar por WhatsApp";
    message.append(button);
  }

  els.chatbotMessages.append(message);
  els.chatbotMessages.scrollTop = els.chatbotMessages.scrollHeight;
}

function getBotResponse(question) {
  const normalized = normalizeText(question);

  if (normalized.includes("otro modelo") || normalized.includes("modelo cat") || normalized.includes("particular") || normalized.includes("busco")) {
    return {
      text: "Estamos agregando nuevos modelos al catálogo. Si buscas un modelo CAT específico, escríbenos por WhatsApp con el nombre, color o foto referencial y revisamos opciones disponibles.",
      showWhatsAppButton: true
    };
  }

  if (normalized.includes("tienda") || normalized.includes("fisica")) {
    return {
      text: "No contamos con tienda física como tal, pero sí con un punto de atención y conexión en Cusco, Av. Collasuyo, paradero Primero de Mayo. Podemos coordinar tu pedido y resolver dudas por WhatsApp."
    };
  }

  if (normalized.includes("ubic") || normalized.includes("cusco") || normalized.includes("collasuyo")) {
    return {
      text: "Estamos en Cusco, Av. Collasuyo, paradero Primero de Mayo. Desde ahí coordinamos pedidos, consultas y entregas por WhatsApp."
    };
  }

  if (normalized.includes("tiempo") || normalized.includes("demora") || normalized.includes("llega") || normalized.includes("entrega")) {
    return {
      text: "El tiempo depende de la cercanía y disponibilidad. Normalmente llega entre 2 y 5 días hábiles, y en zonas más alejadas puede tomar hasta 10 días hábiles."
    };
  }

  if (normalized.includes("talla") || normalized.includes("tallas")) {
    return {
      text: "Te ayudamos a revisar la talla según el modelo. Escríbenos por WhatsApp indicando el modelo y tu talla habitual."
    };
  }

  if (normalized.includes("precio") || normalized.includes("fijo") || normalized.includes("oferta")) {
    return {
      text: "Los precios se calculan sobre el precio de lista con una oferta especial del 35%, sujetos a disponibilidad del modelo."
    };
  }

  if (normalized.includes("compro") || normalized.includes("comprar") || normalized.includes("pedido")) {
    return {
      text: "Elige el modelo, consulta disponibilidad por WhatsApp, confirmamos talla y tiempo estimado, y luego coordinamos entrega o recojo en el punto de atención."
    };
  }

  if (normalized.includes("stock") || normalized.includes("inmediato") || normalized.includes("disponible")) {
    return {
      text: "El stock puede variar por modelo, talla y ubicación. Lo más seguro es consultarlo por WhatsApp antes de coordinar."
    };
  }

  if (normalized.includes("asesor") || normalized.includes("whatsapp") || normalized.includes("hablar")) {
    return {
      text: "Claro, puedes escribirnos por WhatsApp para revisar talla, stock, precio y entrega con atención personalizada.",
      showWhatsAppButton: true
    };
  }

  return {
    text: "Para darte una respuesta exacta, te recomendamos escribirnos por WhatsApp. Un asesor puede ayudarte con talla, stock, precio y entrega.",
    showWhatsAppButton: true
  };
}

function formatCurrency(value) {
  return `S/ ${value.toFixed(2)}`;
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function sortSizes(a, b) {
  const numA = parseFloat(a);
  const numB = parseFloat(b);

  if (Number.isNaN(numA) || Number.isNaN(numB)) {
    return a.localeCompare(b);
  }

  return numA - numB;
}
