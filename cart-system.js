function getCart() {
  return JSON.parse(localStorage.getItem("rakeezCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("rakeezCart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId) {
  const cart = getCart();
  const item = cart.find(p => p.id === productId);

  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  showToast("تمت إضافة المنتج للسلة");
}

function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (!el) return;

  const total = getCart().reduce((sum, i) => sum + i.quantity, 0);
  el.textContent = total;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = msg;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

updateCartCount();