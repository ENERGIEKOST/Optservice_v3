// Базовый интерфейс: скролл, меню, шапка, cookie, карта, карусель

// Общий обработчик скролла (один rAF на кадр)
const scrollProgress = document.getElementById('scrollProgress');
const header = document.querySelector('header');
const heroContent = document.querySelector('.hero-content');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Параллакс hero — только после действия пользователя (иначе «залипает» при F5)
let parallaxActive = false;
['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((evt) => {
    window.addEventListener(evt, () => { parallaxActive = true; }, { passive: true, once: true });
});

let scrollTicking = false;
function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        // Прогресс-бар прокрутки: только transform
        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
            scrollProgress.style.transform = 'scaleX(' + ratio + ')';
        }

        // Состояние шапки
        if (header) {
            header.classList.toggle('scrolled', scrollY > 10);
        }

        // Параллакс hero: >1024px и после начала прокрутки пользователем
        if (heroContent) {
            const parallaxAllowed = parallaxActive && !reduceMotion && window.innerWidth > 1024;
            if (parallaxAllowed && scrollY > 0 && scrollY < window.innerHeight) {
                const offset = scrollY * 0.3;
                heroContent.style.transform = `translateY(-${offset}px)`;
                heroContent.style.opacity = String(Math.max(0, 1 - scrollY / (window.innerHeight * 0.8)));
            } else if (heroContent.style.transform || heroContent.style.opacity) {
                // Сбрасываем инлайн-стили, когда параллакс не нужен
                heroContent.style.transform = '';
                heroContent.style.opacity = '';
            }
        }

        scrollTicking = false;
    });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
onScroll();

// Логотип: наверх без якоря в адресе (иначе F5 прокручивает к hero)
const logoHome = document.getElementById('logoHome');
if (logoHome) {
    logoHome.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        if (window.location.hash) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }
    });
}

// Тач-экраны: подсветка карточки держится до выбора другой
if (window.matchMedia('(hover: none)').matches) {
    const tapCards = Array.from(document.querySelectorAll(
        '.service-card, .channel-card, .region-control-card, .lk-card, .partner-logo-card, .branch-card'
    ));
    const clearTapHighlight = () => {
        tapCards.forEach((card) => card.classList.remove('is-tapped'));
    };
    tapCards.forEach((card) => {
        card.addEventListener('click', () => {
            // Кнопка «Показать всех партнёров» не должна оставаться подсвеченной
            if (card.id === 'showAllPartners') {
                clearTapHighlight();
                return;
            }
            tapCards.forEach((other) => {
                if (other !== card) other.classList.remove('is-tapped');
            });
            card.classList.add('is-tapped');
        });
    });
}

// Мобильное меню
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');
if (burger && mobileNav) {
    const closeMobileNav = () => {
        burger.classList.remove('active');
        burger.setAttribute('aria-label', 'Открыть меню');
        mobileNav.classList.remove('open');
        mobileNav.setAttribute('aria-hidden', 'true');
        burger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    };

    const openMobileNav = () => {
        // Бургер остаётся поверх панели и работает как крестик
        burger.classList.add('active');
        burger.setAttribute('aria-label', 'Закрыть меню');
        mobileNav.classList.add('open');
        mobileNav.setAttribute('aria-hidden', 'false');
        burger.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
    };

    burger.addEventListener('click', () => {
        if (mobileNav.classList.contains('open')) {
            closeMobileNav();
        } else {
            openMobileNav();
        }
    });

    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', closeMobileNav);
    }

    document.querySelectorAll('.mobile-nav a').forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });

    // Закрытие по клику на пустую область панели (вне ссылок и кнопок)
    mobileNav.addEventListener('click', (e) => {
        if (e.target === mobileNav) closeMobileNav();
    });

    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileNav();
    });

    // На десктопе закрываем панель, чтобы не блокировалась прокрутка
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024 && mobileNav.classList.contains('open')) {
            closeMobileNav();
        }
    });
}

// Активный пункт меню
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a, .mobile-nav a[href^="#"]');
let currentActive = null;

function setActiveLink(id) {
    if (currentActive === id) return;
    currentActive = id;
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
    });
}

// Без IntersectionObserver активный пункт не подсвечиваем
if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActiveLink(entry.target.getAttribute('id'));
            }
        });
    }, { threshold: [0.1, 0.3, 0.5], rootMargin: '-80px 0px -50% 0px' });
    sections.forEach(s => sectionObserver.observe(s));
}

// Актуальный год в подвале
const yearEl = document.getElementById('copyrightYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Плавающие мессенджеры
const floatMessengers = document.getElementById('floatMessengers');
if (floatMessengers) {
    setTimeout(() => {
        floatMessengers.classList.add('show');
    }, 800);
}

// Cookie: согласие в localStorage, класс .cookie-accepted — в <head>
function acceptCookies() {
    try { localStorage.setItem('cookieAccepted', '1'); } catch (e) { /* приватный режим */ }
    const banner = document.getElementById('cookieBanner');
    if (!banner) {
        document.documentElement.classList.add('cookie-accepted');
        return;
    }
    // Сначала даём баннеру уехать, потом убираем из раскладки
    banner.classList.add('is-closing');
    setTimeout(() => {
        document.documentElement.classList.add('cookie-accepted');
        banner.classList.remove('is-closing');
    }, 280);
}

// Яндекс.Карта: iframe грузится только по клику
const mapFacade = document.getElementById('mapFacade');
const mapFacadeBtn = document.getElementById('mapFacadeBtn');
const mapFacadeTitle = document.getElementById('mapFacadeTitle');
const mapFacadeAddr = document.getElementById('mapFacadeAddr');
const mapFacadeLink = document.getElementById('mapFacadeLink');
if (mapFacade) {
    const loadMap = () => {
        if (mapFacade.dataset.loading) return;
        mapFacade.dataset.loading = '1';
        const iframe = document.createElement('iframe');
        iframe.src = mapFacade.getAttribute('data-map-src');
        iframe.title = 'Карта: ' + (mapFacadeTitle ? mapFacadeTitle.textContent : 'офис ОПТСЕРВИС');
        iframe.width = '100%';
        iframe.height = '100%';
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allowfullscreen', 'true');
        iframe.setAttribute('loading', 'lazy');
        iframe.style.position = 'relative';
        // replaceWith() нет в старых Safari (iOS < 10) — используем replaceChild
        if (mapFacade.parentNode) {
            mapFacade.parentNode.replaceChild(iframe, mapFacade);
        }
    };

    // Переключатель офисов: меняем точку карты и данные в карточке
    const facadeTabs = mapFacade.querySelectorAll('.map-facade-tab');
    for (let i = 0; i < facadeTabs.length; i++) {
        facadeTabs[i].addEventListener('click', (e) => {
            e.stopPropagation();
            const tab = e.currentTarget;
            for (let j = 0; j < facadeTabs.length; j++) {
                facadeTabs[j].classList.remove('is-active');
                facadeTabs[j].setAttribute('aria-selected', 'false');
            }
            tab.classList.add('is-active');
            tab.setAttribute('aria-selected', 'true');

            if (tab.dataset.mapSrc) mapFacade.setAttribute('data-map-src', tab.dataset.mapSrc);
            if (mapFacadeTitle && tab.dataset.title) mapFacadeTitle.textContent = tab.dataset.title;
            if (mapFacadeAddr && tab.dataset.addr) mapFacadeAddr.textContent = tab.dataset.addr;
            if (mapFacadeLink && tab.dataset.link) mapFacadeLink.setAttribute('href', tab.dataset.link);
        });
    }

    // Карта открывается по тапу в любом месте заглушки;
    // ссылки и переключатель офисов не перехватываем
    mapFacade.addEventListener('click', (e) => {
        const target = e.target;
        if (target.closest && (target.closest('a') || target.closest('.map-facade-tab'))) return;
        loadMap();
    });
    if (mapFacadeBtn) {
        mapFacadeBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                loadMap();
            }
        });
    }
}

// Панель мессенджеров: клик вне закрывает
const floatToggle = document.getElementById('floatToggle');
const floatPanel = document.getElementById('floatPanel');
if (floatToggle && floatPanel) {
    floatToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        const isOpen = floatPanel.classList.contains('open');
        floatPanel.classList.toggle('open');
        floatToggle.classList.toggle('open');
        floatToggle.setAttribute('aria-expanded', String(!isOpen));
    });
    document.addEventListener('click', function (e) {
        if (floatPanel.classList.contains('open') && !e.target.closest('.float-messengers')) {
            floatPanel.classList.remove('open');
            floatToggle.classList.remove('open');
            floatToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// Карусель каналов сбыта: стрелки листают по одной карточке
const channelsCarousel = document.querySelector('[data-channels]');
if (channelsCarousel) {
    const track = channelsCarousel.querySelector('[data-channels-track]');
    const prevBtn = channelsCarousel.querySelector('[data-channels-prev]');
    const nextBtn = channelsCarousel.querySelector('[data-channels-next]');

    if (track && prevBtn && nextBtn) {
        const cards = Array.from(track.querySelectorAll('.channel-card'));

        // Padding трека под тени: scroll-snap оставляет scrollLeft = padding
        const getPadLeft = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
        const startOffset = getPadLeft() + 1;

        // Позиция карточки относительно начала прокрутки (без padding трека)
        const getCardLeft = (card) =>
            card.getBoundingClientRect().left - track.getBoundingClientRect().left +
            track.scrollLeft - getPadLeft();

        // Индекс ближайшей к текущей позиции карточки
        const getCurrentIndex = () => {
            let best = 0;
            let bestDist = Infinity;
            cards.forEach((card, i) => {
                const dist = Math.abs(getCardLeft(card) - track.scrollLeft);
                if (dist < bestDist) { bestDist = dist; best = i; }
            });
            return best;
        };

        const updateArrows = () => {
            const maxScroll = track.scrollWidth - track.clientWidth;
            prevBtn.disabled = track.scrollLeft <= startOffset;
            // Допуск в пару пикселей: scroll-snap может не довести до самого края
            nextBtn.disabled = track.scrollLeft >= maxScroll - 2;
            updateDots();
        };

        // Доводим до конкретной карточки — иначе scroll-snap «застревает»
        const scrollToCard = (index) => {
            const card = cards[index];
            if (!card) return;
            const maxScroll = track.scrollWidth - track.clientWidth;
            const left = Math.max(0, Math.min(getCardLeft(card), maxScroll));
            if (typeof track.scrollTo === 'function') {
                try {
                    track.scrollTo({ left, behavior: 'smooth' });
                    return;
                } catch (e) { /* fallback ниже */ }
            }
            track.scrollLeft = left;
        };

        // Точки-индикаторы под каруселью (только мобильные)
        const dotsWrap = document.createElement('div');
        dotsWrap.className = 'channels-dots';
        const dots = cards.map((card, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'channels-dot';
            dot.setAttribute('aria-label', `Канал ${i + 1} из ${cards.length}`);
            dot.addEventListener('click', () => scrollToCard(i));
            dotsWrap.appendChild(dot);
            return dot;
        });
        channelsCarousel.appendChild(dotsWrap);

        function updateDots() {
            const current = getCurrentIndex();
            dots.forEach((dot, i) => {
                const active = i === current;
                dot.classList.toggle('is-active', active);
                dot.setAttribute('aria-current', active ? 'true' : 'false');
            });
        }
        updateDots();

        // ===== Подсказка свайпа (ES5) =====
        var swipeHint = document.createElement('div');
        swipeHint.className = 'channels-swipe-hint';
        swipeHint.setAttribute('aria-hidden', 'true');
        swipeHint.innerHTML =
            '<svg viewBox="0 0 40 24" fill="none" stroke="currentColor" stroke-width="2" ' +
            'stroke-linecap="round" stroke-linejoin="round">' +
                '<g class="hint-arrow">' +
                    '<path d="M27 12H13"/><path d="M19 6l-6 6 6 6"/>' +
                '</g>' +
                '<path d="M31 8h4"/><path d="M32 12h5"/><path d="M31 16h4"/>' +
            '</svg>';
        channelsCarousel.insertBefore(swipeHint, dotsWrap);

        var hintHidden = false;
        var userTouched = false;

        function hideSwipeHint() {
            if (hintHidden) return;
            hintHidden = true;
            swipeHint.classList.add('is-hidden');
        }

        function onUserAction() {
            userTouched = true;
            hideSwipeHint();
        }

        // Скрываем подсказку при первом касании; программный scroll не учитываем
        track.addEventListener('touchstart', onUserAction, { passive: true });
        track.addEventListener('pointerdown', onUserAction);
        track.addEventListener('wheel', function (e) {
            // Только горизонтальный жест
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) onUserAction();
        }, { passive: true });
        dotsWrap.addEventListener('click', onUserAction);
        track.addEventListener('scroll', function () {
            if (!userTouched) return;
            hideSwipeHint();
        }, { passive: true });

        // Автотолчок ленты убран: конфликтовал со scroll-snap;
        // о свайпе сообщают иконка-подсказка и точки

        prevBtn.addEventListener('click', () => {
            scrollToCard(Math.max(0, getCurrentIndex() - 1));
        });
        nextBtn.addEventListener('click', () => {
            scrollToCard(Math.min(cards.length - 1, getCurrentIndex() + 1));
        });
        // Скролл приходит каждый кадр — считаем состояние раз в кадр
        var arrowsRaf = 0;
        var scheduleArrowsUpdate = function () {
            if (arrowsRaf) return;
            arrowsRaf = requestAnimationFrame(function () {
                arrowsRaf = 0;
                updateArrows();
            });
        };

        track.addEventListener('scroll', scheduleArrowsUpdate, { passive: true });
        window.addEventListener('resize', updateArrows);
        updateArrows();
    }
}

// После загрузки включаем плавный скролл (снимаем .no-smooth)
window.addEventListener('load', () => {
    requestAnimationFrame(() => {
        document.documentElement.classList.remove('no-smooth');
    });
});
