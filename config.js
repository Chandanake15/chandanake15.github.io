/* =========================================================
   SITE SETTINGS — edit only this file to update every page
   ========================================================= */
const SITE = {
  email:      "chandanake@outlook.com",            // your contact email
  linkedin:   linkedin:   "https://www.linkedin.com/in/chandana-gunasiri-47b792255",
payhere: {
  id:     "o7ecee351",
  type:   "SANDBOX",
  script: "https://sandbox.payhere.lk/payhere.pay.button.js",
},
  paypalLink: "https://www.paypal.com/ncp/payment/YOUR-LINK-ID", // PayPal > Pay Links & Buttons
  price:      "USD 10.00",                          // ITRAF e-book price
  paypalEmail:"chandanake@outlook.com",
};

/* ---- do not edit below this line ---- */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-email]").forEach(a => { a.href = "mailto:" + SITE.email; if (a.dataset.email === "text") a.textContent = SITE.email; });
  document.querySelectorAll("[data-linkedin]").forEach(a => a.href = SITE.linkedin);
  document.querySelectorAll("[data-paypal]").forEach(a => a.href = SITE.paypalLink);
  document.querySelectorAll("[data-price]").forEach(el => el.textContent = SITE.price);
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-links");
  if (toggle && menu) toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
});
