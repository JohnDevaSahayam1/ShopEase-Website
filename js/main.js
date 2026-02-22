// ========================================
// MAIN JAVASCRIPT FUNCTIONALITY
// ========================================

// Toast Notification System
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        // Create toast container if not exists
        const container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
        success: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
        error: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
        warning: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
        info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
    };
    
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    
    document.getElementById('toast-container').appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.classList.add('toast-removing');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Animate hamburger
            const spans = menuToggle.querySelectorAll('span');
            if (mainNav.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '1';
                spans[2].style.transform = '';
            }
        });
        
        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '1';
                spans[2].style.transform = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mainNav.contains(e.target) && !menuToggle.contains(e.target)) {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }
}

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(searchInput.value);
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            performSearch(searchInput.value);
        });
    }
}

function performSearch(query) {
    if (!query.trim()) {
        showToast('Please enter a search term', 'warning');
        return;
    }
    
    // Store search query for products page
    localStorage.setItem('searchQuery', query);
    
    // Redirect to products page
    window.location.href = 'products.html?search=' + encodeURIComponent(query);
}

// Filter by Category
let currentCategory = 'all';

function filterByCategory(category) {
    currentCategory = category;
    
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    
    // Get sort option
    const sortSelect = document.getElementById('sort-select');
    const sortBy = sortSelect ? sortSelect.value : 'default';
    
    // Get search query from URL or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search') || localStorage.getItem('searchQuery') || '';
    
    // Filter products
    const filteredProducts = filterProducts(category, searchQuery, sortBy);
    renderProductGrid(filteredProducts);
    
    // Update products count
    const countElement = document.getElementById('products-count');
    if (countElement) {
        countElement.textContent = `${filteredProducts.length} products`;
    }
}

// Sort Products
function sortProducts(value) {
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search') || localStorage.getItem('searchQuery') || '';
    
    const filteredProducts = filterProducts(currentCategory, searchQuery, value);
    renderProductGrid(filteredProducts);
}

// Header Scroll Effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// Mini Cart Toggle
function initMiniCart() {
    const cartIcon = document.getElementById('cart-icon');
    const miniCart = document.getElementById('mini-cart');
    
    if (cartIcon && miniCart) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            miniCart.classList.toggle('active');
            renderMiniCart();
        });
        
        // Close mini cart when clicking outside
        document.addEventListener('click', (e) => {
            if (!miniCart.contains(e.target) && !cartIcon.contains(e.target)) {
                miniCart.classList.remove('active');
            }
        });
    }
}

// Scroll to Top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initScrollTop() {
    const scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', scrollToTop);
    }
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Quantity Input Handler
function initQuantityInputs() {
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const min = parseInt(this.min) || 1;
            const max = parseInt(this.max) || 999;
            let value = parseInt(this.value);
            
            if (value < min) value = min;
            if (value > max) value = max;
            
            this.value = value;
        });
    });
}

// Initialize product details page
function initProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) return;
    
    const product = getProductById(productId);
    if (!product) return;
    
    // Update page content
    const elements = {
        'product-title': product.name,
        'product-price': `$${product.price.toFixed(2)}`,
        'product-description': product.description,
        'product-category': product.category,
        'product-stock': product.inStock ? `In Stock (${product.stockCount} available)` : 'Out of Stock'
    };
    
    Object.keys(elements).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = elements[id];
    });
    
    // Update product image
    const mainImage = document.getElementById('main-product-image');
    if (mainImage) mainImage.src = product.image;
    
    // Update original price
    const originalPriceEl = document.getElementById('product-original-price');
    if (originalPriceEl) {
        if (product.originalPrice > product.price) {
            originalPriceEl.textContent = `$${product.originalPrice.toFixed(2)}`;
            originalPriceEl.style.display = 'inline';
        } else {
            originalPriceEl.style.display = 'none';
        }
    }
    
    // Update rating
    const ratingEl = document.getElementById('product-rating');
    if (ratingEl) {
        ratingEl.innerHTML = `${generateStarRating(product.rating)} <span>(${product.reviews} reviews)</span>`;
    }
    
    // Update stock status
    const stockEl = document.getElementById('stock-status');
    if (stockEl) {
        stockEl.className = product.inStock ? 'in-stock' : 'out-of-stock';
    }
    
    // Update add to cart button
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.disabled = !product.inStock;
        addToCartBtn.onclick = () => {
            const qty = parseInt(document.getElementById('product-quantity').value) || 1;
            addToCart(product.id, qty);
        };
    }
    
    // Gallery images (use same image for demo)
    const gallery = document.getElementById('product-gallery');
    if (gallery) {
        gallery.innerHTML = `
            <div class="gallery-main">
                <img src="${product.image}" alt="${product.name}" id="main-image">
            </div>
            <div class="gallery-thumbnails">
                <img src="${product.image}" alt="${product.name}" class="active" onclick="changeImage(this.src)">
                <img src="${product.image}" alt="${product.name}" onclick="changeImage(this.src)">
                <img src="${product.image}" alt="${product.name}" onclick="changeImage(this.src)">
                <img src="${product.image}" alt="${product.name}" onclick="changeImage(this.src)">
            </div>
        `;
    }
    
    // Load reviews
    loadProductReviews(product.id);
    
    // Set quantity controls
    const quantityInput = document.getElementById('product-quantity');
    if (quantityInput) {
        quantityInput.value = 1;
    }
}

function changeImage(src) {
    const mainImage = document.getElementById('main-image');
    if (mainImage) mainImage.src = src;
    
    document.querySelectorAll('.gallery-thumbnails img').forEach(img => {
        img.classList.toggle('active', img.src === src);
    });
}

function changeQuantity(change) {
    const input = document.getElementById('product-quantity');
    if (!input) return;
    
    const newValue = parseInt(input.value) + change;
    if (newValue >= 1 && newValue <= 10) {
        input.value = newValue;
    }
}

// Product Reviews
function loadProductReviews(productId) {
    const reviews = productReviews.filter(r => r.productId === productId);
    const container = document.getElementById('reviews-list');
    
    if (!container) return;
    
    if (reviews.length === 0) {
        container.innerHTML = '<p class="no-reviews">No reviews yet. Be the first to review!</p>';
        return;
    }
    
    container.innerHTML = reviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div class="review-author">
                    <div class="author-avatar">${review.userName.charAt(0)}</div>
                    <div>
                        <h4>${review.userName}</h4>
                        <span class="review-date">${review.date}</span>
                    </div>
                </div>
                <div class="review-rating">${generateStarRating(review.rating)}</div>
            </div>
            <p class="review-comment">${review.comment}</p>
        </div>
    `).join('');
}

// Submit Review
function submitReview(event) {
    event.preventDefault();
    
    const form = event.target;
    const rating = parseInt(form.querySelector('[name="rating"]').value);
    const comment = form.querySelector('[name="comment"]').value;
    
    if (!rating) {
        showToast('Please select a rating', 'warning');
        return;
    }
    
    if (!comment.trim()) {
        showToast('Please write a review', 'warning');
        return;
    }
    
    // Simulate review submission
    showToast('Review submitted successfully!', 'success');
    form.reset();
}

// Initialize Orders Page
function initOrdersPage() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const container = document.getElementById('orders-list');
    
    if (!container) return;
    
    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
                <h3>No Orders Yet</h3>
                <p>Start shopping to see your orders here</p>
                <a href="products.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-id">
                    <span class="label">Order ID</span>
                    <span class="value">${order.id}</span>
                </div>
                <div class="order-date">
                    <span class="label">Date</span>
                    <span class="value">${new Date(order.date).toLocaleDateString()}</span>
                </div>
                <div class="order-status">
                    <span class="status-badge status-${order.status}">${order.status}</span>
                </div>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="item-details">
                            <h4>${item.name}</h4>
                            <p>Qty: ${item.quantity} × $${item.price.toFixed(2)}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="order-footer">
                <div class="order-total">
                    <span class="label">Total</span>
                    <span class="value">$${order.total}</span>
                </div>
                <button class="btn btn-outline" onclick="viewOrderDetails('${order.id}')">View Details</button>
            </div>
            <div class="order-tracking">
                <div class="tracking-step ${['pending', 'processing', 'shipped', 'delivered'].indexOf(order.status) >= 0 ? 'completed' : ''}">
                    <div class="step-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                    <span>Order Placed</span>
                </div>
                <div class="tracking-line"></div>
                <div class="tracking-step ${['processing', 'shipped', 'delivered'].indexOf(order.status) >= 0 ? 'completed' : ''}">
                    <div class="step-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                    <span>Processing</span>
                </div>
                <div class="tracking-line"></div>
                <div class="tracking-step ${['shipped', 'delivered'].indexOf(order.status) >= 0 ? 'completed' : ''}">
                    <div class="step-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                    <span>Shipped</span>
                </div>
                <div class="tracking-line"></div>
                <div class="tracking-step ${order.status === 'delivered' ? 'completed' : ''}">
                    <div class="step-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                    <span>Delivered</span>
                </div>
            </div>
        </div>
    `).join('');
}

function viewOrderDetails(orderId) {
    const order = getOrderById(orderId);
    if (!order) return;
    
    // Show order details modal or navigate
    showToast(`Viewing order ${orderId}`, 'info');
}

// Initialize Admin Page
function initAdminPage() {
    const container = document.getElementById('inventory-table');
    if (!container) return;
    
    renderInventoryTable();
}

function renderInventoryTable() {
    const container = document.getElementById('inventory-table');
    if (!container) return;
    
    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${products.map(product => `
                    <tr>
                        <td>#${product.id}</td>
                        <td>
                            <div class="product-cell">
                                <img src="${product.image}" alt="${product.name}">
                                <span>${product.name}</span>
                            </div>
                        </td>
                        <td>${product.category}</td>
                        <td>$${product.price.toFixed(2)}</td>
                        <td>
                            <div class="stock-count">
                                <input type="number" value="${product.stockCount}" min="0" max="999">
                            </div>
                        </td>
                        <td>
                            <span class="status-badge ${product.inStock ? 'status-in-stock' : 'status-out-of-stock'}">
                                ${product.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </td>
                        <td>
                            <div class="action-buttons">
                                <button class="btn-icon" title="Edit" onclick="editProduct(${product.id})">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                    </svg>
                                </button>
                                <button class="btn-icon btn-delete" title="Delete" onclick="deleteProduct(${product.id})">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <polyline points="3 6 5 6 21 6"></polyline>
                                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                    </svg>
                                </button>
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function editProduct(productId) {
    showToast(`Edit product #${productId}`, 'info');
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        showToast(`Product #${productId} deleted`, 'success');
    }
}

// Initialize Account Page
function initAccountPage() {
    // Load user data (simulated)
    const userData = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        address: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'United States'
    };
    
    // Fill form if exists
    Object.keys(userData).forEach(key => {
        const input = document.getElementById(key);
        if (input) input.value = userData[key];
    });
}

// Update Profile
function updateProfile(event) {
    event.preventDefault();
    showToast('Profile updated successfully!', 'success');
}

// Newsletter Form
function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        
        if (email) {
            showToast('Thank you for subscribing!', 'success');
            form.reset();
        }
    });
}

// Initialize everything on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSearch();
    initHeaderScroll();
    initMiniCart();
    initScrollTop();
    initSmoothScroll();
    initQuantityInputs();
    initNewsletter();
    updateCartCount();
    
    // Page-specific initializations
    const path = window.location.pathname;
    
    if (path.includes('product-details.html')) {
        initProductDetails();
    } else if (path.includes('orders.html')) {
        initOrdersPage();
    } else if (path.includes('admin.html')) {
        initAdminPage();
    } else if (path.includes('account.html')) {
        initAccountPage();
    }
});

// Export functions
window.showToast = showToast;
window.filterByCategory = filterByCategory;
window.sortProducts = sortProducts;
window.performSearch = performSearch;
window.changeImage = changeImage;
window.changeQuantity = changeQuantity;
window.submitReview = submitReview;
window.viewOrderDetails = viewOrderDetails;
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.updateProfile = updateProfile;
window.scrollToTop = scrollToTop;
