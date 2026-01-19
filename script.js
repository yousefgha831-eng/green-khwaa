document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('ph-list', 'ph-x');
            } else {
                icon.classList.replace('ph-x', 'ph-list');
            }
        });
    }

    // Close mobile menu when link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            icon.classList.replace('ph-x', 'ph-list');
        });
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Menu Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    // clear animation to restart it slightly or just ensure it is visible
                    item.style.animation = 'fadeUp 0.5s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Sticky Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            header.style.padding = '0.5rem 0';
        } else {
            header.style.boxShadow = 'none';
            header.style.padding = '1rem 0';
        }
    });

    // --- Digital Ordering System Logic ---
    let cart = [];

    // Dynamic Menu Rendering
    function renderMenu() {
        const menuContainer = document.getElementById('dynamic-menu-container');
        if (!menuContainer) return;

        const menu = Store.getMenu();

        menuContainer.innerHTML = menu.map(item => `
            <div class="menu-item" data-category="${item.category}">
                <img src="${item.image}" alt="${item.name}" class="menu-img">
                <h3 class="menu-name">${item.name}</h3>
                <p class="menu-desc">${item.description}</p>
                <div class="menu-price">${Store.formatCurrency(item.price)}</div>
                <button class="btn-add" onclick='window.addToCart(${JSON.stringify(item)})'>Add to Order</button>
            </div>
        `).join('');

        // Re-initialize filter logic after render
        initializeFilters();
    }

    // Initialize Filters
    function initializeFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const menuItems = document.querySelectorAll('.menu-item');

        filterBtns.forEach(btn => {
            // Remove old listeners to avoid duplicates if re-rendering (simple approach)
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
        });

        // Re-select fresh buttons
        const freshBtns = document.querySelectorAll('.filter-btn');
        freshBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                freshBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                menuItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filterValue === 'all' || category === filterValue) {
                        item.style.display = 'block';
                        item.style.animation = 'fadeUp 0.5s ease forwards';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Expose addToCart globally for the inline onclick handlers
    window.addToCart = function (item) {
        const existing = cart.find(i => i.name === item.name);
        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        updateCartUI();
        cartModal.classList.add('active');
    };

    // Initial Render
    renderMenu();

    // Cart Functions
    const cartModal = document.getElementById('cart-modal');
    const cartToggle = document.getElementById('cart-toggle');
    const closeCart = document.getElementById('close-cart');
    const cartCountEl = document.getElementById('cart-count');
    const cartItemsEl = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const tableInput = document.getElementById('table-number');

    // QR Code / URL Param Logic
    const urlParams = new URLSearchParams(window.location.search);
    const tableParam = urlParams.get('table');
    if (tableParam) {
        tableInput.value = tableParam;
        // Auto-open cart or show specific welcome could happen here
    }

    cartToggle.addEventListener('click', () => {
        cartModal.classList.add('active');
    });

    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    // Old addToCart removed, using window.addToCart defined above

    function removeFromCart(index) {
        cart.splice(index, 1);
        updateCartUI();
    }

    function updateCartUI() {
        cartCountEl.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalEl.innerText = Store.formatCurrency(total);

        if (cart.length === 0) {
            cartItemsEl.innerHTML = '<p style="text-align: center; color: #888; margin-top: 2rem;">Your cart is empty.</p>';
        } else {
            cartItemsEl.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="cart-item-details">
                        <div style="font-weight: 600;">${item.name}</div>
                        <div style="color: #666; font-size: 0.9rem;">${Store.formatCurrency(item.price)} x ${item.quantity}</div>
                    </div>
                    <button onclick="document.dispatchEvent(new CustomEvent('remove-cart-item', {detail: ${index}}))" style="border: none; background: none; color: #e74c3c; cursor: pointer;">
                        <i class="ph-fill ph-trash"></i>
                    </button>
                </div>
            `).join('');
        }
    }

    // Event delegation for dynamically created delete buttons (since onclick in template string is tricky with scope)
 document.addEventListener('remove-cart-item', (e) => {
        removeFromCart(e.detail);
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        const table = tableInput.value;
        if (!table) {
            alert('Please enter your table number.');
            return;
        }

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        // Create Order
        const order = {
            items: cart,
            totalPrice: total,
            table: parseInt(table)
        };

        Store.addOrder(order);

        // Reset
        cart = [];
        updateCartUI();
        cartModal.classList.remove('active');
        alert('Order placed successfully! The kitchen has received it.');
    });

});
