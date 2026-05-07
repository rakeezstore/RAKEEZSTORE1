const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const product = products[productId];

if (product) {
  document.title = `${product.title} | ركيز`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value || "";
  };

  setText("breadcrumbProductTitle", product.title);
  setText("productTitle", product.title);
  setText("productCategory", product.category);
  setText("productPrice", product.price);
  setText("productOldPrice", product.oldPrice || "");
  setText("productDesc", product.description);
  setText("productLongDesc", product.description);
  setText("stickyProductTitle", product.title);
  setText("stickyProductPrice", product.price);

  const productImage = document.getElementById("productImage");
  const thumbs = [
    document.getElementById("productThumb1"),
    document.getElementById("productThumb2"),
    document.getElementById("productThumb3")
  ];

  if (productImage) {
    productImage.src = product.image;
    productImage.alt = product.title;
  }

  thumbs.forEach((thumb) => {
    if (!thumb) return;
    thumb.src = product.image;
    thumb.alt = product.title;

    thumb.addEventListener("click", () => {
      if (productImage) productImage.src = thumb.src;
    });
  });

  const featuresList = document.getElementById("productFeatures");
  const includesList = document.getElementById("productIncludes");

  if (featuresList) featuresList.innerHTML = "";
  if (includesList) includesList.innerHTML = "";

  if (Array.isArray(product.features)) {
    product.features.forEach((feature) => {
      if (featuresList) {
        const li = document.createElement("li");
        li.textContent = feature;
        featuresList.appendChild(li);
      }

      if (includesList) {
        const li = document.createElement("li");
        li.textContent = feature;
        includesList.appendChild(li);
      }
    });
  }

  const optionsBox = document.getElementById("productOptionsBox");
  const optionsTitle = document.getElementById("productOptionsTitle");
  const optionsList = document.getElementById("productOptions");

  if (optionsBox && optionsTitle && optionsList) {
    if (product.options && product.options.length > 0) {
      optionsBox.style.display = "block";
      optionsTitle.textContent = product.optionsTitle || "خيارات المنتج";
      optionsList.innerHTML = "";

      product.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "product-option-btn";
        button.textContent = option;

        if (index === 0) button.classList.add("active");

        button.addEventListener("click", () => {
          document.querySelectorAll(".product-option-btn").forEach((btn) => {
            btn.classList.remove("active");
          });

          button.classList.add("active");
        });

        optionsList.appendChild(button);
      });
    } else {
      optionsBox.style.display = "none";
    }
  }
} else {
  const title = document.getElementById("productTitle");
  const desc = document.getElementById("productDesc");

  if (title) title.textContent = "المنتج غير موجود";
  if (desc) desc.textContent = "تأكد من رابط المنتج.";
}

function handleAddToCart() {
  if (!productId || !product) return;

  addToCart(productId);
}

function handleBuyNow() {
  if (!productId || !product) return;

  addToCart(productId);
  window.location.href = "cart.html";
}

document.getElementById("addToCartBtn")?.addEventListener("click", handleAddToCart);
document.getElementById("buyNowBtn")?.addEventListener("click", handleBuyNow);
document.getElementById("stickyAddToCart")?.addEventListener("click", handleAddToCart);
document.getElementById("stickyBuyNow")?.addEventListener("click", handleBuyNow);