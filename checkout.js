document.addEventListener("DOMContentLoaded", function () {

  const PRODUCTS = {
    combo: {
      name: "Combo",
      prices: { sixmonths: 59, annual: 499, lifetime: 999 }
    },
    sp500: {
      name: "S&P 500 Index EA",
      prices: { sixmonths: 59, annual: 499, lifetime: 999 }
    },
    nasdaq: {
      name: "NASDAQ 100 Index EA",
      prices: { sixmonths: 69, annual: 549, lifetime: 1099 }
    },
    dax: {
      name: "DAX 40 Index EA",
      prices: { sixmonths: 59, annual: 499, lifetime: 999 }
    },
    fr40: {
      name: "FR 40 Index EA",
      prices: { sixmonths: 49, annual: 449, lifetime: 899 }
    },
    eth: {
      name: "ETHUSD EA",
      prices: { sixmonths: 79, annual: 699, lifetime: 1299 }
    },
    course: {
      name: "Foundations of Algorithmic Trading",
      prices: { single: 199 }
    },
    mentorship: {
      name: "Guided Mentorship",
      prices: {
        qa: 79,
        review: 149,
        project: 249
      }
    }
  };

  const params = new URLSearchParams(window.location.search);

  const productKey = params.get("product");
  const license = params.get("license");
  const language = params.get("language") || "en";

  if (!PRODUCTS[productKey] || !PRODUCTS[productKey].prices[license]) {
    document.getElementById("product-name").textContent = "Invalid product";
    return;
  }

  const product = PRODUCTS[productKey];
  const price = product.prices[license];

  document.getElementById("product-name").textContent = product.name;
  document.getElementById("product-license").textContent = license;
  document.getElementById("product-language").textContent =
    language === "es" ? "Spanish" : "English";
  document.getElementById("product-price").textContent = `€${price.toFixed(2)}`;

 async function loadUserEmail() {
  try {
    const res = await fetch("api/check-session.php");
    const data = await res.json();

    if (data.loggedIn && data.email) {
      document.getElementById("user-email").textContent = data.email;
    } else {
      document.getElementById("user-email").textContent = "—";
    }
  } catch {
    document.getElementById("user-email").textContent = "—";
  }
}

loadUserEmail();

  let originalPrice = price;
  let discountAmount = 0;

  const finalPriceEl = document.getElementById("final-price");
  const discountEl = document.getElementById("discount-amount");
  const applyBtn = document.getElementById("apply-coupon");

  function updateTotals() {
    const finalPrice = originalPrice - discountAmount;
    discountEl.textContent = `-€${discountAmount.toFixed(2)}`;
    finalPriceEl.textContent = `€${finalPrice.toFixed(2)}`;

    document.getElementById("payment-link").href =
      `payment.html?product=${productKey}&license=${license}&language=${language}&price=${finalPrice}`;
  }

  applyBtn.addEventListener("click", async function () {

    const code = document.getElementById("coupon-code").value.trim();
    if (!code) return;

    const res = await fetch("api/validate-coupon.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code })
    });

    const data = await res.json();

    if (!data.valid) {
      alert("Invalid or expired code");
      return;
    }

    discountAmount = originalPrice * (data.discount_percent / 100);
    updateTotals();
  });

  updateTotals();

});