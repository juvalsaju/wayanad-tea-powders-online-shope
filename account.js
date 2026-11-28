(() => {
  const USER_KEY = "jj_spices_user_v1";
  const ACCOUNTS_KEY = "jj_spices_accounts_v1";
  const ADDR_KEY = "jj_spices_addresses_v1";
  const ORDERS_KEY = "jj_spices_orders_v1";
  const ORDERS_SEEDED_KEY = "jj_spices_orders_seeded_v1";

  const ORDER_STEPS = [
    {
      key: "placed",
      label: "Order Placed",
      detail: "Order confirmed & received at J J SPICES, Meppadi."
    },
    {
      key: "packed",
      label: "Freshly Packed",
      detail: "Weighed and sealed in moisture-locked Wayanad pouches."
    },
    {
      key: "dispatched",
      label: "Dispatched",
      detail: "Handed over to Kerala Express & India Post dispatch hub."
    },
    {
      key: "out_for_delivery",
      label: "Out for Delivery",
      detail: "With our local delivery partner in your area."
    },
    {
      key: "delivered",
      label: "Delivered",
      detail: "Delivered safely to the recipient."
    }
  ];

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getUser() {
    return readJson(USER_KEY, null);
  }

  function setUser(user) {
    if (user) {
      writeJson(USER_KEY, user);
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }

  function getAccounts() {
    return readJson(ACCOUNTS_KEY, []);
  }

  function registerAccount({ name, email, phone, password }) {
    const accounts = getAccounts();
    const normEmail = email.trim().toLowerCase();
    const normPhone = phone.trim();

    const exists = accounts.some(
      (a) => a.email === normEmail || (normPhone && a.phone === normPhone)
    );
    if (exists) {
      return { ok: false, error: "An account with this email or phone already exists. Please sign in." };
    }

    const newAcc = {
      id: `USR-${Date.now()}`,
      name: name.trim(),
      email: normEmail,
      phone: normPhone,
      password
    };
    accounts.push(newAcc);
    writeJson(ACCOUNTS_KEY, accounts);
    setUser({ id: newAcc.id, name: newAcc.name, email: newAcc.email, phone: newAcc.phone });
    return { ok: true, user: getUser() };
  }

  function signInAccount(identifier, password) {
    const clean = identifier.trim().toLowerCase();
    const accounts = getAccounts();
    const match = accounts.find(
      (a) => (a.email === clean || a.phone.toLowerCase() === clean) && a.password === password
    );
    if (!match) {
      return { ok: false, error: "Invalid email/phone or password. Please try again or create an account." };
    }
    setUser({ id: match.id, name: match.name, email: match.email, phone: match.phone });
    return { ok: true, user: getUser() };
  }

  function logout() {
    setUser(null);
  }

  function getAddresses() {
    return readJson(ADDR_KEY, []);
  }

  function saveAddresses(list) {
    writeJson(ADDR_KEY, list);
  }

  function addAddress(entry) {
    const list = getAddresses();
    const makeDefault = entry.isDefault || list.length === 0;
    const updated = makeDefault ? list.map((a) => ({ ...a, isDefault: false })) : [...list];
    const item = {
      id: `ADR-${Date.now()}`,
      name: entry.name.trim(),
      phone: entry.phone.trim(),
      house: entry.house.trim(),
      street: entry.street.trim(),
      city: entry.city.trim(),
      state: entry.state.trim(),
      pin: entry.pin.trim(),
      label: entry.label || "Home",
      isDefault: makeDefault
    };
    updated.unshift(item);
    saveAddresses(updated);
    return item;
  }

  function setDefaultAddress(id) {
    const updated = getAddresses().map((a) => ({ ...a, isDefault: a.id === id }));
    saveAddresses(updated);
  }

  function deleteAddress(id) {
    let updated = getAddresses().filter((a) => a.id !== id);
    if (updated.length > 0 && !updated.some((a) => a.isDefault)) {
      updated[0].isDefault = true;
    }
    saveAddresses(updated);
  }

  function getDefaultAddress() {
    const list = getAddresses();
    return list.find((a) => a.isDefault) || list[0] || null;
  }

  function formatAddress(addr) {
    if (!addr) return "";
    return [addr.house, addr.street, addr.city, addr.state, addr.pin].filter(Boolean).join(", ");
  }

  function ensureSampleOrders() {
    const existing = readJson(ORDERS_KEY, []);
    let seeded = false;
    try {
      seeded = Boolean(localStorage.getItem(ORDERS_SEEDED_KEY));
    } catch {
      seeded = false;
    }

    if (existing.length > 0 || seeded) {
      return existing;
    }

    const now = Date.now();
    const samples = [
      {
        id: "JJS-2601",
        trackingNumber: "WYD-842601",
        createdAt: new Date(now - 26 * 3600 * 1000).toISOString(),
        estimatedDelivery: "Expected within 2 days",
        courier: "Kerala Express Surface",
        customerName: "Ananya Nair",
        phone: "9876543210",
        address: "Green Villa, Meppadi Road, Kalpetta, Wayanad, Kerala, 673121",
        paymentMethod: "UPI",
        paymentStatus: "Paid",
        stepIndex: 2,
        cancelled: false,
        items: [
          {
            key: "periya-peak-tea__500g",
            name: "Periya Peak Tea Powder",
            image: "assets/periya-peak-tea.jpg",
            weight: "500g",
            price: 325,
            qty: 1
          },
          {
            key: "wayanad-cardamom__100g",
            name: "Wayanad Whole Green Cardamom",
            image: "assets/wayanad-spices.jpg",
            weight: "100g",
            price: 280,
            qty: 1
          }
        ],
        subtotal: 605,
        shipping: 0,
        total: 605,
        timeline: [
          { stepIndex: 0, time: new Date(now - 26 * 3600 * 1000).toISOString(), note: "Order received at Meppadi Storefront" },
          { stepIndex: 1, time: new Date(now - 18 * 3600 * 1000).toISOString(), note: "Packed fresh with silica seal" },
          { stepIndex: 2, time: new Date(now - 7 * 3600 * 1000).toISOString(), note: "Left Kalpetta Dispatch Hub" }
        ]
      },
      {
        id: "JJS-2584",
        trackingNumber: "WYD-712584",
        createdAt: new Date(now - 5 * 24 * 3600 * 1000).toISOString(),
        estimatedDelivery: "Delivered",
        courier: "India Post Speed",
        customerName: "Rahul Menon",
        phone: "9847011223",
        address: "Rosewood Cottage, Vythiri Hills, Wayanad, Kerala, 673576",
        paymentMethod: "COD",
        paymentStatus: "Paid on Delivery",
        stepIndex: 4,
        cancelled: false,
        items: [
          {
            key: "meppadi-ctc__500g",
            name: "Meppadi Strong CTC Tea Dust",
            image: "assets/meppadi-ctc.jpg",
            weight: "500g",
            price: 310,
            qty: 1
          },
          {
            key: "home-made-chocolates__250g",
            name: "Home Made Chocolates",
            image: "assets/homemade-chocolates.jpg",
            weight: "250g",
            price: 260,
            qty: 1
          }
        ],
        subtotal: 570,
        shipping: 0,
        total: 570,
        timeline: [
          { stepIndex: 0, time: new Date(now - 5 * 24 * 3600 * 1000).toISOString(), note: "Order confirmed" },
          { stepIndex: 1, time: new Date(now - 4.5 * 24 * 3600 * 1000).toISOString(), note: "Packed at J J SPICES Meppadi" },
          { stepIndex: 2, time: new Date(now - 4 * 24 * 3600 * 1000).toISOString(), note: "Dispatched from Wayanad" },
          { stepIndex: 3, time: new Date(now - 3.2 * 24 * 3600 * 1000).toISOString(), note: "Out for delivery in Vythiri" },
          { stepIndex: 4, time: new Date(now - 3 * 24 * 3600 * 1000).toISOString(), note: "Delivered to Rahul Menon" }
        ]
      }
    ];

    writeJson(ORDERS_KEY, samples);
    try {
      localStorage.setItem(ORDERS_SEEDED_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    return samples;
  }

  function getOrders() {
    return ensureSampleOrders();
  }

  function saveOrdersList(list) {
    writeJson(ORDERS_KEY, list);
  }

  function getOrderById(id) {
    if (!id) return null;
    const target = String(id).trim().toUpperCase();
    return getOrders().find((o) => String(o.id).toUpperCase() === target) || null;
  }

  function saveOrder(payload) {
    const list = getOrders();
    const nowIso = new Date().toISOString();
    const digits = String(payload.id || "").replace(/\D/g, "") || String(Math.floor(1000 + Math.random() * 9000));
    const order = {
      id: payload.id || `JJS-${digits}`,
      trackingNumber: `WYD-${Math.floor(10 + Math.random() * 89)}${digits}`,
      createdAt: nowIso,
      estimatedDelivery: "Expected in 3–5 business days",
      courier: "Kerala Express Surface",
      customerName: (payload.customerName || "Friend").trim(),
      phone: (payload.phone || "").trim(),
      address: (payload.address || "").trim(),
      paymentMethod: payload.paymentMethod || "COD",
      paymentStatus: payload.paymentMethod === "UPI" ? "Pay on Dispatch (UPI)" : "Cash on Delivery",
      stepIndex: 0,
      cancelled: false,
      items: Array.isArray(payload.items) ? payload.items.map((i) => ({ ...i })) : [],
      subtotal: Number(payload.subtotal) || 0,
      shipping: Number(payload.shipping) || 0,
      total: Number(payload.total) || 0,
      timeline: [
        {
          stepIndex: 0,
          time: nowIso,
          note: "Order confirmed at J J SPICES, Meppadi"
        }
      ]
    };

    list.unshift(order);
    saveOrdersList(list);
    try {
      localStorage.setItem(ORDERS_SEEDED_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    return order;
  }

  function advanceOrderStep(id) {
    const list = getOrders();
    const target = String(id || "").trim().toUpperCase();
    const idx = list.findIndex((o) => String(o.id).toUpperCase() === target);
    if (idx === -1) return null;

    const order = { ...list[idx] };
    if (order.cancelled || order.stepIndex >= ORDER_STEPS.length - 1) {
      return order;
    }

    order.stepIndex += 1;
    const step = ORDER_STEPS[order.stepIndex];
    if (order.stepIndex === ORDER_STEPS.length - 1) {
      order.estimatedDelivery = "Delivered";
      if (order.paymentMethod === "COD") {
        order.paymentStatus = "Paid on Delivery";
      } else {
        order.paymentStatus = "Paid";
      }
    }
    order.timeline = [
      ...(order.timeline || []),
      {
        stepIndex: order.stepIndex,
        time: new Date().toISOString(),
        note: step.detail
      }
    ];
    list[idx] = order;
    saveOrdersList(list);
    return order;
  }

  function cancelOrder(id) {
    const list = getOrders();
    const target = String(id || "").trim().toUpperCase();
    const idx = list.findIndex((o) => String(o.id).toUpperCase() === target);
    if (idx === -1) return null;

    const order = { ...list[idx] };
    if (order.stepIndex >= 2 || order.cancelled) {
      return order;
    }
    order.cancelled = true;
    order.estimatedDelivery = "Cancelled";
    order.timeline = [
      ...(order.timeline || []),
      {
        stepIndex: -1,
        time: new Date().toISOString(),
        note: "Order cancelled by customer before dispatch."
      }
    ];
    list[idx] = order;
    saveOrdersList(list);
    return order;
  }

  function formatOrderDate(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return iso;
    }
  }

  function initMoreMenus() {
    const menus = document.querySelectorAll("[data-more-menu]");
    if (!menus.length) return;

    function closeAll(except) {
      menus.forEach((wrap) => {
        if (wrap === except) return;
        const btn = wrap.querySelector("[data-more-btn]");
        const panel = wrap.querySelector("[data-more-dropdown]");
        if (btn) btn.setAttribute("aria-expanded", "false");
        if (panel) panel.classList.remove("is-open");
      });
    }

    menus.forEach((wrap) => {
      const btn = wrap.querySelector("[data-more-btn]");
      const panel = wrap.querySelector("[data-more-dropdown]");
      if (!btn || !panel) return;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !panel.classList.contains("is-open");
        closeAll(willOpen ? wrap : null);
        panel.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });

      panel.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
          closeAll();
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-more-menu]")) {
        closeAll();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAll();
      }
    });
  }

  window.JJAccount = {
    ORDER_STEPS,
    getUser,
    registerAccount,
    signInAccount,
    logout,
    getAddresses,
    addAddress,
    setDefaultAddress,
    deleteAddress,
    getDefaultAddress,
    formatAddress,
    getOrders,
    getOrderById,
    saveOrder,
    advanceOrderStep,
    cancelOrder,
    formatOrderDate
  };

  initMoreMenus();
})();
