const storedProduct = localStorage.getItem('selectedProduct');
const product = storedProduct ? JSON.parse(storedProduct) : null;

const productContainer = document.getElementById('product');


let cart = JSON.parse(localStorage.getItem('cart')) || [];

if (product) {
    const inCart = cart.some(item => item.id === product.id);

productContainer.innerHTML = `
    <div class="product-info">
    <img src="${product.img}" alt="${product.name}" />
                <button id="cartBtn">${inCart ? "Убрать из корзины" : "Добавить в корзину"}</button>
            <h1 class="hh1" >${product.name}</h1>
            <p>${product.genre}</p>
            <div class="infoo">
                    <div class="quantity">
                <button id="minus">-</button>
                <span id="count">1</span>
                <button id="plus">+</button>
            </div>
            <p class="inf">${product.info}</p>

            </div>
            <div class="price">${product.price.toLocaleString('ru-RU')}</div>
            
            

        </div>
    `;

    let count = 1;
    const countEl = document.getElementById('count');
    const plusBtn = document.getElementById('plus');
    const minusBtn = document.getElementById('minus');
    const cartBtn = document.getElementById('cartBtn');

    plusBtn.addEventListener('click', () => {
        count++;
        countEl.textContent = count;
    });

    minusBtn.addEventListener('click', () => {
        if (count > 1) {
            count--;
            countEl.textContent = count;
        }
    });

}

cartBtn.addEventListener('click', () => {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    const index = favorites.findIndex(item => item.id === product.id);

    if (index === -1) {
        favorites.push({ ...product, quantity: count });
        cartBtn.textContent = "Убрать из корзины";
        alert("Товар добавлен в корзины!");
    } else {
        favorites.splice(index, 1);
        cartBtn.textContent = "Добавить в корзину";
        alert("Товар убран из корзины!");
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
});
