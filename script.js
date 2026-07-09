/* ===== Product Data ===== */
const products = [
  {
    id: 1,
    name: "Classic Denim Jacket",
    category: "fashion",
    price: 2499,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&q=80",
    rating: 4.5,
    discount: "29% OFF",
    featured: true
  },
  {
    id: 2,
    name: "Wireless Bluetooth Earbuds",
    category: "electronics",
    price: 1799,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=400&q=80",
    rating: 4.3,
    discount: "40% OFF",
    featured: true
  },
  {
    id: 3,
    name: "Running Sneakers Pro",
    category: "shoes",
    price: 3999,
    originalPrice: 5499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    rating: 4.7,
    discount: "27% OFF",
    featured: true
  },
  {
    id: 4,
    name: "Leather Crossbody Bag",
    category: "accessories",
    price: 1299,
    originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
    rating: 4.4,
    discount: "35% OFF",
    featured: false
  },
  {
    id: 5,
    name: "Vitamin C Face Serum",
    category: "beauty",
    price: 599,
    originalPrice: 899,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80",
    rating: 4.6,
    discount: "33% OFF",
    featured: false
  },
  {
    id: 6,
    name: "Smart Watch Ultra",
    category: "electronics",
    price: 4999,
    originalPrice: 6999,
    image: "https://images.unsplash.com/photo-1546868871-af0de0ae72e9?w=400&q=80",
    rating: 4.8,
    discount: "28% OFF",
    featured: true
  },
  {
    id: 7,
    name: "Premium Cotton T-Shirt",
    category: "fashion",
    price: 899,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
    rating: 4.2,
    discount: "40% OFF",
    featured: false
  },
  {
    id: 8,
    name: "Aviator Sunglasses",
    category: "accessories",
    price: 1499,
    originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
    rating: 4.5,
    discount: "40% OFF",
    featured: false
  },
  {
    id: 9,
    name: "Leather Formal Shoes",
    category: "shoes",
    price: 4499,
    originalPrice: 5999,
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400&q=80",
    rating: 4.6,
    discount: "25% OFF",
    featured: true
  },
  {
    id: 10,
    name: "Matte Lipstick Collection",
    category: "beauty",
    price: 449,
    originalPrice: 799,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&q=80",
    rating: 4.4,
    discount: "43% OFF",
    featured: false
  },
  {
    id: 11,
    name: "Casual Hoodie",
    category: "fashion",
    price: 1999,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80",
    rating: 4.3,
    discount: "33% OFF",
    featured: true
  },
  {
    id: 12,
    name: "Noise Cancelling Headphones",
    category: "electronics",
    price: 6999,
    originalPrice: 9999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    rating: 4.7,
    discount: "30% OFF",
    featured: false
  }
];

/* ===== State ===== */
let cart = [];
let wishlist = [];
let currentFilter = 'all';
let currentSearch = '';

/* ===== DOM Elements ===== */
const productGrid = document.getElementById('productGrid');
const featuredGrid = document.getElementById('featuredGrid');
const cartCount = document.getElementById('cartCount');
const filterTabs = document.getElementById('filterTabs');
const searchInput = document.getElementById('searchInput');
const searchBar = document.getElementById('searchBar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toastMsg');
const contactForm = document.getElementById('contactForm');
const header = document.querySelector('.header');
const navLinks = document.querySelectorAll('.nav-link');

/* ===== Utility Functions ===== */

function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}

function getStarHTML(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  let html = '';
  for (let i = 0; i < full; i++) html += '<i class="fas fa-star"></i>';
  if (half) html += '<i class="fas fa-star-half-alt"></i>';
  for (let i = 0; i < empty; i++) html += '<i class="far fa-star"></i>';
  return html;
}

function getFilteredProducts() {
  return products.filter(p => {
    const matchCategory = currentFilter === 'all' || p.category === currentFilter;
    const matchSearch = !currentSearch ||
      p.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(currentSearch.toLowerCase());
    return matchCategory && matchSearch;
  });
}

/* ===== Render Products ===== */

function renderProducts() {
  const filtered = getFilteredProducts();
  productGrid.innerHTML = filtered.map(p => createProductCard(p)).join('');
}

function renderFeatured() {
  const featured = products.filter(p => p.featured);
  featuredGrid.innerHTML = featured.map(p => createProductCard(p, true)).join('');
}

function createProductCard(product, isFeatured = false) {
  const inWishlist = wishlist.includes(product.id);
  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-image">
        <span class="product-badge">${product.discount}</span>
        <button class="wishlist-btn ${inWishlist ? 'active' : ''}" data-id="${product.id}" aria-label="Add to wishlist">
          <i class="${inWishlist ? 'fas' : 'far'} fa-heart"></i>
        </button>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-rating">
          ${getStarHTML(product.rating)}
          <span>(${product.rating})</span>
        </div>
        <div class="product-price">
          <span class="current-price">${formatPrice(product.price)}</span>
          <span class="original-price">${formatPrice(product.originalPrice)}</span>
        </div>
        <button class="btn btn-primary add-to-cart" data-id="${product.id}">
          <i class="fas fa-shopping-cart"></i> ${isFeatured ? 'Buy Now' : 'Add to Cart'}
        </button>
      </div>
    </div>
  `;
}

/* ===== Cart Functions ===== */

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartCount();
  showToast(`${product.name} added to cart!`);
}

function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = total;
  cartCount.classList.remove('bounce');
  // Force reflow
  void cartCount.offsetWidth;
  cartCount.classList.add('bounce');
}

/* ===== Wishlist ===== */

function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(productId);
  }

  // Update all matching wishlist buttons
  document.querySelectorAll(`.wishlist-btn[data-id="${productId}"]`).forEach(btn => {
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    if (icon) {
      icon.className = btn.classList.contains('active') ? 'fas fa-heart' : 'far fa-heart';
    }
  });

  const product = products.find(p => p.id === productId);
  if (product) {
    const added = wishlist.includes(productId);
    showToast(added ? `${product.name} added to wishlist!` : `${product.name} removed from wishlist.`);
  }
}

/* ===== Toast ===== */

let toastTimeout;

function showToast(message) {
  toastMsg.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

/* ===== Filters ===== */

function handleFilterClick(e) {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;

  filterTabs.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = btn.dataset.filter;
  renderProducts();
}

function handleSearch(e) {
  currentSearch = e.target.value.trim();
  renderProducts();
}

/* ===== Mobile Menu ===== */

function toggleMobileMenu() {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
}

function closeMobileMenu() {
  hamburger.classList.remove('active');
  navMenu.classList.remove('active');
}

/* ===== Search Bar ===== */

document.querySelector('.search-toggle').addEventListener('click', () => {
  searchBar.classList.toggle('active');
  if (searchBar.classList.contains('active')) {
    searchInput.focus();
  } else {
    searchInput.value = '';
    currentSearch = '';
    renderProducts();
  }
});

document.getElementById('closeSearch').addEventListener('click', () => {
  searchBar.classList.remove('active');
  searchInput.value = '';
  currentSearch = '';
  renderProducts();
});

/* ===== Smooth Scroll Nav Links ===== */

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    closeMobileMenu();

    // Update active link
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

/* ===== Header Scroll Effect ===== */

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Update active nav link based on scroll position
  const sections = document.querySelectorAll('section[id]');
  let currentSection = 'home';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
});

/* ===== Event Delegation ===== */

document.addEventListener('click', (e) => {
  // Add to Cart
  const addBtn = e.target.closest('.add-to-cart');
  if (addBtn) {
    const productId = parseInt(addBtn.dataset.id);
    addToCart(productId);
  }

  // Wishlist toggle
  const wishBtn = e.target.closest('.wishlist-btn');
  if (wishBtn) {
    const productId = parseInt(wishBtn.dataset.id);
    toggleWishlist(productId);
  }
});

// Filter tabs
filterTabs.addEventListener('click', handleFilterClick);

// Search input
searchInput.addEventListener('input', handleSearch);

// Hamburger menu
hamburger.addEventListener('click', toggleMobileMenu);

// Close mobile menu on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    closeMobileMenu();
  }
});

/* ===== Contact Form Validation ===== */

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  let isValid = true;

  // Reset errors
  document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
  document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

  // Name validation
  if (name.value.trim().length < 2) {
    showError(name, 'Please enter a valid name (min 2 characters).');
    isValid = false;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    showError(email, 'Please enter a valid email address.');
    isValid = false;
  }

  // Message validation
  if (message.value.trim().length < 10) {
    showError(message, 'Message must be at least 10 characters.');
    isValid = false;
  }

  if (isValid) {
    showToast('Message sent successfully! We will get back to you soon.');
    contactForm.reset();
  }
});

function showError(input, msg) {
  const group = input.closest('.form-group');
  group.classList.add('error');
  group.querySelector('.error-msg').textContent = msg;
}

/* ===== Category Card Click ===== */

document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', () => {
    const cat = card.dataset.cat;
    if (cat) {
      // Switch to products section and filter
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
      currentFilter = cat;
      filterTabs.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === cat);
      });
      renderProducts();
    }
  });
});

/* ===== Init ===== */

renderProducts();
renderFeatured();
updateCartCount();
