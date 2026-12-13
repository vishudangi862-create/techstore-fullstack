const API_URL = '/api/products';
let cartCount = 0;
let cartTotal = 0;

document.addEventListener('DOMContentLoaded', loadProducts);

async function loadProducts() {
    const res = await fetch(API_URL);
    const products = await res.json();
    renderProducts(products);
}

async function searchProducts() {
    const keyword = document.getElementById('searchInput').value;
    if (!keyword.trim()) return loadProducts();
    const res = await fetch(`${API_URL}/search?keyword=${encodeURIComponent(keyword)}`);
    const products = await res.json();
    renderProducts(products);
}

function renderProducts(products) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';
    products.forEach(p => {
        grid.innerHTML += `
            <div class="card">
                <div>
                    <div style="background:#1e293b; color:white; height:140px; display:flex; align-items:center; justify-content:center; border-radius:4px; margin-bottom:10px; font-weight:bold; font-size:18px; text-align:center; padding:10px;">${p.name}</div>
                    <h3>${p.name}</h3>
                    <p>${p.description || ''}</p>
                    <small>Category: ${p.category} | Stock: ${p.stockQuantity}</small>
                </div>
                <div>
                    <div class="price">₹${p.price}</div>
                    <div class="card-actions">
                        <button class="btn-cart" onclick="addToCart(${p.price})">Add to Cart</button>
                        <button class="btn-del" onclick="deleteProduct(${p.id})">Delete</button>
                    </div>
                </div>
            </div>
        `;
    });
}

document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const newProduct = {
        name: document.getElementById('name').value,
        description: document.getElementById('description').value,
        price: parseFloat(document.getElementById('price').value),
        category: document.getElementById('category').value,
        imageUrl: document.getElementById('imageUrl').value,
        stockQuantity: parseInt(document.getElementById('stock').value)
    };

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
    });

    e.target.reset();
    loadProducts();
});

async function deleteProduct(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadProducts();
}

function addToCart(price) {
    cartCount++;
    cartTotal += price;
    document.getElementById('cartCount').innerText = cartCount;
    document.getElementById('cartTotal').innerText = cartTotal.toFixed(2);
}
