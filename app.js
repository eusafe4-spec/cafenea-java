// Data loaded from data.js

// STATE
const state = {
    cart: [],
    view: 'home', // home, products, account
    isCartOpen: false
};

// DOM ELEMENTS
const app = document.getElementById('app');
const cartCountEl = document.getElementById('cart-count');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');

// FORMATTER
const formatPrice = (price) => `$${price.toFixed(2)}`;

// RENDER FUNCTION
function render() {
    // Update Cart Count
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalItems;

    // Render Main View
    app.innerHTML = '';

    if (state.view === 'home') {
        renderHome();
    } else if (state.view === 'products') {
        renderProducts();
    } else if (state.view === 'account') {
        renderAccount();
    } else if (state.view === 'payment') {
        renderPayment(); // Simple placeholder
    }

    // Update Navigation Active State
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === state.view);
    });

    // Render Cart Side Panel
    renderCart();

    // Toggle Cart Overlay
    if (state.isCartOpen) {
        cartOverlay.classList.add('open');
    } else {
        cartOverlay.classList.remove('open');
    }
}

// VIEW RENDERERS
function renderHome() {
    // Hero Section
    const heroObj = document.createElement('div');
    heroObj.innerHTML = `
    <div class="hero">
      <div class="container">
        <h1>Cafe Aura</h1>
        <p>Experience the art of coffee. House brewed, locally sourced.</p>
        <button class="btn btn-primary" onclick="window.navigate('products')">Order Now</button>
      </div>
    </div>
  `;
    app.appendChild(heroObj);

    // House Specialty Preview (Top 3 items)
    const specialtySection = document.createElement('div');
    specialtySection.className = 'container';
    specialtySection.innerHTML = `<h2 class="section-title">House Specialties</h2>`;

    const grid = document.createElement('div');
    grid.className = 'products-grid';

    products.slice(0, 3).forEach(product => {
        grid.appendChild(createProductCard(product));
    });

    specialtySection.appendChild(grid);
    app.appendChild(specialtySection);
}

function renderProducts() {
    const container = document.createElement('div');
    container.className = 'container';

    // Coffees
    const coffeeTitle = document.createElement('h2');
    coffeeTitle.className = 'section-title';
    coffeeTitle.textContent = 'Signature Coffees';
    container.appendChild(coffeeTitle);

    const coffeeGrid = document.createElement('div');
    coffeeGrid.className = 'products-grid';
    products.filter(p => p.category === 'coffee').forEach(p => {
        coffeeGrid.appendChild(createProductCard(p));
    });
    container.appendChild(coffeeGrid);

    // Pastries
    const pastryTitle = document.createElement('h2');
    pastryTitle.className = 'section-title';
    pastryTitle.textContent = 'Fresh Pastries';
    container.appendChild(pastryTitle);

    const pastryGrid = document.createElement('div');
    pastryGrid.className = 'products-grid';
    products.filter(p => p.category === 'pastry').forEach(p => {
        pastryGrid.appendChild(createProductCard(p));
    });
    container.appendChild(pastryGrid);

    app.appendChild(container);
}

function renderAccount() {
    const container = document.createElement('div');
    container.innerHTML = `
    <div class="account-view">
      <div class="avatar">DA</div>
      <div class="account-details">
        <h2>David Anderson</h2>
        <p>Gold Member</p>
        
        <div class="info-grid">
          <div class="info-item">
            <div class="label">Email</div>
            <div>david.anderson@example.com</div>
          </div>
          <div class="info-item">
            <div class="label">Phone</div>
            <div>+1 (555) 123-4567</div>
          </div>
          <div class="info-item">
            <div class="label">Balance</div>
            <div>$24.50</div>
          </div>
          <div class="info-item">
            <div class="label">Last Visit</div>
            <div>Yesterday</div>
          </div>
        </div>
      </div>
      <button class="btn btn-secondary">Edit Profile</button>
    </div>
  `;
    app.appendChild(container);
}

function renderPayment() {
    const container = document.createElement('div');
    container.innerHTML = `
    <div class="account-view">
      <h2>Payment Methods</h2>
      <p>Securely manage your payment options.</p>
      <div class="info-item" style="margin-bottom: 1rem; display:flex; align-items:center; justify-content:space-between;">
        <span>Visa ending in 4242</span>
        <button class="btn btn-secondary" style="padding: 5px 10px; font-size: 0.8rem">Remove</button>
      </div>
      <button class="btn btn-primary">+ Add New Card</button>
    </div>
  `;
    app.appendChild(container);
}

function renderCart(isPaymentSuccess = false) {
    cartItemsEl.innerHTML = '';

    if (state.cart.length === 0) {
        if (isPaymentSuccess) {
            cartItemsEl.innerHTML = '<p style="text-align:center; color: var(--color-success); margin-top:2rem;">Order placed successfully! Pay later at the counter.</p>';
        } else {
            cartItemsEl.innerHTML = '<p style="text-align:center; color: var(--color-text-light); margin-top:2rem;">Your cart is empty.</p>';
        }
    } else {
        state.cart.forEach(item => {
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
        <img src="${item.image}" class="cart-item-img" alt="${item.name}">
        <div class="cart-item-details">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)} x ${item.quantity}</div>
        </div>
        <div>${formatPrice(item.price * item.quantity)}</div>
      `;
            cartItemsEl.appendChild(el);
        });
    }

    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalEl.textContent = formatPrice(total);
}

// HELPER: Create Product Card HTML
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
    <img src="${product.image}" class="product-image" alt="${product.name}">
    <div class="product-info">
      <div class="product-name">${product.name}</div>
      <p class="product-desc">${product.description}</p>
      <div class="product-footer">
        <div class="product-price">${formatPrice(product.price)}</div>
        <button class="btn btn-primary btn-add" data-id="${product.id}">Add to Cart</button>
      </div>
    </div>
  `;

    // Bind Add Event
    const btn = card.querySelector('.btn-add');
    btn.addEventListener('click', () => addToCart(product));

    return card;
}

// ACTIONS
function addToCart(product) {
    const existing = state.cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity++;
    } else {
        state.cart.push({ ...product, quantity: 1 });
    }
    // Ideally show a toast
    state.isCartOpen = true; // Auto open cart for UX
    render();
}

function clearCart() {
    state.cart = [];
    renderCart(true); // Pass flag for success msg
    render(); // Update counts
}

// GLOBAL NAVIGATION EXPORT
window.navigate = (viewName) => {
    state.view = viewName;
    state.isCartOpen = false; // Close cart on nav
    render();
    window.scrollTo(0, 0);
};

// LISTENERS
document.addEventListener('DOMContentLoaded', () => {
    // Nav Links
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const view = e.target.closest('.nav-item').dataset.view;
            if (view) window.navigate(view);
        });
    });

    // Cart Toggle
    document.getElementById('cart-btn').addEventListener('click', () => {
        state.isCartOpen = true;
        render();
    });

    document.getElementById('close-cart').addEventListener('click', () => {
        state.isCartOpen = false;
        render();
    });

    // Close overlay on click outside
    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) {
            state.isCartOpen = false;
            render();
        }
    });

    // Pay Later
    document.getElementById('pay-later-btn').addEventListener('click', () => {
        if (state.cart.length > 0) {
            clearCart();
        } else {
            alert("Cart is empty!");
        }
    });

    render();
});
