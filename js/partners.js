// Партнёры: раскрытие списка, каталоги, заглушки логотипов

// Показ/скрытие партнёров: карточки проявляются одновременно
const showAllBtn = document.getElementById('showAllPartners');

if (showAllBtn) {
    const showAllText = showAllBtn.querySelector('.show-all-text');
    const showAllIcon = showAllBtn.querySelector('.show-all-icon');
    const hiddenPartners = Array.from(document.querySelectorAll('.hidden-partner'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Тайминги должны совпадать с CSS: .hidden-partner { transition: 0.32s }
    const FADE_MS = 320;
    // Запас, чтобы transition гарантированно завершился до display:none
    const HIDE_DELAY = FADE_MS + 30;

    let isExpanded = false;
    let hideTimer = 0;
    let revealFrame = 0;
    // Токен поколения: отменяет устаревшие шаги, если кликнули повторно
    let token = 0;

    const setButtonState = () => {
        showAllBtn.setAttribute('aria-expanded', String(isExpanded));
        if (showAllText) {
            showAllText.textContent = isExpanded ? 'Скрыть партнёров' : 'Посмотреть всех партнёров';
        }
        if (showAllIcon) {
            showAllIcon.style.transform = isExpanded ? 'rotate(45deg)' : 'rotate(0deg)';
        }
    };

    const cancelPending = () => {
        token++;
        window.clearTimeout(hideTimer);
        if (revealFrame) cancelAnimationFrame(revealFrame);
        revealFrame = 0;
    };

    const expand = () => {
        cancelPending();
        const myToken = token;

        // Все карточки проявляются одновременно
        hiddenPartners.forEach(el => {
            el.style.transitionDelay = '';
            el.classList.add('is-visible');
        });

        // Двойной кадр: display уже применён, можно запускать transition
        revealFrame = requestAnimationFrame(() => {
            if (myToken !== token) return;
            revealFrame = requestAnimationFrame(() => {
                revealFrame = 0;
                if (myToken !== token) return;
                hiddenPartners.forEach(el => el.classList.add('is-revealed'));
            });
        });
    };

    const collapse = () => {
        cancelPending();
        const myToken = token;

        // Запоминаем позицию кнопки, чтобы вернуть её после скрытия карточек
        const beforeViewportTop = showAllBtn.getBoundingClientRect().top;

        // Не поднимаем прокрутку выше секции «Партнёры»
        const partnersSection = document.getElementById('partners');
        const sectionDocTop = partnersSection
            ? partnersSection.getBoundingClientRect().top + window.scrollY
            : 0;
        // Высота фиксированной шапки, чтобы заголовок не прятался под ней
        const HEADER_OFFSET = 80;

        const hideCards = () => {
            if (myToken !== token) return;

            hiddenPartners.forEach(el => {
                el.classList.remove('is-visible', 'is-revealed');
                el.style.transitionDelay = '';
            });

            // Абсолютная цель, а не приращение: иначе сдвиг компенсируется дважды
            const afterDocTop = showAllBtn.getBoundingClientRect().top + window.scrollY;
            const maxScroll = Math.max(
                0,
                document.documentElement.scrollHeight - window.innerHeight
            );

            let target = afterDocTop - beforeViewportTop;
            if (partnersSection) {
                target = Math.max(target, sectionDocTop - HEADER_OFFSET);
            }
            target = Math.min(Math.max(target, 0), maxScroll);

            window.scrollTo(0, target);
        };

        if (reduceMotion) {
            hideCards();
            return;
        }

        // Все карточки гаснут одновременно
        hiddenPartners.forEach(el => {
            el.style.transitionDelay = '';
            el.classList.remove('is-revealed');
        });
        // Ждём завершения затухания, иначе карточки скрываются недогасшими
        hideTimer = window.setTimeout(hideCards, HIDE_DELAY);
    };

    const togglePartners = () => {
        isExpanded = !isExpanded;
        setButtonState();
        if (isExpanded) {
            expand();
        } else {
            collapse();
        }
    };

    showAllBtn.addEventListener('click', togglePartners);
    showAllBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            togglePartners();
        }
    });
}

// Каталоги из data/catalogs.json (ключ — имя файла логотипа), fallback — data-file
async function initCatalogButtons() {
    let catalogLinks = {};

    // Загружаем JSON; при file:// просто пропускаем
    try {
        const response = await fetch('data/catalogs.json');
        if (response.ok) {
            const data = await response.json();
            // Служебные ключи _* игнорируем
            Object.keys(data).forEach(key => {
                if (!key.startsWith('_') && typeof data[key] === 'string') {
                    catalogLinks[key] = data[key].trim();
                }
            });
        }
    } catch (e) {
        // JSON недоступен — работают только data-file
    }

    const addCatalogButton = (card, url) => {
        if (card.querySelector('.catalog-badge')) return;

        // Каталог открывает только кнопка, а не вся карточка
        const badge = document.createElement('a');
        badge.className = 'catalog-badge';
        badge.href = url;
        badge.target = '_blank';
        badge.rel = 'noopener noreferrer';
        badge.setAttribute('aria-label', 'Открыть каталог в PDF');
        badge.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Скачать PDF
        `;
        card.appendChild(badge);
    };

    document.querySelectorAll('.partner-logo-card').forEach(card => {
        // Пропускаем кнопку «Показать всех»
        if (card.id === 'showAllPartners') return;

        // Приоритет: JSON, затем data-file
        let url = '';
        const img = card.querySelector('img');
        if (img) {
            const fileName = (img.getAttribute('src') || '').split('/').pop().trim();
            if (fileName && catalogLinks[fileName]) url = catalogLinks[fileName];
        }
        if (!url) url = (card.getAttribute('data-file') || '').trim();

        // Заглушки пропускаем
        if (url && !url.startsWith('ССЫЛКА_НА_ЯНДЕКС')) {
            addCatalogButton(card, url);
        }
    });
}

initCatalogButtons();

// Заглушка вместо битого логотипа
document.querySelectorAll('.partner-logo-card img, .lk-card img').forEach(img => {
    const showPlaceholder = () => {
        const card = img.closest('.partner-logo-card, .lk-card');
        if (!card || card.querySelector('.logo-placeholder')) return;
        card.classList.add('img-broken');
        img.style.display = 'none';
        const ph = document.createElement('div');
        ph.className = 'logo-placeholder';
        ph.textContent = img.alt || 'Партнёр';
        img.parentNode.insertBefore(ph, img.nextSibling);
    };
    img.addEventListener('error', showPlaceholder);
    // Картинка уже не загрузилась
    if (img.complete && img.naturalWidth === 0) showPlaceholder();
});
