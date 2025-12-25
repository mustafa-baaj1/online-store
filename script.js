const productsContainer = document.getElementById("products-container");
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let productsData = [];

// جلب المنتجات من API
async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    productsData = await response.json();
    displayProducts(productsData);
  } catch (error) {
    console.error("خطأ في جلب المنتجات:", error);
  }
}

function displayProducts(products) {
  productsContainer.innerHTML = "";
  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product-card");
    div.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <h3>${product.title}</h3>
      <p class="price">${product.price} $</p>
      <div class="buttons">
        <button onclick="addToCart('${product.title}', ${product.price})">➕ إضافة إلى السلة</button>
        <button class="delete" onclick="deleteProduct(${product.id})">🗑️ حذف المنتج</button>
      </div>
    `;
    productsContainer.appendChild(div);
  });
}

// إضافة للسلة
function addToCart(title, price) {
  cart.push({ title, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("✅ تمت إضافة المنتج إلى السلة");
}

// حذف منتج من العرض
function deleteProduct(id) {
  productsData = productsData.filter(p => p.id !== id);
  displayProducts(productsData);
}

fetchProducts();

function displayProducts(products) {
  productsContainer.innerHTML = "";
  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product-card");
    div.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <h3>${product.title}</h3>
      <p class="price">${product.price} $</p>
      <div class="buttons">
        <button class="add" onclick="addToCart('${product.title}', ${product.price})">➕ إضافة إلى السلة</button>
        <button class="delete" onclick="deleteProduct(${product.id})">🗑️ حذف المنتج</button>
      </div>
    `;
    productsContainer.appendChild(div);
  });
}
