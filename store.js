/**
 * Green Leaf Café - Cloud Data Store (Firebase)
 * 
 * INSTRUCTIONS:
 * 1. Go to console.firebase.google.com
 * 2. Create a new Project
 * 3. Go to "Project Settings" -> "General" -> "Your apps" -> "SDK setup and configuration" -> "CDN"
 * 4. Copy the 'firebaseConfig' object and paste it below.
 * 5. Enable "Firestore Database" in the Firebase Console (Start in Test Mode).
 */

const firebaseConfig = {
    // --- PASTE YOUR FIREBASE CONFIG HERE ---
    // apiKey: "AIzaSy...",
    // authDomain: "your-project.firebaseapp.com",
    // projectId: "your-project",
    // storageBucket: "your-project.firebasestorage.app",
    // messagingSenderId: "...",
    // appId: "..."
    // ---------------------------------------
};

// Initialize Firebase
let db;
try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    console.log("Firebase initialized");
} catch (e) {
    console.warn("Firebase not configured properly. Using LOCAL fallback for demo.");
}

const Store = {
    // Local Cache (keeps UI synchronous)
    state: {
        menu: [],
        orders: []
    },

    // Default Fallback Data (if Firebase is empty or not configured)
    DEFAULTS: {
        MENU: [
            // Hot Coffee
            { id: 101, name: 'Espresso', price: 200, category: 'hot-coffee', description: 'Strong and bold.', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80' },
            { id: 102, name: 'Double Espresso', price: 250, category: 'hot-coffee', description: 'Double shot of intensity.', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80' },
            { id: 103, name: 'Americano', price: 250, category: 'hot-coffee', description: 'Espresso diluted with hot water.', image: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&w=600&q=80' },
            { id: 104, name: 'Cappuccino', price: 300, category: 'hot-coffee', description: 'Balanced espresso, steamed milk and foam.', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80' },
            { id: 105, name: 'Latte', price: 300, category: 'hot-coffee', description: 'Espresso with plenty of steamed milk.', image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f7e?auto=format&fit=crop&w=600&q=80' },
            { id: 106, name: 'Flat White', price: 350, category: 'hot-coffee', description: 'Velvety microfoam over espresso.', image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80' },
            { id: 107, name: 'Mocha', price: 350, category: 'hot-coffee', description: 'Espresso with chocolate and milk.', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80' },
            { id: 108, name: 'Turkish Coffee', price: 300, category: 'hot-coffee', description: 'Traditional unfiltered coffee.', image: 'https://images.unsplash.com/photo-1599320626388-3729938a83d4?auto=format&fit=crop&w=600&q=80' },
            { id: 109, name: 'Arabic Coffee', price: 300, category: 'hot-coffee', description: 'Spiced traditional Arabic coffee.', image: 'https://images.unsplash.com/photo-1628004586386-8a5e5a952219?auto=format&fit=crop&w=600&q=80' },

            // Iced Coffee
            { id: 201, name: 'Iced Americano', price: 300, category: 'iced-coffee', description: 'Chilled espresso with water.', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5c73311?auto=format&fit=crop&w=600&q=80' },
            { id: 202, name: 'Iced Latte', price: 350, category: 'iced-coffee', description: 'Cold latte served over ice.', image: 'https://images.unsplash.com/photo-1461023058943-48dbf1399f98?auto=format&fit=crop&w=600&q=80' },
            { id: 203, name: 'Iced Cappuccino', price: 350, category: 'iced-coffee', description: 'Iced cappuccino with cold foam.', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5c73311?auto=format&fit=crop&w=600&q=80' },
            { id: 204, name: 'Iced Mocha', price: 400, category: 'iced-coffee', description: 'Chilled mocha with chocolate syrup.', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5c73311?auto=format&fit=crop&w=600&q=80' },
            { id: 205, name: 'Iced Caramel Latte', price: 400, category: 'iced-coffee', description: 'Sweet caramel iced latte.', image: 'https://images.unsplash.com/photo-1461023058943-48dbf1399f98?auto=format&fit=crop&w=600&q=80' },
            { id: 206, name: 'Iced Spanish Latte', price: 450, category: 'iced-coffee', description: 'Sweet and creamy iced spanish latte.', image: 'https://images.unsplash.com/photo-1461023058943-48dbf1399f98?auto=format&fit=crop&w=600&q=80' },

            // Special Drinks
            { id: 301, name: 'Spanish Latte', price: 400, category: 'special', description: 'Sweet condensed milk latte.', image: 'https://images.unsplash.com/photo-1588722055663-097a87e07a34?auto=format&fit=crop&w=600&q=80' },
            { id: 302, name: 'Caramel Macchiato', price: 450, category: 'special', description: 'Espresso marked with caramel.', image: 'https://images.unsplash.com/photo-1485808191679-5f8c7c860695?auto=format&fit=crop&w=600&q=80' },
            { id: 303, name: 'Vanilla Latte', price: 400, category: 'special', description: 'Smooth vanilla flavored latte.', image: 'https://images.unsplash.com/photo-1570968992193-96e0334596d9?auto=format&fit=crop&w=600&q=80' },
            { id: 304, name: 'Hazelnut Latte', price: 400, category: 'special', description: 'Nutty hazelnut infused latte.', image: 'https://images.unsplash.com/photo-1570968992193-96e0334596d9?auto=format&fit=crop&w=600&q=80' },
            { id: 305, name: 'White Chocolate Mocha', price: 450, category: 'special', description: 'Sweet white chocolate espresso drink.', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80' },

            // Chocolate & Milk
            { id: 401, name: 'Hot Chocolate', price: 350, category: 'chocolate', description: 'Rich and creamy hot cocoa.', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80' },
            { id: 402, name: 'White Chocolate', price: 400, category: 'chocolate', description: 'Creamy white hot chocolate.', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80' },
            { id: 403, name: 'Chocolate Milk', price: 300, category: 'chocolate', description: 'Cold chocolate milk.', image: 'https://images.unsplash.com/photo-1533038590840-1cde6b4181f6?auto=format&fit=crop&w=600&q=80' },

            // Natural Drinks
            { id: 501, name: 'Fresh Orange Juice', price: 300, category: 'juice', description: 'Freshly squeezed oranges.', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80' },
            { id: 502, name: 'Lemon Juice', price: 250, category: 'juice', description: 'Zesty fresh lemon juice.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },
            { id: 503, name: 'Orange & Carrot Juice', price: 300, category: 'juice', description: 'Vitamin rich blend.', image: 'https://images.unsplash.com/photo-1598583489873-100be05e55d5?auto=format&fit=crop&w=600&q=80' },
            { id: 504, name: 'Banana Milkshake', price: 350, category: 'juice', description: 'Creamy banana shake.', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80' },
            { id: 505, name: 'Strawberry Milkshake', price: 350, category: 'juice', description: 'Sweet strawberry shake.', image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80' },
            { id: 506, name: 'Mango Milkshake', price: 400, category: 'juice', description: 'Tropical mango shake.', image: 'https://images.unsplash.com/photo-1554629947-334ff61d85dc?auto=format&fit=crop&w=600&q=80' },
            { id: 507, name: 'Mixed Fruits Juice', price: 400, category: 'juice', description: 'Blend of seasonal fruits.', image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=600&q=80' },

            // Mojito
            { id: 601, name: 'Classic Mojito', price: 350, category: 'mojito', description: 'Lime and mint refresher.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },
            { id: 602, name: 'Strawberry Mojito', price: 400, category: 'mojito', description: 'Mojito with strawberry twist.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },
            { id: 603, name: 'Blueberry Mojito', price: 400, category: 'mojito', description: 'Berry infused mojito.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },
            { id: 604, name: 'Mint Mojito', price: 300, category: 'mojito', description: 'Extra minty cool.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },

            // Tea & Others
            { id: 701, name: 'Moroccan Tea', price: 200, category: 'tea', description: 'Traditional mint tea.', image: 'https://images.unsplash.com/photo-1576092768241-dec231847233?auto=format&fit=crop&w=600&q=80' },
            { id: 702, name: 'Green Tea', price: 200, category: 'tea', description: 'Simple green tea.', image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=600&q=80' },
            { id: 703, name: 'Black Tea', price: 150, category: 'tea', description: 'Classic black tea.', image: 'https://images.unsplash.com/photo-1576092768241-dec231847233?auto=format&fit=crop&w=600&q=80' },
            { id: 704, name: 'Herbal Tea', price: 250, category: 'tea', description: 'Relaxing herbal blend.', image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80' },

            // Crepes
            { id: 801, name: 'Nutella Crepe', price: 400, category: 'crepe', description: 'Crepe filled with Nutella.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80' },
            { id: 802, name: 'Nutella Banana Crepe', price: 450, category: 'crepe', description: 'Nutella and fresh banana slices.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80' },
            { id: 803, name: 'Chocolate Crepe', price: 350, category: 'crepe', description: 'Classic chocolate crepe.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80' },
            { id: 804, name: 'Chocolate & Strawberry Crepe', price: 450, category: 'crepe', description: 'Chocolate glaze with strawberries.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80' },
            { id: 805, name: 'Honey Crepe', price: 300, category: 'crepe', description: 'Drizzled with natural honey.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80' },
            { id: 806, name: 'Honey & Nuts Crepe', price: 400, category: 'crepe', description: 'Honey with crunchy nuts.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80' },
            { id: 807, name: 'Lotus Crepe', price: 450, category: 'crepe', description: 'Filled with Lotus biscoff spread.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80' },
            { id: 808, name: 'Nutella & Lotus', price: 500, category: 'crepe', description: 'The ultimate sweet mix.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80' },
            { id: 809, name: 'Nutella & Oreo', price: 500, category: 'crepe', description: 'Nutella with crushed Oreo.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80' },
            { id: 810, name: 'Chocolate Mix', price: 450, category: 'crepe', description: 'Mixed chocolates.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80' }
        ]
    },

    init() {
        if (!db) {
            // Using LocalStorage fallback
            this.state.menu = JSON.parse(localStorage.getItem('glc_menu') || JSON.stringify(this.DEFAULTS.MENU));
            this.state.orders = JSON.parse(localStorage.getItem('glc_orders') || '[]');
            console.log("Store: Local mode");
            return;
        }

        console.log("Store: Cloud mode connected");

        // Listener for MENU
        db.collection('menu').onSnapshot(snapshot => {
            if (snapshot.empty) {
                // Seed initial data if empty
                this.DEFAULTS.MENU.forEach(item => db.collection('menu').add(item));
            } else {
                this.state.menu = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                this._notify();
            }
        });

        // Listener for ORDERS
        db.collection('orders').orderBy('createdAt', 'desc').onSnapshot(snapshot => {
            this.state.orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            this._notify();
        });
    },

    // Getters for UI (Synchronous)
    getMenu() {
        return this.state.menu;
    },

    getOrders() {
        return this.state.orders;
    },

    // Actions
    addOrder(order) {
        const newOrder = {
            // Generate ID locally? No, if using firebase, let firebase gen ID or use temp.
            // But for consistent UI interaction, we'll prep it.
            items: order.items,
            totalPrice: order.totalPrice,
            table: order.table,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        if (db) {
            db.collection('orders').add(newOrder);
        } else {
            // Fallback
            newOrder.id = 'ORD-' + Date.now();
            this.state.orders.push(newOrder);
            localStorage.setItem('glc_orders', JSON.stringify(this.state.orders));
            this._notify();
        }
    },

    updateOrderStatus(orderId, status) {
        if (db) {
            db.collection('orders').doc(orderId).update({ status: status });
        } else {
            // Fallback
            const order = this.state.orders.find(o => o.id === orderId);
            if (order) {
                order.status = status;
                localStorage.setItem('glc_orders', JSON.stringify(this.state.orders));
                this._notify();
            }
        }
    },

    // Helpers
    _notify() {
        window.dispatchEvent(new StorageEvent('storage', {
            key: 'glc_orders', // Broad key to trigger render
            newValue: Date.now()
        }));
    },

    formatCurrency(amount) {
        return amount + ' دج';
    }
};

Store.init();
