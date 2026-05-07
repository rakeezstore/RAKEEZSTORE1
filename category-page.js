const categoryGrid = document.getElementById("categoryProducts");
const categoriesText = document.body.dataset.categories || document.body.dataset.category || "";
const categories = categoriesText.split(",").map((cat) => cat.trim()).filter(Boolean);

function renderCategoryProducts() {
  if (!categoryGrid || categories.length === 0) return;

  categoryGrid.innerHTML = "";

  Object.entries(products).forEach(([id, product]) => {
    if (!categories.includes(product.category)) return;

    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img src="../${product.image}" alt="${product.title}">
        <span class="product-badge">${product.category}</span>
      </div>

      <div class="product-content">
        <h3>${product.title}</h3>
        <p>${product.description}</p>

        <div class="product-footer">
          <span class="product-price">${product.price}</span>
          <a href="../product.html?id=${id}" class="buy-btn">عرض المنتج</a>
        </div>
      </div>
    `;

    categoryGrid.appendChild(card);
  });

  if (categoryGrid.innerHTML === "") {
    categoryGrid.innerHTML = `
      <div class="empty-products">
        <h3>ما فيه منتجات هنا</h3>
        <p>تأكد من التصنيف داخل products-data.js</p>
      </div>
    `;
  }
}

renderCategoryProducts();