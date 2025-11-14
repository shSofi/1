// База данных в localStorage
class FlowerShopDB {
    constructor() {
        this.initDemoData();
    }

    initDemoData() {
        if (!localStorage.getItem('users')) {
            const users = [
                { id: 1, email: 'admin@mail.ru', password: 'admin123', name: 'Администратор', role: 'admin', created: new Date().toISOString() },
                { id: 2, email: 'user@mail.ru', password: 'user123', name: 'Иван Иванов', role: 'client', created: new Date().toISOString() }
            ];
            localStorage.setItem('users', JSON.stringify(users));
        }

        if (!localStorage.getItem('products')) {
            const products = [
                { 
                    id: 1, 
                    name: 'Красные розы', 
                    description: 'Букет из 11 красных роз', 
                    price: 2500, 
                    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=300&h=300&fit=crop', 
                    category: 'Розы', 
                    created: new Date().toISOString() 
                },
                { 
                    id: 2, 
                    name: 'Тюльпаны', 
                    description: 'Разноцветные тюльпаны', 
                    price: 1800, 
                    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cad0c8b3?w=300&h=300&fit=crop', 
                    category: 'Тюльпаны', 
                    created: new Date().toISOString() 
                },
                { 
                    id: 3, 
                    name: 'Орхидеи', 
                    description: 'Белые орхидеи в горшке', 
                    price: 3200, 
                    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=300&fit=crop', 
                    category: 'Орхидеи', 
                    created: new Date().toISOString() 
                }
            ];
            localStorage.setItem('products', JSON.stringify(products));
        }

        if (!localStorage.getItem('favorites')) {
            localStorage.setItem('favorites', JSON.stringify([]));
        }

        if (!localStorage.getItem('cart')) {
            localStorage.setItem('cart', JSON.stringify([]));
        }

        if (!localStorage.getItem('orders')) {
            localStorage.setItem('orders', JSON.stringify([]));
        }
    }

    getUsers() {
        return JSON.parse(localStorage.getItem('users')) || [];
    }

    addUser(user) {
        const users = this.getUsers();
        user.id = Date.now();
        user.role = 'client';
        user.created = new Date().toISOString();
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        return user;
    }

    findUser(email, password) {
        const users = this.getUsers();
        return users.find(u => u.email === email && u.password === password);
    }

    userExists(email) {
        const users = this.getUsers();
        return users.some(u => u.email === email);
    }

    getProducts() {
        return JSON.parse(localStorage.getItem('products')) || [];
    }

    addProduct(product) {
        const products = this.getProducts();
        product.id = Date.now();
        product.created = new Date().toISOString();
        
        // Если изображение не указано, используем дефолтное
        if (!product.image || product.image.trim() === '') {
            product.image = this.getDefaultImage();
        }
        
        products.push(product);
        localStorage.setItem('products', JSON.stringify(products));
        return product;
    }

    // Функция для получения случайного дефолтного изображения
    getDefaultImage() {
        const defaultImages = [
            'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1582794543139-8ac9cad0c8b3?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=300&fit=crop'
        ];
        return defaultImages[Math.floor(Math.random() * defaultImages.length)];
    }

    deleteProduct(id) {
        const products = this.getProducts();
        const filtered = products.filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(filtered));
    }

    getFavorites(userId) {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        return favorites.filter(f => f.userId === userId);
    }

    addFavorite(userId, productId) {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        if (!favorites.find(f => f.userId === userId && f.productId === productId)) {
            favorites.push({ id: Date.now(), userId, productId });
            localStorage.setItem('favorites', JSON.stringify(favorites));
        }
    }

    removeFavorite(favoriteId) {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        const filtered = favorites.filter(f => f.id !== favoriteId);
        localStorage.setItem('favorites', JSON.stringify(filtered));
    }

    getCart(userId) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        return cart.filter(item => item.userId === userId);
    }

    addToCart(userId, productId, quantity = 1) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existing = cart.find(item => item.userId === userId && item.productId === productId);
        
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ id: Date.now(), userId, productId, quantity });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    updateCartItem(cartItemId, quantity) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const item = cart.find(item => item.id === cartItemId);
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(cartItemId);
            } else {
                item.quantity = quantity;
                localStorage.setItem('cart', JSON.stringify(cart));
            }
        }
    }

    removeFromCart(cartItemId) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const filtered = cart.filter(item => item.id !== cartItemId);
        localStorage.setItem('cart', JSON.stringify(filtered));
    }

    clearCart(userId) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const filtered = cart.filter(item => item.userId !== userId);
        localStorage.setItem('cart', JSON.stringify(filtered));
    }

    getOrders() {
        return JSON.parse(localStorage.getItem('orders')) || [];
    }

    createOrder(order) {
        const orders = this.getOrders();
        order.id = Date.now();
        order.created = new Date().toISOString();
        order.status = 'pending';
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
        return order;
    }

    showMessage(text, isError = false) {
        const oldMessages = document.querySelectorAll('.message');
        oldMessages.forEach(msg => msg.remove());

        const message = document.createElement('div');
        message.className = `message ${isError ? 'error' : ''}`;
        message.textContent = text;
        document.body.appendChild(message);

        setTimeout(() => {
            if (message.parentNode) {
                message.remove();
            }
        }, 3000);
    }
}

// Глобальные переменные
const db = new FlowerShopDB();
let currentUser = null;

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    console.log('Приложение загружено!');
    checkAuth();
});

function checkAuth() {
    const saved = localStorage.getItem('currentUser');
    if (saved) {
        currentUser = JSON.parse(saved);
        showUserPanel();
    } else {
        showPage('loginPage');
    }
}

// Управление страницами
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Автоматическое обновление данных
function refreshData() {
    if (currentUser) {
        if (currentUser.role === 'admin') {
            loadAdminData();
        } else {
            loadClientData();
        }
    }
}

// Авторизация
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        db.showMessage('Заполните все поля', true);
        return;
    }

    const user = db.findUser(email, password);
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showUserPanel();
        db.showMessage(`Добро пожаловать, ${user.name}!`);
    } else {
        db.showMessage('Неверный email или пароль', true);
    }
}

function register() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;

    if (!name || !email || !password || !confirm) {
        db.showMessage('Заполните все поля', true);
        return;
    }

    if (password !== confirm) {
        db.showMessage('Пароли не совпадают', true);
        return;
    }

    if (password.length < 6) {
        db.showMessage('Пароль должен быть не менее 6 символов', true);
        return;
    }

    if (db.userExists(email)) {
        db.showMessage('Пользователь с таким email уже существует', true);
        return;
    }

    const user = { name, email, password };
    db.addUser(user);
    db.showMessage('Регистрация успешна! Теперь войдите.');
    showLogin();
}

function showRegister() {
    showPage('registerPage');
}

function showLogin() {
    showPage('loginPage');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showPage('loginPage');
    db.showMessage('Вы вышли из системы');
}

// Панель пользователя
function showUserPanel() {
    if (!currentUser) return;
    
    if (currentUser.role === 'admin') {
        showPage('adminPage');
        document.getElementById('adminEmail').textContent = currentUser.email;
        loadAdminData();
    } else {
        showPage('clientPage');
        document.getElementById('clientEmail').textContent = currentUser.email;
        loadClientData();
    }
}

// Администратор
function showAdminTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.getElementById('admin' + tabName.charAt(0).toUpperCase() + tabName.slice(1)).classList.add('active');
    event.target.classList.add('active');
    
    refreshData();
}

function loadAdminData() {
    loadProducts();
    loadUsers();
    loadOrders();
}

function loadProducts() {
    const products = db.getProducts();
    const container = document.getElementById('productsList');
    if (!container) return;
    
    container.innerHTML = '';

    if (products.length === 0) {
        container.innerHTML = '<p class="empty-message">Товаров пока нет</p>';
        return;
    }

    products.forEach(product => {
        // Проверяем и исправляем URL изображения если нужно
        let imageUrl = product.image;
        if (!imageUrl || imageUrl === 'https://via.placeholder.com/300x200/FFB6C1/FFFFFF?text=Цветы') {
            imageUrl = db.getDefaultImage();
        }
        
        const productCard = `
            <div class="product-card">
                <img src="${imageUrl}" alt="${product.name}" class="product-image" 
                     onerror="this.src='${db.getDefaultImage()}'">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">${product.price} руб.</div>
                    <div class="product-actions">
                        <button class="btn-small btn-danger" onclick="deleteProduct(${product.id})">Удалить</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += productCard;
    });
}

function loadUsers() {
    const users = db.getUsers().filter(u => u.role === 'client');
    const container = document.getElementById('usersList');
    if (!container) return;
    
    container.innerHTML = '';

    if (users.length === 0) {
        container.innerHTML = '<p class="empty-message">Пользователей пока нет</p>';
        return;
    }

    users.forEach(user => {
        const userItem = `
            <div class="list-item">
                <div>
                    <strong>${user.name}</strong>
                    <div>${user.email}</div>
                </div>
                <div>Зарегистрирован: ${new Date(user.created).toLocaleDateString()}</div>
            </div>
        `;
        container.innerHTML += userItem;
    });
}

function loadOrders() {
    const orders = db.getOrders();
    const container = document.getElementById('ordersList');
    if (!container) return;
    
    container.innerHTML = '';

    if (orders.length === 0) {
        container.innerHTML = '<p class="empty-message">Заказов пока нет</p>';
        return;
    }

    orders.forEach(order => {
        const user = db.getUsers().find(u => u.id === order.userId);
        const orderItem = `
            <div class="list-item">
                <div>
                    <strong>Заказ #${order.id}</strong>
                    <div>Клиент: ${user?.name || 'Неизвестно'}</div>
                    <div>Сумма: ${order.totalAmount} руб.</div>
                    <div>Статус: ${order.status}</div>
                </div>
                <div>${new Date(order.created).toLocaleDateString()}</div>
            </div>
        `;
        container.innerHTML += orderItem;
    });
}

function showAddProductForm() {
    document.getElementById('addProductModal').style.display = 'block';
}

function closeAddProductForm() {
    document.getElementById('addProductModal').style.display = 'none';
}

function addProduct() {
    const name = document.getElementById('productName').value;
    const description = document.getElementById('productDesc').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const image = document.getElementById('productImage').value;
    const category = document.getElementById('productCategory').value;

    if (!name || !price || !category) {
        db.showMessage('Заполните название, цену и категорию', true);
        return;
    }

    const product = {
        name,
        description: description || 'Описание отсутствует',
        price,
        image: image, // Сохраняем то, что ввел пользователь
        category
    };

    db.addProduct(product);
    closeAddProductForm();
    refreshData();
    db.showMessage('Товар добавлен!');

    document.getElementById('productName').value = '';
    document.getElementById('productDesc').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productImage').value = '';
    document.getElementById('productCategory').value = '';
}

function deleteProduct(productId) {
    if (confirm('Удалить этот товар?')) {
        db.deleteProduct(productId);
        refreshData();
        db.showMessage('Товар удален!');
    }
}

// Клиент
function showClientTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.getElementById('client' + tabName.charAt(0).toUpperCase() + tabName.slice(1)).classList.add('active');
    event.target.classList.add('active');
    
    refreshData();
}

function loadClientData() {
    loadCatalog();
    loadFavorites();
    loadCart();
    loadProfile();
}

function loadCatalog() {
    const products = db.getProducts();
    const container = document.getElementById('catalogList');
    if (!container) return;
    
    container.innerHTML = '';

    products.forEach(product => {
        // Проверяем и исправляем URL изображения если нужно
        let imageUrl = product.image;
        if (!imageUrl || imageUrl === 'https://via.placeholder.com/300x200/FFB6C1/FFFFFF?text=Цветы') {
            imageUrl = db.getDefaultImage();
        }
        
        const productCard = `
            <div class="product-card">
                <img src="${imageUrl}" alt="${product.name}" class="product-image" 
                     onerror="this.src='${db.getDefaultImage()}'">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">${product.price} руб.</div>
                    <div class="product-actions">
                        <button class="btn-small btn-primary" onclick="addToFavorites(${product.id})">❤️ В избранное</button>
                        <button class="btn-small" style="background: #339af0; color: white;" onclick="addToCart(${product.id})">🛒 В корзину</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += productCard;
    });
}

function loadFavorites() {
    const favorites = db.getFavorites(currentUser.id);
    const products = db.getProducts();
    const container = document.getElementById('favoritesList');
    if (!container) return;
    
    container.innerHTML = '';

    if (favorites.length === 0) {
        container.innerHTML = '<p class="empty-message">В избранном пока ничего нет</p>';
        return;
    }

    favorites.forEach(fav => {
        const product = products.find(p => p.id === fav.productId);
        if (product) {
            // Проверяем и исправляем URL изображения если нужно
            let imageUrl = product.image;
            if (!imageUrl || imageUrl === 'https://via.placeholder.com/300x200/FFB6C1/FFFFFF?text=Цветы') {
                imageUrl = db.getDefaultImage();
            }
            
            const productCard = `
                <div class="product-card">
                    <img src="${imageUrl}" alt="${product.name}" class="product-image" 
                         onerror="this.src='${db.getDefaultImage()}'">
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-price">${product.price} руб.</div>
                        <div class="product-actions">
                            <button class="btn-small" style="background: #339af0; color: white;" onclick="addToCart(${product.id})">🛒 В корзину</button>
                            <button class="btn-small btn-danger" onclick="removeFavorite(${fav.id})">❌ Удалить</button>
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += productCard;
        }
    });
}

function loadCart() {
    const cartItems = db.getCart(currentUser.id);
    const products = db.getProducts();
    const container = document.getElementById('cartList');
    if (!container) return;
    
    container.innerHTML = '';

    if (cartItems.length === 0) {
        container.innerHTML = '<p class="empty-message">Корзина пуста</p>';
        return;
    }

    let total = 0;
    cartItems.forEach(item => {
        const product = products.find(p => p.id === item.productId);
        if (product) {
            const itemTotal = product.price * item.quantity;
            total += itemTotal;
            const cartItem = `
                <div class="list-item">
                    <div>
                        <strong>${product.name}</strong>
                        <div>${product.price} руб. × ${item.quantity}</div>
                    </div>
                    <div>
                        <strong>${itemTotal} руб.</strong>
                        <div class="product-actions">
                            <button class="btn-small" onclick="updateCart(${item.id}, ${item.quantity - 1})">-</button>
                            <span style="margin: 0 10px;">${item.quantity}</span>
                            <button class="btn-small" onclick="updateCart(${item.id}, ${item.quantity + 1})">+</button>
                            <button class="btn-small btn-danger" onclick="removeFromCart(${item.id})">Удалить</button>
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += cartItem;
        }
    });

    container.innerHTML += `
        <div class="cart-total">
            Итого: ${total} руб.
        </div>
        <button class="btn login-btn" style="margin-top: 20px; width: 100%;" onclick="createOrder()">Оформить заказ</button>
    `;
}

function loadProfile() {
    const container = document.getElementById('profileInfo');
    if (!container) return;
    
    container.innerHTML = `
        <div class="profile-field">
            <label>Имя:</label>
            <span>${currentUser.name}</span>
        </div>
        <div class="profile-field">
            <label>Email:</label>
            <span>${currentUser.email}</span>
        </div>
        <div class="profile-field">
            <label>Роль:</label>
            <span>${currentUser.role === 'client' ? 'Клиент' : 'Администратор'}</span>
        </div>
        <div class="profile-field">
            <label>Дата регистрации:</label>
            <span>${new Date(currentUser.created).toLocaleDateString()}</span>
        </div>
    `;
}

function addToFavorites(productId) {
    db.addFavorite(currentUser.id, productId);
    refreshData();
    db.showMessage('Добавлено в избранное!');
}

function removeFavorite(favoriteId) {
    db.removeFavorite(favoriteId);
    refreshData();
    db.showMessage('Удалено из избранного');
}

function addToCart(productId) {
    db.addToCart(currentUser.id, productId);
    refreshData();
    db.showMessage('Добавлено в корзину!');
}

function updateCart(cartItemId, quantity) {
    db.updateCartItem(cartItemId, quantity);
    refreshData();
}

function removeFromCart(cartItemId) {
    db.removeFromCart(cartItemId);
    refreshData();
    db.showMessage('Товар удален из корзины');
}

function createOrder() {
    const cartItems = db.getCart(currentUser.id);
    const products = db.getProducts();
    
    if (cartItems.length === 0) {
        db.showMessage('Корзина пуста!', true);
        return;
    }

    const totalAmount = cartItems.reduce((total, item) => {
        const product = products.find(p => p.id === item.productId);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);

    const order = {
        userId: currentUser.id,
        totalAmount: totalAmount,
        items: cartItems.map(item => {
            const product = products.find(p => p.id === item.productId);
            return {
                productId: item.productId,
                productName: product ? product.name : 'Неизвестный товар',
                quantity: item.quantity,
                price: product ? product.price : 0
            };
        })
    };

    db.createOrder(order);
    db.clearCart(currentUser.id);
    refreshData();
    db.showMessage(`Заказ #${order.id} успешно создан! Сумма: ${totalAmount} руб.`);
}

// Делаем функции глобальными
window.login = login;
window.showRegister = showRegister;
window.register = register;
window.logout = logout;
window.showAdminTab = showAdminTab;
window.showAddProductForm = showAddProductForm;
window.closeAddProductForm = closeAddProductForm;
window.addProduct = addProduct;
window.deleteProduct = deleteProduct;
window.showClientTab = showClientTab;
window.addToFavorites = addToFavorites;
window.removeFavorite = removeFavorite;
window.addToCart = addToCart;
window.updateCart = updateCart;
window.removeFromCart = removeFromCart;
window.createOrder = createOrder;