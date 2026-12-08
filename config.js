/* =========================================================
   SITE SETTINGS — edit only this file to update every page
   ========================================================= */
const SITE = {
  email:      "chandanake@outlook.com",            // your contact email
  payhere: {                                        // PayHere Pay Button (from PayHere dashboard)
    id:     "o7ecee351",
    type:   "SANDBOX",                              // change to "LIVE" when approved
    script: "https://sandbox.payhere.lk/payhere.pay.button.js",
  },
  payhereLink:"YOUR-PAYHERE-LINK",                 // PayHere payment link (main "Pay with Card" button)
  paypalLink: "https://www.paypal.com/ncp/payment/YOUR-LINK-ID", // PayPal > Pay Links & Buttons
  price:      "LKR 3,200",                          // ITRAF e-book price shown on the site (LKR)
  priceUSD:   "USD 10.00",                          // approx. USD price (shown for reference + used for PayPal)
  paypalEmail:"chandanake@outlook.com",             // PayPal email buyers send money to
};

/* ---- do not edit below this line ---- */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-email]").forEach(a => { a.href = "mailto:" + SITE.email; if (a.dataset.email === "text") a.textContent = SITE.email; });
  document.querySelectorAll("[data-paypal]").forEach(a => a.href = SITE.paypalLink);
  document.querySelectorAll("[data-price]").forEach(el => el.textContent = SITE.price);
  document.querySelectorAll("[data-price-usd]").forEach(el => el.textContent = SITE.priceUSD || "");
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-links");
  if (toggle && menu) toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
});
