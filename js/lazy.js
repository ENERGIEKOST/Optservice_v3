// Ленивая загрузка тяжёлых скриптов: карта регионов, юр. тексты, форма

(function () {
    'use strict';

    const loaded = {};

    function loadScript(src, onload) {
        if (loaded[src]) return;
        loaded[src] = true;
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        if (onload) script.addEventListener('load', onload);
        document.body.appendChild(script);
    }

    // 1. Карта регионов: грузим при приближении секции к экрану
    const regions = document.getElementById('regions');
    if (regions) {
        if ('IntersectionObserver' in window) {
            const regionsObserver = new IntersectionObserver((entries, observer) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    observer.disconnect();
                    loadScript('js/map.js');
                }
            }, { rootMargin: '900px 0px' });
            regionsObserver.observe(regions);
        } else {
            loadScript('js/map.js');
        }
    }

    // 2. Юр. тексты: грузим при первом открытии документа
    const legalQueue = [];
    let legalLoading = false;

    window.openLegal = function (type) {
        legalQueue.push(type);
        if (legalLoading) return;
        legalLoading = true;
        loadScript('js/legal.js', function () {
            // legal.js определил настоящий openLegal — отдаём ему вызовы
            while (legalQueue.length) {
                window.openLegal(legalQueue.shift());
            }
        });
    };

    // До загрузки legal.js модальное окно ещё не может быть открыто
    window.closeLegal = function () {};

    // 3. Форма заявки: подключаем, только если она есть в разметке.
    if (document.getElementById('contactForm')) {
        loadScript('js/form.js');
    }
})();
