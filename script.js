// 1. LOCAL DATA: This ensures products show up on the live web without a backend
const products = [
    { id: 1, name: "Premium Baby Stroller", price: 12500, image: "https://images.unsplash.com/photo-1528121108018-743eef2e4a7a?w=400" },
    { id: 2, name: "Wooden Educational Toy", price: 850, image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400" },
    { id: 3, name: "Cotton Baby Onesie", price: 450, image: "https://images.unsplash.com/photo-1768693602418-260d828b878d?w=400" },
    { id: 4, name: "Soft Nursery Blanket", price: 1200, image: "https://plus.unsplash.com/premium_photo-1684779979166-bf2924a32c49?w=400" }
];

let cart = [];

// 2. INITIALIZE: Runs as soon as the page loads
window.onload = () => {
    loadProducts();
    setupButtonListeners();
};

// 3. DISPLAY PRODUCTS: Injects the 4 products into your HTML grid
function loadProducts() {
    const container = document.querySelector(".product-grid");
    if(!container) return;

    container.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button class="btn btn-primary" style="padding: 8px 15px; font-size: 12px;" onclick='addToCart(${p.id})'>Add to Cart</button>
        </div>
    `).join("");
}

// 4. CART FUNCTIONS
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartUI();
    
    // Automatically open the sidebar to show the item was added
    document.getElementById("cart-sidebar").classList.add("active");
}

function updateCartUI() {
    // Update count in header
    document.getElementById("cart-count").innerText = cart.length;
    
    // Update list in sidebar
    const cartItems = document.getElementById("cart-items");
    if (cart.length === 0) {
        cartItems.innerHTML = "<p style='padding:20px; color:#999; text-align:center;'>Your cart is empty</p>";
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:15px; border-bottom:1px solid #f3f4f6;">
                <span style="font-size:13px; font-weight:500;">${item.name}</span>
                <span style="font-weight:700; color:#8b5cf6;">₹${item.price}</span>
            </div>
        `).join("");
        
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        cartItems.innerHTML += `
            <div style="padding:20px; background:#fdfaff; margin-top:auto;">
                <div style="display:flex; justify-content:space-between; margin-bottom:15px;">
                    <strong>Total:</strong>
                    <strong style="color:#8b5cf6; font-size:1.2rem;">₹${total}</strong>
                </div>
                <button class="btn btn-primary" style="width:100%;" onclick="checkout()">Proceed to Checkout</button>
            </div>
        `;
    }
}

// 5. UI CONTROLS
function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("active");
}

function setupButtonListeners() {
    // Shop Now smooth scroll
    const shopBtn = document.querySelector('.hero-btns .btn-primary');
    if(shopBtn) {
        shopBtn.onclick = () => document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
    }

    // Nanny Booking Alert
    const nannyBtns = document.querySelectorAll('.btn-secondary, .full-width');
    nannyBtns.forEach(btn => {
        btn.onclick = () => alert("Nanny booking system is coming soon! Our team will contact you.");
    });
}

function checkout() {
    alert("Order Received! Thank you for shopping with Tiny Totes.");
    cart = [];
    updateCartUI();
    toggleCart();
}