// ==================== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ====================
let products = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let userEcoStats = JSON.parse(localStorage.getItem('userEcoStats')) || { 
    savedKg: 0, savedCo2: 0, savedMoney: 0, mealsSaved: 0 
};

// ==================== ИНИЦИАЛИЗАЦИЯ ДАННЫХ ====================
function initializeProducts() {
    products = [
        {
            id: 1, name: "Булочка с маком", price: 400, expiresIn: 1,
            img: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=400", category: "bakery",
            location: { lat: 43.238, lng: 76.882 }, stock: 8, rating: 4.5, reviews: 23, isHot: true,
            saleEnds: Date.now() + 2 * 60 * 60 * 1000, weight: 0.1
        },
        {
            id: 2, name: "Хлеб цельнозерновой", price: 500, expiresIn: 2,
            img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400", category: "bakery",
            location: { lat: 43.242, lng: 76.888 }, stock: 15, rating: 4.2, reviews: 18, isHot: false,
            saleEnds: Date.now() + 6 * 60 * 60 * 1000, weight: 0.5
        },
        {
            id: 3, name: "Пирог с ягодами", price: 1000, expiresIn: 3,
            img: "https://images.unsplash.com/photo-1617196035055-f9cba9d1d1d5?w=400", category: "cafe",
            location: { lat: 43.235, lng: 76.885 }, stock: 5, rating: 4.8, reviews: 31, isHot: true,
            saleEnds: Date.now() + 4 * 60 * 60 * 1000, weight: 0.3
        },
        {
            id: 4, name: "Круассан с шоколадом", price: 350, expiresIn: 1,
            img: "https://images.unsplash.com/photo-1555507032-6f2e6f5eda5a?w=400", category: "bakery",
            location: { lat: 43.240, lng: 76.890 }, stock: 12, rating: 4.6, reviews: 42, isHot: true,
            saleEnds: Date.now() + 3 * 60 * 60 * 1000, weight: 0.1
        },
        {
            id: 5, name: "Свежие овощи", price: 800, expiresIn: 1,
            img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400", category: "store",
            location: { lat: 43.245, lng: 76.895 }, stock: 20, rating: 4.3, reviews: 27, isHot: false,
            saleEnds: Date.now() + 8 * 60 * 60 * 1000, weight: 1.0
        },
        {
            id: 6, name: "Молочные продукты", price: 1200, expiresIn: 2,
            img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400", category: "store",
            location: { lat: 43.238, lng: 76.892 }, stock: 10, rating: 4.4, reviews: 35, isHot: false,
            saleEnds: Date.now() + 5 * 60 * 60 * 1000, weight: 1.0
        },
        {
            id: 7, name: "Сэндвичи", price: 600, expiresIn: 1,
            img: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=400", category: "cafe",
            location: { lat: 43.232, lng: 76.878 }, stock: 7, rating: 4.7, reviews: 29, isHot: true,
            saleEnds: Date.now() + 2 * 60 * 60 * 1000, weight: 0.2
        },
        {
            id: 8, name: "Фруктовый торт", price: 1500, expiresIn: 2,
            img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400", category: "bakery",
            location: { lat: 43.236, lng: 76.880 }, stock: 3, rating: 4.9, reviews: 51, isHot: true,
            saleEnds: Date.now() + 1 * 60 * 60 * 1000, weight: 0.5
        },
        {
            id: 9, name: "Салат Цезарь", price: 900, expiresIn: 1,
            img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400", category: "cafe",
            location: { lat: 43.234, lng: 76.882 }, stock: 6, rating: 4.5, reviews: 38, isHot: false,
            saleEnds: Date.now() + 4 * 60 * 60 * 1000, weight: 0.3
        },
        {
            id: 10, name: "Сырная тарелка", price: 1100, expiresIn: 3,
            img: "https://images.unsplash.com/photo-1561336315-1c04f15f12c9?w=400", category: "cafe",
            location: { lat: 43.239, lng: 76.886 }, stock: 4, rating: 4.6, reviews: 22, isHot: false,
            saleEnds: Date.now() + 7 * 60 * 60 * 1000, weight: 0.2
        },
        {
            id: 11, name: "Свежевыжатый сок", price: 450, expiresIn: 1,
            img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400", category: "cafe",
            location: { lat: 43.241, lng: 76.884 }, stock: 15, rating: 4.8, reviews: 47, isHot: true,
            saleEnds: Date.now() + 2 * 60 * 60 * 1000, weight: 0.3
        },
        {
            id: 12, name: "Консервированные продукты", price: 700, expiresIn: 30,
            img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400", category: "store",
            location: { lat: 43.243, lng: 76.889 }, stock: 25, rating: 4.2, reviews: 19, isHot: false,
            saleEnds: Date.now() + 24 * 60 * 60 * 1000, weight: 0.4
        }
    ];
}

// ==================== ОСНОВНЫЕ ФУНКЦИИ ====================

// Функция для расчета скидки
function calculateDiscount(expiresIn) {
    if (expiresIn === 1) return 0.7;
    if (expiresIn === 2) return 0.5;
    if (expiresIn === 3) return 0.4;
    if (expiresIn <= 7) return 0.3;
    return 0.2;
}

// Функция для получения названия категории
function getCategoryName(category) {
    const categories = {
        'bakery': 'Пекарня',
        'cafe': 'Кафе',
        'store': 'Магазин'
    };
    return categories[category] || category;
}

// Функция отрисовки товаров
function renderProducts(category = 'all') {
    const container = document.getElementById("productList");
    container.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : category === 'hot' 
            ? products.filter(p => p.isHot)
            : products.filter(p => p.category === category);
    
    filteredProducts.forEach(product => {
        const discount = calculateDiscount(product.expiresIn);
        const newPrice = Math.round(product.price * (1 - discount));
        const stockPercentage = (product.stock / 25) * 100;
        const timeLeft = product.saleEnds - Date.now();
        const hoursLeft = Math.max(0, Math.floor(timeLeft / (1000 * 60 * 60)));
        const discountPercent = Math.round(discount * 100);
        
        container.innerHTML += `
            <div class="product ${product.isHot ? 'hot-deal' : ''}" data-category="${product.category}">
                ${product.isHot ? '<div class="hot-badge"><i class="fas fa-fire"></i> HOT</div>' : ''}
                <img src="${product.img}" alt="${product.name}">
                <div class="category">${getCategoryName(product.category)}</div>
                <h3>${product.name}</h3>
                <div class="rating">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}
                    <span class="reviews">(${product.reviews})</span>
                </div>
                <div class="price">
                    <span class="old-price">${product.price} ₸</span>
                    ${newPrice} ₸
                    <span class="discount-badge">-${discountPercent}%</span>
                </div>
                <div class="expires">
                    <i class="fas fa-clock"></i> Срок годности: ${product.expiresIn} ${product.expiresIn === 1 ? 'день' : product.expiresIn < 5 ? 'дня' : 'дней'}
                </div>
                <div class="sale-timer">
                    <i class="fas fa-bolt"></i> ${hoursLeft} ч. до конца акции
                </div>
                <div class="stock-progress">
                    <div class="stock-progress-bar ${stockPercentage < 30 ? 'low' : ''}" style="width: ${stockPercentage}%"></div>
                </div>
                <div class="stock-info">Осталось: ${product.stock} шт.</div>
                <button class="btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Добавить в корзину
                </button>
            </div>
        `;
    });
}

// Функция добавления в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const discount = calculateDiscount(product.expiresIn);
        const newPrice = Math.round(product.price * (1 - discount));
        
        cart.push({
            id: product.id,
            name: product.name,
            price: newPrice,
            originalPrice: product.price,
            quantity: 1,
            img: product.img,
            weight: product.weight
        });
    }
    
    updateCart();
    showNotification(`"${product.name}" добавлен в корзину! 🛒`);
}

// Функция обновления корзины
function updateCart() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    // Обновляем счетчик
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Обновляем содержимое корзины
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartItems.innerHTML += `
            <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #eee;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="${item.img}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;">
                    <div>
                        <div style="font-weight: bold;">${item.name}</div>
                        <div>${item.price} ₸ × ${item.quantity}</div>
                    </div>
                </div>
                <div style="font-weight: bold;">${itemTotal} ₸</div>
            </div>
        `;
    });
    
    cartTotal.textContent = total;
    
    // Сохраняем корзину в localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Обновляем статистику спасенной еды
    updateEcoStats();
    updateSavingsCalculator();
}

// Функция обновления экологической статистики
function updateEcoStats() {
    // Предположим, что каждый товар в корзине спасает его вес в кг еды
    userEcoStats.savedKg = cart.reduce((sum, item) => sum + item.quantity * item.weight, 0);
    userEcoStats.savedCo2 = cart.reduce((sum, item) => sum + item.quantity * item.weight * 2.5, 0); // 2.5 кг CO2 на 1 кг еды
    userEcoStats.savedMoney = cart.reduce((sum, item) => sum + (item.originalPrice - item.price) * item.quantity, 0);
    userEcoStats.mealsSaved = Math.round(userEcoStats.savedKg * 3); // 3 порции на 1 кг
    
    document.getElementById('saved-kg').textContent = userEcoStats.savedKg.toFixed(1);
    document.getElementById('saved-co2').textContent = userEcoStats.savedCo2.toFixed(1);
    document.getElementById('saved-money').textContent = userEcoStats.savedMoney;
    document.getElementById('meals-saved').textContent = userEcoStats.mealsSaved;
    
    localStorage.setItem('userEcoStats', JSON.stringify(userEcoStats));
}

// Калькулятор экономии
function updateSavingsCalculator() {
    const monthlySavings = userEcoStats.savedMoney * 4; // Предполагаем 4 покупки в месяц
    const yearlySavings = monthlySavings * 12;
    
    document.getElementById('monthly-savings').textContent = Math.round(monthlySavings) + ' ₸';
    document.getElementById('yearly-savings').textContent = Math.round(yearlySavings) + ' ₸';
    document.getElementById('co2-saved').textContent = Math.round(userEcoStats.savedCo2 * 12) + ' кг';
}

// Функция показа уведомления
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Функции для работы с модальными окнами
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Функция оформления заказа
function checkout() {
    if (cart.length === 0) {
        showNotification('Корзина пуста!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showNotification(`Заказ оформлен! Сумма: ${total} ₸ 🎉`);
    
    // Очищаем корзину
    cart = [];
    updateCart();
    closeModal('cart-modal');
}

// Инициализация карты
function initMap() {
    const map = L.map('map').setView([43.238, 76.882], 12);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Добавляем маркеры для каждого продукта
    products.forEach(product => {
        const discount = calculateDiscount(product.expiresIn);
        const newPrice = Math.round(product.price * (1 - discount));
        
        L.marker([product.location.lat, product.location.lng])
            .addTo(map)
            .bindPopup(`
                <div style="min-width: 200px;">
                    <img src="${product.img}" alt="${product.name}" style="width: 100%; height: 100px; object-fit: cover; border-radius: 8px;">
                    <h3 style="margin: 10px 0 5px;">${product.name}</h3>
                    <p style="margin: 5px 0;"><strong>${newPrice} ₸</strong> <span style="text-decoration: line-through; color: #999;">${product.price} ₸</span></p>
                    <p style="margin: 5px 0;">${getCategoryName(product.category)}</p>
                    <button onclick="addToCart(${product.id}); map.closePopup();" style="background: #27AE60; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer; width: 100%; margin-top: 10px;">Добавить в корзину</button>
                </div>
            `);
    });
}

// QR-код сайта
function generateSiteQRCode() {
    const siteUrl = window.location.href;
    const qrContainer = document.getElementById('site-qrcode');
    
    qrContainer.innerHTML = '';
    
    QRCode.toCanvas(qrContainer, siteUrl, {
        width: 150,
        margin: 2,
        color: {
            dark: '#27AE60',
            light: '#FFFFFF'
        }
    });
}

// Поделиться сайтом
function shareSite() {
    const siteUrl = window.location.href;
    
    if (navigator.share) {
        navigator.share({
            title: 'ReFoodLoop - Спасаем еду вместе',
            text: 'Присоединяйтесь к ReFoodLoop и спасайте еду со скидками до 70%!',
            url: siteUrl
        });
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(siteUrl).then(() => {
            showNotification('✅ Ссылка скопирована в буфер обмена!');
        });
    } else {
        showNotification(`Ссылка на сайт: ${siteUrl}`);
    }
}

// Сохранение профиля пользователя
function saveUserProfile() {
    showNotification('✅ Профиль сохранен!');
    closeModal('user-modal');
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initializeProducts();
    renderProducts();
    initMap();
    updateCart();
    generateSiteQRCode();
    
    // Добавляем обработчики для фильтров
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            renderProducts(this.dataset.category);
        });
    });
    
    // Добавляем обработчики для форм
    document.getElementById('b2c-form').addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('✅ Регистрация покупателя прошла успешно! Добро пожаловать в ReFoodLoop!');
        this.reset();
    });
    
    document.getElementById('b2b-form').addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('✅ Заявка на партнерство отправлена! Мы свяжемся с вами в течение 24 часов.');
        this.reset();
    });
    
    // Показываем приветственное уведомление
    setTimeout(() => {
        showNotification('🎉 Добро пожаловать в ReFoodLoop! Спасайте еду и экономьте деньги!');
    }, 1000);
});

// Закрытие модальных окон при клике вне их
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}