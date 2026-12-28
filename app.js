const $ = (selector) => document.querySelector(selector);
let cartItems = 0;
let language = "ar";
const cartPanel = $("#cartPanel");
const scrim = $("#scrim");
function setCart(open) {
  cartPanel.classList.toggle("open", open);
  scrim.classList.toggle("show", open);
  cartPanel.setAttribute("aria-hidden", String(!open));
}
$("#cartToggle").addEventListener("click", () => setCart(true));
$("#cartClose").addEventListener("click", () => setCart(false));
scrim.addEventListener("click", () => setCart(false));
$("#addPack").addEventListener("click", () => {
  cartItems += 1;
  $("#cartCount").textContent = cartItems;
  $("#cartMessage").textContent = language === "ar" ? `حزمة صانع Reels — الكمية: ${cartItems}` : `Reels Creator Pack — Quantity: ${cartItems}`;
  setCart(true);
});
$("#languageToggle").addEventListener("click", () => {
  language = language === "ar" ? "en" : "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dir = document.documentElement.dir;
  $("#languageToggle").textContent = language === "ar" ? "EN" : "ع";
  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  $("#cartMessage").textContent = cartItems
    ? (language === "ar" ? `حزمة صانع Reels — الكمية: ${cartItems}` : `Reels Creator Pack — Quantity: ${cartItems}`)
    : (language === "ar" ? "السلة فارغة." : "Your cart is empty.");
});
$("#year").textContent = new Date().getFullYear();