// Product Data
const productsData = [
    {
        id: 'honey',
        name: 'Pure Basotho Honey',
        description: '100% organic, raw honey from local beekeepers.',
        price: 80,
        category: 'Food',
        image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80',
        isNew: false
    },
    {
        id: 'pb',
        name: 'Creamy Peanut Butter',
        description: 'Hand-roasted peanuts with a touch of sea salt.',
        price: 50,
        category: 'Food',
        image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=80',
        isNew: false
    },
    {
        id: 'basket',
        name: 'Handwoven Grass Basket',
        description: 'Traditional Basotho patterns, woven with local grass.',
        price: 120,
        category: 'Crafts',
        image: 'https://images.unsplash.com/photo-1612540139150-4b5e2b9a89a1?w=400&q=80',
        isNew: false
    },
    {
        id: 'rosehip',
        name: 'Rosehip Skincare Oil',
        description: 'Cold-pressed wild rosehip oil for glowing skin.',
        price: 90,
        category: 'Skincare',
        image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80',
        isNew: false
    },
    {
        id: 'muesli',
        name: 'Basotho Berry Muesli',
        description: 'Roasted oats, local berries, and crunchy seeds.',
        price: 45,
        category: 'Food',
        image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=400&q=80',
        isNew: true
    },
    {
        id: 'pottery',
        name: 'Handmade Clay Pottery',
        description: 'Traditional clay pots fired with local techniques.',
        price: 150,
        category: 'Crafts',
        image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80',
        isNew: true
    },
    {
        id: 'blanket',
        name: 'Traditional Basotho Blanket',
        description: 'Authentic wool blanket with heritage patterns.',
        price: 450,
        category: 'Crafts',
        image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=80',
        isNew: true
    },
    {
        id: 'candles',
        name: 'Beeswax Artisanal Candles',
        description: 'Natural beeswax candles with a mild honey scent.',
        price: 35,
        category: 'Home',
        image: 'https://images.unsplash.com/photo-1603905745081-f7e02a2b7c4c?w=400&q=80',
        isNew: false
    }
];

// State Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let stock = JSON.parse(localStorage.getItem('stock')) || {};
let notifications = JSON.parse(localStorage.getItem('notifications')) || [];
let viewHistory = JSON.parse(localStorage.getItem('viewHistory')) || [];
let purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];

// Initialize Stock if not exists
if (Object.keys(stock).length === 0) {
    productsData.forEach(p => {
        stock[p.id] = 20;
    });
    localStorage.setItem('stock', JSON.stringify(stock));
}

// Global Functions
function updateCartCount() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.textContent = totalCount;
        badge.style.display = totalCount > 0 ? 'flex' : 'none';
    }

    // Toggle Checkout Link in Nav
    const navUl = document.querySelector('nav ul');
    if (navUl) {
        let checkoutLink = document.getElementById('nav-checkout');
        if (totalCount > 0 && !checkoutLink) {
            const li = document.createElement('li');
            li.id = 'nav-checkout';
            li.innerHTML = '<a href="checkout.html">Checkout</a>';
            navUl.appendChild(li);
        } else if (totalCount === 0 && checkoutLink) {
            checkoutLink.remove();
        }
    }
}

function updateNotifBadge() {
    const unreadCount = notifications.filter(n => !n.read).length;
    const badge = document.getElementById('notif-badge');
    if (badge) {
        badge.textContent = unreadCount;
        badge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
}

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fa fa-check-circle" style="color: var(--primary)"></i> ${message}`;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    if (stock[productId] <= 0) {
        alert('Out of Stock!');
        return;
    }

    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        if (cartItem.quantity + 1 > stock[productId]) {
            alert('Not enough stock available!');
            return;
        }
        cartItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name} added to cart!`);
    
    // Animation for badge
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.classList.remove('pulse');
        void badge.offsetWidth; // trigger reflow
        badge.classList.add('pulse');
    }
}

function trackView(productId) {
    if (!viewHistory.includes(productId)) {
        viewHistory.push(productId);
        localStorage.setItem('viewHistory', JSON.stringify(viewHistory));
    }
}

// UI Components
function createProductCard(product) {
    const isOutOfStock = stock[product.id] <= 0;
    return `
        <div class="card product-card fade-up" data-category="${product.category}">
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}">
                <div class="quick-view-overlay" onclick="trackView('${product.id}'); window.location.href='shop.html?id=${product.id}'">
                    <i class="fa fa-search"></i>
                </div>
            </div>
            <div class="product-content">
                <span class="category-badge">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="price">M${product.price}</span>
                    <span class="stock">${isOutOfStock ? 'Out of Stock' : `${stock[product.id]} left`}</span>
                </div>
                <button class="btn btn-primary add-to-cart-btn" 
                        onclick="addToCart('${product.id}')" 
                        ${isOutOfStock ? 'disabled' : ''}>
                    ${isOutOfStock ? 'Sold Out' : '<i class="fa fa-cart-plus"></i> Add to Cart'}
                </button>
            </div>
        </div>
    `;
}

// Recommendations Logic
function displayRecommendations() {
    const container = document.getElementById('recommendations');
    if (!container) return;

    let recommended = [];
    const history = [...purchaseHistory, ...viewHistory];
    
    if (history.length > 0) {
        // Find most frequent category in history
        const categories = {};
        history.forEach(id => {
            const p = productsData.find(prod => prod.id === id);
            if (p) categories[p.category] = (categories[p.category] || 0) + 1;
        });
        const topCategory = Object.keys(categories).reduce((a, b) => categories[a] > categories[b] ? a : b);
        recommended = productsData.filter(p => p.category === topCategory && !purchaseHistory.includes(p.id)).slice(0, 3);
    }

    if (recommended.length < 3) {
        const remaining = productsData
            .filter(p => !recommended.find(r => r.id === p.id))
            .sort(() => 0.5 - Math.random())
            .slice(0, 3 - recommended.length);
        recommended = [...recommended, ...remaining];
        const heading = document.getElementById('recommendation-heading');
        if (heading && history.length === 0) heading.textContent = 'Popular Picks';
    }

    container.innerHTML = recommended.map(p => createProductCard(p)).join('');
}

// Intersection Observer for staggered fade-in
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('show');
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function initAnimations() {
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

function initMobileNav() {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    
    const menuBtn = document.createElement('div');
    menuBtn.className = 'menu-btn';
    menuBtn.innerHTML = '<i class="fa fa-bars"></i>';
    menuBtn.style.display = 'none';
    menuBtn.style.fontSize = '24px';
    menuBtn.style.cursor = 'pointer';
    
    header.insertBefore(menuBtn, header.querySelector('.nav-icons'));

    // Mobile detect
    if (window.innerWidth <= 600) {
        menuBtn.style.display = 'block';
        nav.style.display = 'none';
        nav.style.position = 'absolute';
        nav.style.top = '100%';
        nav.style.left = '0';
        nav.style.width = '100%';
        nav.style.background = 'var(--background)';
        nav.style.padding = '20px';
        nav.style.boxShadow = '0 10px 10px rgba(0,0,0,0.1)';
        
        const ul = nav.querySelector('ul');
        ul.style.flexDirection = 'column';
        ul.style.alignItems = 'flex-start';
    }

    menuBtn.addEventListener('click', () => {
        const isVisible = nav.style.display === 'block';
        nav.style.display = isVisible ? 'none' : 'block';
        menuBtn.innerHTML = isVisible ? '<i class="fa fa-bars"></i>' : '<i class="fa fa-times"></i>';
    });
}

// Init on Page Load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateNotifBadge();
    initAnimations();
    displayRecommendations();
    initMobileNav();
});
