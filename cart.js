const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart() {
  cartList.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartList.innerHTML = "<li>🛒 السلة فارغة</li>";
  }

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.title}</span> - <strong>${item.price}$</strong>
      <button onclick="removeItem(${index})">🗑️ حذف</button>
    `;
    cartList.appendChild(li);
  });

  cartTotal.textContent = `الإجمالي: $${total.toFixed(2)}`;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

updateCart();
