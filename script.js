const pro = [
    // Chocolates
    { id: 1, title: "Dark Cacao 70%", category: "Chocolates", price: 200, image: "https://www.nutshouse.in/wp-content/uploads/2022/07/234578.jpg", description: "Rich, velvety 70% dark chocolate with subtle notes of wild berries. Pure, guilt-free indulgence." },
    { id: 2, title: "Godiva", category: "Chocolates", price: 250, image: "https://thechocolateaffair.in/storage/media/EZQmp0xfzWesiPsSqbwUoY2BMlZ48kPL15GBuLsz.webp", description: "World-class Belgian craftsmanship. A premium, melt-in-your-mouth experience for true connoisseurs." },
    { id: 3, title: "DairyMilk", category: "Chocolates", price: 150, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnM3tPXCzmJZ00grCzw-fnGk2F7QXAL2hSvA&s", description: "The classic smooth, creamy milk chocolate everyone loves. Simply iconic and undeniably delicious." },

    // Drinks
    { id: 4, title: "Pepsi", category: "Drinks", price: 40, image: "https://www.britvic.com/media/dexpeq1a/pepsi-max-britvic.jpg", description: "Bold, fizzy, and bursting with classic cola flavor. The perfect partner for any snack." },
    { id: 5, title: "Cold Brew Coffee", category: "Drinks", price: 50, image: "https://dukaan.b-cdn.net/700x700/webp/159042/0806daee-51bd-4922-881a-1499116ba6dc.png", description: "Slow-steeped for a smooth, low-acid finish. A refreshing, natural energy boost in every sip." },
    { id: 6, title: "Mountain Dew", category: "Drinks", price: 40, image: "https://images.pexels.com/photos/18297528/pexels-photo-18297528/free-photo-of-can-of-mountain-dew.jpeg", description: "High-voltage citrus refreshment. Electrify your taste buds with this crisp, neon-green classic." },

    // Chips
    { id: 7, title: "Doritos", category: "Chips", price: 20, image: "https://hips.hearstapps.com/hmg-prod/images/doritos-product-fhn-hero-image-1-1547143985.jpg?crop=0.5572342694632065xw:1xh;center,top&resize=640:*", description: "Legendary nacho cheese crunch. Bold, intense, and perfectly dusted with savory, addictive spices." },
    { id: 8, title: "Too Yumm!", category: "Chips", price: 20, image: "https://5.imimg.com/data5/SELLER/Default/2023/5/304580654/BX/OZ/RB/180004261/too-yumm-chips.PNG", description: "Baked, not fried! A light, guilt-free snack packed with a vibrant, tangy masala punch." },
    { id: 9, title: "Kurkure", category: "Chips", price: 20, image: "https://images.squarespace-cdn.com/content/v1/66e806e6c1862d4e0dcade8e/ab93b3e8-580e-4aeb-9fd8-238c70118250/Elephant+Design_Pepsico+India_Kurkure_Packaging+Design_Food+%26+Beverage_Munchies+Snacks_1.png", description: "The ultimate crunchy, twisty snack. Bursting with authentic, spicy Indian flavors in every bite." },
   
    // Biscuits
    { id: 10, title: "Butter Shortbread", category: "Biscuits", price: 50, image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400", description: "Golden, crumbly, and wonderfully buttery. A timeless tea-time essential that melts instantly." },
    { id: 11, title: "Bourbon", category: "Biscuits", price: 20, image: "https://media.britannia.co.in/Introducing_the_All_New_Original_Britannia_Bourbon_It_s_Chocolate_Chocolate_Chocolate_HINDI_0_28_screenshot11_9fb018a506.png", description: "Crunchy cocoa biscuits sandwiched with rich chocolate buttercream. A nostalgic, sweet favorite." },
    { id: 12, title: "Oreo", category: "Biscuits", price: 20, image: "https://etimg.etb2bimg.com/photo/90586841.cms", description: "The world's favorite cookie. Two crunchy cocoa discs holding a sweet, creamy vanilla heart." },

    // Icecreams
    { id: 13, title: "Butterscotch", category: "Icecreams", price: 140, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHk_98sTg4nwd2jHm6CSgQyeHYuTLr4Zl4QA&s", description: "Creamy, velvety ice cream swirled with crunchy, caramelized butterscotch bits. A sweet treasure." },
    { id: 14, title: "Chocolate Flavoured", category: "Icecreams", price: 150, image: "https://www.alyonascooking.com/wp-content/uploads/2019/08/chocolate-ice-cream-recipe-19.jpg", description: "A dream for cocoa lovers. Deep, intense, and insanely creamy chocolate perfection in every scoop." },
    { id: 15, title: "Vadilal", category: "Icecreams", price: 70, image: "https://tiimg.tistatic.com/fp/1/002/936/praline-n-ice-cream-354.jpg", description: "Rich, classic Indian-style ice cream. A delightful, chilled scoop of pure, creamy happiness." },
];

let cart = JSON.parse(localStorage.getItem('STUNNING_SHOP_CART')) || [];

// 1. Render Products
let currentCategory = 'All';

function displayProducts() {
    const grid = document.getElementById('product-grid');

    const filtered = (currentCategory === 'All') 
        ? pro 
        : pro.filter(item => item.category === currentCategory);

    grid.innerHTML = filtered.map(item => `
        <div class="card">
            <img src="${item.image}" alt="${item.title}">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="card-footer">
                <span class="price">₹${item.price.toFixed(2)}</span>
                <button class="add-btn" onclick="addToCart(${item.id})">Add</button>
            </div>
        </div>
    `).join('');
}

// 2. Add to Cart
function addToCart(productId) {
    const product = pro.find(p => p.id === productId); 
    
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveAndRefresh();
    showToast(`${product.title} added!`);
}

// 3. Filter
function filterProducts(category) {
    currentCategory = category;
    
    const grid = document.getElementById('product-grid');
    
    const filtered = currentCategory === 'All' 
        ? pro 
        : pro.filter(item => item.category === currentCategory);

    grid.innerHTML = filtered.map(item => `
        <div class="card">
            <img src="${item.image}" alt="${item.title}">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="card-footer">
                <span class="price">₹${item.price.toFixed(2)}</span>
                <button class="add-btn" onclick="addToCart(${item.id})">Add</button>
            </div>
        </div>
    `).join('');
}

// 4. Save + Update UI
function saveAndRefresh() {
    localStorage.setItem('STUNNING_SHOP_CART', JSON.stringify(cart));
    
    const list = document.getElementById('cart-items-list');
    const count = document.getElementById('cart-count');
    const total = document.getElementById('cart-total');

    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    count.innerText = totalQty;

    list.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" width="60">
            <div class="item-details">
                <h4>${item.title}</h4>
                <div class="item-controls">
                    <button onclick="changeQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>
            </div>
            <span class="item-price">₹${(item.price * item.qty).toFixed(2)}</span>
        </div>
    `).join('');

    const sum = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    total.innerText = `₹${sum.toFixed(2)}`;
}

// 5. Change Quantity
function changeQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveAndRefresh();
}

// 6. Toggle Cart
function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('open');
    document.getElementById('overlay').classList.toggle('active');
}

// Toast Notification
function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// Init
displayProducts();
saveAndRefresh();