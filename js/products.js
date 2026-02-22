// ========================================
// PRODUCTS DATA AND RENDERING
// ========================================

// Product Categories
const categories = [
    { id: 'all', name: 'All Products', icon: '&#9632;' },
    { id: 'electronics', name: 'Electronics', icon: '&#128187;' },
    { id: 'clothing', name: 'Clothing', icon: '&#128087;' },
    { id: 'home', name: 'Home & Living', icon: '&#127968;' },
    { id: 'accessories', name: 'Accessories', icon: '&#128092;' },
    { id: 'sports', name: 'Sports', icon: '&#127947;' }
];

// Products Data Array
const products = [
    {
        id: 1,
        name: 'Premium Wireless Headphones',
        description: 'High-fidelity audio with active noise cancellation, 30-hour battery life, and premium comfort.',
        price: 299.99,
        originalPrice: 399.99,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        rating: 4.8,
        reviews: 1247,
        inStock: true,
        stockCount: 45,
        featured: true,
        tags: ['bestseller', 'new']
    },
    {
        id: 2,
        name: 'Smart Watch Pro',
        description: 'Advanced fitness tracking, heart rate monitoring, GPS, and 7-day battery life.',
        price: 449.99,
        originalPrice: 549.99,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        rating: 4.7,
        reviews: 892,
        inStock: true,
        stockCount: 32,
        featured: true,
        tags: ['bestseller']
    },
    {
        id: 3,
        name: 'Designer Leather Jacket',
        description: 'Premium genuine leather, modern slim fit, perfect for any occasion.',
        price: 189.99,
        originalPrice: 249.99,
        category: 'clothing',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
        rating: 4.9,
        reviews: 456,
        inStock: true,
        stockCount: 28,
        featured: true,
        tags: ['premium']
    },
    {
        id: 4,
        name: 'Minimalist Desk Lamp',
        description: 'Adjustable brightness, touch control, USB charging port, contemporary design.',
        price: 79.99,
        originalPrice: 99.99,
        category: 'home',
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
        rating: 4.6,
        reviews: 234,
        inStock: true,
        stockCount: 67,
        featured: false,
        tags: []
    },
    {
        id: 5,
        name: 'Running Shoes Ultra',
        description: 'Lightweight, breathable, superior cushioning for professional athletes.',
        price: 159.99,
        originalPrice: 199.99,
        category: 'sports',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
        rating: 4.8,
        reviews: 1567,
        inStock: true,
        stockCount: 89,
        featured: true,
        tags: ['bestseller']
    },
    {
        id: 6,
        name: 'Vintage Sunglasses',
        description: 'Classic aviator design, UV400 protection, lightweight titanium frame.',
        price: 129.99,
        originalPrice: 169.99,
        category: 'accessories',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
        rating: 4.5,
        reviews: 321,
        inStock: true,
        stockCount: 54,
        featured: false,
        tags: []
    },
    {
        id: 7,
        name: 'Portable Bluetooth Speaker',
        description: '360-degree sound, waterproof design, 20-hour playtime, built-in microphone.',
        price: 99.99,
        originalPrice: 129.99,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
        rating: 4.7,
        reviews: 678,
        inStock: true,
        stockCount: 41,
        featured: true,
        tags: ['new']
    },
    {
        id: 8,
        name: 'Organic Cotton T-Shirt',
        description: '100% organic cotton, sustainable fashion, comfortable everyday wear.',
        price: 34.99,
        originalPrice: 44.99,
        category: 'clothing',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
        rating: 4.4,
        reviews: 189,
        inStock: true,
        stockCount: 156,
        featured: false,
        tags: ['eco-friendly']
    },
    {
        id: 9,
        name: 'Ceramic Plant Pot Set',
        description: 'Set of 3 minimalist ceramic pots, perfect for indoor plants.',
        price: 49.99,
        originalPrice: 69.99,
        category: 'home',
        image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop',
        rating: 4.6,
        reviews: 145,
        inStock: true,
        stockCount: 78,
        featured: false,
        tags: []
    },
    {
        id: 10,
        name: 'Fitness Yoga Mat',
        description: 'Extra thick, non-slip surface, eco-friendly material, carrying strap included.',
        price: 44.99,
        originalPrice: 59.99,
        category: 'sports',
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
        rating: 4.7,
        reviews: 432,
        inStock: true,
        stockCount: 93,
        featured: false,
        tags: ['eco-friendly']
    },
    {
        id: 11,
        name: 'Leather Wallet',
        description: 'Genuine leather, RFID blocking, multiple card slots, slim design.',
        price: 59.99,
        originalPrice: 79.99,
        category: 'accessories',
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
        rating: 4.8,
        reviews: 267,
        inStock: true,
        stockCount: 62,
        featured: false,
        tags: ['premium']
    },
    {
        id: 12,
        name: 'Smart Tablet Stand',
        description: 'Adjustable height and angle, compatible with all tablets, aluminum build.',
        price: 39.99,
        originalPrice: 49.99,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=400&h=400&fit=crop',
        rating: 4.5,
        reviews: 178,
        inStock: true,
        stockCount: 84,
        featured: false,
        tags: []
    }
];

// Reviews Data
const productReviews = [
    { id: 1, productId: 1, userName: 'John D.', rating: 5, comment: 'Amazing sound quality! The noise cancellation is top-notch.', date: '2024-01-15' },
    { id: 2, productId: 1, userName: 'Sarah M.', rating: 4, comment: 'Great headphones, very comfortable for long use.', date: '2024-01-10' },
    { id: 3, productId: 2, userName: 'Mike R.', rating: 5, comment: 'Best smartwatch I have ever owned. Battery life is incredible.', date: '2024-01-12' },
    { id: 4, productId: 3, userName: 'Emily W.', rating: 5, comment: 'Beautiful jacket, perfect fit and great quality.', date: '2024-01-08' },
    { id: 5, productId: 5, userName: 'Alex K.', rating: 5, comment: 'These shoes are amazing for running. Very comfortable!', date: '2024-01-14' }
];

// Get Product by ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Get Products by Category
function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(product => product.category === category);
}

// Get Featured Products
function getFeaturedProducts() {
    return products.filter(product => product.featured);
}

// Search Products
function searchProducts(query) {
    const searchTerm = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
}

// Filter Products
function filterProducts(category, searchQuery, sortBy) {
    let filtered = getProductsByCategory(category);
    
    if (searchQuery) {
        filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    
    switch (sortBy) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
    }
    
    return filtered;
}

// Generate Star Rating HTML
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let html = '<div class="star-rating">';
    for (let i = 0; i < fullStars; i++) {
        html += '<span class="star">&#9733;</span>';
    }
    if (hasHalfStar) {
        html += '<span class="star half">&#9733;</span>';
    }
    for (let i = 0; i < emptyStars; i++) {
        html += '<span class="star empty">&#9734;</span>';
    }
    html += '</div>';
    return html;
}

// Render Product Card
function renderProductCard(product) {
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.tags.includes('bestseller') ? '<span class="badge bestseller">Bestseller</span>' : ''}
                ${product.tags.includes('new') ? '<span class="badge new">New</span>' : ''}
                ${discount > 0 ? `<span class="badge discount">-${discount}%</span>` : ''}
                <div class="product-actions">
                    <button class="action-btn quick-view" onclick="quickView(${product.id})" title="Quick View">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                    </button>
                    <button class="action-btn wishlist" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title"><a href="product-details.html?id=${product.id}">${product.name}</a></h3>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

// Render Product Grid
function renderProductGrid(productsArray, containerId = 'products-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (productsArray.length === 0) {
        container.innerHTML = `
            <div class="no-products">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                </svg>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = productsArray.map(product => renderProductCard(product)).join('');
}

// Render Category Filter
function renderCategoryFilter(activeCategory = 'all') {
    const container = document.getElementById('category-filter');
    if (!container) return;
    
    container.innerHTML = categories.map(cat => `
        <button class="category-btn ${cat.id === activeCategory ? 'active' : ''}" 
                data-category="${cat.id}" 
                onclick="filterByCategory('${cat.id}')">
            <span class="category-icon">${cat.icon}</span>
            <span class="category-name">${cat.name}</span>
        </button>
    `).join('');
}

// Quick View Modal
function quickView(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    const modal = document.getElementById('quick-view-modal');
    const content = document.getElementById('quick-view-content');
    
    content.innerHTML = `
        <div class="quick-view-product">
            <div class="quick-view-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="quick-view-details">
                <span class="product-category">${product.category}</span>
                <h2>${product.name}</h2>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-count">(${product.reviews} reviews)</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-stock">
                    ${product.inStock ? 
                        `<span class="in-stock"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> In Stock (${product.stockCount})</span>` : 
                        `<span class="out-of-stock"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg> Out of Stock</span>`
                    }
                </div>
                <div class="quick-view-actions">
                    <div class="quantity-selector">
                        <button onclick="updateQuickViewQuantity(-1)">-</button>
                        <input type="number" id="quick-view-quantity" value="1" min="1" max="${product.stockCount}">
                        <button onclick="updateQuickViewQuantity(1)">+</button>
                    </div>
                    <button class="btn-add-cart" onclick="addToCartFromQuickView(${product.id})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
        <button class="close-modal" onclick="closeQuickView()">&times;</button>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    const modal = document.getElementById('quick-view-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function updateQuickViewQuantity(change) {
    const input = document.getElementById('quick-view-quantity');
    const newValue = parseInt(input.value) + change;
    if (newValue >= 1 && newValue <= parseInt(input.max)) {
        input.value = newValue;
    }
}

function addToCartFromQuickView(productId) {
    const quantity = parseInt(document.getElementById('quick-view-quantity').value);
    addToCart(productId, quantity);
    closeQuickView();
}

// Add to Wishlist
function addToWishlist(productId) {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        showToast('Added to wishlist!', 'success');
    } else {
        showToast('Already in wishlist', 'info');
    }
}

// Export for use in other files
window.products = products;
window.categories = categories;
window.getProductById = getProductById;
window.getProductsByCategory = getProductsByCategory;
window.getFeaturedProducts = getFeaturedProducts;
window.searchProducts = searchProducts;
window.filterProducts = filterProducts;
window.renderProductGrid = renderProductGrid;
window.renderCategoryFilter = renderCategoryFilter;
window.quickView = quickView;
window.closeQuickView = closeQuickView;
window.updateQuickViewQuantity = updateQuickViewQuantity;
window.addToCartFromQuickView = addToCartFromQuickView;
window.addToWishlist = addToWishlist;
window.generateStarRating = generateStarRating;
