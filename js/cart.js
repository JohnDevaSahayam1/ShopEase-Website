// ========================================
// CART FUNCTIONALITY - Industry Level
// ========================================

// Single LocalStorage Key
const CART_KEY = "shopping_cart";

// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

// ========================================
// CORE CART FUNCTIONS
// ========================================

// Get cart items
function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
    updateTotal();
}

// Add item to cart
function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) {
        showToast('Product not found', 'error');
        return;
    }
    
    cart = getCart(); // Fresh load from localStorage
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity + quantity <= product.stockCount) {
            existingItem.quantity += quantity;
            showToast(`${product.name} quantity updated!`, 'success');
        } else {
            showToast('Maximum stock reached', 'error');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
            stockCount: product.stockCount
        });
        showToast(`${product.name} added to cart!`, 'success');
    }
    
    saveCart();
}

// Remove item from cart
function removeFromCart(productId) {
    cart = getCart();
    const index = cart.findIndex(item => item.id === productId);
    
    if (index > -1) {
        const product = cart[index];
        cart.splice(index, 1);
        showToast(`${product.name} removed from cart`, 'info');
        saveCart();
        renderCart();
    }
}

// Update item quantity
function updateQuantity(productId, change) {
    cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    const product = getProductById(productId);
    const newQuantity = item.quantity + change;
    
    if (newQuantity >= 1 && newQuantity <= product.stockCount) {
        item.quantity = newQuantity;
        saveCart();
        renderCart();
    }
}

// Set specific quantity
function setQuantity(productId, quantity) {
    cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    const product = getProductById(productId);
    if (quantity >= 1 && quantity <= product.stockCount) {
        item.quantity = quantity;
        saveCart();
        renderCart();
    }
}

// Clear entire cart
function clearCart() {
    localStorage.setItem(CART_KEY, JSON.stringify([]));
    cart = [];
    updateCartCount();
    updateTotal();
    renderCart();
    showToast('Cart cleared', 'info');
}

// ========================================
// RENDER FUNCTIONS
// ========================================

// Render cart items (for cart.html)
function renderCart() {
    const cartContainer = document.getElementById("cart-items");
    const cart = getCart();
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart-state">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything yet</p>
                <a href="products.html" class="btn btn-primary">Start Shopping</a>
            </div>
        `;
        updateTotal();
        return;
    }
    
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item" data-product-id="${item.id}">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                    <input type="number" value="${item.quantity}" min="1" max="${item.stockCount}" 
                           onchange="setQuantity(${item.id}, parseInt(this.value))">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)" ${item.quantity >= item.stockCount ? 'disabled' : ''}>+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <p class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</p>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
    
    updateTotal();
}

// Update cart total
function updateTotal() {
    const cart = getCart();
    const totals = calculateCartTotal();
    
    // Update total display
    const totalContainer = document.getElementById("cart-total");
    if (totalContainer) {
        totalContainer.innerHTML = `
            <div class="cart-summary">
                <h3>Order Summary</h3>
                <div class="summary-row">
                    <span>Subtotal (${totals.itemCount} items)</span>
                    <span>$${totals.subtotal}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping</span>
                    <span class="${totals.shipping === '0.00' ? 'free-shipping' : ''}">${totals.shippingText}</span>
                </div>
                <div class="summary-row">
                    <span>Tax (8%)</span>
                    <span>$${totals.tax}</span>
                </div>
                ${parseFloat(totals.subtotal) < 100 ? '<p class="free-shipping-msg">Add $' + (100 - parseFloat(totals.subtotal)).toFixed(2) + ' more for FREE shipping!</p>' : '<p class="free-shipping-msg success">You qualify for FREE shipping!</p>'}
                <div class="summary-divider"></div>
                <div class="summary-row total">
                    <span>Total</span>
                    <span>$${totals.total}</span>
                </div>
                <a href="checkout.html" class="btn-checkout">
                    Proceed to Checkout
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </a>
                <button class="btn-clear-cart" onclick="clearCart()">Clear Cart</button>
            </div>
        `;
    }
}

// Calculate cart total
function calculateCartTotal() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    return {
        subtotal: subtotal.toFixed(2),
        shipping: shipping.toFixed(2),
        shippingText: shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`,
        tax: tax.toFixed(2),
        total: total.toFixed(2),
        itemCount: cart.reduce((sum, item) => sum + item.quantity, 0)
    };
}

// Update cart count in header
function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        const cart = getCart();
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.textContent = count;
        countElement.style.display = count > 0 ? 'flex' : 'none';
    }
}

// Render mini cart (dropdown)
function renderMiniCart() {
    const container = document.getElementById('mini-cart-items');
    if (!container) return;
    
    const cart = getCart();
    const totals = calculateCartTotal();
    
    container.innerHTML = cart.slice(0, 3).map(item => `
        <div class="mini-cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="mini-cart-item-details">
                <p class="name">${item.name}</p>
                <p class="price">$${item.price.toFixed(2)} x ${item.quantity}</p>
            </div>
        </div>
    `).join('') + (cart.length > 3 ? `<p class="more-items">+${cart.length - 3} more items</p>` : '');
    
    const miniCartSubtotal = document.getElementById('mini-cart-subtotal');
    if (miniCartSubtotal) {
        miniCartSubtotal.textContent = `$${totals.subtotal}`;
    }
}

// ========================================
// CHECKOUT FUNCTIONS
// ========================================

// Checkout form submission
function processCheckout(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const cart = getCart();
    
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    
    // Basic validation
    const requiredFields = ['fullName', 'email', 'phone', 'address', 'city', 'zip', 'cardNumber', 'expiry', 'cvv'];
    let isValid = true;
    
    requiredFields.forEach(field => {
        const input = form.querySelector(`[name="${field}"]`);
        if (input && !input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else if (input) {
            input.classList.remove('error');
        }
    });
    
    if (!isValid) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    // Email validation
    const email = form.querySelector('[name="email"]').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    // Create order
    const totals = calculateCartTotal();
    const order = {
        id: 'ORD-' + Date.now(),
        date: new Date().toISOString(),
        items: [...cart],
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        tax: totals.tax,
        total: totals.total,
        status: 'pending',
        shippingAddress: {
            fullName: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            city: formData.get('city'),
            state: formData.get('state'),
            zip: formData.get('zip'),
            country: formData.get('country')
        }
    };
    
    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.unshift(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Clear cart
    clearCart();
    
    // Show success message
    showToast('Order placed successfully!', 'success');
    
    // Redirect to orders page after delay
    setTimeout(() => {
        window.location.href = 'orders.html';
    }, 2000);
}

// Get order by ID
function getOrderById(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    return orders.find(order => order.id === orderId);
}

// ========================================
// EXPORT FUNCTIONS TO WINDOW
// ========================================

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.setQuantity = setQuantity;
window.clearCart = clearCart;
window.renderCart = renderCart;
window.updateTotal = updateTotal;
window.calculateCartTotal = calculateCartTotal;
window.updateCartCount = updateCartCount;
window.renderMiniCart = renderMiniCart;
window.processCheckout = processCheckout;
window.getOrderById = getOrderById;
window.getCart = getCart;
