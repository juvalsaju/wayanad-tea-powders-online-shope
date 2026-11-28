(() => {
  const api = window.JJAccount;
  if (!api) return;

  const CART_KEY = "wayanad_tea_cart_v1";
  const STEPS = api.ORDER_STEPS || [];

  const state = {
    filter: "all",
    selectedId: null
  };

  const trackForm = document.getElementById("trackForm");
  const trackOrderInput = document.getElementById("trackOrderInput");
  const trackMsg = document.getElementById("trackMsg");
  const trackTitle = document.getElementById("trackTitle");
  const trackStatusPill = document.getElementById("trackStatusPill");
  const trackingContent = document.getElementById("trackingContent");
  const orderDetailsContent = document.getElementById("orderDetailsContent");
  const ordersHistoryList = document.getElementById("ordersHistoryList");
  const orderFilterBar = document.getElementById("orderFilterBar");
  const printReceiptBtn = document.getElementById("printReceiptBtn");
  const ordersCartCount = document.getElementById("ordersCartCount");
  const ordersLoginBtn = document.getElementById("ordersLoginBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function inr(n) {
    return `₹${Number(n) || 0}`;
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2300);
  }

  function showMsg(text, isError) {
    if (!text) {
      trackMsg.hidden = true;
      return;
    }
    trackMsg.hidden = false;
    trackMsg.textContent = text;
    trackMsg.className = `inline-msg ${isError ? "is-error" : "is-success"}`;
  }

  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function syncHeaderMeta() {
    const count = getCart().reduce((s, i) => s + (i.qty || 0), 0);
    if (ordersCartCount) ordersCartCount.textContent = String(count);

    const user = api.getUser();
    if (ordersLoginBtn && user && user.name) {
      ordersLoginBtn.textContent = `Hi, ${user.name.split(" ")[0]}`;
    }
  }

  function getOrderStatusInfo(order) {
    if (order.cancelled) {
      return { label: "Cancelled", cls: "is-cancelled" };
    }
    if (order.stepIndex >= STEPS.length - 1) {
      return { label: "Delivered", cls: "is-delivered" };
    }
    const step = STEPS[order.stepIndex] || STEPS[0];
    return { label: step ? step.label : "Active", cls: "is-active" };
  }

  function getFilteredOrders() {
    const all = api.getOrders();
    if (state.filter === "active") {
      return all.filter((o) => !o.cancelled && o.stepIndex < STEPS.length - 1);
    }
    if (state.filter === "delivered") {
      return all.filter((o) => !o.cancelled && o.stepIndex >= STEPS.length - 1);
    }
    if (state.filter === "cancelled") {
      return all.filter((o) => o.cancelled);
    }
    return all;
  }

  function selectOrder(id, updateUrl = true) {
    state.selectedId = id;
    if (updateUrl && id) {
      const url = new URL(window.location.href);
      url.searchParams.set("id", id);
      window.history.replaceState({}, "", url.toString());
    }
    renderAll();
  }

  function renderHistory() {
    const orders = getFilteredOrders();
    if (orders.length === 0) {
      ordersHistoryList.innerHTML = `
        <div class="info-card">
          <h3>No orders found</h3>
          <p>No orders match this filter yet. Place an order from the shop to track it here.</p>
        </div>
      `;
      return;
    }

    ordersHistoryList.innerHTML = orders
      .map((order) => {
        const status = getOrderStatusInfo(order);
        const itemCount = (order.items || []).reduce((s, i) => s + (i.qty || 1), 0);
        const isSelected = order.id === state.selectedId;
        return `
          <button type="button" class="order-history-card ${isSelected ? "is-selected" : ""}" data-select-order="${escapeHtml(order.id)}">
            <div class="order-history-top">
              <strong>${escapeHtml(order.id)}</strong>
              <span class="order-status-pill ${status.cls}">${escapeHtml(status.label)}</span>
            </div>
            <div class="order-history-meta">
              <span>${itemCount} ${itemCount === 1 ? "item" : "items"} &bull; ${inr(order.total)}</span>
              <small>${escapeHtml(api.formatOrderDate(order.createdAt))}</small>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderSelectedOrder() {
    const order = api.getOrderById(state.selectedId) || api.getOrders()[0] || null;
    if (!order) {
      trackTitle.textContent = "No orders yet";
      trackStatusPill.textContent = "Empty";
      trackStatusPill.className = "order-status-pill";
      trackingContent.innerHTML = `<p class="muted">You haven't placed any orders yet. Visit the <a href="index.html#shop" style="color:var(--green-text); font-weight:600; text-decoration:underline;">shop</a> to get started!</p>`;
      orderDetailsContent.innerHTML = `<p class="muted">Order details will appear here once an order is selected.</p>`;
      printReceiptBtn.disabled = true;
      return;
    }

    state.selectedId = order.id;
    printReceiptBtn.disabled = false;
    const status = getOrderStatusInfo(order);
    trackTitle.textContent = `Order ${order.id}`;
    trackStatusPill.textContent = status.label;
    trackStatusPill.className = `order-status-pill ${status.cls}`;

    const timelineMap = new Map((order.timeline || []).map((t) => [t.stepIndex, t]));

    const stepsHtml = STEPS.map((step, idx) => {
      let stepCls = "";
      if (order.cancelled) {
        stepCls = idx <= order.stepIndex ? "is-done" : "is-cancelled";
      } else if (idx < order.stepIndex) {
        stepCls = "is-done";
      } else if (idx === order.stepIndex) {
        stepCls = order.stepIndex === STEPS.length - 1 ? "is-done" : "is-current";
      }
      const event = timelineMap.get(idx);
      const timeStr = event ? api.formatOrderDate(event.time) : "Pending";
      return `
        <li class="track-step ${stepCls}">
          <span class="track-dot" aria-hidden="true">${idx < order.stepIndex || (!order.cancelled && idx === STEPS.length - 1 && order.stepIndex === STEPS.length - 1) ? "&#10003;" : idx + 1}</span>
          <div class="track-step-body">
            <div class="track-step-top">
              <strong>${escapeHtml(step.label)}</strong>
              <small class="muted">${escapeHtml(timeStr)}</small>
            </div>
            <p class="muted">${escapeHtml(event ? event.note : step.detail)}</p>
          </div>
        </li>
      `;
    }).join("");

    const canAdvance = !order.cancelled && order.stepIndex < STEPS.length - 1;
    const canCancel = !order.cancelled && order.stepIndex < 2;

    trackingContent.innerHTML = `
      <div class="order-meta-grid">
        <div class="meta-tile">
          <span>Tracking ID</span>
          <strong>${escapeHtml(order.trackingNumber)}</strong>
        </div>
        <div class="meta-tile">
          <span>Courier Partner</span>
          <strong>${escapeHtml(order.courier || "Kerala Express")}</strong>
        </div>
        <div class="meta-tile">
          <span>Delivery Estimate</span>
          <strong>${escapeHtml(order.estimatedDelivery)}</strong>
        </div>
      </div>

      ${
        order.cancelled
          ? `<div class="inline-msg is-error" style="margin-top:1rem;">This order was cancelled before dispatch.</div>`
          : ""
      }

      <ol class="track-steps">${stepsHtml}</ol>

      <div class="hero-actions" style="margin-top:1.2rem;">
        ${
          canAdvance
            ? `<button type="button" id="advanceStepBtn" class="btn btn-green">Update Next Tracking Step</button>`
            : ""
        }
        <button type="button" id="reorderBtn" class="btn btn-outline">Reorder Items</button>
        ${
          canCancel
            ? `<button type="button" id="cancelOrderBtn" class="btn btn-amber">Cancel Order</button>`
            : ""
        }
      </div>
    `;

    const itemsHtml = (order.items || [])
      .map(
        (item) => `
          <div class="order-item-row">
            <img src="${escapeHtml(item.image || "assets/hero-tea.jpg")}" alt="${escapeHtml(item.name)}" />
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              <div class="muted" style="font-size:0.84rem;">${escapeHtml(item.weight)} &bull; ${inr(item.price)} &times; ${item.qty}</div>
            </div>
            <strong class="order-line-price">${inr((item.price || 0) * (item.qty || 1))}</strong>
          </div>
        `
      )
      .join("");

    orderDetailsContent.innerHTML = `
      <div class="order-meta-grid" style="margin-bottom:1.15rem;">
        <div class="meta-tile">
          <span>Order Placed</span>
          <strong>${escapeHtml(api.formatOrderDate(order.createdAt))}</strong>
        </div>
        <div class="meta-tile">
          <span>Payment Mode</span>
          <strong>${escapeHtml(order.paymentMethod)} (${escapeHtml(order.paymentStatus)})</strong>
        </div>
        <div class="meta-tile">
          <span>Order Total</span>
          <strong>${inr(order.total)}</strong>
        </div>
      </div>

      <div class="delivery-info-box">
        <span class="addr-label">Shipping To</span>
        <h3 style="margin:0.2rem 0 0.25rem; font-size:1.05rem;">${escapeHtml(order.customerName)}</h3>
        <p class="muted" style="font-size:0.9rem;">${escapeHtml(order.address)}</p>
        <p class="muted" style="font-size:0.85rem; margin-top:0.2rem;">Phone: ${escapeHtml(order.phone)}</p>
      </div>

      <h3 style="font-size:1.05rem; margin:1.25rem 0 0.65rem;">Items in This Order (${(order.items || []).length})</h3>
      <div class="order-items-list">${itemsHtml}</div>

      <div class="totals order-totals-box">
        <div><span>Items Subtotal</span><strong>${inr(order.subtotal)}</strong></div>
        <div><span>Delivery Charge</span><strong>${order.shipping === 0 ? "Free" : inr(order.shipping)}</strong></div>
        <div class="grand-total"><span>Grand Total</span><strong>${inr(order.total)}</strong></div>
      </div>
    `;

    const advBtn = document.getElementById("advanceStepBtn");
    if (advBtn) {
      advBtn.addEventListener("click", () => {
        const updated = api.advanceOrderStep(order.id);
        if (updated) {
          const nextStep = STEPS[updated.stepIndex];
          toast(`Order ${updated.id} updated: ${nextStep ? nextStep.label : "Updated"}`);
          renderAll();
        }
      });
    }

    const cancelBtn = document.getElementById("cancelOrderBtn");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        const updated = api.cancelOrder(order.id);
        if (updated && updated.cancelled) {
          toast(`Order ${updated.id} cancelled`);
          renderAll();
        }
      });
    }

    const reorderBtn = document.getElementById("reorderBtn");
    if (reorderBtn) {
      reorderBtn.addEventListener("click", () => {
        const cart = getCart();
        (order.items || []).forEach((item) => {
          const found = cart.find((c) => c.key === item.key);
          if (found) {
            found.qty += item.qty || 1;
          } else {
            cart.push({ ...item, qty: item.qty || 1 });
          }
        });
        try {
          localStorage.setItem(CART_KEY, JSON.stringify(cart));
        } catch {
          // Ignore storage errors
        }
        syncHeaderMeta();
        toast(`Added items from ${order.id} to your cart`);
      });
    }
  }

  function renderAll() {
    renderSelectedOrder();
    renderHistory();
  }

  trackForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = trackOrderInput.value.trim();
    if (!query) {
      showMsg("Please enter an Order ID (for example, JJS-2601).", true);
      return;
    }

    const found = api.getOrderById(query);
    if (!found) {
      showMsg(`No order found with ID "${query}". Try JJS-2601 or pick an order from Your Orders.`, true);
      return;
    }

    showMsg(`Showing live tracking & order details for ${found.id}.`, false);
    state.filter = "all";
    orderFilterBar.querySelectorAll(".pill").forEach((p) => {
      p.classList.toggle("is-active", p.dataset.ofilter === "all");
    });
    selectOrder(found.id);
  });

  orderFilterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ofilter]");
    if (!btn) return;
    state.filter = btn.dataset.ofilter;
    orderFilterBar.querySelectorAll(".pill").forEach((p) => p.classList.toggle("is-active", p === btn));
    renderHistory();
  });

  ordersHistoryList.addEventListener("click", (e) => {
    const card = e.target.closest("[data-select-order]");
    if (!card) return;
    showMsg("");
    selectOrder(card.dataset.selectOrder);
  });

  printReceiptBtn.addEventListener("click", () => {
    window.print();
  });

  // Initialize from URL ?id=... if present
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get("id");
  if (queryId) {
    const found = api.getOrderById(queryId);
    if (found) {
      state.selectedId = found.id;
      trackOrderInput.value = found.id;
    } else {
      showMsg(`Order "${queryId}" was not found. Showing your most recent order instead.`, true);
    }
  }

  if (!state.selectedId) {
    const all = api.getOrders();
    if (all.length > 0) {
      state.selectedId = all[0].id;
    }
  }

  syncHeaderMeta();
  renderAll();
})();
