document.addEventListener('DOMContentLoaded', () => {
    loadAllProducts();
    setupModal();
    setupSearchById();
});

async function loadAllProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const resultsTitle = document.getElementById('resultsTitle');
    
    resultsTitle.textContent = 'Все товары';
    productsGrid.innerHTML = '<div class="loading">Загрузка товаров...</div>';
    
    try {
        const response = await fetch('http://localhost:8000/products/all');
        const data = await response.json();
        
        if (data.products && data.products.length > 0) {
            displayProducts(data.products);
        } else {
            productsGrid.innerHTML = '<div class="error">Товары не найдены</div>';
        }
    } catch (error) {
        console.error('Ошибка:', error);
        productsGrid.innerHTML = '<div class="error">Ошибка загрузки товаров</div>';
    }
}

async function searchProductById(id) {
    const productsGrid = document.getElementById('productsGrid');
    const resultsTitle = document.getElementById('resultsTitle');
    
    resultsTitle.textContent = `Результат поиска по ID: ${id}`;
    productsGrid.innerHTML = '<div class="loading">Поиск товара...</div>';
    
    try {
        const response = await fetch(`http://localhost:8000/products/get/${id}`);
        
        if (response.status === 404) {
            productsGrid.innerHTML = `<div class="error">Товар с ID ${id} не найден</div>`;
            return;
        }
        
        const product = await response.json();
        displayProducts([product]);
    } catch (error) {
        console.error('Ошибка:', error);
        productsGrid.innerHTML = `<div class="error">Ошибка при поиске товара с ID ${id}</div>`;
    }
}

function setupSearchById() {
    const searchBtn = document.getElementById('searchByIdBtn');
    const idInput = document.getElementById('productIdInput');
    
    searchBtn.addEventListener('click', () => {
        const id = idInput.value.trim();
        if (id) {
            searchProductById(id);
        } else {
            alert('Введите ID товара');
        }
    });
    
    idInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const id = idInput.value.trim();
            if (id) {
                searchProductById(id);
            }
        }
    });
}

function displayProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    if (!products || products.length === 0) {
        productsGrid.innerHTML = '<div class="error">Нет товаров для отображения</div>';
        return;
    }
    
    const resultsTitle = document.getElementById('resultsTitle');
    if (resultsTitle.textContent.includes('Результат поиска')) {
        const backButton = document.createElement('button');
        backButton.className = 'back-button';
        backButton.textContent = '← Вернуться ко всем товарам';
        backButton.onclick = () => loadAllProducts();
        productsGrid.parentNode.insertBefore(backButton, productsGrid);
    } else {
        const oldButton = document.querySelector('.back-button');
        if (oldButton) oldButton.remove();
    }
    
    products.forEach(product => {
        const card = createProductCard(product);
        productsGrid.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => showProductDetails(product.id);
    
    const imageHtml = product.image_url 
        ? `<img src="${product.image_url}" alt="${product.name}" class="product-image">`
        : `<div class="product-image">Нет изображения</div>`;
    
    card.innerHTML = `
        ${imageHtml}
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-category">${product.category_name}</div>
            <div class="product-price">${formatPrice(product.price)}</div>
        </div>
    `;
    
    return card;
}

async function showProductDetails(productId) {
    const modal = document.getElementById('productModal');
    const modalContent = document.getElementById('modalContent');
    
    modalContent.innerHTML = '<div class="loading">Загрузка...</div>';
    modal.style.display = 'block';
    
    try {
        const response = await fetch(`http://localhost:8000/products/get/${productId}`);
        const product = await response.json();
        
        const imageHtml = product.image_url 
            ? `<img src="${product.image_url}" alt="${product.name}" class="modal-product-image">`
            : '<div class="product-image">Нет изображения</div>';
        
        modalContent.innerHTML = `
            ${imageHtml}
            <h2 class="modal-product-title">${product.name}</h2>
            <div class="modal-product-description">${product.description || 'Нет описания'}</div>
            <div class="modal-product-details">
                <div class="modal-product-category">Категория: ${product.category_name}</div>
                <div class="modal-product-price">Цена: ${formatPrice(product.price)}</div>
            </div>
        `;
    } catch (error) {
        console.error('Ошибка:', error);
        modalContent.innerHTML = '<div class="error">Ошибка загрузки информации о товаре</div>';
    }
}

function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB'
    }).format(price);
}

function setupModal() {
    const modal = document.getElementById('productModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.onclick = () => {
        modal.style.display = 'none';
    };
    
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}