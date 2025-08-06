// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Form validation for login and registration
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', validateLoginForm);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', validateRegisterForm);
    }
    
    // Cart functionality
    if (window.location.pathname.includes('cart.html')) {
        initializeCart();
    }
    
    // Load appropriate content based on page
    loadPageContent();
});

function loadPageContent() {
    const main = document.querySelector('main');
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/') {
        main.innerHTML = `
            <section class="hero">
                <h1>Welcome to Elegance Fashion</h1>
                <p>Discover our premium collection of men's and women's fashion</p>
                <a href="products.html" class="btn">Shop Now</a>
            </section>
            <section class="featured-products">
                <h2>Featured Products</h2>
                <div class="product-grid">
                    ${generateProductCards(4)}
                </div>
            </section>
        `;
    } else if (path.includes('products.html')) {
        main.innerHTML = `
            <h1>Our Products</h1>
            <div class="product-grid">
                ${generateProductCards(12)}
            </div>
        `;
    } else if (path.includes('contact.html')) {
        main.innerHTML = `
            <h1>Contact Us</h1>
            <div class="form-container">
                <form id="contactForm">
                    <div class="form-group">
                        <label for="name">Name</label>
                        <input type="text" id="name" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" required>
                    </div>
                    <div class="form-group">
                        <label for="message">Message</label>
                        <textarea id="message" rows="5" required></textarea>
                    </div>
                    <button type="submit" class="btn">Send Message</button>
                </form>
            </div>
        `;
    } else if (path.includes('login.html')) {
        main.innerHTML = `
            <h1>Login</h1>
            <div class="form-container">
                <form id="loginForm">
                    <div class="form-group">
                        <label for="loginEmail">Email</label>
                        <input type="email" id="loginEmail" required>
                        <div class="error" id="emailError"></div>
                    </div>
                    <div class="form-group">
                        <label for="loginPassword">Password</label>
                        <input type="password" id="loginPassword" required>
                        <div class="error" id="passwordError"></div>
                    </div>
                    <button type="submit" class="btn">Login</button>
                </form>
                <p>Don't have an account? <a href="register.html">Register here</a></p>
            </div>
        `;
    } else if (path.includes('register.html')) {
        main.innerHTML = `
            <h1>Register</h1>
            <div class="form-container">
                <form id="registerForm">
                    <div class="form-group">
                        <label for="regName">Full Name</label>
                        <input type="text" id="regName" required>
                    </div>
                    <div class="form-group">
                        <label for="regEmail">Email</label>
                        <input type="email" id="regEmail" required>
                        <div class="error" id="regEmailError"></div>
                    </div>
                    <div class="form-group">
                        <label for="regPassword">Password</label>
                        <input type="password" id="regPassword" required minlength="8">
                        <div class="error" id="regPasswordError"></div>
                    </div>
                    <div class="form-group">
                        <label for="regConfirmPassword">Confirm Password</label>
                        <input type="password" id="regConfirmPassword" required>
                        <div class="error" id="regConfirmError"></div>
                    </div>
                    <button type="submit" class="btn">Register</button>
                </form>
                <p>Already have an account? <a href="login.html">Login here</a></p>
            </div>
        `;
    } else if (path.includes('profile.html')) {
        main.innerHTML = `
            <h1>My Profile</h1>
            <div class="form-container">
                <div class="profile-info">
                    <p><strong>Name:</strong> <span id="profileName">John Doe</span></p>
                    <p><strong>Email:</strong> <span id="profileEmail">john@example.com</span></p>
                    <p><strong>Member since:</strong> <span id="joinDate">January 2023</span></p>
                </div>
                <button id="logoutBtn" class="btn">Logout</button>
            </div>
        `;
        
        document.getElementById('logoutBtn').addEventListener('click', function() {
            // In a real app, this would clear session data
            alert('You have been logged out');
            window.location.href = 'index.html';
        });
    } else if (path.includes('cart.html')) {
        main.innerHTML = `
            <h1>My Cart</h1>
            <div id="cartItems" class="cart-items">
                <!-- Cart items will be loaded here -->
            </div>
            <div class="cart-summary">
                <h3>Order Summary</h3>
                <p>Subtotal: $<span id="subtotal">0.00</span></p>
                <p>Shipping: $<span id="shipping">5.00</span></p>
                <p>Total: $<span id="total">5.00</span></p>
                <button id="checkoutBtn" class="btn">Proceed to Checkout</button>
            </div>
        `;
    }
}

function generateProductCards(count) {
    const products = [
        { id: 1, name: "Men's Premium Shirt", price: 49.99, image: "shirt.jpg" },
        { id: 2, name: "Women's Elegant Dress", price: 79.99, image: "dress.jpg" },
        { id: 3, name: "Designer Jeans", price: 59.99, image: "jeans.jpg" },
        { id: 4, name: "Leather Jacket", price: 129.99, image: "jacket.jpg" },
        { id: 5, name: "Casual T-Shirt", price: 24.99, image: "tshirt.jpg" },
        { id: 6, name: "Formal Suit", price: 199.99, image: "suit.jpg" },
        { id: 7, name: "Summer Shorts", price: 34.99, image: "shorts.jpg" },
        { id: 8, name: "Winter Coat", price: 149.99, image: "coat.jpg" }
    ];
    
    let html = '';
    for (let i = 0; i < Math.min(count, products.length); i++) {
        const product = products[i];
        html += `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image" style="background-image: url('${product.image}')"></div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">$${product.price.toFixed(2)}</p>
                    <button class="btn add-to-cart">Add to Cart</button>
                </div>
            </div>
        `;
    }
    return html;
}

function validateLoginForm(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    let isValid = true;
    
    // Reset errors
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';
    
    // Email validation
    if (!email.includes('@') || !email.includes('.')) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }
    
    // Password validation
    if (password.length < 6) {
        document.getElementById('passwordError').textContent = 'Password must be at least 6 characters';
        isValid = false;
    }
    
    if (isValid) {
        // In a real app, this would send to server for validation
        alert('Login successful! Redirecting...');
        window.location.href = 'profile.html';
    }
}

function validateRegisterForm(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    let isValid = true;
    
    // Reset errors
    document.getElementById('regEmailError').textContent = '';
    document.getElementById('regPasswordError').textContent = '';
    document.getElementById('regConfirmError').textContent = '';
    
    // Email validation
    if (!email.includes('@') || !email.includes('.')) {
        document.getElementById('regEmailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }
    
    // Password validation
    if (password.length < 8) {
        document.getElementById('regPasswordError').textContent = 'Password must be at least 8 characters';
        isValid = false;
    }
    
    // Confirm password
    if (password !== confirmPassword) {
        document.getElementById('regConfirmError').textContent = 'Passwords do not match';
        isValid = false;
    }
    
    if (isValid) {
        // In a real app, this would send to server for registration
        alert('Registration successful! Please login.');
        window.location.href = 'login.html';
    }
}

function initializeCart() {
    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = document.getElementById('cartItems');
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    
    function renderCart() {
        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
            subtotalElement.textContent = '0.00';
            totalElement.textContent = '5.00';
            return;
        }
        
        let html = '';
        let subtotal = 0;
        
        cartItems.forEach(item => {
            subtotal += item.price * item.quantity;
            html += `
                <div class="cart-item" data-id="${item.id}">
                    <div class="item-image" style="background-image: url('${item.image}')"></div>
                    <div class="item-details">
                        <h3>${item.name}</h3>
                        <p>$${item.price.toFixed(2)}</p>
                        <div class="quantity-controls">
                            <button class="decrease">-</button>
                            <span>${item.quantity}</span>
                            <button class="increase">+</button>
                        </div>
                        <button class="remove-item">Remove</button>
                    </div>
                </div>
            `;
        });
        
        cartItemsContainer.innerHTML = html;
        subtotalElement.textContent = subtotal.toFixed(2);
        totalElement.textContent = (subtotal + 5).toFixed(2);
        
        // Add event listeners
        document.querySelectorAll('.decrease').forEach(btn => {
            btn.addEventListener('click', decreaseQuantity);
        });
        
        document.querySelectorAll('.increase').forEach(btn => {
            btn.addEventListener('click', increaseQuantity);
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', removeItem);
        });
    }
    
    function decreaseQuantity(e) {
        const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
        const itemIndex = cartItems.findIndex(item => item.id === itemId);
        
        if (cartItems[itemIndex].quantity > 1) {
            cartItems[itemIndex].quantity--;
        } else {
            cartItems.splice(itemIndex, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cartItems));
        renderCart();
    }
    
    function increaseQuantity(e) {
        const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
        const itemIndex = cartItems.findIndex(item => item.id === itemId);
        
        cartItems[itemIndex].quantity++;
        localStorage.setItem('cart', JSON.stringify(cartItems));
        renderCart();
    }
    
    function removeItem(e) {
        const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
        const itemIndex = cartItems.findIndex(item => item.id === itemId);
        
        cartItems.splice(itemIndex, 1);
        localStorage.setItem('cart', JSON.stringify(cartItems));
        renderCart();
    }
    
    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', function() {
        if (cartItems.length === 0) {
            alert('Your cart is empty');
            return;
        }
        alert('Order placed successfully!');
        localStorage.removeItem('cart');
        renderCart();
    });
    
    renderCart();
}

// Add to cart functionality (would be in products page)
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart')) {
        const productCard = e.target.closest('.product-card');
        const productId = parseInt(productCard.dataset.id);
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = parseFloat(productCard.querySelector('.price').textContent.replace('$', ''));
        const productImage = productCard.querySelector('.product-image').style.backgroundImage.match(/url\("(.+)"\)/)[1];
        
        let cartItems = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cartItems.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cartItems.push({
                id: productId,
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });
        }
        
        localStorage.setItem('cart', JSON.stringify(cartItems));
        alert(`${productName} added to cart!`);
    }
});
// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Update cart count
    updateCartCount();
    
    // Check if user is logged in
    checkAuthStatus();
    
    // Form validation for login and registration
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', validateLoginForm);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', validateRegisterForm);
    }
    
    // Cart functionality
    if (window.location.pathname.includes('cart.html')) {
        initializeCart();
    }
    
    // FAQ functionality
    if (window.location.pathname.includes('contact.html') || 
        window.location.pathname.includes('faq.html')) {
        setupFAQ();
    }
    
    // Load appropriate content based on page
    loadPageContent();
    
    // Live chat button
    if (!document.querySelector('.chat-button')) {
        const chatButton = document.createElement('div');
        chatButton.className = 'chat-button';
        chatButton.innerHTML = '<i class="fas fa-comments"></i>';
        chatButton.addEventListener('click', function() {
            alert('Our customer support team will contact you shortly. Thank you for reaching out!');
        });
        document.body.appendChild(chatButton);
    }
});

function updateCartCount() {
    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount > 0 ? cartCount : '';
    }
}

function checkAuthStatus() {
    const authLink = document.getElementById('authLink');
    if (authLink) {
        const isLoggedIn = localStorage.getItem('loggedInUser');
        if (isLoggedIn) {
            const user = JSON.parse(isLoggedIn);
            authLink.innerHTML = `<a href="profile.html"><i class="fas fa-user"></i> ${user.name.split(' ')[0]}</a>`;
        }
    }
}

function loadPageContent() {
    const main = document.querySelector('main');
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/') {
        main.innerHTML = `
            <section class="hero">
                <h1>Welcome to Elegance Fashion</h1>
                <p>Discover our premium collection of men's and women's fashion</p>
                <a href="products.html" class="btn">Shop Now</a>
            </section>
            <section class="featured-products">
                <h2>Featured Products</h2>
                <div class="product-grid">
                    ${generateProductCards(4)}
                </div>
            </section>
        `;
    } else if (path.includes('products.html')) {
        main.innerHTML = `
            <h1>Our Products</h1>
            <div class="product-filters">
                <select id="categoryFilter">
                    <option value="all">All Categories</option>
                    <option value="men">Men's Fashion</option>
                    <option value="women">Women's Fashion</option>
                    <option value="accessories">Accessories</option>
                </select>
                <select id="sortBy">
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="newest">Newest Arrivals</option>
                </select>
            </div>
            <div class="product-grid">
                ${generateProductCards(12)}
            </div>
        `;
    } else if (path.includes('contact.html')) {
        main.innerHTML = `
            <h1>Customer Support</h1>
            <div class="support-container">
                <div class="support-card">
                    <h3><i class="fas fa-headset"></i> Contact Us</h3>
                    <div class="contact-methods">
                        <div class="contact-method">
                            <i class="fas fa-phone"></i>
                            <div>
                                <h4>Phone Support</h4>
                                <p>+1 (800) 123-4567</p>
                                <p>Monday-Friday, 9AM-6PM EST</p>
                            </div>
                        </div>
                        <div class="contact-method">
                            <i class="fas fa-envelope"></i>
                            <div>
                                <h4>Email Us</h4>
                                <p>support@elegancefashion.com</p>
                                <p>Response within 24 hours</p>
                            </div>
                        </div>
                        <div class="contact-method">
                            <i class="fas fa-map-marker-alt"></i>
                            <div>
                                <h4>Visit Us</h4>
                                <p>123 Fashion Avenue</p>
                                <p>New York, NY 10001</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="support-card">
                    <h3><i class="fas fa-question-circle"></i> Frequently Asked Questions</h3>
                    <div class="faq-list">
                        <div class="faq-item">
                            <div class="faq-question">
                                <span>What is your return policy?</span>
                                <i class="fas fa-chevron-down"></i>
                            </div>
                            <div class="faq-answer">
                                <p>We accept returns within 30 days of purchase. Items must be unworn, with tags attached, and in original packaging.</p>
                            </div>
                        </div>
                        <div class="faq-item">
                            <div class="faq-question">
                                <span>How long does shipping take?</span>
                                <i class="fas fa-chevron-down"></i>
                            </div>
                            <div class="faq-answer">
                                <p>Standard shipping takes 3-5 business days. Express shipping is available for delivery within 1-2 business days.</p>
                            </div>
                        </div>
                        <div class="faq-item">
                            <div class="faq-question">
                                <span>Do you offer international shipping?</span>
                                <i class="fas fa-chevron-down"></i>
                            </div>
                            <div class="faq-answer">
                                <p>Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by destination.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="form-container">
                <h2>Send Us a Message</h2>
                <form id="contactForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="name">Name</label>
                            <input type="text" id="name" required>
                        </div>
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="subject">Subject</label>
                        <input type="text" id="subject" required>
                    </div>
                    <div class="form-group">
                        <label for="message">Message</label>
                        <textarea id="message" rows="5" required></textarea>
                    </div>
                    <button type="submit" class="btn">Send Message</button>
                </form>
            </div>
        `;
    } else if (path.includes('login.html')) {
        main.innerHTML = `
            <div class="auth-container">
                <div class="auth-card">
                    <h1>Login</h1>
                    <form id="loginForm">
                        <div class="form-group">
                            <label for="loginEmail">Email</label>
                            <input type="email" id="loginEmail" required>
                            <div class="error" id="emailError"></div>
                        </div>
                        <div class="form-group">
                            <label for="loginPassword">Password</label>
                            <input type="password" id="loginPassword" required>
                            <div class="error" id="passwordError"></div>
                        </div>
                        <div class="form-options">
                            <label>
                                <input type="checkbox" id="rememberMe"> Remember me
                            </label>
                            <a href="forgot-password.html">Forgot password?</a>
                        </div>
                        <button type="submit" class="btn">Login</button>
                        <div class="auth-divider">
                            <span>or</span>
                        </div>
                        <button type="button" class="btn btn-social">
                            <i class="fab fa-google"></i> Continue with Google
                        </button>
                        <button type="button" class="btn btn-social">
                            <i class="fab fa-facebook-f"></i> Continue with Facebook
                        </button>
                    </form>
                    <p class="auth-switch">Don't have an account? <a href="register.html">Register here</a></p>
                </div>
            </div>
        `;
    } else if (path.includes('register.html')) {
        main.innerHTML = `
            <div class="auth-container">
                <div class="auth-card">
                    <h1>Create Account</h1>
                    <form id="registerForm">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="firstName">First Name</label>
                                <input type="text" id="firstName" required>
                            </div>
                            <div class="form-group">
                                <label for="lastName">Last Name</label>
                                <input type="text" id="lastName" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="regEmail">Email</label>
                            <input type="email" id="regEmail" required>
                            <div class="error" id="regEmailError"></div>
                        </div>
                        <div class="form-group">
                            <label for="regPassword">Password</label>
                            <input type="password" id="regPassword" required minlength="8">
                            <div class="password-strength">
                                <span class="strength-bar"></span>
                                <span class="strength-bar"></span>
                                <span class="strength-bar"></span>
                                <span class="strength-text"></span>
                            </div>
                            <div class="error" id="regPasswordError"></div>
                        </div>
                        <div class="form-group">
                            <label for="regConfirmPassword">Confirm Password</label>
                            <input type="password" id="regConfirmPassword" required>
                            <div class="error" id="regConfirmError"></div>
                        </div>
                        <div class="form-group">
                            <label>
                                <input type="checkbox" id="acceptTerms" required> I agree to the <a href="terms.html">Terms of Service</a> and <a href="privacy.html">Privacy Policy</a>
                            </label>
                        </div>
                        <button type="submit" class="btn">Create Account</button>
                        <div class="auth-divider">
                            <span>or</span>
                        </div>
                        <button type="button" class="btn btn-social">
                            <i class="fab fa-google"></i> Continue with Google
                        </button>
                        <button type="button" class="btn btn-social">
                            <i class="fab fa-facebook-f"></i> Continue with Facebook
                        </button>
                    </form>
                    <p class="auth-switch">Already have an account? <a href="login.html">Login here</a></p>
                </div>
            </div>
        `;
        
        // Password strength indicator
        const passwordInput = document.getElementById('regPassword');
        if (passwordInput) {
            passwordInput.addEventListener('input', checkPasswordStrength);
        }
    } else if (path.includes('profile.html')) {
        const user = JSON.parse(localStorage.getItem('loggedInUser')) || {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            joinDate: 'January 2023'
        };
        
        main.innerHTML = `
            <h1>My Account</h1>
            <div class="account-container">
                <div class="account-sidebar">
                    <div class="account-menu">
                        <a href="profile.html" class="active"><i class="fas fa-user"></i> Profile</a>
                        <a href="orders.html"><i class="fas fa-box"></i> Orders</a>
                        <a href="addresses.html"><i class="fas fa-map-marker-alt"></i> Addresses</a>
                        <a href="wishlist.html"><i class="fas fa-heart"></i> Wishlist</a>
                        <a href="settings.html"><i class="fas fa-cog"></i> Settings</a>
                        <a href="#" id="logoutBtn"><i class="fas fa-sign-out-alt"></i> Logout</a>
                    </div>
                </div>
                <div class="account-content">
                    <div class="profile-header">
                        <div class="profile-avatar">
                            <i class="fas fa-user-circle"></i>
                        </div>
                        <div class="profile-info">
                            <h2>${user.firstName} ${user.lastName}</h2>
                            <p>Member since ${user.joinDate}</p>
                        </div>
                    </div>
                    <div class="profile-details">
                        <h3>Account Details</h3>
                        <form id="profileForm">
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="profileFirstName">First Name</label>
                                    <input type="text" id="profileFirstName" value="${user.firstName}" required>
                                </div>
                                <div class="form-group">
                                    <label for="profileLastName">Last Name</label>
                                    <input type="text" id="profileLastName" value="${user.lastName}" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="profileEmail">Email</label>
                                <input type="email" id="profileEmail" value="${user.email}" required>
                            </div>
                            <div class="form-group">
                                <label for="profilePhone">Phone</label>
                                <input type="tel" id="profilePhone" value="${user.phone || ''}">
                            </div>
                            <button type="submit" class="btn">Save Changes</button>
                        </form>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('logoutBtn').addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('loggedInUser');
            window.location.href = 'index.html';
        });
    }
}

function generateProductCards(count) {
    const products = [
        { id: 1, name: "Men's Premium Shirt", price: 49.99, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "men", badge: "New" },
        { id: 2, name: "Women's Elegant Dress", price: 79.99, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680e956?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "women", badge: "Sale" },
        { id: 3, name: "Designer Jeans", price: 59.99, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "men" },
        { id: 4, name: "Leather Jacket", price: 129.99, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "women" },
        { id: 5, name: "Casual T-Shirt", price: 24.99, image: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "men", badge: "Popular" },
        { id: 6, name: "Formal Suit", price: 199.99, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "men" },
        { id: 7, name: "Summer Shorts", price: 34.99, image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "women" },
        { id: 8, name: "Winter Coat", price: 149.99, image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "women" },
        { id: 9, name: "Designer Handbag", price: 89.99, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "accessories", badge: "New" },
        { id: 10, name: "Leather Belt", price: 39.99, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "accessories" },
        { id: 11, name: "Silk Scarf", price: 29.99, image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "accessories" },
        { id: 12, name: "Designer Sunglasses", price: 59.99, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", category: "accessories", badge: "Sale" }
    ];
    
    let html = '';
    for (let i = 0; i < Math.min(count, products.length); i++) {
        const product = products[i];
        html += `
            <div class="product-card" data-id="${product.id}" data-category="${product.category}">
                <div class="product-image" style="background-image: url('${product.image}')">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">$${product.price.toFixed(2)}</p>
                    <button class="btn add-to-cart">Add to Cart</button>
                    <button class="btn btn-outline wishlist-btn"><i class="far fa-heart"></i></button>
                </div>
            </div>
        `;
    }
    return html;
}

function validateLoginForm(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    let isValid = true;
    
    // Reset errors
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';
    
    // Email validation
    if (!email.includes('@') || !email.includes('.')) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }
    
    // Password validation
    if (password.length < 6) {
        document.getElementById('passwordError').textContent = 'Password must be at least 6 characters';
        isValid = false;
    }
    
    if (isValid) {
        // Simulate successful login
        const user = {
            firstName: "John",
            lastName: "Doe",
            email: email,
            joinDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
        };
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        
        // Check if "Remember me" is checked
        const rememberMe = document.getElementById('rememberMe');
        if (rememberMe && rememberMe.checked) {
            localStorage.setItem('rememberMe', 'true');
        }
        
        alert('Login successful! Redirecting...');
        window.location.href = 'profile.html';
    }
}

function validateRegisterForm(e) {
    e.preventDefault();
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    let isValid = true;
    
    // Reset errors
    document.getElementById('regEmailError').textContent = '';
    document.getElementById('regPasswordError').textContent = '';
    document.getElementById('regConfirmError').textContent = '';
    
    // Email validation
    if (!email.includes('@') || !email.includes('.')) {
        document.getElementById('regEmailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }
    
    // Password validation
    if (password.length < 8) {
        document.getElementById('regPasswordError').textContent = 'Password must be at least 8 characters';
        isValid = false;
    }
    
    // Confirm password
    if (password !== confirmPassword) {
        document.getElementById('regConfirmError').textContent = 'Passwords do not match';
        isValid = false;
    }
    
    if (isValid) {
        // Simulate successful registration
        const user = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            joinDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
        };
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        
        alert('Registration successful! You are now logged in.');
        window.location.href = 'profile.html';
    }
}

function checkPasswordStrength() {
    const password = document.getElementById('regPassword').value;
    const strengthBars = document.querySelectorAll('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    // Reset all bars
    strengthBars.forEach(bar => {
        bar.style.backgroundColor = '#ddd';
    });
    
    if (password.length === 0) {
        strengthText.textContent = '';
        return;
    }
    
    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Complexity checks
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    // Cap at 4 for our 4-bar display
    strength = Math.min(strength, 4);
    
    // Update UI
    for (let i = 0; i < strength; i++) {
        let color;
        if (strength === 1) color = '#e74c3c'; // Weak (red)
        else if (strength === 2) color = '#f39c12'; // Moderate (orange)
        else if (strength === 3) color = '#3498db'; // Strong (blue)
        else color = '#2ecc71'; // Very strong (green)
        
        strengthBars[i].style.backgroundColor = color;
    }
    
    // Update text
    const strengthLabels = ['', 'Weak', 'Moderate', 'Strong', 'Very Strong'];
    strengthText.textContent = strengthLabels[strength];
    strengthText.style.color = strengthBars[strength-1]?.style.backgroundColor || '#ddd';
}

function setupFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    if (faqQuestions.length > 0) {
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                this.classList.toggle('active');
                const answer = this.nextElementSibling;
                if (this.classList.contains('active')) {
                    answer.style.display = 'block';
                } else {
                    answer.style.display = 'none';
                }
            });
        });
    }
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! Our support team will get back to you soon.');
            this.reset();
        });
    }
}

function initializeCart() {
    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = document.getElementById('cartItems');
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    
    function renderCart() {
        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty. <a href="products.html">Continue shopping</a></p>';
            subtotalElement.textContent = '0.00';
            totalElement.textContent = '5.00';
            return;
        }
        
        let html = '';
        let subtotal = 0;
        
        cartItems.forEach(item => {
            subtotal += item.price * item.quantity;
            html += `
                <div class="cart-item" data-id="${item.id}">
                    <div class="item-image" style="background-image: url('${item.image}')"></div>
                    <div class="item-details">
                        <h3>${item.name}</h3>
                        <p>$${item.price.toFixed(2)}</p>
                        <div class="quantity-controls">
                            <button class="decrease">-</button>
                            <span>${item.quantity}</span>
                            <button class="increase">+</button>
                        </div>
                        <p class="item-total">$${(item.price * item.quantity).toFixed(2)}</p>
                        <button class="remove-item">Remove</button>
                    </div>
                </div>
            `;
        });
        
        cartItemsContainer.innerHTML = html;
        subtotalElement.textContent = subtotal.toFixed(2);
        totalElement.textContent = (subtotal + 5).toFixed(2);
        updateCartCount();
        
        // Add event listeners
        document.querySelectorAll('.decrease').forEach(btn => {
            btn.addEventListener('click', decreaseQuantity);
        });
        
        document.querySelectorAll('.increase').forEach(btn => {
            btn.addEventListener('click', increaseQuantity);
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', removeItem);
        });
    }
    
    function decreaseQuantity(e) {
        const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
        const itemIndex = cartItems.findIndex(item => item.id === itemId);
        
        if (cartItems[itemIndex].quantity > 1) {
            cartItems[itemIndex].quantity--;
        } else {
            cartItems.splice(itemIndex, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cartItems));
        renderCart();
    }
    
    function increaseQuantity(e) {
        const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
        const itemIndex = cartItems.findIndex(item => item.id === itemId);
        
        cartItems[itemIndex].quantity++;
        localStorage.setItem('cart', JSON.stringify(cartItems));
        renderCart();
    }
    
    function removeItem(e) {
        const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
        const itemIndex = cartItems.findIndex(item => item.id === itemId);
        
        cartItems.splice(itemIndex, 1);
        localStorage.setItem('cart', JSON.stringify(cartItems));
        renderCart();
    }
    
    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', function() {
        if (cartItems.length === 0) {
            alert('Your cart is empty');
            return;
        }
        
        // In a real app, this would redirect to checkout page
        alert('Order placed successfully! Thank you for your purchase.');
        localStorage.removeItem('cart');
        renderCart();
        updateCartCount();
    });
    
    renderCart();
}

// Add to cart functionality (would be in products page)
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart')) {
        const productCard = e.target.closest('.product-card');
        const productId = parseInt(productCard.dataset.id);
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = parseFloat(productCard.querySelector('.price').textContent.replace('$', ''));
        const productImage = productCard.querySelector('.product-image').style.backgroundImage.match(/url\("(.+)"\)/)[1];
        
        let cartItems = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cartItems.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cartItems.push({
                id: productId,
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });
        }
        
        localStorage.setItem('cart', JSON.stringify(cartItems));
        updateCartCount();
        
        // Show added to cart notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${productName} added to cart!</span>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Wishlist functionality
    if (e.target.classList.contains('wishlist-btn') || e.target.closest('.wishlist-btn')) {
        const productCard = e.target.closest('.product-card');
        const productId = parseInt(productCard.dataset.id);
        
        // Toggle wishlist icon
        const icon = e.target.tagName === 'I' ? e.target : e.target.querySelector('i');
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas', 'active');
            alert('Added to wishlist!');
        } else {
            icon.classList.remove('fas', 'active');
            icon.classList.add('far');
            alert('Removed from wishlist');
        }
    }
});
// Authentication System
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication status on page load
    checkAuthStatus();
    updateCartCount();
    
    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Registration form handler
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
        // Password strength indicator
        document.getElementById('regPassword').addEventListener('input', checkPasswordStrength);
    }
    
    // Logout button handler
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Load page-specific content
    loadPageContent();
});

// User database in localStorage
const usersDB = JSON.parse(localStorage.getItem('users')) || [];

function handleRegistration(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    // Reset errors
    document.getElementById('regEmailError').textContent = '';
    document.getElementById('regPasswordError').textContent = '';
    document.getElementById('regConfirmError').textContent = '';
    
    let isValid = true;
    
    // Validation
    if (!firstName || !lastName) {
        alert('Please enter your first and last name');
        isValid = false;
    }
    
    if (!validateEmail(email)) {
        document.getElementById('regEmailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }
    
    if (password.length < 8) {
        document.getElementById('regPasswordError').textContent = 'Password must be at least 8 characters';
        isValid = false;
    }
    
    if (password !== confirmPassword) {
        document.getElementById('regConfirmError').textContent = 'Passwords do not match';
        isValid = false;
    }
    
    // Check if email already exists
    if (usersDB.some(user => user.email === email)) {
        document.getElementById('regEmailError').textContent = 'Email already registered';
        isValid = false;
    }
    
    if (isValid) {
        // Create user object (in a real app, passwords would be hashed)
        const user = {
            id: Date.now().toString(),
            firstName,
            lastName,
            email,
            password, // In production, NEVER store plain text passwords
            joinDate: new Date().toISOString(),
            cart: []
        };
        
        // Add to database
        usersDB.push(user);
        localStorage.setItem('users', JSON.stringify(usersDB));
        
        // Auto-login the new user
        localStorage.setItem('currentUser', JSON.stringify({
            email: user.email,
            name: `${user.firstName} ${user.lastName}`,
            id: user.id
        }));
        
        // Redirect to profile
        window.location.href = 'profile.html';
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Reset errors
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';
    
    let isValid = true;
    
    // Validation
    if (!validateEmail(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }
    
    if (password.length < 6) {
        document.getElementById('passwordError').textContent = 'Password must be at least 6 characters';
        isValid = false;
    }
    
    if (isValid) {
        // Find user in database
        const user = usersDB.find(user => user.email === email);
        
        if (!user) {
            document.getElementById('emailError').textContent = 'Email not found';
            return;
        }
        
        // Check password (in production, compare hashed passwords)
        if (user.password !== password) {
            document.getElementById('passwordError').textContent = 'Incorrect password';
            return;
        }
        
        // Store current user in localStorage
        localStorage.setItem('currentUser', JSON.stringify({
            email: user.email,
            name: `${user.firstName} ${user.lastName}`,
            id: user.id
        }));
        
        // Check "Remember me"
        const rememberMe = document.getElementById('rememberMe');
        if (rememberMe && rememberMe.checked) {
            localStorage.setItem('rememberMe', 'true');
        }
        
        // Redirect to profile or previous page
        const redirectTo = localStorage.getItem('redirectAfterLogin') || 'profile.html';
        localStorage.removeItem('redirectAfterLogin');
        window.location.href = redirectTo;
    }
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

function checkAuthStatus() {
    const authLink = document.getElementById('authLink');
    if (!authLink) return;
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (currentUser) {
        authLink.innerHTML = `<a href="profile.html"><i class="fas fa-user"></i> ${currentUser.name.split(' ')[0]}</a>`;
        
        // If on login/register page, redirect to profile
        if (window.location.pathname.includes('login.html') || 
            window.location.pathname.includes('register.html')) {
            window.location.href = 'profile.html';
        }
    } else {
        // If on profile page but not logged in, redirect to login
        if (window.location.pathname.includes('profile.html')) {
            localStorage.setItem('redirectAfterLogin', 'profile.html');
            window.location.href = 'login.html';
        }
    }
}

// Helper functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function checkPasswordStrength() {
    const password = document.getElementById('regPassword').value;
    const strengthBars = document.querySelectorAll('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    // Reset all bars
    strengthBars.forEach(bar => {
        bar.style.backgroundColor = '#ddd';
    });
    
    if (password.length === 0) {
        strengthText.textContent = '';
        return;
    }
    
    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Complexity checks
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    // Cap at 4 for our 4-bar display
    strength = Math.min(strength, 4);
    
    // Update UI
    for (let i = 0; i < strength; i++) {
        let color;
        if (strength === 1) color = '#e74c3c'; // Weak (red)
        else if (strength === 2) color = '#f39c12'; // Moderate (orange)
        else if (strength === 3) color = '#3498db'; // Strong (blue)
        else color = '#2ecc71'; // Very strong (green)
        
        strengthBars[i].style.backgroundColor = color;
    }
    
    // Update text
    const strengthLabels = ['', 'Weak', 'Moderate', 'Strong', 'Very Strong'];
    strengthText.textContent = strengthLabels[strength];
    strengthText.style.color = strengthBars[strength-1]?.style.backgroundColor || '#ddd';
}