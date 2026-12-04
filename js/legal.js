// Юридические документы и модальное окно (openLegal / closeLegal)

const legalContent = {
    privacy: {
        title: 'Политика в отношении обработки персональных данных',
        body: `
        <h3>1. Общие положения</h3>
        <p>Настоящая Политика определяет порядок обработки персональных данных и меры по обеспечению их безопасности на сайте <a href="https://optservisrnd.ru/">optservisrnd.ru</a>. Оператор — ООО «ОПТСЕРВИС» (ИНН 6154152808, КПП 615401001, юридический адрес: г. Ростов-на-Дону, ул. Таганрогская, 181). Политика разработана в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных».</p>
        <h3>2. Состав обрабатываемых данных</h3>
        <ul>
            <li>фамилия, имя, отчество;</li>
            <li>номер телефона;</li>
            <li>адрес электронной почты;</li>
            <li>содержание сообщения (обращения);</li>
            <li>обезличенные данные о посещении сайта: cookie, IP-адрес, сведения о браузере и устройстве;</li>
            <li>обезличенная статистика систем веб-аналитики (Яндекс.Метрика): просмотры страниц, источник перехода, тип устройства.</li>
        </ul>
        <h3>3. Цели обработки</h3>
        <ul>
            <li>обработка обращений и заявок, обратная связь;</li>
            <li>заключение и исполнение договоров;</li>
            <li>информирование об услугах и предложениях;</li>
            <li>обеспечение корректной работы сайта и анализ статистики.</li>
        </ul>
        <h3>4. Правовые основания</h3>
        <p>Обработка осуществляется на основании согласия субъекта, в целях исполнения договора, стороной которого является субъект, а также в случаях, предусмотренных законодательством РФ.</p>
        <h3>5. Порядок и сроки обработки</h3>
        <p>Обработка ведётся с использованием средств автоматизации и без них. Данные хранятся не дольше, чем этого требуют цели обработки, либо до отзыва согласия, если иное не предусмотрено законом.</p>
        <h3>6. Передача третьим лицам</h3>
        <p>Персональные данные не передаются третьим лицам без согласия субъекта, за исключением случаев, предусмотренных законом, а также привлечённых подрядчиков (хостинг, почтовый сервис), действующих на условиях конфиденциальности.</p>
        <h3>7. Права субъекта</h3>
        <p>Субъект вправе получить информацию об обработке своих данных, запросить доступ к ним, их уточнение, блокирование или уничтожение, отказаться от аналитических cookie, а также отозвать согласие на обработку.</p>
        <h3>8. Отзыв согласия</h3>
        <p>Согласие отзывается направлением заявления на адрес электронной почты <a href="mailto:3100347@mail.ru">3100347@mail.ru</a>.</p>
        <h3>9. Меры безопасности</h3>
        <p>Оператор применяет организационные и технические меры защиты данных от неправомерного доступа, уничтожения, изменения и распространения.</p>
        <h3>10. Изменения Политики</h3>
        <p>Оператор вправе изменять Политику. Новая редакция вступает в силу с момента её размещения на сайте.</p>
        <div class="legal-modal-meta">ООО «ОПТСЕРВИС» · Редакция от 03.12.2026</div>
        `
    },
    order: {
        title: 'Приказ об утверждении документов по обработке персональных данных',
        body: `
        <h3>Об утверждении документов</h3>
        <p>В соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных»:</p>
        <ul>
            <li>утвердить Политику в отношении обработки персональных данных пользователей сайта;</li>
            <li>утвердить Политику использования файлов cookie;</li>
            <li>утвердить форму Согласия на обработку персональных данных при направлении заявки;</li>
            <li>назначить ответственного за организацию обработки персональных данных;</li>
            <li>контроль за исполнением приказа оставляю за собой.</li>
        </ul>
        <div class="legal-modal-meta">Генеральный директор ООО «ОПТСЕРВИС» · 03.12.2026</div>
        `
    },
    cookie: {
        title: 'Политика использования файлов cookie',
        body: `
        <h3>Что такое cookie</h3>
        <p>Cookie — небольшие текстовые файлы, которые сайт сохраняет в браузере пользователя для запоминания действий и настроек.</p>
        <h3>Какие cookie мы используем</h3>
        <ul>
            <li><strong>Необходимые</strong> — обеспечивают корректную работу сайта;</li>
            <li><strong>Функциональные</strong> — запоминают настройки, включая согласие на cookie;</li>
            <li><strong>Аналитические</strong> — обезличенная статистика посещений.</li>
        </ul>
        <h3>Аналитика</h3>
        <p>Для оценки посещаемости и улучшения сайта может использоваться Яндекс.Метрика. Сервис собирает обезличенные данные (просмотры страниц, источник перехода, тип устройства, город) и не позволяет идентифицировать конкретного пользователя. Аналитика не используется для рекламы и не передаёт данные, позволяющие связать их с вами лично.</p>
        <h3>Сторонние сервисы</h3>
        <p>На сайте может использоваться встроенная карта Яндекс.Карт, которая устанавливает собственные cookie в соответствии со своей политикой конфиденциальности.</p>
        <h3>Как отключить</h3>
        <ul>
            <li>аналитические cookie можно отключить в настройках браузера или блокировщиком — сайт и отправка заявок продолжат работать;</li>
            <li>необходимые cookie отключить нельзя: без них сайт и форма работают некорректно;</li>
            <li>отозвать согласие на обработку данных можно письмом на <a href="mailto:3100347@mail.ru">3100347@mail.ru</a>.</li>
        </ul>
        <div class="legal-modal-meta">ООО «ОПТСЕРВИС» · Редакция от 03.12.2026</div>
        `
    },
    requisites: {
        title: 'Реквизиты ООО «ОПТСЕРВИС»',
        body: `
        <div class="requisites-actions">
            <button type="button" class="requisites-copy" onclick="copyRequisites(this)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                <span>Скопировать реквизиты</span>
            </button>
        </div>
        <div class="requisites-table">
            <div class="req-row"><span>Наименование организации</span><strong>ООО «ОПТСЕРВИС»</strong></div>
            <div class="req-row"><span>ИНН</span><strong>6154152808</strong></div>
            <div class="req-row"><span>КПП</span><strong>615401001</strong></div>
            <div class="req-row"><span>Расчётный счёт</span><strong>40702 810 7 0100 0055810</strong></div>
            <div class="req-row"><span>Банк</span><strong>Южный филиал ПАО «Банк ПСБ», г. Волгоград</strong></div>
            <div class="req-row"><span>БИК</span><strong>041806715</strong></div>
            <div class="req-row"><span>Корреспондентский счёт</span><strong>30101 810 1 0000 0000715</strong></div>
            <div class="req-row"><span>Юридический адрес</span><strong>г. Ростов-на-Дону, ул. Таганрогская, 181</strong></div>
            <div class="req-row"><span>Телефон</span><strong><a href="tel:+78633075100">+7 (863) 307-51-00</a></strong></div>
            <div class="req-row"><span>E-mail</span><strong><a href="mailto:3100347@mail.ru">3100347@mail.ru</a></strong></div>
            <div class="req-row"><span>Сайт</span><strong><a href="https://optservisrnd.ru/">optservisrnd.ru</a></strong></div>
        </div>
        <div class="legal-modal-meta">Дополнительный офис: г. Таганрог, ул. Пархоменко, 22</div>
        `
    },
    consent: {
        title: 'Согласие на обработку персональных данных',
        body: `
        <h3>Согласие пользователя</h3>
        <p>Отправляя форму заявки на сайте ООО «ОПТСЕРВИС», пользователь свободно, своей волей и в своём интересе даёт согласие на обработку персональных данных:</p>
        <ul>
            <li><strong>ФИО</strong> — для идентификации;</li>
            <li><strong>Телефон</strong> — для связи;</li>
            <li><strong>E-mail</strong> — для корреспонденции;</li>
            <li><strong>Текст сообщения</strong> — для обработки обращения.</li>
        </ul>
        <h3>Действия с данными</h3>
        <p>Сбор, запись, систематизация, хранение, уточнение, использование, передача (предоставление, доступ) в целях обработки обращения и заключения договора, блокирование, удаление и уничтожение.</p>
        <h3>Условия обработки</h3>
        <p>Обработка осуществляется на принципах законности, справедливости, целесообразности и прозрачности. Данные не передаются третьим лицам без согласия пользователя, за исключением случаев, предусмотренных законом.</p>
        <h3>Срок действия и отзыв согласия</h3>
        <p>Согласие действует до достижения целей обработки или до его отзыва. Отзыв осуществляется направлением заявления на адрес <a href="mailto:3100347@mail.ru">3100347@mail.ru</a>.</p>
        <div class="legal-modal-meta">ООО «ОПТСЕРВИС» · Редакция от 03.12.2026</div>
        `
    }
};

// Реквизиты для кнопки «Скопировать»
const REQUISITES_TEXT = [
    'ООО «ОПТСЕРВИС»',
    'ИНН: 6154152808',
    'КПП: 615401001',
    'Расчётный счёт: 40702 810 7 0100 0055810',
    'Банк: Южный филиал ПАО «Банк ПСБ», г. Волгоград',
    'БИК: 041806715',
    'Корреспондентский счёт: 30101 810 1 0000 0000715',
    'Юридический адрес: г. Ростов-на-Дону, ул. Таганрогская, 181',
    'Телефон: +7 (863) 307-51-00',
    'E-mail: 3100347@mail.ru',
    'Сайт: https://optservisrnd.ru/'
].join('\n');

function copyRequisites(btn) {
    const showDone = () => {
        if (!btn) return;
        const label = btn.querySelector('span') || btn;
        const original = label.textContent;
        btn.classList.add('is-copied');
        label.textContent = 'Реквизиты скопированы';
        setTimeout(() => {
            btn.classList.remove('is-copied');
            label.textContent = original;
        }, 2200);
    };

    const fallbackCopy = () => {
        const ta = document.createElement('textarea');
        ta.value = REQUISITES_TEXT;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showDone(); } catch (e) { /* игнорируем */ }
        document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(REQUISITES_TEXT).then(showDone).catch(fallbackCopy);
    } else {
        fallbackCopy();
    }
}

let _lastFocused = null;
const legalModalEl = document.getElementById('legalModal');
const legalModalBox = legalModalEl ? legalModalEl.querySelector('.legal-modal-box') : null;

function openLegal(type) {
    if (!legalModalEl) return;
    const body = document.getElementById('legalModalBody');
    const content = legalContent[type];
    if (!content) return;
    body.innerHTML = '<h2 id="legalModalTitle">' + content.title + '</h2>' + content.body;
    // Сбрасываем прокрутку, чтобы документ открывался с начала
    body.scrollTop = 0;
    // Реквизиты — в развёрнутом окне (удобно для скриншота)
    if (legalModalBox) {
        legalModalBox.classList.toggle('legal-modal-box--requisites', type === 'requisites');
    }
    _lastFocused = document.activeElement;
    legalModalEl.classList.add('open');
    legalModalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
        const closeBtn = document.querySelector('.legal-modal-close');
        if (closeBtn) closeBtn.focus();
    }, 50);
}

function closeLegal() {
    // Закрываем только открытое окно: иначе Escape уносит к старой ссылке
    if (!legalModalEl || !legalModalEl.classList.contains('open')) return;
    legalModalEl.classList.remove('open');
    if (legalModalBox) legalModalBox.classList.remove('legal-modal-box--requisites');
    legalModalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    const focusTarget = _lastFocused;
    _lastFocused = null;
    if (focusTarget && typeof focusTarget.focus === 'function') {
        // preventScroll: без прокрутки к ссылке
        try {
            focusTarget.focus({ preventScroll: true });
        } catch (e) {
            focusTarget.focus();
        }
    }
}

// Клик по фону закрывает окно
if (legalModalEl) {
    legalModalEl.addEventListener('click', (e) => {
        if (e.target === legalModalEl) closeLegal();
    });

    // Удержание фокуса внутри окна по Tab
    legalModalEl.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;
        const f = legalModalEl.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
}

// Escape закрывает окно
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLegal();
});
