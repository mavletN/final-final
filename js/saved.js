const saved = document.querySelector(".cards");


let res = JSON.parse(localStorage.getItem('favorites')) || [];


function renderFavorites() {
    if (res.length === 0) {
        saved.innerHTML = "<p>ВАША КОРЗИНА ПУСТА</p>";
        return;
    }

    saved.innerHTML = res.map((item, index) => `
        <div class="card">
            <img src="${item.img}" alt="${item.name}" />
            <p><strong>${item.name}</strong></p>
            <p>${item.genre}</p>
            <p>${item.price.toLocaleString('ru-RU')} ₽</p>
            <button class="remove-btn" data-index="${index}">Удалить из корзины</button>
        </div>
    `).join("");

    
    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const idx = e.target.dataset.index;
            res.splice(idx, 1); //
            localStorage.setItem('favorites', JSON.stringify(res)); 
            renderFavorites(); 
        });
    });
}


renderFavorites();
