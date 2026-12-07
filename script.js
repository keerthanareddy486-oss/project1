// SmartCart demo store. Cart and profile basics are stored on this device only.
const STORAGE_KEYS = {
  cart: "smartcart-cart",
  user: "smartcart-user"
};

const products = [
  { id: 1, name: "Everyday Wireless Headphones", category: "Electronics", price: 64.99, discount: 19, rating: 4.8, reviews: 124, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80" },
  { id: 2, name: "The Weekend Canvas Tote", category: "Fashion", price: 28.00, discount: 20, rating: 4.7, reviews: 86, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "Daily Glow Face Serum", category: "Beauty Products", price: 24.50, discount: 18, rating: 4.9, reviews: 203, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80" },
  { id: 4, name: "Soft Landing Ceramic Mug", category: "Home Appliances", price: 18.00, discount: 10, rating: 4.6, reviews: 72, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80" },
  { id: 5, name: "Cloud Nine Everyday Sneakers", category: "Footwear", price: 72.00, discount: 20, rating: 4.8, reviews: 158, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80" },
  { id: 6, name: "Little Golden Hour Hoops", category: "Accessories", price: 32.00, discount: 15, rating: 4.7, reviews: 94, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80" },
  { id: 7, name: "Pocket-Sized Bluetooth Speaker", category: "Electronics", price: 39.99, discount: 20, rating: 4.5, reviews: 111, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80" },
  { id: 8, name: "Sunday Morning Knit Sweater", category: "Fashion", price: 54.00, discount: 10, rating: 4.8, reviews: 67, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80" },
  { id: 9, name: "Fresh Start Skincare Set", category: "Beauty Products", price: 38.00, discount: 16, rating: 4.9, reviews: 143, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=80" },
  { id: 10, name: "Slow Sunday Table Lamp", category: "Home Appliances", price: 48.00, discount: 20, rating: 4.6, reviews: 59, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80" },
  { id: 11, name: "Take-It-Easy Weekend Slides", category: "Footwear", price: 34.00, discount: 15, rating: 4.5, reviews: 83, image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80" },
  { id: 12, name: "The Little Things Leather Wallet", category: "Accessories", price: 29.00, discount: 20, rating: 4.7, reviews: 106, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=80" }
];

const categories = [
  { name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=500&q=80" },
  { name: "Fashion", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=80" },
  { name: "Beauty Products", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=80" },
  { name: "Home Appliances", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=80" },
  { name: "Footwear", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=500&q=80" }
];

const readStoredValue = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.error(`Could not read ${key} from local storage.`, error);
    return fallback;
  }
};

let cart = readStoredValue(STORAGE_KEYS.cart, []);
if (!Array.isArray(cart)) cart = [];
cart = cart.filter((item) => products.some((product) => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0);
let currentUser = readStoredValue(STORAGE_KEYS.user, null);
if (!currentUser || typeof currentUser.name !== "string" || typeof currentUser.email !== "string") currentUser = null;
let authMode = "login";
let toastTimer;

const productGrid = document.getElementById("product-grid");
const categoryGrid = document.getElementById("category-grid");
const categoryFilter = document.getElementById("category-filter");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const cartOverlay = document.getElementById("cart-overlay");
const toastElement = document.getElementById("toast");

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save ${key} to local storage.`, error);
    showToast("Your browser couldn't save this change. Check your storage settings.");
    return false;
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
}

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastElement.classList.remove("show"), 2800);
}

function openOverlay(id) {
  const overlay = document.getElementById(id);
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  const focusable = overlay.querySelector("button, input, select, textarea");
  if (focusable) window.setTimeout(() => focusable.focus(), 50);
}

function closeOverlay(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".overlay.open")) document.body.classList.remove("modal-open");
}

function renderCategories() {
  categoryGrid.innerHTML = categories.map((category) => `
    <button class="category-card" type="button" data-category="${category.name}">
      <span class="category-image" style="background-image:url('${category.image}')" role="img" aria-label="${category.name}"></span>
      <span class="category-name">${category.name}<span aria-hidden="true">↗</span></span>
    </button>
  `).join("");
  categoryFilter.insertAdjacentHTML("beforeend", categories.map((category) => `<option value="${category.name}">${category.name}</option>`).join(""));
}

function getVisibleProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  let visible = products.filter((product) => {
    const matchesText = product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesText && matchesCategory;
  });
  if (sortSelect.value === "price-low") visible = visible.slice().sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visible = visible.slice().sort((a, b) => b.price - a.price);
  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  productGrid.hidden = visible.length === 0;
  document.getElementById("empty-state").hidden = visible.length !== 0;
  const category = categoryFilter.value;
  document.getElementById("active-filter").textContent = category !== "all"
    ? `${category} · ${visible.length} ${visible.length === 1 ? "find" : "finds"}`
    : searchInput.value.trim() ? `${visible.length} ${visible.length === 1 ? "find" : "finds"} for "${searchInput.value.trim()}"`
      : "";
  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-picture">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.visibility='hidden'">
        <span class="discount-tag">-${product.discount}% LITTLE DEAL</span>
        <button class="favorite-button" type="button" aria-label="Save ${product.name} to favorites" aria-pressed="false">♡</button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-rating" aria-label="${product.rating} out of 5 stars">★ ${product.rating} <span>(${product.reviews})</span></div>
        <div class="product-price-row"><span class="product-price">${formatPrice(product.price)}</span><span class="old-price">${formatPrice(product.price / (1 - product.discount / 100))}</span></div>
        <div class="product-actions">
          <button class="button button-primary add-button" type="button" data-product-id="${product.id}">Add to bag</button>
          <button class="button buy-button" type="button" data-product-id="${product.id}">Buy now</button>
        </div>
      </div>
    </article>
  `).join("");
}

function cartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function cartTotal() {
  return cart.reduce((total, item) => total + products.find((product) => product.id === item.id).price * item.quantity, 0);
}

function addToCart(productId, quantity = 1) {
  const existingItem = cart.find((item) => item.id === productId);
  const updatedCart = existingItem
    ? cart.map((item) => item.id === productId ? { ...item, quantity: item.quantity + quantity } : item)
    : [...cart, { id: productId, quantity }];
  if (!saveToStorage(STORAGE_KEYS.cart, updatedCart)) return false;
  cart = updatedCart;
  renderCart();
  return true;
}

function updateCartQuantity(productId, change) {
  const updatedCart = cart.map((item) => item.id === productId ? { ...item, quantity: item.quantity + change } : item)
    .filter((item) => item.quantity > 0);
  if (!saveToStorage(STORAGE_KEYS.cart, updatedCart)) return;
  cart = updatedCart;
  renderCart();
}

function removeFromCart(productId) {
  const updatedCart = cart.filter((item) => item.id !== productId);
  if (!saveToStorage(STORAGE_KEYS.cart, updatedCart)) return;
  cart = updatedCart;
  renderCart();
}

function renderCart() {
  const count = cartCount();
  const total = cartTotal();
  document.getElementById("cart-count").textContent = count;
  document.getElementById("drawer-cart-count").textContent = `(${count})`;
  document.getElementById("cart-subtotal").textContent = formatPrice(total);
  document.getElementById("cart-empty").hidden = cart.length !== 0;
  document.getElementById("drawer-footer").hidden = cart.length === 0;
  document.getElementById("cart-items").hidden = cart.length === 0;
  document.getElementById("cart-items").innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `<article class="cart-line">
      <img src="${product.image}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
      <div><h3>${product.name}</h3><span class="cart-line-price">${formatPrice(product.price)}</span>
        <div class="quantity-control"><button type="button" data-quantity="-1" data-product-id="${product.id}" aria-label="Decrease ${product.name} quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" data-product-id="${product.id}" aria-label="Increase ${product.name} quantity">+</button></div>
      </div><button class="remove-item" type="button" data-remove-id="${product.id}" aria-label="Remove ${product.name}">Remove</button>
    </article>`;
  }).join("");
  const remaining = Math.max(75 - total, 0);
  document.getElementById("shipping-note").textContent = remaining === 0 ? "Lovely! You've unlocked free shipping." : `You're ${formatPrice(remaining)} away from free shipping`;
  document.getElementById("shipping-progress").style.width = `${Math.min(total / 75 * 100, 100)}%`;
}

function openCheckout() {
  if (cart.length === 0) {
    showToast("Your bag is empty. Let's find you something good.");
    return;
  }
  document.getElementById("checkout-summary").innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `<div class="summary-line"><span>${product.name} × ${item.quantity}</span><strong>${formatPrice(product.price * item.quantity)}</strong></div>`;
  }).join("");
  document.getElementById("checkout-total").textContent = `Total: ${formatPrice(cartTotal())}`;
  if (currentUser && !document.getElementById("checkout-name").value) {
    document.getElementById("checkout-name").value = currentUser.name;
  }
  closeOverlay("cart-overlay");
  openOverlay("checkout-overlay");
}

function setAuthMode(mode) {
  authMode = mode;
  const registering = mode === "register";
  document.getElementById("login-tab").classList.toggle("active", !registering);
  document.getElementById("register-tab").classList.toggle("active", registering);
  document.getElementById("login-tab").setAttribute("aria-selected", String(!registering));
  document.getElementById("register-tab").setAttribute("aria-selected", String(registering));
  document.getElementById("auth-name-field").hidden = !registering;
  document.getElementById("auth-name").required = registering;
  document.getElementById("auth-title").innerHTML = registering ? "Make yourself <span>at home.</span>" : "Good to see <span>you.</span>";
  document.getElementById("auth-submit").innerHTML = registering ? "Create my account <span aria-hidden=\"true\">→</span>" : "Sign in <span aria-hidden=\"true\">→</span>";
  document.getElementById("auth-password").autocomplete = registering ? "new-password" : "current-password";
  document.getElementById("auth-error").textContent = "";
}

function refreshAccountButton() {
  const button = document.getElementById("account-button");
  button.setAttribute("aria-label", currentUser ? `Signed in as ${currentUser.name}. Sign out` : "Sign in");
  button.querySelector(".account-label").textContent = currentUser ? currentUser.name.split(" ")[0] : "Sign in";
}

document.addEventListener("click", (event) => {
  const closeButton = event.target.closest("[data-close]");
  if (closeButton) closeOverlay(closeButton.dataset.close);

  const addButton = event.target.closest(".add-button");
  if (addButton && addToCart(Number(addButton.dataset.productId))) showToast("A good find, added to your bag.");

  const buyButton = event.target.closest(".buy-button");
  if (buyButton && addToCart(Number(buyButton.dataset.productId))) openCheckout();

  const categoryButton = event.target.closest(".category-card");
  if (categoryButton) {
    categoryFilter.value = categoryButton.dataset.category;
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  }

  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) updateCartQuantity(Number(quantityButton.dataset.productId), Number(quantityButton.dataset.quantity));

  const removeButton = event.target.closest("[data-remove-id]");
  if (removeButton) removeFromCart(Number(removeButton.dataset.removeId));

  const favoriteButton = event.target.closest(".favorite-button");
  if (favoriteButton) {
    const liked = favoriteButton.getAttribute("aria-pressed") !== "true";
    favoriteButton.setAttribute("aria-pressed", String(liked));
    favoriteButton.classList.toggle("liked", liked);
    favoriteButton.textContent = liked ? "♥" : "♡";
    showToast(liked ? "Saved to your favorites on this visit." : "Removed from your favorites.");
  }

  if (event.target.classList.contains("overlay")) closeOverlay(event.target.id);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") document.querySelectorAll(".overlay.open").forEach((overlay) => closeOverlay(overlay.id));
});

document.getElementById("cart-button").addEventListener("click", () => {
  renderCart();
  openOverlay("cart-overlay");
});
document.getElementById("checkout-button").addEventListener("click", openCheckout);
searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.getElementById("clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "all";
  sortSelect.value = "featured";
  renderProducts();
});
document.getElementById("reset-search").addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "all";
  sortSelect.value = "featured";
  renderProducts();
});

document.getElementById("account-button").addEventListener("click", () => {
  if (currentUser) {
    if (saveToStorage(STORAGE_KEYS.user, null)) {
      currentUser = null;
      refreshAccountButton();
      showToast("You've been signed out. See you again soon.");
    }
    return;
  }
  setAuthMode("login");
  document.getElementById("auth-form").reset();
  openOverlay("auth-overlay");
});
document.getElementById("login-tab").addEventListener("click", () => setAuthMode("login"));
document.getElementById("register-tab").addEventListener("click", () => setAuthMode("register"));
document.getElementById("auth-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const email = document.getElementById("auth-email").value.trim().toLowerCase();
  const password = document.getElementById("auth-password").value;
  if (authMode === "register") {
    currentUser = { name: document.getElementById("auth-name").value.trim(), email };
  } else {
    const savedUser = readStoredValue(STORAGE_KEYS.user, null);
    if (!savedUser || savedUser.email !== email) {
      document.getElementById("auth-error").textContent = "We couldn't find an account for that email. Create an account to get started.";
      return;
    }
    currentUser = savedUser;
  }
  if (password.length < 6) {
    document.getElementById("auth-error").textContent = "Please use a password with at least 6 characters.";
    return;
  }
  if (!saveToStorage(STORAGE_KEYS.user, currentUser)) return;
  refreshAccountButton();
  closeOverlay("auth-overlay");
  form.reset();
  showToast(authMode === "register" ? `Welcome to SmartCart, ${currentUser.name.split(" ")[0]}!` : `Welcome back, ${currentUser.name.split(" ")[0]}!`);
});

document.getElementById("checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (cart.length === 0) {
    document.getElementById("checkout-error").textContent = "Your bag is empty. Add something lovely before placing an order.";
    return;
  }
  if (!form.reportValidity()) return;
  const orderNumber = `SC-${Date.now().toString().slice(-7)}`;
  const orderTotal = cartTotal();
  const orderQuantity = cartCount();
  const formData = new FormData(form);
  const customerName = formData.get("name").trim();
  const emptiedCart = [];
  if (!saveToStorage(STORAGE_KEYS.cart, emptiedCart)) return;
  cart = emptiedCart;
  renderCart();
  closeOverlay("checkout-overlay");
  document.getElementById("confirmation-copy").textContent = `Thanks, ${customerName}! Your demo order is all set. In a real shop, you'd receive an email with delivery details.`;
  document.getElementById("confirmation-order").textContent = `Order ${orderNumber} · ${orderQuantity} ${orderQuantity === 1 ? "little find" : "little finds"} · ${formatPrice(orderTotal)} · ${formData.get("payment")}`;
  form.reset();
  if (currentUser) document.getElementById("checkout-name").value = currentUser.name;
  openOverlay("confirmation-overlay");
});

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.getElementById("contact-message-status").textContent = "Thanks for your note! This demo form is ready to connect to a real inbox.";
  form.reset();
});

document.getElementById("newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.getElementById("newsletter-status").textContent = "You're on the list. Lovely to have you!";
  form.reset();
});

document.getElementById("menu-button").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
  button.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
  document.getElementById("nav-links").classList.toggle("open", !expanded);
});
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("nav-links").classList.remove("open");
    document.getElementById("menu-button").setAttribute("aria-expanded", "false");
    document.getElementById("menu-button").setAttribute("aria-label", "Open menu");
  });
});

document.getElementById("current-year").textContent = new Date().getFullYear();
renderCategories();
renderProducts();
renderCart();
refreshAccountButton();
