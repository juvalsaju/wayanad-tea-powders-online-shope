(() => {
  const CART_KEY = "wayanad_tea_cart_v1";

  const COMBO_ITEMS = [
    { id: "periya-peak-tea", name: "Periya Peak Tea Powder (500g)", price: 325, image: "assets/periya-peak-tea.jpg", tag: "Tea Powder" },
    { id: "meppadi-ctc", name: "Meppadi Strong CTC (500g)", price: 310, image: "assets/meppadi-ctc.jpg", tag: "Tea Powder" },
    { id: "cardamom-chai", name: "Wayanad Cardamom Chai (250g)", price: 215, image: "assets/cardamom-chai.jpg", tag: "Spiced Tea" },
    { id: "wayanad-cardamom", name: "Whole Green Cardamom (100g)", price: 280, image: "assets/wayanad-spices.jpg", tag: "Spice" },
    { id: "malabar-pepper", name: "Tellicherry Black Pepper (250g)", price: 245, image: "assets/pepper-tulsi.jpg", tag: "Spice" },
    { id: "home-made-chocolates", name: "Home Made Chocolates (250g)", price: 260, image: "assets/homemade-chocolates.jpg", tag: "Sweet" }
  ];

  const TASTING_PROFILES = {
    periya: {
      title: "Periya Peak Tea Powder",
      origin: "Periya Peak Estate, Wayanad",
      image: "assets/periya-peak-tea.jpg",
      desc: "High-altitude Wayanad tea powder prized for brisk copper liquor and clean morning lift.",
      pairing: "Pairs with boiled whole milk or fresh crushed ginger.",
      bars: [
        { label: "Strength", value: 90 },
        { label: "Aroma", value: 82 },
        { label: "Spice Warmth", value: 30 }
      ]
    },
    meppadi: {
      title: "Meppadi Strong CTC Tea Dust",
      origin: "Meppadi Gardens, Wayanad",
      image: "assets/meppadi-ctc.jpg",
      desc: "Full-bodied, malty granules built specifically for thick Kerala roadside-style chaya.",
      pairing: "Pairs with cardamom pods, palm jaggery, and steamed milk.",
      bars: [
        { label: "Strength", value: 95 },
        { label: "Aroma", value: 78 },
        { label: "Spice Warmth", value: 25 }
      ]
    },
    cardamom: {
      title: "Wayanad Whole Green Cardamom",
      origin: "Kalpetta & Pulpally",
      image: "assets/wayanad-spices.jpg",
      desc: "Plump 8mm sun-cured pods bursting with sweet eucalyptus-citrus essential oils.",
      pairing: "Crush 1 pod per 2 cups of milk chaya or payasam.",
      bars: [
        { label: "Strength", value: 75 },
        { label: "Aroma", value: 98 },
        { label: "Spice Warmth", value: 65 }
      ]
    },
    pepper: {
      title: "Wayanad Tellicherry Black Pepper",
      origin: "Mananthavady",
      image: "assets/pepper-tulsi.jpg",
      desc: "Bold, aromatic Malabar peppercorns that bring crisp piperine heat to monsoon tea and curries.",
      pairing: "Steep cracked peppercorns with tulsi and dried ginger.",
      bars: [
        { label: "Strength", value: 92 },
        { label: "Aroma", value: 85 },
        { label: "Spice Warmth", value: 96 }
      ]
    },
    choco: {
      title: "Home Made Chocolates",
      origin: "Wayanad & Ooty Style",
      image: "assets/homemade-chocolates.jpg",
      desc: "Smooth, slow-tempered dark & milk chocolate pieces crafted for gifting and evening tea snacks.",
      pairing: "Enjoy alongside hot black sulaimani or cardamom tea.",
      bars: [
        { label: "Richness", value: 92 },
        { label: "Sweetness", value: 74 },
        { label: "Cocoa Depth", value: 88 }
      ]
    }
  };

  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
    updateCartBadge();
  }

  function addItemToCart(item) {
    const cart = getCart();
    const existing = cart.find((c) => c.key === item.key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...item, qty: 1 });
    }
    saveCart(cart);
    showToast(`Added ${item.name} to your J J SPICES cart!`);
  }

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  function updateCartBadge() {
    const count = getCart().reduce((s, i) => s + i.qty, 0);
    document.getElementById("studioCartCount").textContent = String(count);
  }

  // Sync login pill
  const studioLoginBtn = document.getElementById("studioLoginBtn");
  if (studioLoginBtn && window.JJAccount) {
    const user = window.JJAccount.getUser();
    if (user && user.name) {
      studioLoginBtn.textContent = `Hi, ${user.name.split(" ")[0]}`;
    }
  }

  // 1. Recipe Calculator
  const calcState = { cups: 2, style: "milk", strength: "classic" };
  const cupSlider = document.getElementById("cupSlider");
  const cupDisplay = document.getElementById("cupDisplay");
  const recipeReadout = document.getElementById("recipeReadout");

  function renderRecipe() {
    const mult = calcState.strength === "light" ? 2.5 : calcState.strength === "classic" ? 3.5 : 4.5;
    const teaGrams = (calcState.cups * mult).toFixed(1).replace(/\.0$/, "");
    const tsp = (Number(teaGrams) / 2.6).toFixed(1);
    const waterMl = calcState.style === "black" ? calcState.cups * 170 : calcState.cups * 95;
    const milkMl = calcState.style === "black" ? 0 : calcState.cups * 105;
    const spiceNote =
      calcState.style === "masala"
        ? `${calcState.cups} crushed cardamom pods + pinch pepper & ginger`
        : calcState.style === "black"
        ? `${calcState.cups} squeeze lemon + optional honey`
        : `${Math.max(1, Math.floor(calcState.cups / 2))} crushed cardamom pod (optional)`;

    const recProduct =
      calcState.style === "masala"
        ? COMBO_ITEMS[2]
        : calcState.strength === "kadak"
        ? COMBO_ITEMS[0]
        : COMBO_ITEMS[1];

    cupDisplay.textContent = `${calcState.cups} ${calcState.cups === 1 ? "Cup" : "Cups"}`;
    recipeReadout.innerHTML = `
      <div class="recipe-metrics">
        <div><span>Tea Powder</span><strong>${teaGrams}g (${tsp} tsp)</strong></div>
        <div><span>Water</span><strong>${waterMl} ml</strong></div>
        <div><span>Milk</span><strong>${milkMl > 0 ? milkMl + " ml" : "None"}</strong></div>
      </div>
      <p class="muted" style="font-size:0.86rem; margin:0.65rem 0;">Spice tip: ${spiceNote}</p>
      <button type="button" class="add-btn" id="addCalcRecBtn">Add ${recProduct.name} (₹${recProduct.price})</button>
    `;

    document.getElementById("addCalcRecBtn").addEventListener("click", () => {
      addItemToCart({
        key: `${recProduct.id}__studio`,
        name: recProduct.name,
        image: recProduct.image,
        weight: recProduct.id === "cardamom-chai" ? "250g" : "500g",
        price: recProduct.price
      });
    });
  }

  cupSlider.addEventListener("input", () => {
    calcState.cups = Number(cupSlider.value);
    renderRecipe();
  });

  document.getElementById("styleGroup").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-style]");
    if (!btn) return;
    calcState.style = btn.dataset.style;
    document.querySelectorAll("[data-style]").forEach((b) => b.classList.toggle("is-active", b === btn));
    renderRecipe();
  });

  document.getElementById("strengthGroup").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-strength]");
    if (!btn) return;
    calcState.strength = btn.dataset.strength;
    document.querySelectorAll("[data-strength]").forEach((b) => b.classList.toggle("is-active", b === btn));
    renderRecipe();
  });

  // 2. Brew Timer
  const timerState = {
    totalSeconds: 180,
    remaining: 180,
    intervalId: null,
    label: "Strong CTC Milk Chaya"
  };

  const timerClock = document.getElementById("timerClock");
  const timerBar = document.getElementById("timerBar");
  const timerModeLabel = document.getElementById("timerModeLabel");
  const timerHint = document.getElementById("timerHint");
  const timerStartBtn = document.getElementById("timerStartBtn");
  const timerPauseBtn = document.getElementById("timerPauseBtn");
  const timerResetBtn = document.getElementById("timerResetBtn");

  function formatSec(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function renderTimer() {
    timerClock.textContent = formatSec(timerState.remaining);
    timerModeLabel.textContent = timerState.label;
    const pct = ((timerState.totalSeconds - timerState.remaining) / timerState.totalSeconds) * 100;
    timerBar.style.width = `${pct}%`;

    if (timerState.remaining === 0) {
      timerHint.textContent = "Brew ready! Strain hot into your cup and enjoy.";
    } else if (timerState.intervalId) {
      timerHint.textContent =
        timerState.remaining > timerState.totalSeconds * 0.5
          ? "Step 1: Simmering tea powder & aromatics..."
          : "Step 2: Milk & flavor blooming—watch for the rise!";
    } else {
      timerHint.textContent = "Press Start when your kettle begins to simmer.";
    }
  }

  function stopTimer() {
    if (timerState.intervalId) {
      clearInterval(timerState.intervalId);
      timerState.intervalId = null;
    }
    timerStartBtn.disabled = timerState.remaining === 0;
    timerPauseBtn.disabled = true;
  }

  timerStartBtn.addEventListener("click", () => {
    if (timerState.intervalId || timerState.remaining <= 0) return;
    timerStartBtn.disabled = true;
    timerPauseBtn.disabled = false;
    timerState.intervalId = setInterval(() => {
      timerState.remaining -= 1;
      if (timerState.remaining <= 0) {
        timerState.remaining = 0;
        stopTimer();
        showToast(`${timerState.label} is ready to strain!`);
      }
      renderTimer();
    }, 1000);
    renderTimer();
  });

  timerPauseBtn.addEventListener("click", () => {
    stopTimer();
    timerStartBtn.disabled = false;
    renderTimer();
  });

  timerResetBtn.addEventListener("click", () => {
    stopTimer();
    timerState.remaining = timerState.totalSeconds;
    timerStartBtn.disabled = false;
    renderTimer();
  });

  document.getElementById("timerPresets").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-seconds]");
    if (!btn) return;
    stopTimer();
    timerState.totalSeconds = Number(btn.dataset.seconds);
    timerState.remaining = timerState.totalSeconds;
    timerState.label = btn.dataset.label;
    timerStartBtn.disabled = false;
    document.querySelectorAll("#timerPresets .pill").forEach((p) => p.classList.toggle("is-active", p === btn));
    renderTimer();
  });

  // 3. Custom 3-Item Combo Builder
  const selectedIds = new Set();
  const comboGrid = document.getElementById("comboGrid");
  const comboCounter = document.getElementById("comboCounter");
  const comboPriceDisplay = document.getElementById("comboPriceDisplay");
  const addComboBtn = document.getElementById("addComboBtn");

  function renderCombo() {
    const picked = COMBO_ITEMS.filter((item) => selectedIds.has(item.id));
    const rawTotal = picked.reduce((s, i) => s + i.price, 0);
    const finalPrice = selectedIds.size === 3 ? Math.round(rawTotal * 0.9) : rawTotal;

    comboCounter.textContent = `${selectedIds.size} / 3 Selected`;
    comboPriceDisplay.textContent =
      selectedIds.size === 3 ? `₹${finalPrice} (10% Off)` : `₹${rawTotal}`;
    addComboBtn.disabled = selectedIds.size !== 3;
    addComboBtn.style.opacity = selectedIds.size === 3 ? "1" : "0.55";

    comboGrid.innerHTML = COMBO_ITEMS.map((item) => {
      const active = selectedIds.has(item.id);
      return `
        <button type="button" class="combo-card ${active ? "is-picked" : ""}" data-combo-id="${item.id}">
          <img src="${item.image}" alt="${item.name}" />
          <div class="combo-meta">
            <span class="origin">${item.tag}</span>
            <strong>${item.name}</strong>
            <span>₹${item.price}</span>
          </div>
          <span class="combo-check">${active ? "✓ Selected" : "+ Select"}</span>
        </button>
      `;
    }).join("");
  }

  comboGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-combo-id]");
    if (!card) return;
    const id = card.dataset.comboId;
    if (selectedIds.has(id)) {
      selectedIds.delete(id);
    } else {
      if (selectedIds.size >= 3) {
        showToast("You already selected 3 items—click one to swap.");
        return;
      }
      selectedIds.add(id);
    }
    renderCombo();
  });

  addComboBtn.addEventListener("click", () => {
    if (selectedIds.size !== 3) return;
    const picked = COMBO_ITEMS.filter((item) => selectedIds.has(item.id));
    const discounted = Math.round(picked.reduce((s, i) => s + i.price, 0) * 0.9);
    const labelList = picked.map((p) => p.name.split(" (")[0]).join(" + ");
    addItemToCart({
      key: `custom-combo__${picked.map((p) => p.id).join("-")}`,
      name: `Custom 3-Pack (${labelList})`,
      image: picked[0].image,
      weight: "3-Pack Bundle",
      price: discounted
    });
    selectedIds.clear();
    renderCombo();
  });

  // 4. Tasting Meter
  const tastingPanel = document.getElementById("tastingPanel");
  function renderTasting(key) {
    const t = TASTING_PROFILES[key] || TASTING_PROFILES.periya;
    tastingPanel.innerHTML = `
      <div class="tasting-img">
        <img src="${t.image}" alt="${t.title}" />
      </div>
      <div>
        <span class="origin">${t.origin}</span>
        <h3 style="font-size:1.45rem; margin:0.2rem 0 0.45rem;">${t.title}</h3>
        <p class="muted" style="margin:0 0 0.6rem;">${t.desc}</p>
        <p style="font-size:0.86rem; font-weight:600; color:var(--green-text); margin:0 0 1rem;">${t.pairing}</p>
        <div class="meter-list">
          ${t.bars
            .map(
              (b) => `
                <div class="meter-row">
                  <span>${b.label}</span>
                  <div class="meter-bg"><div class="meter-fill" style="width:${b.value}%"></div></div>
                  <strong>${b.value}%</strong>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  document.getElementById("tastingTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-taste]");
    if (!btn) return;
    document.querySelectorAll("[data-taste]").forEach((b) => b.classList.toggle("is-active", b === btn));
    renderTasting(btn.dataset.taste);
  });

  updateCartBadge();
  renderRecipe();
  renderTimer();
  renderCombo();
  renderTasting("periya");
})();
