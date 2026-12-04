// Анимации появления блоков и счётчиков

// Появление блоков .anim при прокрутке: каскад сверху вниз по позиции в DOM
const ANIM_STAGGER = 80;   // шаг каскада, мс
const ANIM_MAX_STEPS = 6;  // макс. число шагов задержки

// Без IntersectionObserver (Safari < 12.1) показываем блоки сразу
const supportsIO = 'IntersectionObserver' in window;
const animSelector = '.anim, .anim-left, .anim-right, .anim-scale';

let animObserver = null;
if (supportsIO) {
    animObserver = new IntersectionObserver((entries) => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Сортировка по DOM: каскад идёт сверху вниз и не «прыгает»
        const visible = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) => {
                if (a.target === b.target) return 0;
                return a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
            });

        visible.forEach((entry, i) => {
            const delay = reduce ? 0 : Math.min(i, ANIM_MAX_STEPS) * ANIM_STAGGER;
            // Задержку храним на элементе — для счётчиков внутри блока
            entry.target.dataset.animDelay = String(delay);
            setTimeout(() => {
                entry.target.classList.add('in-view');
            }, delay);
            animObserver.unobserve(entry.target);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px 60px 0px' });

    document.querySelectorAll(animSelector).forEach(el => {
        animObserver.observe(el);
    });
} else {
    document.querySelectorAll(animSelector).forEach(el => {
        el.classList.add('in-view');
    });
}

// По якорю показываем блоки, уже видимые на экране
const revealInView = () => {
    if (!animObserver) return;
    document.querySelectorAll(animSelector).forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            // Без каскадной задержки
            el.dataset.animDelay = '0';
            el.classList.add('in-view');
            animObserver.unobserve(el);
        }
    });
};

// По якорю показываем целевую секцию сразу — иначе при плавной прокрутке
// карточки ещё прозрачные и видно пустое место
const revealTarget = () => {
    if (!window.location.hash || window.location.hash.length < 2) return;
    let target = null;
    try {
        target = document.querySelector(window.location.hash);
    } catch (e) {
        return;
    }
    if (!target) return;
    target.querySelectorAll(animSelector).forEach(el => {
        el.dataset.animDelay = '0';
        el.classList.add('in-view');
        if (animObserver) animObserver.unobserve(el);
    });
    revealInView();
};

window.addEventListener('hashchange', () => {
    setTimeout(revealTarget, 60);
    setTimeout(revealTarget, 500);
});

if (window.location.hash) {
    window.addEventListener('load', () => {
        revealTarget();
        requestAnimationFrame(revealTarget);
        setTimeout(revealTarget, 150);
    });
}

// Счётчики чисел
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const COUNTER_DURATION = 1100;

function animateCounter(el) {
    if (el.hasAttribute('data-static')) return;
    // Показываем число даже при reduce-motion — иначе оно останется скрытым
    el.style.visibility = '';
    if (prefersReducedMotion) return;
    // Берём первый текстовый узел с числом
    const textNode = Array.from(el.childNodes).find(
        (n) => n.nodeType === Node.TEXT_NODE && /[\d,.]/.test(n.textContent)
    );
    if (!textNode) return;
    // Оригинал храним целиком, парсим обрезанный текст
    const originalText = textNode.textContent;
    const trimmed = originalText.trim();
    const numMatch = trimmed.match(/[\d,.]+/);
    if (!numMatch) return;
    const numPart = numMatch[0];
    const numStr = numPart.replace(',', '.');
    const suffix = originalText.slice(originalText.indexOf(numPart) + numPart.length);
    const target = parseFloat(numStr);
    if (isNaN(target)) return;
    const isDecimal = numStr.includes('.');
    const duration = COUNTER_DURATION;
    let startTime = null;
    // Пишем в DOM только при изменении числа
    let lastDisplay = null;
    function update(now) {
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        let display;
        if (isDecimal) {
            display = current.toFixed(1).replace('.', ',');
        } else {
            display = Math.round(current).toString();
        }
        if (display !== lastDisplay) {
            textNode.textContent = display + suffix;
            lastDisplay = display;
        }
        if (progress < 1) requestAnimationFrame(update);
        else textNode.textContent = originalText;
    }
    // Показываем счётчик только на старте анимации
    el.style.visibility = '';
    textNode.textContent = (isDecimal ? '0,0' : '0') + suffix;
    requestAnimationFrame(update);
}

// Задержка старта: цифры идут после появления блока (каскад .anim или animation-delay)
function revealDelayFor(el) {
    const block = el.closest('.anim, .anim-left, .anim-right, .anim-scale');
    if (block) {
        return (parseInt(block.dataset.animDelay || '0', 10) || 0) + 250;
    }
    const fade = el.closest('.fade-in');
    if (fade) {
        const styles = window.getComputedStyle(fade);
        const delay = (parseFloat(styles.animationDelay) || 0) * 1000;
        const duration = (parseFloat(styles.animationDuration) || 0) * 1000;
        return Math.max(0, delay + Math.min(duration, 800) * 0.25);
    }
    return 0;
}

const counterSelectors = '.hero-stat-num, .stat-card .num, .branch-stat .v, .branch-extra .v, .r-pop';
const counterObserver = supportsIO ? new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = revealDelayFor(entry.target);
            if (delay > 0) {
                setTimeout(() => animateCounter(entry.target), delay);
            } else {
                animateCounter(entry.target);
            }
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 }) : null;

if (counterObserver) {
    document.querySelectorAll(counterSelectors).forEach(el => {
        // Прячем до старта, чтобы не было «0» и вспышки числа
        if (!el.hasAttribute('data-static')) el.style.visibility = 'hidden';
        counterObserver.observe(el);
    });
}

// Правильная форма слова «точка» для текущего числа
function pointsWord(n) {
    const n10 = n % 10;
    const n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return ' точка';
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return ' точки';
    return ' точек';
}

// Подпись бейджа: число + правильная форма слова («точка/точки/точек»)
function badgeLabel(el, n) {
    const suffix = el.getAttribute('data-suffix') || '';
    if (/^\s*точ(ка|ки|ек)/.test(suffix)) return String(n) + pointsWord(n);
    return String(n) + suffix;
}

// Счётчики в бейджах: data-count и data-suffix
function animateBadgeCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    // Reduced motion — сразу конечное значение
    if (prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
    }
    const duration = 900;

    // Показываем бейдж только на старте
    el.style.visibility = '';
    // Суффикс виден всё время — ширина не прыгает
    el.textContent = badgeLabel(el, 0);

    const startTime = performance.now();
    // Пишем в DOM только при смене числа
    let lastDisplay = 0;
    function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        if (current !== lastDisplay) {
            el.textContent = badgeLabel(el, current);
            lastDisplay = current;
        }
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target + suffix;
    }
    requestAnimationFrame(update);
}

const badgeObserver = supportsIO ? new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Старт после появления карточки
            const delay = revealDelayFor(entry.target);
            if (delay > 0) {
                setTimeout(() => animateBadgeCount(entry.target), delay);
            } else {
                animateBadgeCount(entry.target);
            }
            badgeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 }) : null;

if (badgeObserver) {
    document.querySelectorAll('.lk-count[data-count]').forEach(el => {
        // Прячем до старта отсчёта
        if (!prefersReducedMotion) el.style.visibility = 'hidden';
        badgeObserver.observe(el);
    });
}

// Погрузчик в CTA: анимация стартует при попадании секции в экран
const ctaLoader = document.querySelector('.cta-visual img');
if (ctaLoader) {
    if (supportsIO) {
        const ctaLoaderObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                ctaLoaderObserver.unobserve(entry.target);
            });
        }, { threshold: 0.15 });
        ctaLoaderObserver.observe(ctaLoader);
    } else {
        ctaLoader.classList.add('is-visible');
    }
}
