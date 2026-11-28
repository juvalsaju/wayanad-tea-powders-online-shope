(() => {
  const PRODUCTS = [
    {
      id: "periya-peak-tea",
      name: "Periya Peak Tea Powder",
      category: "ctc",
      origin: "Periya Peak Estate, Wayanad",
      badge: "500g & 1kg",
      desc: "High-grown Periya Peak Wayanad tea powder with bold liquor, brisk strength, and rich aroma.",
      image: "assets/periya-peak-tea.jpg",
      variants: [
        { label: "500g", price: 325 },
        { label: "1kg", price: 620 }
      ]
    },
    {
      id: "meppadi-ctc",
      name: "Meppadi Strong CTC Tea Dust",
      category: "ctc",
      origin: "Meppadi Estate",
      badge: "Bestseller",
      desc: "Rich, malty Kerala-style CTC tea powder made for thick, aromatic milk chaya.",
      image: "assets/meppadi-ctc.jpg",
      variants: [
        { label: "250g", price: 165 },
        { label: "500g", price: 310 },
        { label: "1kg", price: 590 }
      ]
    },
    {
      id: "cardamom-chai",
      name: "Wayanad Cardamom & Ginger Tea",
      category: "spiced",
      origin: "Vythiri & Sultan Bathery",
      badge: "Spiced Blend",
      desc: "Brisk Wayanad tea dust blended with crushed green cardamom, cloves, cinnamon, and ginger.",
      image: "assets/cardamom-chai.jpg",
      variants: [
        { label: "250g", price: 215 },
        { label: "500g", price: 410 },
        { label: "1kg", price: 780 }
      ]
    },
    {
      id: "chembra-gold",
      name: "Chembra Mist Gold Tea Powder",
      category: "ctc",
      origin: "Chembra Foothills",
      badge: "Smooth Brew",
      desc: "Fine-ground highland tea for bright black tea (sulaimani) or gentle morning milk tea.",
      image: "assets/chembra-gold.jpg",
      variants: [
        { label: "250g", price: 195 },
        { label: "500g", price: 370 },
        { label: "1kg", price: 710 }
      ]
    },
    {
      id: "vythiri-green",
      name: "Vythiri Green Tea Powder",
      category: "ctc",
      origin: "Vythiri Hills",
      badge: "Antioxidant",
      desc: "Shade-dried Wayanad green tea leaves finely milled for clean hot or iced infusions.",
      image: "assets/vythiri-green.jpg",
      variants: [
        { label: "100g", price: 240 },
        { label: "250g", price: 540 }
      ]
    },
    {
      id: "tulsi-turmeric-chai",
      name: "Wayanad Turmeric & Tulsi Chai",
      category: "spiced",
      origin: "Nilgiri-Wayanad Border",
      badge: "Immunity Blend",
      desc: "Golden Wayanad turmeric powder, dried ginger, and holy basil blended for soothing lattes.",
      image: "assets/tulsi-turmeric.jpg",
      variants: [
        { label: "200g", price: 230 },
        { label: "500g", price: 520 }
      ]
    },
    {
      id: "royal-masala-tea",
      name: "Royal Wayanad Masala Tea Powder",
      category: "spiced",
      origin: "Meppadi & Kalpetta",
      badge: "Classic Masala",
      desc: "Rich CTC tea powder blended with cardamom, cinnamon, cloves, black pepper, and dry ginger.",
      image: "assets/masala-tea.jpg",
      variants: [
        { label: "250g", price: 235 },
        { label: "500g", price: 445 },
        { label: "1kg", price: 850 }
      ]
    },
    {
      id: "rose-hibiscus-tea",
      name: "Rose & Hibiscus Floral Tea Powder",
      category: "spiced",
      origin: "Wayanad Botanicals",
      badge: "Floral Aroma",
      desc: "Fragrant sun-dried rose petals and hibiscus milled with smooth highland tea for hot or iced brews.",
      image: "assets/rose-tea.jpg",
      variants: [
        { label: "150g", price: 220 },
        { label: "300g", price: 415 }
      ]
    },
    {
      id: "lemon-ginger-tea",
      name: "Wayanad Lemon & Ginger Tea Powder",
      category: "spiced",
      origin: "Vythiri Estates",
      badge: "Zesty Refresh",
      desc: "Crisp citrus lemon peel and warming Wayanad ginger blended with bright black tea powder.",
      image: "assets/lemon-ginger-tea.jpg",
      variants: [
        { label: "250g", price: 205 },
        { label: "500g", price: 390 }
      ]
    },
    {
      id: "mint-tulsi-tea",
      name: "Wayanad Mint & Tulsi Tea Powder",
      category: "spiced",
      origin: "Mananthavady",
      badge: "Cooling Leaf",
      desc: "Refreshing garden mint and wild tulsi leaf blended with brisk Wayanad black tea.",
      image: "assets/mint-tea.jpg",
      variants: [
        { label: "200g", price: 195 },
        { label: "500g", price: 450 }
      ]
    },
    {
      id: "cinnamon-clove-chai",
      name: "Ceylon Cinnamon & Clove Chai Powder",
      category: "spiced",
      origin: "Sulthan Bathery",
      badge: "Sweet Spice",
      desc: "Aromatic sweet cinnamon bark and crushed cloves infused into full-bodied Assam-Wayanad CTC.",
      image: "assets/cinnamon-chai.jpg",
      variants: [
        { label: "250g", price: 225 },
        { label: "500g", price: 425 }
      ]
    },
    {
      id: "wayanad-cardamom",
      name: "Wayanad Whole Green Cardamom",
      category: "spices",
      origin: "Kalpetta & Pulpally",
      badge: "8mm Bold Pods",
      desc: "Aromatic, sun-cured Wayanad elaichi pods—ideal for crushing into masala chai or sweets.",
      image: "assets/wayanad-spices.jpg",
      variants: [
        { label: "100g", price: 280 },
        { label: "250g", price: 660 }
      ]
    },
    {
      id: "malabar-pepper",
      name: "Wayanad Tellicherry Black Pepper",
      category: "spices",
      origin: "Mananthavady",
      badge: "Single Harvest",
      desc: "Bold, pungent Malabar black peppercorns picked ripe for spiced tea and everyday cooking.",
      image: "assets/pepper-tulsi.jpg",
      variants: [
        { label: "250g", price: 245 },
        { label: "500g", price: 470 }
      ]
    },
    {
      id: "cinnamon-powder",
      name: "Ground Cinnamon & Whole Quills",
      category: "spices",
      origin: "Wayanad Spice Gardens",
      badge: "Sweet Bark",
      desc: "Freshly milled cinnamon powder paired with fragrant whole bark sticks for warm brews.",
      image: "assets/cinnamon-spice.jpg",
      variants: [
        { label: "150g", price: 185 },
        { label: "300g", price: 340 }
      ]
    },
    {
      id: "wayanad-cloves",
      name: "Wayanad Whole Cloves (Grambu)",
      category: "spices",
      origin: "Ambalavayal & Sulthan Bathery",
      badge: "Hand-Picked",
      desc: "Oil-rich, whole dried flower buds with intense warm aroma for masala chaya and biriyani.",
      image: "assets/cloves.jpg",
      variants: [
        { label: "100g", price: 190 },
        { label: "250g", price: 440 },
        { label: "500g", price: 840 }
      ]
    },
    {
      id: "wayanad-nutmeg-mace",
      name: "Wayanad Nutmeg & Mace (Jathikka)",
      category: "spices",
      origin: "Kalpetta Spice Gardens",
      badge: "Whole Seed & Aril",
      desc: "Aromatic whole nutmeg wrapped in crimson mace—grate fresh into warm milk tea or desserts.",
      image: "assets/nutmeg-mace.jpg",
      variants: [
        { label: "100g", price: 210 },
        { label: "250g", price: 490 }
      ]
    },
    {
      id: "wayanad-star-anise",
      name: "Whole Star Anise (Thakkolam)",
      category: "spices",
      origin: "Wayanad Highland Trade",
      badge: "8-Point Pods",
      desc: "Fragrant whole star anise pods prized for slow-simmered chai, broths, and spiced infusions.",
      image: "assets/star-anise.jpg",
      variants: [
        { label: "100g", price: 175 },
        { label: "250g", price: 410 }
      ]
    },
    {
      id: "wayanad-turmeric",
      name: "Wayanad Wild Turmeric Powder",
      category: "spices",
      origin: "Pulpally & Thirunelly",
      badge: "High Curcumin",
      desc: "Sun-cured and finely milled Kerala manjal powder with deep golden hue and earthy warmth.",
      image: "assets/turmeric-powder.jpg",
      variants: [
        { label: "250g", price: 160 },
        { label: "500g", price: 300 },
        { label: "1kg", price: 560 }
      ]
    },
    {
      id: "wayanad-dried-ginger",
      name: "Sun-Dried Wayanad Ginger (Chukku)",
      category: "spices",
      origin: "Mananthavady",
      badge: "Chukku Kaapi Grade",
      desc: "Traditional Wayanad dried ginger roots for sharp, warming chukku kaapi, kashayam, and tea.",
      image: "assets/dried-ginger.jpg",
      variants: [
        { label: "250g", price: 185 },
        { label: "500g", price: 350 }
      ]
    },
    {
      id: "wayanad-fennel",
      name: "Sweet Fennel Seeds (Perumjeerakam)",
      category: "spices",
      origin: "Wayanad Spice House",
      badge: "Cooling Spice",
      desc: "Plump, sweet-scented fennel seeds ideal for digestive tea blends and everyday Kerala cooking.",
      image: "assets/fennel-seed.jpg",
      variants: [
        { label: "200g", price: 145 },
        { label: "500g", price: 330 }
      ]
    },
    {
      id: "spice-tea-box",
      name: "J J Spices Tasting Selection",
      category: "spices",
      origin: "Wayanad, Kerala",
      badge: "Combo Pack",
      desc: "Curated kitchen spice & tea assortment featuring turmeric, mustard, cumin, and chili.",
      image: "assets/indian-spices.jpg",
      variants: [
        { label: "4 × 100g", price: 460 },
        { label: "4 × 250g", price: 980 }
      ]
    },
    {
      id: "home-made-chocolates",
      name: "Home Made Chocolates",
      category: "sweets",
      origin: "Wayanad & Ooty Style",
      badge: "Fresh Batch",
      desc: "Rich, melt-in-mouth handmade dark & milk chocolates molded in small batches.",
      image: "assets/homemade-chocolates.jpg",
      variants: [
        { label: "250g", price: 260 },
        { label: "500g", price: 490 },
        { label: "1kg", price: 940 }
      ]
    },
    {
      id: "dry-sweet-amla",
      name: "Dry Sweet Amla",
      category: "sweets",
      origin: "Wayanad Hills",
      badge: "Tangy & Sweet",
      desc: "Sun-dried Indian gooseberry slices lightly sugar-dusted for a healthy, chewy treat.",
      image: "assets/dry-sweet-amla.jpg",
      variants: [
        { label: "250g", price: 140 },
        { label: "500g", price: 265 },
        { label: "1kg", price: 500 }
      ]
    },
    {
      id: "jems-candy",
      name: "Jems Candy",
      category: "sweets",
      origin: "J J Sweets Corner",
      badge: "Kids Favorite",
      desc: "Bright, crunchy sugar-coated milk chocolate buttons packed fresh in airtight jars.",
      image: "assets/jems-candy.jpg",
      variants: [
        { label: "150g", price: 110 },
        { label: "300g", price: 205 },
        { label: "500g", price: 320 }
      ]
    },
    {
      id: "chocolate-balls",
      name: "Chocolates Balls",
      category: "sweets",
      origin: "J J Sweets Corner",
      badge: "Rich Cocoa",
      desc: "Soft fudge chocolate truffle balls coated in crunchy cocoa vermicelli sprinkles.",
      image: "assets/chocolate-balls.jpg",
      variants: [
        { label: "200g", price: 220 },
        { label: "400g", price: 415 },
        { label: "800g", price: 790 }
      ]
    },
    {
      id: "premium-coffee-powder",
      name: "Wayanad Premium Coffee Powder",
      category: "coffee",
      origin: "Wayanad Highland Estates",
      badge: "100% Pure Arabica",
      desc: "Shade-grown single-estate Wayanad Arabica beans slow-roasted and freshly ground for rich crema and bold aroma.",
      image: "assets/premium-coffee.jpg",
      variants: [
        { label: "250g", price: 295 },
        { label: "500g", price: 560 },
        { label: "1kg", price: 1050 }
      ]
    },
    {
      id: "normal-coffee-powder",
      name: "Normal Classic Coffee Powder",
      category: "coffee",
      origin: "Kalpetta & Mananthavady",
      badge: "Daily Filter Blend",
      desc: "Traditional everyday Wayanad Robusta & mild chicory blend milled for strong, frothy South Indian filter coffee.",
      image: "assets/normal-coffee.jpg",
      variants: [
        { label: "250g", price: 175 },
        { label: "500g", price: 330 },
        { label: "1kg", price: 620 }
      ]
    }
  ];

  const FREE_SHIPPING = 499;
  const DELIVERY_FEE = 40;
  const CART_KEY = "wayanad_tea_cart_v1";

  const state = {
    category: "all",
    selected: Object.fromEntries(PRODUCTS.map((p) => [p.id, 0])),
    cart: loadCart()
  };

  const productGrid = document.getElementById("productGrid");
  const filterBar = document.getElementById("filterBar");
  const cartDrawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("backdrop");
  const cartBadge = document.getElementById("cartBadge");
  const cartItems = document.getElementById("cartItems");
  const shippingNote = document.getElementById("shippingNote");
  const subtotalVal = document.getElementById("subtotalVal");
  const shippingVal = document.getElementById("shippingVal");
  const totalVal = document.getElementById("totalVal");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const orderModal = document.getElementById("orderModal");
  const orderBody = document.getElementById("orderBody");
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

  function renderProducts() {
    const items =
      state.category === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === state.category);

    productGrid.innerHTML = items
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

  function addToCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const variant = product.variants[state.selected[productId] || 0];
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
      cartItems.innerHTML = `<p class="muted">Your cart is empty. Pick a Wayanad tea powder or spice to begin.</p>`;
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
    checkoutBtn.disabled = state.cart.length === 0;
    checkoutBtn.style.opacity = state.cart.length === 0 ? "0.5" : "1";
  }

  function openCart() {
    cartDrawer.classList.add("is-open");
    backdrop.classList.add("is-open");
  }

  function closeCart() {
    cartDrawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
  }

  function openOrderModal() {
    if (state.cart.length === 0) return;
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal >= FREE_SHIPPING ? 0 : DELIVERY_FEE;
    const total = subtotal + shipping;
    const api = window.JJAccount;
    const user = api ? api.getUser() : null;
    const addresses = api ? api.getAddresses() : [];
    const defAddr = api ? api.getDefaultAddress() : null;

    const savedPicker = addresses.length
      ? `<label>Use Saved Address
          <select id="savedAddrSelect">
            ${addresses
              .map(
                (a) =>
                  `<option value="${a.id}" ${defAddr && defAddr.id === a.id ? "selected" : ""}>${a.label}: ${a.name} — ${a.city} (${a.pin})</option>`
              )
              .join("")}
            <option value="">Enter a different address</option>
          </select>
        </label>`
      : `<div style="font-size:0.84rem;">Want to save addresses? <a href="address.html" style="color:var(--green-text); font-weight:600; text-decoration:underline;">Add Address Page</a></div>`;

    orderBody.innerHTML = `
      <h2 id="orderHeading" style="margin-bottom:0.25rem;">Delivery Details</h2>
      <p class="muted">Total payable: <strong>${inr(total)}</strong></p>
      <form id="orderForm" class="order-form">
        ${savedPicker}
        <label>Full Name<input id="custName" type="text" required placeholder="Ananya Nair" /></label>
        <label>Phone Number<input id="custPhone" type="tel" required placeholder="98765 43210" /></label>
        <label>Delivery Address<input id="custAddr" type="text" required placeholder="House / Street, Wayanad / Kochi" /></label>
        <label>Payment Method
          <select id="payMode">
            <option value="COD">Cash on Delivery</option>
            <option value="UPI">UPI (Pay on Dispatch)</option>
          </select>
        </label>
        <button type="submit" class="btn btn-amber">Confirm Order (${inr(total)})</button>
      </form>
    `;

    const custName = document.getElementById("custName");
    const custPhone = document.getElementById("custPhone");
    const custAddr = document.getElementById("custAddr");

    function fillFromAddress(addr) {
      if (addr && api) {
        custName.value = addr.name;
        custPhone.value = addr.phone;
        custAddr.value = api.formatAddress(addr);
      } else if (user) {
        custName.value = user.name || "";
        custPhone.value = user.phone || "";
      }
    }

    fillFromAddress(defAddr);
    const savedSelect = document.getElementById("savedAddrSelect");
    if (savedSelect) {
      savedSelect.addEventListener("change", () => {
        const picked = addresses.find((a) => a.id === savedSelect.value);
        if (picked) {
          fillFromAddress(picked);
        } else {
          custAddr.value = "";
        }
      });
    }

    document.getElementById("orderForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("custName").value.trim() || "Friend";
      const phone = document.getElementById("custPhone").value.trim();
      const address = document.getElementById("custAddr").value.trim();
      const paymentMethod = document.getElementById("payMode").value;
      const orderId = `JJS-${Math.floor(1000 + Math.random() * 9000)}`;

      if (api && typeof api.saveOrder === "function") {
        api.saveOrder({
          id: orderId,
          customerName: name,
          phone,
          address,
          paymentMethod,
          items: state.cart,
          subtotal,
          shipping,
          total
        });
      }

      state.cart = [];
      saveCart();
      renderCart();

      orderBody.innerHTML = `
        <h2 style="margin-bottom:0.4rem;">Order Confirmed (${orderId})</h2>
        <p class="muted">Thank you, ${name.replace(/[<>&"]/g, "")}! Your fresh Wayanad tea &amp; spice order from J J SPICES is being packed.</p>
        <div class="hero-actions" style="margin-top:1.1rem;">
          <a href="orders.html?id=${encodeURIComponent(orderId)}" class="btn btn-green">Track &amp; View Order</a>
          <button type="button" id="doneBtn" class="btn btn-outline">Back to Shop</button>
        </div>
      `;
      document.getElementById("doneBtn").addEventListener("click", () => {
        orderModal.classList.remove("is-open");
      });
    });

    closeCart();
    orderModal.classList.add("is-open");
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat;
    filterBar.querySelectorAll(".pill").forEach((p) => p.classList.toggle("is-active", p === btn));
    renderProducts();
  });

  productGrid.addEventListener("click", (e) => {
    const wBtn = e.target.closest("[data-weight]");
    if (wBtn) {
      const [id, idx] = wBtn.dataset.weight.split(":");
      state.selected[id] = Number(idx);
      renderProducts();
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
  checkoutBtn.addEventListener("click", openOrderModal);
  document.getElementById("closeOrderBtn").addEventListener("click", () => {
    orderModal.classList.remove("is-open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      orderModal.classList.remove("is-open");
    }
  });

  const headerLoginBtn = document.getElementById("headerLoginBtn");
  if (headerLoginBtn && window.JJAccount) {
    const u = window.JJAccount.getUser();
    if (u && u.name) {
      headerLoginBtn.textContent = `Hi, ${u.name.split(" ")[0]}`;
    }
  }

  renderProducts();
  renderCart();
})();
