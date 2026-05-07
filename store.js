const productsGrid = document.getElementById("productsGrid");
const productSearch = document.getElementById("productSearch");
const filterButtons = document.querySelectorAll(".products-filter button");

let currentCategory = "all";

function renderStoreProducts() {
  if (!productsGrid) return;

  const searchValue = productSearch.value.trim().toLowerCase();

  productsGrid.innerHTML = "";

  Object.entries(products).forEach(([id, product]) => {
    const title = product.title.toLowerCase();
    const desc = product.description.toLowerCase();
    const category = product.category;

    const matchSearch =
      title.includes(searchValue) ||
      desc.includes(searchValue) ||
      category.includes(searchValue);

    const matchCategory =
      currentCategory === "all" || category === currentCategory;

    if (!matchSearch || !matchCategory) return;

    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.title}">
        <span class="product-badge">${product.category}</span>
      </div>

      <div class="product-content">
        <h3>${product.title}</h3>
        <p>${product.description}</p>

        <div class="product-footer">
          <span class="product-price">${product.price}</span>
          <a href="product.html?id=${id}" class="buy-btn">عرض المنتج</a>
        </div>
      </div>
    `;

    productsGrid.appendChild(card);
  });

  if (productsGrid.innerHTML === "") {
    productsGrid.innerHTML = `
      <div class="empty-products">
        <h3>ما لقينا منتجات</h3>
        <p>جرّب كلمة بحث أو تصنيف ثاني.</p>
      </div>
    `;
  }
}

if (productSearch) {
  productSearch.addEventListener("input", renderStoreProducts);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    currentCategory = button.dataset.category;
    renderStoreProducts();
  });
});

renderStoreProducts();