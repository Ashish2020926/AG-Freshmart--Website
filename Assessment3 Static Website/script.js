// Ashish Giri
// Student ID: 20034365
// Main JavaScript file for AG Freshmart

// Array to store cart items with details
let cart = [];

// All products data
const allProducts = [
    {name: 'Red Apples', category: 'fruits', price: 4.50, icon: '🍎'},
    {name: 'Bananas', category: 'fruits', price: 2.99, icon: '🍌'},
    {name: 'Fresh Oranges', category: 'fruits', price: 5.25, icon: '🍊'},
    {name: 'Strawberries', category: 'fruits', price: 6.50, icon: '🍓'},
    {name: 'Watermelon', category: 'fruits', price: 8.99, icon: '🍉'},
    {name: 'Grapes', category: 'fruits', price: 5.75, icon: '🍇'},
    
    {name: 'Fresh Carrots', category: 'vegetables', price: 2.50, icon: '🥕'},
    {name: 'Tomatoes', category: 'vegetables', price: 3.75, icon: '🍅'},
    {name: 'Broccoli', category: 'vegetables', price: 4.25, icon: '🥦'},
    {name: 'Green Lettuce', category: 'vegetables', price: 2.99, icon: '🥬'},
    {name: 'Bell Peppers', category: 'vegetables', price: 4.50, icon: '🫑'},
    {name: 'Cucumbers', category: 'vegetables', price: 3.25, icon: '🥒'},
    
    {name: 'Whole Milk', category: 'dairy', price: 5.25, icon: '🥛'},
    {name: 'Cheddar Cheese', category: 'dairy', price: 7.50, icon: '🧀'},
    {name: 'Greek Yogurt', category: 'dairy', price: 4.75, icon: '🥄'},
    {name: 'Fresh Butter', category: 'dairy', price: 5.99, icon: '🧈'},
    
    {name: 'White Bread', category: 'bakery', price: 3.50, icon: '🍞'},
    {name: 'Croissants', category: 'bakery', price: 5.75, icon: '🥐'},
    {name: 'Fresh Bagels', category: 'bakery', price: 4.25, icon: '🥯'},
    {name: 'Donuts Box', category: 'bakery', price: 6.99, icon: '🍩'},
    
    {name: 'Chicken Breast', category: 'meat', price: 10.99, icon: '🍗'},
    {name: 'Fresh Salmon', category: 'meat', price: 15.50, icon: '🐟'},
    {name: 'Ground Beef', category: 'meat', price: 12.75, icon: '🥩'},
    {name: 'Shrimp', category: 'meat', price: 18.99, icon: '🦐'},
    
    {name: 'Basmati Rice', category: 'pantry', price: 8.50, icon: '🍚'},
    {name: 'Pasta Pack', category: 'pantry', price: 3.75, icon: '🍝'},
    {name: 'Olive Oil', category: 'pantry', price: 12.99, icon: '🫒'},
    {name: 'Canned Beans', category: 'pantry', price: 2.50, icon: '🥫'}
];

// CART FUNCTIONS

// Load cart when page loads
window.addEventListener('DOMContentLoaded', function() {
    // Get saved cart from browser storage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
    
    // Load products on Products page
    displayProducts(allProducts);
    
    // Check if URL has category parameter
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('cat');
    
    if (category) {
        const select = document.getElementById('categoryFilter');
        if (select) {
            select.value = category;
            filterProducts();
        }
    }
});

// Function to update cart badge display
function updateCart() {
    const badge = document.getElementById('cartCount');
    if (badge) {
        // Count total items in cart
        const totalItems = cart.reduce(function(sum, item) {
            return sum + item.quantity;
        }, 0);
        badge.textContent = totalItems;
    }
}

// Function to add item to cart
function addToCart(itemName) {
    // Find the product details from allProducts array
    const product = allProducts.find(function(p) {
        return p.name === itemName;
    });
    
    if (!product) {
        alert('Product not found!');
        return;
    }
    
    // Check if item already exists in cart
    const existingItem = cart.find(function(item) {
        return item.name === itemName;
    });
    
    if (existingItem) {
        // If item exists, increase quantity
        existingItem.quantity++;
    } else {
        // If new item, add to cart
        cart.push({
            name: itemName,
            price: product.price,
            icon: product.icon,
            quantity: 1
        });
    }
    
    // Save cart to browser storage
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    alert(itemName + ' added to your cart!');
}

// Function to remove item from cart
function removeFromCart(itemName) {
    // Find item index in cart
    const index = cart.findIndex(function(item) {
        return item.name === itemName;
    });
    
    if (index > -1) {
        // Remove item from cart
        cart.splice(index, 1);
        
        // Save updated cart
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
        
        // Refresh cart display
        viewCart();
    }
}

// Function to decrease item quantity
function decreaseQuantity(itemName) {
    const item = cart.find(function(i) {
        return i.name === itemName;
    });
    
    if (item) {
        item.quantity--;
        
        // If quantity becomes 0, remove item
        if (item.quantity === 0) {
            removeFromCart(itemName);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCart();
            viewCart();
        }
    }
}

// Function to increase item quantity
function increaseQuantity(itemName) {
    const item = cart.find(function(i) {
        return i.name === itemName;
    });
    
    if (item) {
        item.quantity++;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
        viewCart();
    }
}

// Function to view cart
function viewCart() {
    // Check if cart is empty
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Create or get cart modal
    let modal = document.getElementById('cartModal');
    
    // If modal doesn't exist, create it
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'cartModal';
        modal.className = 'cart-modal';
        document.body.appendChild(modal);
    }
    
    // Calculate total price
    let totalPrice = 0;
    let totalItems = 0;
    
    // Build cart HTML
    let cartHTML = '<div class="cart-modal-content">';
    cartHTML += '<span class="cart-close" onclick="closeCart()">&times;</span>';
    cartHTML += '<h2>Your Shopping Cart</h2>';
    cartHTML += '<div class="cart-items">';
    
    // Loop through cart items
    cart.forEach(function(item) {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        totalItems += item.quantity;
        
        cartHTML += '<div class="cart-item">';
        cartHTML += '<div class="cart-item-icon">' + item.icon + '</div>';
        cartHTML += '<div class="cart-item-details">';
        cartHTML += '<h3>' + item.name + '</h3>';
        cartHTML += '<p>' + item.price.toFixed(2) + ' each</p>';
        cartHTML += '</div>';
        cartHTML += '<div class="cart-item-quantity">';
        cartHTML += '<button onclick="decreaseQuantity(\'' + item.name + '\')">-</button>';
        cartHTML += '<span>' + item.quantity + '</span>';
        cartHTML += '<button onclick="increaseQuantity(\'' + item.name + '\')">+</button>';
        cartHTML += '</div>';
        cartHTML += '<div class="cart-item-total">' + itemTotal.toFixed(2) + '</div>';
        cartHTML += '<button class="cart-remove-btn" onclick="removeFromCart(\'' + item.name + '\')">Remove</button>';
        cartHTML += '</div>';
    });
    
    cartHTML += '</div>';
    
    // Add cart summary
    cartHTML += '<div class="cart-summary">';
    cartHTML += '<p>Total Items: <strong>' + totalItems + '</strong></p>';
    cartHTML += '<p>Total Price: <strong>' + totalPrice.toFixed(2) + '</strong></p>';
    cartHTML += '<button class="checkout-btn" onclick="checkout()">Proceed to Checkout</button>';
    cartHTML += '<button class="clear-cart-btn" onclick="clearCart()">Clear Cart</button>';
    cartHTML += '</div>';
    cartHTML += '</div>';
    
    // Display modal
    modal.innerHTML = cartHTML;
    modal.style.display = 'block';
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

// Function to close cart modal
function closeCart() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Function to clear entire cart
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        localStorage.removeItem('cart');
        updateCart();
        closeCart();
        alert('Cart cleared!');
    }
}

// Function to proceed to checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    alert('Thank you for shopping! Total items: ' + cart.reduce(function(sum, item) {
        return sum + item.quantity;
    }, 0) + '\n\nThis is a demo. In a real website, you would proceed to payment.');
}

// Close cart when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target === modal) {
        closeCart();
    }
});

//NAVIGATION FUNCTION

// Function to toggle mobile menu
function toggleMenu() {
    const menu = document.getElementById('navMenu');
    menu.classList.toggle('active');
}

// Close mobile menu when clicking a link
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('.nav-menu a');
    links.forEach(function(link) {
        link.addEventListener('click', function() {
            const menu = document.getElementById('navMenu');
            if (menu) {
                menu.classList.remove('active');
            }
        });
    });
});

//CONTACT FORM
function submitForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    alert('Thank you ' + name + '! We received your message and will reply soon.');
    
    // Reset form
    event.target.reset();
}

//GALLERY FUNCTIONS
const images = {
    'img1': {
        src: 'Images/Apples.jpg',
        caption: 'Fresh Apples - Crisp and delicious organic apples'
    },
    'img2': {
        src: 'Images/Vegetables.jpg',
        caption: 'Fresh Vegetables - Farm-fresh daily delivery'
    },
    'img3': {
        src: 'Images/Dairy Products.jpg',
        caption: 'Dairy Products - Fresh milk, cheese, and yogurt'
    },
    'img4': {
        src: 'Images/Bakery.jpg',
        caption: 'Fresh Bakery - Baked fresh daily'
    },
    'img5': {
        src: 'Images/Tropical Fruits.jpg',
        caption: 'Tropical Fruits - Exotic fresh fruits'
    },
    'img6': {
        src: 'Images/Organic Product.jpg',
        caption: 'Organic Produce - 100% certified organic'
    },
    'img7': {
        src: 'Images/Meat and Seafood.jpg',
        caption: 'Meat and Seafood items available'
    },
    'img8': {
        src: 'Images/Pantry Essentials.jpg',
        caption: 'Kitchen utensils'
    }
};

function openImage(imageId) {
    const modal = document.getElementById('imageModal');
    const img = document.getElementById('modalImage');
    const caption = document.getElementById('caption');
    
    if (modal && img && images[imageId]) {
        modal.style.display = 'block';
        img.src = images[imageId].src;
        caption.textContent = images[imageId].caption;
        document.body.style.overflow = 'hidden';
    }
}

function closeImage() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when pressing Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeImage();
    }
});

// ===== PRODUCTS PAGE FUNCTIONS =====

// Function to display products on page
function displayProducts(products) {
    const grid = document.getElementById('productGrid');
    
    if (!grid) return;
    
    // Clear existing products
    grid.innerHTML = '';
    
    // If no products, show message
    if (products.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No products found.</p>';
        return;
    }
    
    // Create product cards
    products.forEach(function(product) {
        const div = document.createElement('div');
        div.className = 'product';
        
        div.innerHTML = `
            <div class="product-icon">${product.icon}</div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="price">$${product.price.toFixed(2)}</div>
                <button class="add-cart" onclick="addToCart('${product.name}')">
                    Add to Cart
                </button>
            </div>
        `;
        
        grid.appendChild(div);
    });
}

// Function to filter products by category
function filterProducts() {
    const select = document.getElementById('categoryFilter');
    const category = select.value;
    
    if (category === 'all') {
        displayProducts(allProducts);
    } else {
        // Filter products by selected category
        const filtered = allProducts.filter(function(product) {
            return product.category === category;
        });
        displayProducts(filtered);
    }
}