(() => {
  const api = window.JJAccount;
  if (!api) return;

  const addressForm = document.getElementById("addressForm");
  const addressList = document.getElementById("addressList");
  const addrMsg = document.getElementById("addrMsg");
  const accountChip = document.getElementById("accountChip");
  const navLoginLink = document.getElementById("navLoginLink");

  const adrName = document.getElementById("adrName");
  const adrPhone = document.getElementById("adrPhone");

  function syncUser() {
    const user = api.getUser();
    if (user) {
      accountChip.textContent = `Account: ${user.name}`;
      navLoginLink.textContent = `Hi, ${user.name.split(" ")[0]}`;
      if (!adrName.value) adrName.value = user.name || "";
      if (!adrPhone.value) adrPhone.value = user.phone || "";
    }
  }

  function showMsg(text) {
    addrMsg.hidden = false;
    addrMsg.textContent = text;
    addrMsg.className = "inline-msg is-success";
  }

  function renderAddresses() {
    const list = api.getAddresses();
    if (list.length === 0) {
      addressList.innerHTML = `
        <div class="info-card">
          <h3>No addresses saved yet</h3>
          <p>Fill out the form on the left to save your home or work delivery address.</p>
        </div>
      `;
      return;
    }

    addressList.innerHTML = list
      .map(
        (a) => `
          <article class="address-card ${a.isDefault ? "is-default" : ""}">
            <div class="addr-head">
              <span class="addr-label">${escapeHtml(a.label)}</span>
              ${a.isDefault ? '<span class="default-badge">Default</span>' : ""}
            </div>
            <h3>${escapeHtml(a.name)}</h3>
            <p class="muted" style="font-size:0.9rem; margin:0.25rem 0;">${escapeHtml(api.formatAddress(a))}</p>
            <p class="muted" style="font-size:0.84rem; margin:0 0 0.9rem;">Phone: ${escapeHtml(a.phone)}</p>
            <div class="hero-actions">
              ${
                a.isDefault
                  ? ""
                  : `<button type="button" class="btn btn-outline" data-default="${a.id}">Set Default</button>`
              }
              <button type="button" class="btn btn-amber" data-delete="${a.id}">Delete</button>
            </div>
          </article>
        `
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  addressForm.addEventListener("submit", (e) => {
    e.preventDefault();
    api.addAddress({
      name: adrName.value,
      phone: adrPhone.value,
      house: document.getElementById("adrHouse").value,
      street: document.getElementById("adrStreet").value,
      city: document.getElementById("adrCity").value,
      state: document.getElementById("adrState").value,
      pin: document.getElementById("adrPin").value,
      label: document.getElementById("adrLabel").value,
      isDefault: document.getElementById("adrDefault").checked
    });

    addressForm.reset();
    document.getElementById("adrState").value = "Wayanad, Kerala";
    document.getElementById("adrDefault").checked = true;
    syncUser();
    renderAddresses();
    showMsg("Delivery address saved! It will appear automatically at checkout.");
  });

  addressList.addEventListener("click", (e) => {
    const defBtn = e.target.closest("[data-default]");
    if (defBtn) {
      api.setDefaultAddress(defBtn.dataset.default);
      renderAddresses();
      return;
    }
    const delBtn = e.target.closest("[data-delete]");
    if (delBtn) {
      api.deleteAddress(delBtn.dataset.delete);
      renderAddresses();
    }
  });

  syncUser();
  renderAddresses();
})();
