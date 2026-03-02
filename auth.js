let isLoggedIn = false;
let authMode = "login";
let pendingCheckoutUrl = null;

/* ================= MODAL ================= */


function openAuthModal() {
  authMode = "login";

  document.getElementById("authTitle").textContent = "Login";
  document.getElementById("mainAuthBtn").textContent = "Login";
  document.getElementById("authConfirm").style.display = "none";

  document.getElementById("toggleAuthMode").innerHTML = `
    Don't have an account? 
    <span class="register-pill">Register</span>
  `;

  document.getElementById("authEmail").value = "";
  document.getElementById("authPassword").value = "";
  document.getElementById("authConfirm").value = "";

  document.getElementById("authModal").style.display = "flex";
}

function closeAuthModal() {
  document.getElementById("authModal").style.display = "none";
}

/* ================= LOGIN ================= */

async function login() {
  const email = document.getElementById("authEmail").value;
  const password = document.getElementById("authPassword").value;

  const res = await fetch("api/login.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.status === "success") {
    isLoggedIn = true;
    updateAuthButtons();
    closeAuthModal();

    // 🔥 Si intentaba ir a checkout, lo mandamos
    if (pendingCheckoutUrl) {
      const url = pendingCheckoutUrl;
      pendingCheckoutUrl = null;
      window.location.href = url;
    }
  }
}

/* ================= REGISTER ================= */

async function registerUser() {
  const email = document.getElementById("authEmail").value;
  const password = document.getElementById("authPassword").value;
  const confirm = document.getElementById("authConfirm").value;

  if (password !== confirm) return;

  const res = await fetch("api/register.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.status === "success") {
    isLoggedIn = true;
    updateAuthButtons();
    closeAuthModal();

    if (pendingCheckoutUrl) {
      const url = pendingCheckoutUrl;
      pendingCheckoutUrl = null;
      window.location.href = url;
    }
  }
}

/* ================= SESSION ================= */

async function checkSession() {
  try {
    const res = await fetch("api/check-session.php");
    const data = await res.json();

    isLoggedIn = data.loggedIn;

    if (data.loggedIn && data.email) {
      window.currentUserEmail = data.email;
    } else {
      window.currentUserEmail = null;
    }

    updateAuthButtons();
  } catch (error) {
    console.log("Session check failed");
  }
}

async function logout() {
  await fetch("api/logout.php");
  isLoggedIn = false;
  updateAuthButtons();
}

function handleAuthClick() {
  if (isLoggedIn) {
    logout();
  } else {
    openAuthModal();
  }
}

function updateAuthButtons() {
  document.querySelectorAll(".authButton").forEach(btn => {
    btn.textContent = isLoggedIn ? "LOGOUT" : "LOGIN";
  });
}

/* ================= CHECKOUT PROTECTION ================= */

function protectCheckoutButtons() {
  document.querySelectorAll("[data-checkout]").forEach(btn => {
    btn.addEventListener("click", function (e) {
      if (!isLoggedIn) {
        e.preventDefault();
        pendingCheckoutUrl = btn.getAttribute("href");
        openAuthModal();
      }
    });
  });
}

/* ================= INIT SAFE ================= */

function initAuth() {

  // LOGIN / LOGOUT buttons
  document.querySelectorAll(".authButton").forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      handleAuthClick();
    });
  });

  checkSession();
  protectCheckoutButtons();

  // Toggle login/register
  const toggle = document.getElementById("toggleAuthMode");
  if (toggle) {
    toggle.addEventListener("click", function() {

      if (authMode === "login") {
        authMode = "register";
        document.getElementById("authTitle").textContent = "Register";
        document.getElementById("mainAuthBtn").textContent = "Create account";
        document.getElementById("authConfirm").style.display = "block";
        this.innerHTML = `
          Already have an account? 
          <span class="register-pill">Login</span>
        `;
      } else {
        authMode = "login";
        document.getElementById("authTitle").textContent = "Login";
        document.getElementById("mainAuthBtn").textContent = "Login";
        document.getElementById("authConfirm").style.display = "none";
        this.innerHTML = `
          Don't have an account? 
          <span class="register-pill">Register</span>
        `;
      }

    });
  }

  // Main modal button
  const mainBtn = document.getElementById("mainAuthBtn");
  if (mainBtn) {
    mainBtn.addEventListener("click", function() {
      if (authMode === "login") {
        login();
      } else {
        registerUser();
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAuth);
} else {
  initAuth();
}