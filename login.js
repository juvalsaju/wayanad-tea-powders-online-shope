(() => {
  const api = window.JJAccount;
  if (!api) return;

  const signedInCard = document.getElementById("signedInCard");
  const authCard = document.getElementById("authCard");
  const welcomeHeading = document.getElementById("welcomeHeading");
  const userMeta = document.getElementById("userMeta");
  const logoutBtn = document.getElementById("logoutBtn");

  const signInForm = document.getElementById("signInForm");
  const registerForm = document.getElementById("registerForm");
  const authMsg = document.getElementById("authMsg");
  const tabBtns = document.querySelectorAll("[data-auth-tab]");

  function showMsg(text, isError) {
    authMsg.hidden = false;
    authMsg.textContent = text;
    authMsg.className = `inline-msg ${isError ? "is-error" : "is-success"}`;
  }

  function renderView() {
    const user = api.getUser();
    if (user) {
      signedInCard.hidden = false;
      authCard.hidden = true;
      welcomeHeading.textContent = `Welcome, ${user.name}!`;
      userMeta.textContent = `Signed in as ${user.email}${user.phone ? " • " + user.phone : ""}`;
    } else {
      signedInCard.hidden = true;
      authCard.hidden = false;
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.authTab;
      tabBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      signInForm.hidden = mode !== "signin";
      registerForm.hidden = mode !== "register";
      authMsg.hidden = true;
    });
  });

  signInForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const res = api.signInAccount(
      document.getElementById("siIdentifier").value,
      document.getElementById("siPassword").value
    );
    if (!res.ok) {
      showMsg(res.error, true);
      return;
    }
    signInForm.reset();
    authMsg.hidden = true;
    renderView();
  });

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const res = api.registerAccount({
      name: document.getElementById("regName").value,
      email: document.getElementById("regEmail").value,
      phone: document.getElementById("regPhone").value,
      password: document.getElementById("regPassword").value
    });
    if (!res.ok) {
      showMsg(res.error, true);
      return;
    }
    registerForm.reset();
    authMsg.hidden = true;
    renderView();
  });

  logoutBtn.addEventListener("click", () => {
    api.logout();
    renderView();
  });

  renderView();
})();
