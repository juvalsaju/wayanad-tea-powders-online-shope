(() => {
  const FLAVOR_TEAS = [
    {
      id: "flavor-masala-tea",
      name: "Masala Tea Powder",
      category: "spiced",
      origin: "Meppadi & Kalpetta",
      badge: "Classic Masala",
      desc: "Bold Wayanad CTC tea powder infused with cardamom, cinnamon, cloves, black pepper, and dry ginger.",
      image: "assets/masala-tea.jpg",
      variants: [
        { label: "250g", price: 235 },
        { label: "500g", price: 445 },
        { label: "1kg", price: 850 }
      ]
    },
    {
      id: "flavor-lemon-tea",
      name: "Lemon Tea Powder",
      category: "citrus",
      origin: "Vythiri Estates",
      badge: "Zesty & Fresh",
      desc: "Sun-dried citrus lemon zest blended with brisk black tea powder—delicious hot or iced.",
      image: "assets/lemon-ginger-tea.jpg",
      variants: [
        { label: "250g", price: 205 },
        { label: "500g", price: 390 },
        { label: "1kg", price: 740 }
      ]
    },
    {
      id: "flavor-vanilla-tea",
      name: "Vanilla Tea Powder",
      category: "floral",
      origin: "Wayanad Vanilla Plantations",
      badge: "Creamy Aroma",
      desc: "Real cured Kerala vanilla pods micro-blended with smooth highland tea powder for velvety lattes.",
      image: "assets/vanilla-tea.jpg",
      variants: [
        { label: "150g", price: 245 },
        { label: "300g", price: 460 },
        { label: "500g", price: 730 }
      ]
    },
    {
      id: "flavor-ginger-tea",
      name: "Ginger Tea Powder",
      category: "citrus",
      origin: "Mananthavady",
      badge: "Warming Chukku",
      desc: "Sharp sun-dried Wayanad ginger (chukku) milled into strong black tea dust for soothing morning cups.",
      image: "assets/ginger-tea.jpg",
      variants: [
        { label: "250g", price: 210 },
        { label: "500g", price: 395 },
        { label: "1kg", price: 760 }
      ]
    },
    {
      id: "flavor-cardamom-tea",
      name: "Cardamom Tea Powder",
      category: "spiced",
      origin: "Sulthan Bathery",
      badge: "8mm Elaichi",
      desc: "Fragrant green Wayanad cardamom seeds stone-crushed with full-bodied CTC tea powder.",
      image: "assets/cardamom-chai.jpg",
      variants: [
        { label: "250g", price: 220 },
        { label: "500g", price: 415 },
        { label: "1kg", price: 790 }
      ]
    },
    {
      id: "flavor-white-tea",
      name: "White Tea Powder",
      category: "floral",
      origin: "High-Altitude Silver Tips",
      badge: "Rare & Delicate",
      desc: "Minimally oxidized silver-tip young tea buds finely ground for floral sweetness and high antioxidants.",
      image: "assets/white-tea.jpg",
      variants: [
        { label: "100g", price: 340 },
        { label: "250g", price: 790 },
        { label: "500g", price: 1490 }
      ]
    },
    {
      id: "flavor-rose-tea",
      name: "Rose & Hibiscus Tea Powder",
      category: "floral",
      origin: "Wayanad Botanicals",
      badge: "Floral Infusion",
      desc: "Aromatic dried rose petals and crimson hibiscus blended with smooth highland tea.",
      image: "assets/rose-tea.jpg",
      variants: [
        { label: "150g", price: 220 },
        { label: "300g", price: 415 }
      ]
    },
    {
      id: "flavor-mint-tea",
      name: "Mint & Tulsi Tea Powder",
      category: "citrus",
      origin: "Wayanad Hills",
      badge: "Cooling Blend",
      desc: "Garden mint leaves and wild holy basil blended into crisp black tea powder.",
      image: "assets/mint-tea.jpg",
      variants: [
        { label: "200g", price: 195 },
        { label: "500g", price: 450 }
      ]
    },
    {
      id: "flavor-cinnamon-tea",
      name: "Cinnamon & Clove Tea Powder",
      category: "spiced",
      origin: "Wayanad Spice Gardens",
      badge: "Sweet Spice",
      desc: "Sweet Ceylon cinnamon bark and whole cloves blended into rich malty tea dust.",
      image: "assets/cinnamon-chai.jpg",
      variants: [
        { label: "250g", price: 225 },
        { label: "500g", price: 425 }
      ]
    }
  ];

  const FREE_SHIPPING = 499;
  const DELIVERY_FEE = 40;
  const CART_KEY = "wayanad_tea_cart_v1";

  const state = {
    category: "all",
    selected: Object.fromEntries(FLAVOR_TEAS.map((p) => [p.id, 0])),
    cart: loadCart()
  };

  const flavorGrid = document.getElementById("flavorGrid");
  const flavorFilterBar = document.getElementById("flavorFilterBar");
  const cartDrawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("backdrop");
  const cartBadge = document.getElementById("cartBadge");
  const cartItems = document.getElementById("cartItems");
  const shippingNote = document.getElementById("shippingNote");
  const subtotalVal = document.getElementById("subtotalVal");
  const shippingVal = document.getElementById("shippingVal");
  const totalVal = document.getElementById("totalVal");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage errors
    }
  }

  function inr(n) {
    return `₹${n}`;
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function renderFlavors() {
    const items =
      state.category === "all"
        ? FLAVOR_TEAS
        : FLAVOR_TEAS.filter((p) => p.category === state.category);

    flavorGrid.innerHTML = items
      .map((p) => {
        const idx = state.selected[p.id] || 0;
        const active = p.variants[idx];
        const weightButtons = p.variants
          .map(
            (v, i) => `
              <button type="button" class="w-btn ${i === idx ? "is-selected" : ""}" data-weight="${p.id}:${i}">
                ${v.label}
              </button>
            `
          )
          .join("");

        return `
          <article class="card">
            <div class="card-img">
              <img src="${p.image}" alt="${p.name}" loading="lazy" />
              <span class="tag">${p.badge}</span>
            </div>
            <div class="card-body">
              <span class="origin">${p.origin}</span>
              <h3>${p.name}</h3>
              <p class="card-desc">${p.desc}</p>
              <div class="weights">${weightButtons}</div>
              <div class="card-foot">
                <span class="price">${inr(active.price)}</span>
                <button type="button" class="add-btn" data-add="${p.id}">Add to Cart</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function addToCart(id) {
    const product = FLAVOR_TEAS.find((p) => p.id === id);
    if (!product) return;
    const variant = product.variants[state.selected[id] || 0];
    const key = `${product.id}__${variant.label}`;
    const found = state.cart.find((c) => c.key === key);

    if (found) {
      found.qty += 1;
    } else {
      state.cart.push({
        key,
        name: product.name,
        image: product.image,
        weight: variant.label,
        price: variant.price,
        qty: 1
      });
    }

    saveCart();
    renderCart();
    toast(`Added ${product.name} (${variant.label})`);
  }

  function updateQty(key, delta) {
    const item = state.cart.find((c) => c.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((c) => c.key !== key);
    }
    saveCart();
    renderCart();
  }

  function renderCart() {
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : DELIVERY_FEE;
    const total = subtotal + shipping;

    cartBadge.textContent = String(count);

    if (subtotal === 0) {
      shippingNote.innerHTML = `Add <strong>${inr(FREE_SHIPPING)}</strong> for free Kerala &amp; India delivery.`;
    } else if (subtotal >= FREE_SHIPPING) {
      shippingNote.innerHTML = `<strong>Free delivery unlocked!</strong> Packed fresh in Wayanad.`;
    } else {
      shippingNote.innerHTML = `Add <strong>${inr(FREE_SHIPPING - subtotal)}</strong> more for free delivery.`;
    }

    if (state.cart.length === 0) {
      cartItems.innerHTML = `<p class="muted">Your cart is empty. Pick a flavored tea powder to add.</p>`;
    } else {
      cartItems.innerHTML = state.cart
        .map(
          (item) => `
            <div class="cart-row">
              <img src="${item.image}" alt="${item.name}" />
              <div>
                <h4>${item.name}</h4>
                <small>${item.weight} &bull; ${inr(item.price)} each</small>
                <div class="qty-bar">
                  <div class="stepper">
                    <button type="button" data-qty="${item.key}:-1" aria-label="Decrease quantity">-</button>
                    <span>${item.qty}</span>
                    <button type="button" data-qty="${item.key}:1" aria-label="Increase quantity">+</button>
                  </div>
                  <strong>${inr(item.price * item.qty)}</strong>
                </div>
              </div>
            </div>
          `
        )
        .join("");
    }

    subtotalVal.textContent = inr(subtotal);
    shippingVal.textContent = subtotal === 0 ? "₹0" : shipping === 0 ? "Free" : inr(shipping);
    totalVal.textContent = inr(total);
  }

  function openCart() {
    cartDrawer.classList.add("is-open");
    backdrop.classList.add("is-open");
  }

  function closeCart() {
    cartDrawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
  }

  flavorFilterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-fcat]");
    if (!btn) return;
    state.category = btn.dataset.fcat;
    flavorFilterBar.querySelectorAll(".pill").forEach((p) => p.classList.toggle("is-active", p === btn));
    renderFlavors();
  });

  flavorGrid.addEventListener("click", (e) => {
    const wBtn = e.target.closest("[data-weight]");
    if (wBtn) {
      const [id, idx] = wBtn.dataset.weight.split(":");
      state.selected[id] = Number(idx);
      renderFlavors();
      return;
    }
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      addToCart(addBtn.dataset.add);
    }
  });

  cartItems.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qty]");
    if (!btn) return;
    const [key, delta] = btn.dataset.qty.split(":");
    updateQty(key, Number(delta));
  });

  document.getElementById("openCartBtn").addEventListener("click", openCart);
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  backdrop.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });

  const flavorLoginBtn = document.getElementById("flavorLoginBtn");
  if (flavorLoginBtn && window.JJAccount) {
    const u = window.JJAccount.getUser();
    if (u && u.name) {
      flavorLoginBtn.textContent = `Hi, ${u.name.split(" ")[0]}`;
    }
  }

  renderFlavors();
  renderCart();
})();
