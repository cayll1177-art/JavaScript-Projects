// AeroStore - Product Filter & E-Commerce Logic
const PRODUCTS_DATA = [
  {
    id: 'p1',
    title: 'AuraWave ANC Wireless Headphones',
    category: 'audio',
    price: 349,
    rating: 4.9,
    reviews: 240,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    description: 'Ultra-low latency studio noise-canceling headphones with 45-hour battery lifespan and spatial audio calibration.'
  },
  {
    id: 'p2',
    title: 'NovaPulse Mechanical Keyboard',
    category: 'gaming',
    price: 189,
    rating: 4.8,
    reviews: 180,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
    description: 'Hot-swappable tactile RGB mechanical keyboard with CNC milled aluminum chassis and custom PBT keycaps.'
  },
  {
    id: 'p3',
    title: 'Horizon Curved UltraWide Monitor',
    category: 'desk',
    price: 799,
    rating: 4.7,
    reviews: 95,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80',
    description: '34-inch 144Hz WQHD curved HDR gaming and productivity display with integrated USB-C Thunderbolt dock.'
  },
  {
    id: 'p4',
    title: 'Chronos Smartwatch Sapphire Edition',
    category: 'wearables',
    price: 420,
    rating: 4.6,
    reviews: 310,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    description: 'Titanium aerospace-grade smartwatch with ECG, sleep architecture tracker, and water resistance up to 50 meters.'
  },
  {
    id: 'p5',
    title: 'PulsePod Hi-Res Wireless Earbuds',
    category: 'audio',
    price: 199,
    rating: 4.8,
    reviews: 420,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
    description: 'Compact true wireless earbuds with beryllium dynamic drivers, IPX7 sweat-proofing, and wireless charging case.'
  },
  {
    id: 'p6',
    title: 'ErgoLift Motorized Standing Desk',
    category: 'desk',
    price: 650,
    rating: 4.9,
    reviews: 88,
    image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=600&auto=format&fit=crop&q=80',
    description: 'Solid walnut standing desk with dual whisper-quiet electric motors, programmable memory presets, and anti-collision sensor.'
  },
  {
    id: 'p7',
    title: 'ApexGlide Wireless Gaming Mouse',
    category: 'gaming',
    price: 129,
    rating: 4.7,
    reviews: 512,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80',
    description: 'Ultralight 58g esports wireless mouse with 26K DPI optical sensor and PTFE mouse skates.'
  },
  {
    id: 'p8',
    title: 'Lumina Arc Desktop Light Bar',
    category: 'desk',
    price: 89,
    rating: 4.5,
    reviews: 140,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80',
    description: 'Auto-dimming asymmetrical monitor screenbar that prevents screen glare with customizable color temperatures.'
  },
  {
    id: 'p9',
    title: 'AeroRing Smart Health Ring',
    category: 'wearables',
    price: 299,
    rating: 4.6,
    reviews: 75,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
    description: 'Seamless discreet biometric health ring tracking HRV, body temperature trends, and workout recovery.'
  },
  {
    id: 'p10',
    title: 'Vortex 4K Streaming Web Camera',
    category: 'desk',
    price: 159,
    rating: 4.4,
    reviews: 110,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80',
    description: 'Ultra-HD 4K 60FPS webcam with AI auto-framing, dual noise-reducing microphones, and physical privacy shutter.'
  }
];

// State
let activeCategory = 'all';
let maxPrice = 800;
let minRating = 0;
let searchQuery = '';
let currentSort = 'featured';
let cart = JSON.parse(localStorage.getItem('aerostore_cart')) || [];
let quickViewProduct = null;

// DOM Elements
const searchInput = document.getElementById('search-input');
const catItems = document.querySelectorAll('.cat-item');
const priceSlider = document.getElementById('price-slider');
const priceVal = document.getElementById('price-val');
const ratingSelect = document.getElementById('rating-select');
const sortSelect = document.getElementById('sort-select');
const resetFiltersBtn = document.getElementById('reset-filters-btn');
const productGrid = document.getElementById('product-grid');
const resultsCountEl = document.getElementById('results-count');
const activeTagsRow = document.getElementById('active-tags-row');
const emptyCatalog = document.getElementById('empty-catalog');

// Cart & Modals
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const cartDrawer = document.getElementById('cart-drawer');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartCountEl = document.getElementById('cart-count');
const cartItemsEl = document.getElementById('cart-items');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const checkoutBtn = document.getElementById('checkout-btn');

const quickViewModal = document.getElementById('quickview-modal');
const closeQuickView = document.getElementById('close-quickview');
const modalImg = document.getElementById('modal-img');
const modalCat = document.getElementById('modal-cat');
const modalTitle = document.getElementById('modal-title');
const modalRating = document.getElementById('modal-rating');
const modalDesc = document.getElementById('modal-desc');
const modalPrice = document.getElementById('modal-price');
const modalAddCart = document.getElementById('modal-add-cart');

const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2500);
}

function getFilteredProducts() {
  let list = PRODUCTS_DATA.filter(item => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const matchesPrice = item.price <= maxPrice;
    const matchesRating = item.rating >= minRating;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCat && matchesPrice && matchesRating && matchesSearch;
  });

  // Sorting
  if (currentSort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating-desc') {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderCatalog() {
  const filtered = getFilteredProducts();
  resultsCountEl.textContent = `Showing ${filtered.length} products`;
  productGrid.innerHTML = '';

  if (filtered.length === 0) {
    emptyCatalog.style.display = 'flex';
  } else {
    emptyCatalog.style.display = 'none';

    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.title}">
          <button class="quick-view-overlay" onclick="openQuickView('${p.id}')">Quick View</button>
        </div>
        <div class="product-details">
          <span class="p-category">${p.category}</span>
          <h3 class="p-title">${p.title}</h3>
          <div class="p-rating">⭐ ${p.rating} (${p.reviews})</div>
          <div class="p-bottom-row">
            <span class="p-price">$${p.price}</span>
            <button class="cart-add-btn" onclick="addToCart('${p.id}')" title="Add to Bag">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
          </div>
        </div>
      `;
      productGrid.appendChild(card);
    });
  }

  renderActiveTags();
}

function renderActiveTags() {
  activeTagsRow.innerHTML = '';

  if (activeCategory !== 'all') {
    addTag(`Category: ${activeCategory}`, () => {
      activeCategory = 'all';
      catItems.forEach(c => c.classList.toggle('active', c.dataset.cat === 'all'));
      renderCatalog();
    });
  }

  if (maxPrice < 1000) {
    addTag(`Under $${maxPrice}`, () => {
      maxPrice = 1000;
      priceSlider.value = 1000;
      priceVal.textContent = '$1000';
      renderCatalog();
    });
  }

  if (minRating > 0) {
    addTag(`${minRating}★+`, () => {
      minRating = 0;
      ratingSelect.value = '0';
      renderCatalog();
    });
  }

  if (searchQuery) {
    addTag(`"${searchQuery}"`, () => {
      searchQuery = '';
      searchInput.value = '';
      renderCatalog();
    });
  }
}

function addTag(label, removeFn) {
  const span = document.createElement('span');
  span.className = 'filter-tag';
  span.innerHTML = `
    <span>${label}</span>
    <button title="Remove">✕</button>
  `;
  span.querySelector('button').addEventListener('click', removeFn);
  activeTagsRow.appendChild(span);
}

// Quick View Modal
window.openQuickView = function(id) {
  const p = PRODUCTS_DATA.find(item => item.id === id);
  if (!p) return;
  quickViewProduct = p;

  modalImg.src = p.image;
  modalCat.textContent = p.category;
  modalTitle.textContent = p.title;
  modalRating.textContent = `⭐ ${p.rating} (${p.reviews} customer reviews)`;
  modalDesc.textContent = p.description;
  modalPrice.textContent = `$${p.price}.00`;

  quickViewModal.classList.add('open');
};

closeQuickView.addEventListener('click', () => {
  quickViewModal.classList.remove('open');
});

modalAddCart.addEventListener('click', () => {
  if (quickViewProduct) {
    addToCart(quickViewProduct.id);
    quickViewModal.classList.remove('open');
  }
});

// Cart Management
window.addToCart = function(id) {
  const p = PRODUCTS_DATA.find(item => item.id === id);
  if (!p) return;

  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...p, qty: 1 });
  }

  localStorage.setItem('aerostore_cart', JSON.stringify(cart));
  updateCartUI();
  showToast(`Added "${p.title}" to cart! 🛍️`);
};

window.removeFromCart = function(id) {
  cart = cart.filter(c => c.id !== id);
  localStorage.setItem('aerostore_cart', JSON.stringify(cart));
  updateCartUI();
};

function updateCartUI() {
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCountEl.textContent = totalCount;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<div class="empty-cart">Your cart is empty.</div>';
    cartSubtotalEl.textContent = '$0.00';
    return;
  }

  cartItemsEl.innerHTML = '';
  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * item.qty;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="ci-details">
        <div class="ci-title">${item.title} (x${item.qty})</div>
        <div class="ci-price">$${item.price * item.qty}</div>
      </div>
      <button class="ci-remove" onclick="removeFromCart('${item.id}')" title="Remove">✕</button>
    `;
    cartItemsEl.appendChild(div);
  });

  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
}

cartToggleBtn.addEventListener('click', () => cartDrawer.classList.add('open'));
closeCartBtn.addEventListener('click', () => cartDrawer.classList.remove('open'));
checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) return;
  cart = [];
  localStorage.setItem('aerostore_cart', JSON.stringify(cart));
  updateCartUI();
  cartDrawer.classList.remove('open');
  showToast('Order placed successfully! Thank you! 🎉');
});

// Event Listeners for Filters
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim();
  renderCatalog();
});

catItems.forEach(item => {
  item.addEventListener('click', () => {
    catItems.forEach(c => c.classList.remove('active'));
    item.classList.add('active');
    activeCategory = item.dataset.cat;
    renderCatalog();
  });
});

priceSlider.addEventListener('input', (e) => {
  maxPrice = parseInt(e.target.value, 10);
  priceVal.textContent = `$${maxPrice}`;
  renderCatalog();
});

ratingSelect.addEventListener('change', (e) => {
  minRating = parseFloat(e.target.value);
  renderCatalog();
});

sortSelect.addEventListener('change', (e) => {
  currentSort = e.target.value;
  renderCatalog();
});

resetFiltersBtn.addEventListener('click', () => {
  activeCategory = 'all';
  catItems.forEach(c => c.classList.toggle('active', c.dataset.cat === 'all'));
  maxPrice = 1000;
  priceSlider.value = 1000;
  priceVal.textContent = '$1000';
  minRating = 0;
  ratingSelect.value = '0';
  searchQuery = '';
  searchInput.value = '';
  currentSort = 'featured';
  sortSelect.value = 'featured';
  renderCatalog();
  showToast('Filters reset');
});

// Init
updateCartUI();
renderCatalog();
