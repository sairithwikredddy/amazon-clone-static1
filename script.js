// Simple static product data
const products = [
  {
    id: 1,
    title: "Redmi Note 13 5G (Arctic White, 8GB RAM, 256GB Storage)",
    brand: "Redmi",
    price: 18999,
    mrp: 21999,
    rating: 4,
    ratingCount: 2345,
    image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg",
  },
  {
    id: 2,
    title: "Samsung Galaxy M35 5G (Lilac Blue, 8GB RAM, 256GB Storage)",
    brand: "Samsung",
    price: 23999,
    mrp: 27999,
    rating: 5,
    ratingCount: 1543,
    image: "https://m.media-amazon.com/images/I/71gzIh8J5FL._SX679_.jpg",
  },
  {
    id: 3,
    title: "boAt Rockerz 450 Bluetooth On Ear Headphones",
    brand: "boAt",
    price: 1499,
    mrp: 3990,
    rating: 4,
    ratingCount: 87543,
    image: "https://m.media-amazon.com/images/I/61u1VALn6JL._SX679_.jpg",
  },
  {
    id: 4,
    title: "ASUS Vivobook 15, Intel Core i5 12th Gen, 16GB RAM, 512GB SSD",
    brand: "ASUS",
    price: 52990,
    mrp: 69990,
    rating: 4,
    ratingCount: 784,
    image: "https://m.media-amazon.com/images/I/71WuDXpTAlL._SX679_.jpg",
  },
  {
    id: 5,
    title: "Apple AirPods (2nd Generation) with Lightning Charging Case",
    brand: "Apple",
    price: 9990,
    mrp: 14900,
    rating: 5,
    ratingCount: 54231,
    image: "https://m.media-amazon.com/images/I/7120GgUKj3L._SX679_.jpg",
  },
  {
    id: 6,
    title: "Puma Unisex-Adult Smashic Sneakers",
    brand: "Puma",
    price: 2299,
    mrp: 4999,
    rating: 4,
    ratingCount: 9321,
    image: "https://m.media-amazon.com/images/I/51J3cBrS6YL._SY695_.jpg",
  },
];

const state = {
  cart: [],
  filteredProducts: products,
};

function renderProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";
  state.filteredProducts.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}" class="product-image" />
      <h3 class="product-title">${p.title}</h3>
      <p class="product-brand">${p.brand}</p>
      <div class="product-rating">
        ${"★".repeat(p.rating)} <span class="rating-count">(${p.ratingCount})</span>
      </div>
      <div class="product-price">
        ₹${p.price.toLocaleString("en-IN")}
        <span class="product-mrp">MRP: ₹${p.mrp.toLocaleString("en-IN")}</span>
      </div>
      <button class="add-btn">Add to Cart</button>
    `;

    const btn = card.querySelector(".add-btn");
    btn.addEventListener("click", () => addToCart(p.id));
    grid.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  renderCart();
}

function updateQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    renderCart();
  }
}

function renderCart() {
  const cartList = document.getElementById("cart-list");
  const cartEmpty = document.getElementById("cart-empty");
  const cartSummary = document.getElementById("cart-summary");
  const cartSubtotalText = document.getElementById("cart-subtotal-text");
  const cartCount = document.getElementById("cart-count");

  cartList.innerHTML = "";

  if (state.cart.length === 0) {
    cartEmpty.style.display = "block";
    cartSummary.style.display = "none";
    cartCount.textContent = "0";
    return;
  }

  cartEmpty.style.display = "none";
  cartSummary.style.display = "block";

  let totalItems = 0;
  let subtotal = 0;

  state.cart.forEach((item) => {
    totalItems += item.qty;
    subtotal += item.price * item.qty;

    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <div class="cart-item-main">
        <span class="cart-item-title">${item.title}</span>
        <span class="cart-item-price">
          ₹${(item.price * item.qty).toLocaleString("en-IN")}
        </span>
      </div>
      <div class="cart-item-controls">
        <button class="qty-minus">-</button>
        <span>${item.qty}</span>
        <button class="qty-plus">+</button>
        <button class="remove-btn">Remove</button>
      </div>
    `;

    li.querySelector(".qty-minus").addEventListener("click", () =>
      updateQty(item.id, -1)
    );
    li.querySelector(".qty-plus").addEventListener("click", () =>
      updateQty(item.id, 1)
    );
    li.querySelector(".remove-btn").addEventListener("click", () =>
      removeFromCart(item.id)
    );

    cartList.appendChild(li);
  });

  cartCount.textContent = totalItems.toString();
  cartSubtotalText.textContent = `Subtotal (${totalItems} items): ₹${subtotal.toLocaleString(
    "en-IN"
  )}`;
}

function attachSearch() {
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");

  function doSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      state.filteredProducts = products;
    } else {
      state.filteredProducts = products.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }
    renderProducts();
  }

  searchBtn.addEventListener("click", doSearch);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") doSearch();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  attachSearch();
});
