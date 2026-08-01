/* ==========================================================================
   Лёгкие идеи — Вероника Цыпченко
   1. Данные   2. Утилиты   3. Карусели   4. Блог   5. Форма заказа
   6. Навигация   7. Анимации   8. Cookie-баннер   9. Инициализация
   ========================================================================== */

// Стартовое состояние анимаций включается только при работающем JS
document.documentElement.classList.add('js');

/* ============================= 1. Данные ================================= */

const doorProducts = [
    { id: 'door1', name: 'Входные двери для дома в классическом стиле с различными элементами и системами', price: 45000, image: 'assets/images/doors/door1.jpg' },
    { id: 'door2', name: 'Входные двери для дома в современном стиле, удаленное управление доступом', price: 52000, image: 'assets/images/doors/door2.jpg' },
    { id: 'door3', name: 'Входные двери для жилых комплексов, разработка дизайна и наполнение по проекту', price: 68000, image: 'assets/images/doors/door3.jpg' },
    { id: 'door4', name: 'Двери в храм', price: 75000, image: 'assets/images/doors/door4.jpg' },
    { id: 'door5', name: 'Ворота и калитки', price: 89000, image: 'assets/images/doors/door5.jpg' },
    { id: 'door6', name: 'Откатные, распашные ворота, калитки, современные технологии и удобство межкомнатные двери', price: 95000, image: 'assets/images/doors/door6.jpg' },
    { id: 'door7', name: 'Межкомнатные двери в классическом стиле, массив, эмаль, глянец, остеклённые межкомнатные двери', price: 47000, image: 'assets/images/doors/door7.jpg' },
    { id: 'door8', name: 'Межкомнатные двери в современном стиле: HPL, CPL, шпон, эмаль', price: 58000, image: 'assets/images/doors/door8.jpg' },
    { id: 'door9', name: 'Скрытые двери под покраску, в различных покрытиях и стилях, стеновые панели', price: 82000, image: 'assets/images/doors/door9.jpg' },
    { id: 'door10', name: 'Стеновые панели – натуральный шпон, зеркало, HPL и другие материалы', price: 95000, image: 'assets/images/doors/door10.jpg' },
    { id: 'door11', name: 'Мягкие стеновые панели из ткани, образец и категория ткани по запросу', price: 47000, image: 'assets/images/doors/door11.jpg' },
    { id: 'door12', name: 'Перегородки из алюминия и стекла, вставки из кожи и натурального шпона', price: 58000, image: 'assets/images/doors/door12.jpg' },
    { id: 'door13', name: 'Комплексное решение для офисов: потолок, стеновые панели, двери, перегородки', price: 47000, image: 'assets/images/doors/door13.jpg' },
    { id: 'door14', name: 'Комплексное решение для гостиниц', price: 58000, image: 'assets/images/doors/door14.jpg' }
];

const tshirtProducts = [
    { id: 'tshirt1', name: 'Картина "Dodge Challenger", Алексей Потеха', price: 160000, image: 'assets/images/tshirts/tshirt1.jpg' },
    { id: 'tshirt2', name: 'Картина "Porche", Алексей Потеха', price: 150000, image: 'assets/images/tshirts/tshirt2.jpg' },
    { id: 'tshirt3', name: 'Футболка #дВЕРЬВСЕБЯ серая', price: 2500, image: 'assets/images/tshirts/tshirt3.jpg' },
    { id: 'tshirt4', name: 'Футболка #дВЕРЬВСЕБЯ синяя', price: 2500, image: 'assets/images/tshirts/tshirt4.jpg' },
    { id: 'tshirt5', name: 'Футболка #дВЕРЬВСЕБЯ красная', price: 2500, image: 'assets/images/tshirts/tshirt5.jpg' }
];

const lectureData = [
    { id: 'lecture1', title: 'Искусство продаж дверей', speaker: 'Вероника Цыпченко', description: 'Как продавать премиальные двери...', price: 15000, image: 'assets/images/lectures/lecture1.jpg', duration: '2 часа', format: 'Онлайн' },
    { id: 'lecture2', title: 'Персональный подход к клиенту', speaker: 'Вероника Цыпченко', description: 'Почему 99% клиентов возвращаются...', price: 20000, image: 'assets/images/lectures/lecture2.jpg', duration: '3 часа', format: 'Офлайн' },
    { id: 'lecture3', title: 'Замеры и планирование', speaker: 'Вероника Цыпченко', description: 'Первая девушка-замерщик...', price: 25000, image: 'assets/images/lectures/lecture3.jpg', duration: '4 часа', format: 'Мастер-класс' }
];

const partnersData = {
    developers: [
        { name: 'EWSS', url: 'https://ewss.ru/' },
        { name: 'ЖК ФЬОРД', url: 'https://жкфьорд.рф' }
    ],
    designers: [
        { name: 'Алексей Потеха', url: 'https://www.instagram.com/alexey_potekha/' }
    ]
};

// Данные для блога (заказчик добавляет сюда фото, текст, дату)
const blogPosts = [
    {
        id: 1,
        image: 'assets/images/blog/post1.jpg',
        date: '4 мая 2026',
        title: 'Дверь как арт-объект: свежесть шалфея в современной архитектуре',
        text: 'Когда входная дверь главное украшение фасада. Сложный геометрический рисунок и нежный, пыльно-зеленый оттенок превращают её в настоящее...',
        fullText: 'Когда входная дверь главное украшение фасада. Сложный геометрический рисунок и нежный, пыльно-зеленый оттенок превращают её в настоящее произведение искусства. Этот цвет идеально гармонирует с нейтральной палитрой бетона и керамогранита, добавляя экстерьеру мягкости и жизни. Длинная вертикальная ручка черного цвета подчеркивает строгую геометрию и служит стильным контрастным акцентом, завершая образ. Идеальное вдохновение для тех, кто ищет смелые и элегантные решения для своего дома.'
    },
    {
        id: 2,
        image: 'assets/images/blog/post2.jpg',
        date: '12 апреля 2026',
        title: 'Продаю возможности! Вдохновляю на новое!',
        text: 'С командой создаем красивые пространства с разными дверьми! Здесь на фото двери высотой 2600 и 4500 мм. Мой любимый красный павильон созданный к юбилею наших ЛЕГКИХ ИДЕЙ...',
        fullText: 'С командой создаем красивые пространства с разными дверьми! Здесь на видео двери высотой 2600 и 4500 мм. Мой любимый красный павильон созданный к юбилею наших ЛЕГКИХ ИДЕЙ в 2024 году, музыка захватывает дыхание и прекрасное видео о нашем самом ярком моменте того года. 4 дня, огромный труд всей команды и партнеров, 10 млн и неисчерпаемые чувства любви и благодарности к себе за смелость и веру в лучшее! Создаем нужные двери! Волшебно! Вдохновляя на исполнение мечты'
    },
    {
        id: 3,
        image: 'assets/images/blog/post3.jpg',
        date: '23 февраля 2026',
        title: 'Поздравляю с Днем защитника Отечества!',
        text: 'В эти дни особенно сильно ощущается важность надежной защиты, ведь защита начинается с дома. Наши ЛЁГКИЕ ИДЕИ и фабрика PORTALLE желаем, чтобы ваш дом всегда был вашей несокрушимой крепостью - местом силы...',
        fullText: 'В эти дни особенно сильно ощущается важность надежной защиты, ведь защита начинается с дома. Наши ЛЁГКИЕ ИДЕИ и фабрика PORTALLE желаем, чтобы ваш дом всегда был вашей несокрушимой крепостью - местом силы, уюта и гармонии, где царит покой, а близкие чувствуют себя в полной безопасности. Создаем и продаем двери, которые служат этой важной цели, оберегая самое ценное. Пусть каждый день будет наполнен уверенностью в завтрашнем дне, а рядом всегда будут те, кого хочется защищать и оберегать. С праздником! С 23 февраля!'
    },
    {
        id: 4,
        image: 'assets/images/blog/post4.jpg',
        date: '16 февраля 2026',
        title: 'Солнечный свет в любое время года - легко! Просто купи свою яркую дверь в дом!',
        text: 'Входная группа Portalle создает атмосферу тепла и гостеприимства. Дверное полотно в насыщенном солнечном оттенке с классической фрезеровкой гармонично дополняется остеклением по бокам и сверху, наполняя интерьер светом...',
        fullText: 'Входная группа Portalle создает атмосферу тепла и гостеприимства. Дверное полотно в насыщенном солнечном оттенке с классической фрезеровкой гармонично дополняется остеклением по бокам и сверху, наполняя интерьер светом и отражая тепло. Изящные архитектурные элементы белого фасада обрамляют вход, придавая ему благородный вид. Серебряная фурнитура аккуратно подчеркивает линии двери. Такой вход станет визитной карточкой вашего дома, приглашая в мир актуального классического дизайна, уюта и выразительности.'
    },
    {
        id: 5,
        image: 'assets/images/blog/post5.jpg',
        date: '9 февраля 2026',
        title: 'ДЕЛЮСЬ МОИМИ ЛЮБИМЫМИ ПРОИЗВЕДЕНИЯМИ ДВЕРНОГО ИСКУССТВА - это дверные ручки!',
        text: 'Этот не большой предмет в доме является одним из тех предметов, который помогает переходить…, который вы трогаете чаще, чем любимого…  Очарование и уникальный...',
        fullText: 'Этот не большой предмет в доме является одним из тех предметов, который помогает переходить…, который вы трогаете чаще, чем любимого…  Очарование и уникальный блеск кристаллов Swarovski® гармонично сочетаются с немеркнущей элегантностью ручек LINEA CALÌ — одной из немногих компаний в мире, обладающих официальным сертификатом Swarovski®.  Полностью изготовленные в Италии, эти ручки станут идеальным аксессуаром, придающим вашему дому эксклюзивность и утончённый шарм.'
    },
    {
        id: 6,
        image: 'assets/images/blog/post6.jpg',
        date: '4 февраля 2026',
        title: 'МАСШТАБ',
        text: 'Ворота и калитка - комплект для вашего дома от Portalle, где современный дизайн сочетается с надежностью.  Глубокий серо-коричневый цвет полотен с выразительным геометрическим узором создает мощный...',
        fullText: 'Ворота и калитка - комплект для вашего дома от Portalle, где современный дизайн сочетается с надежностью.  Глубокий серо-коричневый цвет полотен с выразительным геометрическим узором создает мощный архитектурный акцент. Ритмичные концентрические линии придают конструкции объем и динамику, обеспечивая приватность участка.  Калитка оснащена длинной вертикальной ручкой, интегрированным умным замком и удобной кодовой панелью, что подчеркивает технологичность и безопасность решения.   Это функциональное и эстетичное решение для тех, кто ценит строгие линии, индустриальный шик и передовые технологии в оформлении въездной группы.'
    }
];

/* ============================= 2. Утилиты =============================== */

const POSTS_PER_STEP = 3;
const MOBILE_BREAKPOINT = 768;

function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', minimumFractionDigits: 0 }).format(price);
}

function isMobile() {
    return window.innerWidth <= MOBILE_BREAKPOINT;
}

// Реальный gap из CSS — чтобы не расходиться с адаптивом
function trackGap(track) {
    return parseFloat(getComputedStyle(track).columnGap) || 0;
}

function lockScroll(locked) {
    document.body.style.overflow = locked ? 'hidden' : '';
}

/* ============================= 3. Карусели ============================== */

/**
 * Карусель со сдвигом в пикселях (двери, творчество, партнёры).
 * На мобильных не работает: там нативная прокрутка пальцем (CSS).
 */
function initPxCarousel(track, gallery, perViewFn) {
    if (!track || !gallery || !track.children.length) return;
    const prevBtn = gallery.querySelector('.prev-btn');
    const nextBtn = gallery.querySelector('.next-btn');
    if (!prevBtn || !nextBtn) return;

    const controls = gallery.querySelector('[class$="-controls"]');
    let index = 0;

    function maxIndex() {
        return Math.max(0, track.children.length - perViewFn());
    }

    function render() {
        // Если карточек не больше, чем помещается, — стрелки не нужны
        if (controls) controls.style.visibility = maxIndex() === 0 ? 'hidden' : '';
        if (isMobile()) return;             // мобильные скроллят пальцем
        const cardWidth = track.children[0].offsetWidth;
        track.style.transform = `translateX(-${index * (cardWidth + trackGap(track))}px)`;
    }

    function move(step) {
        const max = maxIndex();
        index += step;
        if (index < 0) index = max;
        if (index > max) index = 0;
        render();
    }

    prevBtn.addEventListener('click', () => move(-1));
    nextBtn.addEventListener('click', () => move(1));
    window.addEventListener('resize', () => {
        index = Math.min(index, maxIndex());
        render();
    });
    render();
}

const cardsPerView = () => (isMobile() ? 1 : window.innerWidth <= 992 ? 2 : 3);
const partnersPerView = () => (window.innerWidth <= 480 ? 1 : isMobile() ? 2 : window.innerWidth <= 992 ? 3 : 4);

function loadDoorsGallery() {
    const track = document.getElementById('doorsTrack');
    if (!track) return;
    track.innerHTML = doorProducts.map(door => `
        <div class="door-card">
            <div class="door-image">
                <img src="${door.image}" alt="${door.name}" loading="lazy">
            </div>
            <div class="door-info">
                <h3 class="door-name">${door.name}</h3>
                <button class="door-add-btn" type="button" data-order>Заказать</button>
            </div>
        </div>
    `).join('');
    initPxCarousel(track, document.querySelector('.doors-horizontal-gallery'), cardsPerView);
}

function loadTshirtsGallery() {
    const track = document.getElementById('tshirtsTrack');
    if (!track) return;
    track.innerHTML = tshirtProducts.map(tshirt => `
        <div class="tshirt-card">
            <div class="tshirt-image">
                <img src="${tshirt.image}" alt="${tshirt.name}" loading="lazy">
            </div>
            <div class="tshirt-info">
                <div class="tshirt-text">
                    <h3 class="tshirt-title">${tshirt.name}</h3>
                    <div class="tshirt-price">${formatPrice(tshirt.price)}</div>
                </div>
                <button class="tshirt-add-btn" type="button" data-order>Заказать</button>
            </div>
        </div>
    `).join('');
    initPxCarousel(track, document.querySelector('.tshirts-horizontal-gallery'), cardsPerView);
}

function loadPartners() {
    Object.entries({
        developers: partnersData.developers,
        designers: partnersData.designers
    }).forEach(([key, partners]) => {
        const track = document.getElementById(`${key}Track`);
        if (!track) return;
        track.innerHTML = partners.map(p => `
            <a class="partner-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
                <span class="partner-name">${p.name}</span>
            </a>
        `).join('');
        // Стрелки ищем внутри своей галереи, иначе все три блока
        // управлялись бы кнопками первого
        initPxCarousel(track, track.closest('.partners-horizontal-gallery'), partnersPerView);
    });
}

// Лекции: слайд на всю ширину, сдвиг в процентах
function loadLecturesSingle() {
    const track = document.getElementById('lectureSingleTrack');
    if (!track) return;
    track.innerHTML = lectureData.map(lecture => `
        <div class="lecture-single-item">
            <div class="lecture-single-media">
                <img src="${lecture.image}" alt="${lecture.title}" loading="lazy">
                <div class="lecture-single-overlay">
                    <span class="lecture-single-badge">${lecture.format}</span>
                </div>
            </div>
            <div class="lecture-single-info">
                <h3 class="lecture-single-title">${lecture.title}</h3>
                <div class="lecture-single-speaker">
                    <i class="fas fa-user" aria-hidden="true"></i> ${lecture.speaker}
                </div>
                <p class="lecture-single-description">${lecture.description}</p>
                <div class="lecture-single-meta">
                    <span><i class="far fa-clock" aria-hidden="true"></i> ${lecture.duration}</span>
                    <span><i class="fas fa-tag" aria-hidden="true"></i> ${formatPrice(lecture.price)}</span>
                </div>
                <button class="lecture-single-enroll-btn" type="button" data-order>Записаться</button>
            </div>
        </div>
    `).join('');

    const gallery = document.querySelector('.lecture-single-gallery');
    const prevBtn = gallery && gallery.querySelector('.prev-btn');
    const nextBtn = gallery && gallery.querySelector('.next-btn');
    if (!prevBtn || !nextBtn) return;

    const total = track.children.length;
    let index = 0;
    const render = () => { if (!isMobile()) track.style.transform = `translateX(-${index * 100}%)`; };

    prevBtn.addEventListener('click', () => { index = (index - 1 + total) % total; render(); });
    nextBtn.addEventListener('click', () => { index = (index + 1) % total; render(); });
    render();
}

/* ============================= 4. Блог ================================== */

let visiblePosts = POSTS_PER_STEP;

function loadBlog() {
    const grid = document.getElementById('blogGrid');
    if (!grid) return;

    grid.innerHTML = blogPosts.slice(0, visiblePosts).map(post => `
        <article class="blog-card" data-id="${post.id}">
            <div class="blog-image">
                <img src="${post.image}" alt="${post.title}" loading="lazy">
            </div>
            <div class="blog-content">
                <div class="blog-date">${post.date}</div>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-text">${post.text}</p>
                <a href="#" class="blog-read-more" data-id="${post.id}">Читать далее →</a>
            </div>
        </article>
    `).join('');

    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const collapseBtn = document.getElementById('collapseBtn');
    if (loadMoreBtn) loadMoreBtn.style.display = visiblePosts >= blogPosts.length ? 'none' : 'inline-flex';
    if (collapseBtn) collapseBtn.style.display = visiblePosts > POSTS_PER_STEP ? 'inline-flex' : 'none';
}

function loadMorePosts() {
    visiblePosts = Math.min(visiblePosts + POSTS_PER_STEP, blogPosts.length);
    loadBlog();
}

function collapseBlog() {
    visiblePosts = POSTS_PER_STEP;
    loadBlog();
    const section = document.getElementById('blog');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function openBlogModal(post) {
    const modal = document.getElementById('blogModal');
    if (!modal) return;
    modal.querySelector('.blog-modal-image img').src = post.image;
    modal.querySelector('.blog-modal-image img').alt = post.title;
    modal.querySelector('.blog-modal-date').textContent = post.date;
    modal.querySelector('.blog-modal-title').textContent = post.title;
    modal.querySelector('.blog-modal-text').innerHTML = `<p>${post.fullText}</p>`;
    modal.classList.add('show');
    lockScroll(true);
}

function closeBlogModal() {
    const modal = document.getElementById('blogModal');
    if (!modal) return;
    modal.classList.remove('show');
    lockScroll(false);
}

function setupBlog() {
    const grid = document.getElementById('blogGrid');
    const modal = document.getElementById('blogModal');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const collapseBtn = document.getElementById('collapseBtn');
    const closeBtn = document.querySelector('.blog-modal-close');

    // Делегирование: карточки перерисовываются, обработчик один
    if (grid) {
        grid.addEventListener('click', function (e) {
            const card = e.target.closest('.blog-card');
            if (!card) return;
            e.preventDefault();
            const post = blogPosts.find(p => p.id === Number(card.dataset.id));
            if (post) openBlogModal(post);
        });
    }

    if (loadMoreBtn) loadMoreBtn.addEventListener('click', loadMorePosts);
    if (collapseBtn) collapseBtn.addEventListener('click', collapseBlog);
    if (closeBtn) closeBtn.addEventListener('click', closeBlogModal);
    if (modal) {
        modal.addEventListener('click', e => { if (e.target === modal) closeBlogModal(); });
    }
}

/* ============================= 5. Форма заказа ========================== */
/* Кнопки «Заказать» / «Записаться» переносят форму Битрикс24 в модалку
   и возвращают её на место при закрытии. */

function openOrderForm() {
    if (document.getElementById('orderFormModal')) return;

    const form = document.querySelector('.bitrix-form-wrapper');
    if (!form) {
        alert('Форма временно недоступна. Свяжитесь со мной: +7 924 248-70-70');
        return;
    }

    const parent = form.parentNode;
    const nextSibling = form.nextSibling;

    const modal = document.createElement('div');
    modal.id = 'orderFormModal';
    modal.innerHTML = `
        <div class="order-modal-inner">
            <button class="order-modal-close" type="button" aria-label="Закрыть">&times;</button>
            <div class="order-modal-content"></div>
        </div>
    `;
    modal.querySelector('.order-modal-content').appendChild(form);
    document.body.appendChild(modal);
    lockScroll(true);

    function close() {
        if (nextSibling) parent.insertBefore(form, nextSibling);
        else parent.appendChild(form);
        modal.remove();
        lockScroll(false);
        document.removeEventListener('keydown', onKey);
    }

    function onKey(e) {
        if (e.key === 'Escape') close();
    }

    modal.addEventListener('click', e => {
        if (e.target === modal || e.target.closest('.order-modal-close')) close();
    });
    document.addEventListener('keydown', onKey);
}

function setupOrderButtons() {
    document.addEventListener('click', e => {
        if (e.target.closest('[data-order]')) openOrderForm();
    });
}

/* ============================= 6. Навигация ============================= */

function setupNavigation() {
    // Логотип → «О компании»
    const logo = document.getElementById('logoToCompany');
    if (logo) {
        logo.addEventListener('click', () => {
            const target = document.getElementById('about-company');
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // Выпадающее меню: клик — для тач-устройств, hover — из CSS
    const menuWrapper = document.querySelector('.menu-wrapper');
    const menuIcon = document.getElementById('menuIcon');
    if (menuWrapper) {
        const toggle = () => {
            const open = menuWrapper.classList.toggle('active');
            if (menuIcon) menuIcon.setAttribute('aria-expanded', String(open));
        };
        menuWrapper.addEventListener('click', e => {
            if (e.target.closest('.dropdown-link')) return;   // ссылки обрабатываются ниже
            e.stopPropagation();
            toggle();
        });
        if (menuIcon) {
            menuIcon.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
            });
        }
        document.addEventListener('click', e => {
            if (!menuWrapper.contains(e.target)) {
                menuWrapper.classList.remove('active');
                if (menuIcon) menuIcon.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Единый плавный скролл для всех якорей (раньше висело три обработчика)
    document.addEventListener('click', e => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const id = link.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (menuWrapper) menuWrapper.classList.remove('active');
        if (menuIcon) menuIcon.setAttribute('aria-expanded', 'false');
    });
}

/* ============================= 7. Анимации ============================== */

function initRevealAnimation() {
    // .reveal стоит в разметке; стартовое состояние в CSS завязано на .js у <html>,
    // поэтому без JS секции просто остаются видимыми
    const sections = document.querySelectorAll('.reveal');
    if (!sections.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    sections.forEach(el => observer.observe(el));
}

/* ============================= 8. Cookie-баннер ========================= */

const COOKIE_CONSENT_KEY = 'easyidei_cookie_consent';

function initCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('cookie-accept');
    if (!banner || !acceptBtn) return;

    // localStorage может быть недоступен (приватный режим, отключённые куки)
    let accepted = false;
    try {
        accepted = localStorage.getItem(COOKIE_CONSENT_KEY) === 'accepted';
    } catch (e) {
        accepted = false;
    }
    if (accepted) return;

    setTimeout(() => banner.classList.add('show'), 900);

    acceptBtn.addEventListener('click', () => {
        banner.classList.remove('show');
        try {
            localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
        } catch (e) {
            /* согласие не сохранится — баннер покажется в следующий раз */
        }
    });
}

/* ============================= 9. Инициализация ========================= */

document.addEventListener('DOMContentLoaded', () => {
    loadDoorsGallery();
    loadTshirtsGallery();
    loadLecturesSingle();
    loadPartners();
    loadBlog();

    setupBlog();
    setupOrderButtons();
    setupNavigation();
    initRevealAnimation();
    initCookieBanner();

    // Esc закрывает модалку блога
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeBlogModal();
    });
});

// Оставлено глобально — на случай inline-вызовов из вёрстки
window.openOrderForm = openOrderForm;
window.loadMorePosts = loadMorePosts;
window.collapseBlog = collapseBlog;
window.closeBlogModal = closeBlogModal;
