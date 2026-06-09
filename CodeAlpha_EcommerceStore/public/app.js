const productGrid = document.querySelector('#productGrid');
const categoryFilter = document.querySelector('#categoryFilter');
const cartToggle = document.querySelector('#cartToggle');
const closeCart = document.querySelector('#closeCart');
const cartDrawer = document.querySelector('#cartDrawer');
const overlay = document.querySelector('#overlay');
const cartItems = document.querySelector('#cartItems');
const cartCount = document.querySelector('#cartCount');
const cartTotal = document.querySelector('#cartTotal');
const checkoutButton = document.querySelector('#checkoutButton');
const authForm = document.querySelector('#authForm');
const loginTab = document.querySelector('#loginTab');
const registerTab = document.querySelector('#registerTab');
const nameField = document.querySelector('#nameField');
const nameInput = document.querySelector('#nameInput');
const emailInput = document.querySelector('#emailInput');
const passwordInput = document.querySelector('#passwordInput');
const authSubmit = document.querySelector('#authSubmit');
const accountStatus = document.querySelector('#accountStatus');
const loadOrdersButton = document.querySelector('#loadOrders');
const ordersList = document.querySelector('#ordersList');
const toast = document.querySelector('#toast');
const productDialog = document.querySelector('#productDialog');
const productDetails = document.querySelector('#productDetails');
const closeProductDialog = document.querySelector('#closeProductDialog');

const money = {
  format(value) {
    return `Rs. ${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  },
};

let products = [];
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let user = JSON.parse(localStorage.getItem('user') || 'null');
let authMode = 'login';

const saveCart = () => localStorage.setItem('cart', JSON.stringify(cart));
const saveUser = () => localStorage.setItem('user', JSON.stringify(user));

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
};

const request = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(user?.token ? { Authorization: `Bearer ${user.token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
};

const renderProducts = () => {
  const selectedCategory = categoryFilter.value;
  const visibleProducts = selectedCategory === 'all'
    ? products
    : products.filter((product) => product.category === selectedCategory);

  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-body">
        <div class="product-meta">
          <span class="category">${product.category}</span>
          <span class="price">${money.format(product.price)}</span>
        </div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-actions">
          <button class="secondary-button" type="button" data-details="${product._id}">Details</button>
          <button class="primary-button" type="button" data-add="${product._id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join('');
};

const renderCategories = () => {
  const categories = [...new Set(products.map((product) => product.category))].sort();
  categoryFilter.innerHTML = '<option value="all">All categories</option>';
  categories.forEach((category) => {
    categoryFilter.insertAdjacentHTML('beforeend', `<option value="${category}">${category}</option>`);
  });
};

const renderCart = () => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCount.textContent = totalItems;
  cartTotal.textContent = money.format(total);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="muted">Your cart is empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div class="cart-line">
        <strong>${item.name}</strong>
        <button class="close-button" type="button" data-remove="${item.product}">x</button>
      </div>
      <div class="cart-line">
        <span>${money.format(item.price)} x ${item.quantity}</span>
        <strong>${money.format(item.price * item.quantity)}</strong>
      </div>
      <div class="product-actions">
        <button class="secondary-button" type="button" data-decrease="${item.product}">-</button>
        <button class="secondary-button" type="button" data-increase="${item.product}">+</button>
      </div>
    </div>
  `).join('');
};

const renderAccount = () => {
  if (user) {
    accountStatus.textContent = `Logged in as ${user.name} (${user.email}).`;
    authSubmit.textContent = 'Logout';
    return;
  }

  accountStatus.textContent = authMode === 'login'
    ? 'Login before placing an order.'
    : 'Create a customer account to start ordering.';
  authSubmit.textContent = authMode === 'login' ? 'Login' : 'Register';
};

const openCartDrawer = () => {
  cartDrawer.classList.add('open');
  overlay.classList.add('open');
};

const closeCartDrawer = () => {
  cartDrawer.classList.remove('open');
  overlay.classList.remove('open');
};

const addToCart = (productId) => {
  const product = products.find((item) => item._id === productId);
  const existingItem = cart.find((item) => item.product === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  }

  saveCart();
  renderCart();
  showToast('Added to cart');
};

const updateQuantity = (productId, amount) => {
  const item = cart.find((cartItem) => cartItem.product === productId);
  if (!item) return;

  item.quantity += amount;
  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.product !== productId);
  }

  saveCart();
  renderCart();
};

const showProductDetails = async (productId) => {
  try {
    const product = await request(`/api/products/${productId}`);
    productDetails.innerHTML = `
      <div class="detail-layout">
        <img src="${product.image}" alt="${product.name}">
        <div class="detail-copy">
          <p class="eyebrow">${product.category}</p>
          <h2>${product.name}</h2>
          <p class="muted">${product.description}</p>
          <strong class="price">${money.format(product.price)}</strong>
          <p class="muted">${product.stock} items available</p>
          <button class="primary-button" type="button" data-add="${product._id}">Add to Cart</button>
        </div>
      </div>
    `;
    productDialog.showModal();
  } catch (error) {
    showToast(error.message);
  }
};

const loadProducts = async () => {
  try {
    products = await request('/api/products');
    renderCategories();
    renderProducts();
  } catch (error) {
    productGrid.innerHTML = `<p class="muted">${error.message}</p>`;
  }
};

const loadOrders = async () => {
  if (!user) {
    ordersList.innerHTML = '<p class="muted">Log in to view your orders.</p>';
    return;
  }

  try {
    const orders = await request('/api/orders/myorders');
    if (orders.length === 0) {
      ordersList.innerHTML = '<p class="muted">No orders placed yet.</p>';
      return;
    }

    ordersList.innerHTML = orders.map((order) => `
      <div class="order-item">
        <div class="order-line">
          <strong>Order ${order._id.slice(-6).toUpperCase()}</strong>
          <span>${order.status}</span>
        </div>
        <div class="order-line">
          <span>${order.items.length} item(s)</span>
          <strong>${money.format(order.totalPrice)}</strong>
        </div>
      </div>
    `).join('');
  } catch (error) {
    showToast(error.message);
  }
};

const checkout = async () => {
  if (!user) {
    showToast('Please login before checkout');
    document.querySelector('#orders').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (cart.length === 0) {
    showToast('Your cart is empty');
    return;
  }

  try {
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const items = cart.map(({ product, quantity, price }) => ({ product, quantity, price }));
    await request('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ items, totalPrice }),
    });
    cart = [];
    saveCart();
    renderCart();
    closeCartDrawer();
    showToast('Order placed successfully');
    loadOrders();
  } catch (error) {
    showToast(error.message);
  }
};

const setAuthMode = (mode) => {
  authMode = mode;
  loginTab.classList.toggle('active', mode === 'login');
  registerTab.classList.toggle('active', mode === 'register');
  nameField.style.display = mode === 'register' ? 'grid' : 'none';
  nameInput.required = mode === 'register';
  renderAccount();
};

authForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (user) {
    user = null;
    localStorage.removeItem('user');
    ordersList.innerHTML = '<p class="muted">Log in to view your orders.</p>';
    renderAccount();
    showToast('Logged out');
    return;
  }

  try {
    const payload = {
      email: emailInput.value,
      password: passwordInput.value,
    };

    if (authMode === 'register') {
      payload.name = nameInput.value;
    }

    user = await request(`/api/auth/${authMode}`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    saveUser();
    authForm.reset();
    renderAccount();
    loadOrders();
    showToast(`${authMode === 'login' ? 'Logged in' : 'Registered'} successfully`);
  } catch (error) {
    showToast(error.message);
  }
});

productGrid.addEventListener('click', (event) => {
  const addId = event.target.dataset.add;
  const detailId = event.target.dataset.details;

  if (addId) addToCart(addId);
  if (detailId) showProductDetails(detailId);
});

productDetails.addEventListener('click', (event) => {
  const addId = event.target.dataset.add;
  if (addId) {
    addToCart(addId);
    productDialog.close();
  }
});

cartItems.addEventListener('click', (event) => {
  const increaseId = event.target.dataset.increase;
  const decreaseId = event.target.dataset.decrease;
  const removeId = event.target.dataset.remove;

  if (increaseId) updateQuantity(increaseId, 1);
  if (decreaseId) updateQuantity(decreaseId, -1);
  if (removeId) {
    cart = cart.filter((item) => item.product !== removeId);
    saveCart();
    renderCart();
  }
});

categoryFilter.addEventListener('change', renderProducts);
cartToggle.addEventListener('click', openCartDrawer);
closeCart.addEventListener('click', closeCartDrawer);
overlay.addEventListener('click', closeCartDrawer);
checkoutButton.addEventListener('click', checkout);
loginTab.addEventListener('click', () => setAuthMode('login'));
registerTab.addEventListener('click', () => setAuthMode('register'));
loadOrdersButton.addEventListener('click', loadOrders);
closeProductDialog.addEventListener('click', () => productDialog.close());

loadProducts();
renderCart();
renderAccount();
loadOrders();
