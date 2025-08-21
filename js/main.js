

let swiperw = document.querySelector("swiper-wrapper")


let BASE_URL = "https://megastore.kg/"



var swiper = new Swiper(".mySwiper", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

const text = document.getElementById('text');





const products = [
    { id: 1, name: 'FarCry 6 PS5',info: 'В игре Far Cry 6 (PS5) вам уготована роль Дани Рохаса - местного жителя Яры, который становится бойцом сопротивления. Он следует цели свержения Антона Кастильо - диктатора Яры, желающего вернуть своей нации былое величие любыми, даже самыми кровавыми способами.', genre: 'Экшен, Приключения', price: 2400, img: 'https://megastore.kg/upload/iblock/f6c/9zag8yn55poat2tcj3srx64dzq68u734.jpg' },
    { id: 2, name: 'MindsEye PS5 ',info: 'MindsEye — однопользовательский сюжетный боевик, действие которого происходит в ближайшем будущем в вымышленном пустынном городе Редрок. Вас ждут лучшие в сегменте видеоролики, адреналиновые гонки и взрывные бои от продюсера игры Лесли Бензиса.', genre: 'Экшен, РПГ', price: 4700, img: 'https://megastore.kg/upload/iblock/8f5/t7g53chlqo56oi80edc1sp62u1poi8bl.jpg' },
    { id: 3, name: 'Song in the Smoke Rekindled VR2 PS5 ',info: 'Окунитесь в смертельно опасный, но оттого не менее прекрасный мир Song in the Smoke – захватывающего приключения на выживание для PlayStation VR.', genre: 'Экшен', price: 3200, img: 'https://megastore.kg/upload/iblock/ea6/qtzxd55yabj0unwvcc23nf2rvvhmqxdk.jpg' },
    { id: 4, name: 'NFS Unbound PS5 ',info: 'Начните свой путь с самых низов и станьте известным гонщиком в новой части легендарной франшизы Need for Speed.', genre: 'Рогалик, Экшен', price: 2500, img: 'https://megastore.kg/upload/iblock/c16/ry2l3nl2dsu3dh5dczv9izlqhrt0s6c8.jpg' },
    { id: 5, name: 'The Devil in ME PS5 ',info: 'Студия, подарившая нам Until Dawn, представляет серию не связанных между собой кинематографичных игр с разветвлённым сюжетом в жанре ужасов', genre: 'Экшен, Приключения', price: 3100, img: 'https://megastore.kg/upload/iblock/0ad/wkrvnld0td4v6jehj042ecc3n5wjvmb1.jpg' },
    { id: 6, name: 'Tiebreak Ace Edition PS5 ',info: 'Самый реалистичный и глубокий симулятор из когда-либо выпущенных Тай-брейк отражает истинную суть тенниса благодаря впечатляющему игровому процессу и полному управлению вашей карьерой в ATP или WTA. ', genre: 'Экшен, Приключения',price: 2500, img: 'https://megastore.kg/upload/iblock/ae2/0jnoeibe5z1j5s8u65o7jdo8dz25qkr6.png' },
    { id: 7, name: 'Indika PS5 ',info: 'INDIKA - это сюжетная игра от третьего лица, действие которой разворачивается в странном мире, где религиозные представления сталкиваются с суровой реальностью. ', genre: 'Экшен, РПГ', price: 3700, img: 'https://megastore.kg/upload/iblock/97b/0qaj5w9wmqyiyi20z1s08itvxtiyjcxt.jpg' },
    { id: 8, name: 'New Joe & Mac-Caveman Ninja PS5 ',info: 'Добро пожаловать в доисторические джунгли! Мы возвращаемся в далекое прошлое, где рок-н-ролл играли на камнях, а «быстрым перекусом» называли чересчур юркую добычу.', genre: 'Экшен', price: 3200, img: 'https://megastore.kg/upload/iblock/f48/m850qfvfk83ldr0flw1u4mek5dlm56nj.jpg' },
    { id: 9, name: 'The Smurfs mission vileaf PS5 ',info: 'Игра является частью серии «The Smurfs». В своей темной лаборатории злой волшебник Гаргамель обнаружил формулу, позволяющую ему создать злое растение под названием Вилиф. ', genre: 'Рогалик, Экшpriceен', price: 3500, img: 'https://megastore.kg/upload/iblock/b1e/iac2fpslq5z5svlr1zgvvsgg9iyncd7d.jpg' },
    { id: 10, name: 'Forspoken PS5 ',info: 'Forspoken – это ролевой экшен, рассказывающий историю Фрей — нью-йоркской девушки, которая оказывается в прекрасной и жестокой Атии.', genre: 'Экшен, Приключения', price: 5100, img: 'https://megastore.kg/upload/iblock/dfb/eaefeekt7yf9k9vp9zcmsxfv916wic3j.jpg' },
    { id: 11, name: 'The Hinokami Chronicles PS5 ',info: 'В режиме одиночной игры пройдите путь Тандзиро Камадо, чья семья была убита, а сестра превратилась в демона. Окунитесь в сюжет аниме «Истребитель демонов: Поезд „Бесконечный“». ', genre: 'Приключения, Экшен', price: 3400, img: 'https://megastore.kg/upload/iblock/312/eelciyt7xep22xarge940fspvyog3le5.jpg' },
    { id: 12, name: 'Final Fantasy XVI PS5 ',info: '«Final Fantasy XVI» — это экшн-RPG, которая впервые в истории серии делает ставку на битвы в реальном времени, вместо привычного пошагового режима.', genre: 'Экшен, Приключения', price: 4500, img: 'https://megastore.kg/upload/iblock/52d/23ga6mdmzwt90v023eq4kiktl7crhux2.jpg' },
    { id: 13, name: 'HellDivers II PS5 ',info: 'Helldivers 2 выпущена для консолей PS5 в стандартном издании в 2024 году. Экшн-шутер оснащен кооперативным режимом по сети для 4 игроков с возрастным ограничением 18+', genre: 'Экшен, Приключения', price: 2400, img: 'https://megastore.kg/upload/iblock/242/8yth39idfm2mrbyfh41jpb60ut4saul3.jpg' },
    { id: 14, name: 'Lord of the Rings Return to Moria PS5 ',info: 'В игре The Lord of the Rings: Return to Moria™ гномы отправляются в новое приключение, чтобы отвоевать легендарную Морию, скрытую под Мглистыми горами.', genre: 'Экшен, РПГ', price: 4700, img: 'https://megastore.kg/upload/iblock/62a/y2zrwukiqf532bl1ko3i1xe8nv791oi1.jpg' },
    { id: 15, name: 'Cult of the Lamb PS5 ',info: 'В Cult of the Lamb игрок окажется в роли одержимого ягненка, спасенного от гибели жутким незнакомцем. Чтобы отплатить долг спасителю, вам придется найти ему верных последователей. ', genre: 'Экшен', price: 3200, img: 'https://megastore.kg/upload/iblock/55a/9r9tyihsxryj081gwb95mb36j78y3pjp.jpg' },
    { id: 16, name: 'SIFU PS5  ',info: 'Sifu – это новая игра студии Sloclap, подарившей нам знаменитую файтинговую игру Absolver для PS4, рассказывающая историю молодого ученика кунг-фу, выбравшего путь мести и отправившегося по следу убийц своей семьи. Ему придется противостоять бесчисленным врагам в одиночку.', genre: 'Рогалик, Экшен', price: 2500, img: 'https://megastore.kg/upload/iblock/0a1/u6upifyjiw5mbsu7ymdo06y0tmx09e29.jpg' },
    { id: 17, name: 'Asterix & Obelix: Heroes PS5',info: 'Ваши любимые галлы вернулись и готовы отправиться в новое приключение! Выбирайте карточки с героями комиксов, а затем используйте их, чтобы отбивать атаки римлян и зарабатывать прогресс приключения. ', genre: 'Экшен, Приключения', price: 3100, img: 'https://megastore.kg/upload/iblock/a4b/0vxzb19tq97pjwusmct4nt7827byu9i2.jpg' },
    { id: 18, name: 'Truck Driver: The American Dream PS5',info: 'Преследуйте американскую мечту и постройте свою карьеру водителя грузовика. Верните свою жизнь в нужное русло, устраиваясь на работу, открывая новые грузовики, покупая новые детали и путешествуя по открытым дорогам, и узнайте, что нужно, чтобы стать успешным водителем грузовика.  ', genre: 'Экшен, Приключения',price: 2500, img: 'https://megastore.kg/upload/iblock/ad8/rg81afrf79cr5cbr15zf590e7ye3cb3i.jpg' },
    { id: 19, name: 'Marvels Midnight Suns PS5',info: 'Marvels Midnight Suns — новая тактическая ролевая игра, действие которой разворачивается на темной стороне Вселенной Marvel. ', genre: 'Экшен, РПГ', price: 3700, img: 'https://megastore.kg/upload/iblock/9d5/sdyxvszpgersib7vltfwni9038efbac4.png' },
    { id: 20, name: 'Gotham Knights Special Edition PS5  ',info: 'Gotham Knights – это игра с открытым миром в жанре приключенческого боевика, действие которой разворачивается на оживленных улицах Готэм-Сити.', genre: 'Экшен', price: 3200, img: 'https://megastore.kg/upload/iblock/b85/byf7zhc7uv50s9ztlpjeyy2hp1k5o85d.jpg' },
    { id: 21, name: 'Barbie: Project Friendship PS5 ',info: 'Вас ждет большое приключение с Barbie™: Барби и Барби вместе пытаются спасти любимую достопримечательность Малибу — общественный центр Malibu Waves! ', genre: 'Рогалик, Экшpriceен', price: 3500, img: 'https://megastore.kg/upload/iblock/01f/spqju62dp44n01g29ovtl4ubk3uj04yw.jpg' },
    { id: 22, name: 'Tiny Tinas Wonderlands PS5 ',info: 'Отправляйтесь в грандиозное приключение, полное шуток, чудес и крупнокалиберных стволов! Пули, магия, клинки – все смешалось в этом взбалмошном сказочном мирке, придуманном непредсказуемой Крошкой Тиной, которая устанавливает правила, меняет их на лету и направляет игроков.', genre: 'Экшен, Приключения', price: 5100, img: 'https://megastore.kg/upload/iblock/e94/kho3f1fzsfaw8ya5jc0mjz9h1s3rkv0s.jpg' },
    { id: 23, name: 'DC Justice League Cosmic Chaos PS5  ',info: 'Разгадывайте тайны, которые ведут к суперзлодеям, наградам и секретным локациям Объединяйтесь с друзьями и семьей в кооперативе мгновенного действия для 2 игроков Играйте за Супермена, Чудо-женщину и Бэтмена в остросюжетных миссиях и побочных квестах Объединяйтесь против хаоса в совершенно новом приключении с открытым миром, где Лига Справедливости встретится лицом к лицу с мистером Mxyzptlk, могущественным шутником из 5-го измерения. ', genre: 'Приключения, Экшен', price: 3400, img: 'https://megastore.kg/upload/iblock/1f8/ijn2qzan98zydcvhfwks9k230325kh1g.jpg' },
    { id: 24, name: 'Happy Funland PSVR2 PS5',info: 'Вы никогда не слышали о тематическом парке Happy Funland или его трагической истории, когда согласились встретиться с совершенно незнакомым человеком по имени Ларри посреди болот Южной Флориды.', genre: 'Экшен, Приключения', price: 4500, img: 'https://megastore.kg/upload/iblock/4dc/wts4la3fq66kavn04d4slrtlhdw4tc6r.jpg' },
    { id: 25, name: 'W2k24 PS5 ',info: 'ПРОЯВИТЕ СЕБЯ В MyRISE - Раскройте свой незаурядный талант и станьте бесспорным чемпионом в MyRISE, в котором представлены две захватывающие карьерные арки и оригинальные сюжетные линии, повествующие о вашем восхождении к славе WWE из мужского и женского дивизионов', genre: 'Экшен, РПГ', price: 4700, img: 'https://megastore.kg/upload/iblock/a9b/eojw92k5g1n2xnwaods5fxqcqr27m4qc.jpg' },
    { id: 26, name: 'Daymare:1994 SandCastle PS5',info: 'Daymare: 1994 Sandcastle — это сюжетный хоррор от третьего лица, приквел к полюбившейся всем игре Daymare: 1998. ', genre: 'Экшен', price: 3200, img: 'https://megastore.kg/upload/iblock/41d/d561crzxy2wqrf1qi0gf2c79es3whf5g.jpg' },
    { id: 27, name: 'One Piece ODYSSEY PS5 ',info: 'Знаменитый пират Манки Д. Луффи, более известный под именем Луффи Соломенная Шляпа, и его команда отправляются в плавание в поисках приключений..', genre: 'Рогалик, Экшен', price: 2500, img: 'https://megastore.kg/upload/iblock/063/m61gbd00p44pr43fy8wi2w1vypqm3bvt.jpg' },
    { id: 28, name: 'Overpass 2 PS5 ',info: 'Сядьте за руль мощных квадроциклов и UTV, отправляйтесь на покорение экстремальных трасс и установите новый рекорд.', genre: 'Экшен, Приключения', price: 3100, img: 'https://megastore.kg/upload/iblock/c8e/jzdbpfs736z4jtx1186g47lgg32irfwi.jpg' },
    { id: 29, name: 'DRAGON BALL: Sparking! ZERO PS5',info: 'DRAGON BALL: Sparking! ZERO — это долгожданное продолжение знаменитой серии игр Budokai Tenkaichi, которое предлагает игрокам уникальные механики и захватывающий геймплей. ', genre: 'Экшен, Приключения',price: 2500, img: 'https://megastore.kg/upload/iblock/4b0/42xnmmwn1r05q8vjtl66z53yhf8dbtj1.jpg' },
    { id: 30, name: 'Civilization VII PS5 ',info: 'Ваши стратегические решения сформируют уникальное культурное наследие развивающейся империи. ', genre: 'Экшен, РПГ', price: 3700, img: 'https://megastore.kg/upload/iblock/77b/qo8h1xr42wgkm2paeu6rhr9tn04mepkl.jpg' },
    { id: 31, name: 'The Calisto Protocol PS5  ',info: 'Фантастический хоррор The Callisto Protocol создан по лекалам Dead Space: тесные помещения далекой космической станции наполнены биофагами — динамически меняющими свою форму зомби, победить коих можно лишь разделав на части в непредсказуемом ближнем бою.', genre: 'Экшен', price: 3200, img: 'https://megastore.kg/upload/iblock/c81/iytu0avurfejmsxvdp9etvt62j5n06iy.jpg' },
    { id: 32, name: 'Minecraft PS5  ',info: 'Minecraft: Playstation 5 Edition – игра, которая была переработана под современную игровую консоль PS5. Благодаря этому графика игры не сравнится ни с одной другой платформой, плавность движений персонажей и местных обитателей приятно порадует каждого геймера. ', genre: 'Рогалик, Экшpriceен', price: 3500, img: 'https://megastore.kg/upload/iblock/860/3nmxln2oq7l6prbnz9fz0rupjy8nphq1.jpg' },
    { id: 33, name: 'Tomb Raider I-III Remastered PS5  ',info: 'Откройте для себя оригинальные приключения Лары Крофт, с любовью восстановленные Сыграйте в оригинальные три приключения Tomb Raider: впервые в этой полной коллекции вы сможете пройти полную версию игры со всеми расширениями и секретными уровнями.', genre: 'Экшен, Приключения', price: 5100, img: 'https://megastore.kg/upload/iblock/cc3/9ap3cd6abt9hgz1bkf14puajb9pr12wr.jpg' },
    { id: 34, name: 'Teenage Mutant Ninja Turtles Arcade: ',info: 'Прочувствуйте по-новому классическую аркаду 2017 года с 3 дополнительными уровнями и 6 дополнительными битвами с боссами! Управляйте Leonardo, Michelangelo, Donatello или Raphael в этом классическом beat-em-up, вдохновленным культовой игрой Turtles in Time.', genre: 'Приключения, Экшен', price: 3400, img: 'https://megastore.kg/upload/iblock/09f/eut7y7nciz8424vxmrlu4pq31u6edhf2.jpg' },
    { id: 35, name: 'Unknown 9 Awakening PS5',info: 'Вы Харуна — квестор, наделенный способностью погружаться в Складку — таинственное измерение, напрямую связанное с нашим миром.', genre: 'Экшен, Приключения', price: 4500, img: 'https://megastore.kg/upload/iblock/732/6xjdi3vjr6ukymv16joczupqzg501p2s.jpg' },
];


const counter = document.getElementById('counter')
const countes = document.getElementById('counts')
const counters = document.getElementById('counters')






let cart = {};
let filteredProducts = [...products];

const productsContainer = document.getElementById('products');
const cartItemsContainer = document.getElementById('cart-items');
const totalContainer = document.getElementById('total');
const searchInput = document.getElementById('search');

function renderProducts() {
    productsContainer.innerHTML = '';
    filteredProducts.forEach(product => {
        const productEl = document.createElement('div');
        productEl.className = 'product';
        productEl.innerHTML = `
            <img src="${product.img}" alt="${product.name}" />
            <div class="product-info">
              <h3>${product.name}</h3>
              <p>${product.genre}</p>
              <div class="price">${product.price.toLocaleString('ru-RU')} c </div>
            </div>
        `;

        // Клик по карточке — сохраняем товар и переходим
        productEl.addEventListener('click', () => {
            localStorage.setItem('selectedProduct', JSON.stringify(product));
            window.location.href = 'product.html';
        });

        productsContainer.appendChild(productEl);
    });
if (filteredProducts.length === 0) {
        productsContainer.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #bbb;">Ничего не найдено</p>';
    }
}





function filterProducts() {
  const val = searchInput.value.trim().toLowerCase();
  filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(val) ||
    p.genre.toLowerCase().includes(val)
  );

  renderProducts();
}   



function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
}``

function removeFromCart(id) {
    if (!cart[id]) return;
    cart[id]--;
    if (cart[id] <= 0) {
        delete cart[id];
    }
    renderCart();
}

renderProducts();


window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.filterProducts = filterProducts;