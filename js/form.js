// Форма заявки: валидация, отправка FormSubmit, маска телефона

const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const formErrorBanner = document.getElementById('formErrorBanner');

// Телефон: 10 цифр без кода страны (8 (952) 572-42-42 -> 952 572-42-42)
const PHONE_DIGITS = 10;

function phoneDigits(value) {
    let digits = String(value).replace(/\D/g, '');
    // Отбрасываем префикс 7/8 при 11 цифрах
    if (digits.length > PHONE_DIGITS && (digits[0] === '7' || digits[0] === '8')) {
        digits = digits.slice(1);
    }
    return digits.slice(0, PHONE_DIGITS);
}

function isValidPhone(value) {
    return phoneDigits(value).length === PHONE_DIGITS;
}

function formatPhone(digits) {
    if (!digits) return '';
    if (digits.length <= 3) return '(' + digits;
    if (digits.length <= 6) return '(' + digits.slice(0, 3) + ') ' + digits.slice(3);
    if (digits.length <= 8) return '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' + digits.slice(6);
    return '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' +
        digits.slice(6, 8) + '-' + digits.slice(8, PHONE_DIGITS);
}

function validateField(field, errorId, validator) {
    const errorEl = document.getElementById(errorId);
    const isValid = validator(field.value.trim());
    if (!isValid) {
        field.classList.add('error');
        errorEl.classList.add('show');
    } else {
        field.classList.remove('error');
        errorEl.classList.remove('show');
    }
    return isValid;
}

if (form && formSuccess && formErrorBanner) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        formErrorBanner.classList.remove('show');
        let valid = true;

        const nameField = document.getElementById('f-name');
        if (!validateField(nameField, 'err-name', v => v.length >= 2)) valid = false;

        const phoneField = document.getElementById('f-phone');
        if (!validateField(phoneField, 'err-phone', isValidPhone)) valid = false;

        const emailField = document.getElementById('f-email');
        const emailVal = emailField.value.trim();
        if (emailVal && !validateField(emailField, 'err-email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))) valid = false;

        const consentBox = document.getElementById('f-consent');
        const consentLabel = consentBox.closest('.consent-label');
        const consentErr = document.getElementById('err-consent');
        if (!consentBox.checked) {
            consentLabel.classList.add('consent-error');
            consentErr.classList.add('show');
            valid = false;
        } else {
            consentLabel.classList.remove('consent-error');
            consentErr.classList.remove('show');
        }

        if (valid) {
            const btn = form.querySelector('.form-btn');
            const originalText = btn.textContent;
            btn.textContent = 'Отправляем...';
            btn.disabled = true;

            const formData = new FormData(form);
            formData.append('_subject', 'Новая заявка с сайта ОПТСЕРВИС');
            formData.append('_template', 'table');

            try {
                const response = await fetch('https://formsubmit.co/3100347@mail.ru', {
                    method: 'POST',
                    headers: { 'Accept': 'application/json' },
                    body: formData
                });
                if (response.ok) {
                    formSuccess.classList.add('show');
                    form.style.display = 'none';
                    setTimeout(() => {
                        formSuccess.classList.remove('show');
                        form.style.display = '';
                        form.reset();
                    }, 5000);
                } else {
                    throw new Error('Submit failed');
                }
            } catch (err) {
                formErrorBanner.textContent = 'Не удалось отправить заявку. Позвоните нам: +7 (863) 307-51-00';
                formErrorBanner.classList.add('show');
            }
            btn.textContent = originalText;
            btn.disabled = false;
        }
    });

    // Сброс ошибки согласия
    document.getElementById('f-consent').addEventListener('change', function () {
        const label = this.closest('.consent-label');
        const err = document.getElementById('err-consent');
        if (this.checked) {
            label.classList.remove('consent-error');
            err.classList.remove('show');
        }
    });

    // Валидация при потере фокуса
    ['f-name', 'f-phone', 'f-email'].forEach(id => {
        const field = document.getElementById(id);
        field.addEventListener('blur', () => {
            if (id === 'f-name') {
                if (field.value.trim() && field.value.trim().length < 2) {
                    field.classList.add('error');
                    document.getElementById('err-name').classList.add('show');
                } else {
                    field.classList.remove('error');
                    document.getElementById('err-name').classList.remove('show');
                }
            }
            if (id === 'f-phone') {
                if (field.value.trim() && !isValidPhone(field.value)) {
                    field.classList.add('error');
                    document.getElementById('err-phone').classList.add('show');
                } else if (field.value.trim()) {
                    field.classList.remove('error');
                    document.getElementById('err-phone').classList.remove('show');
                }
            }
            if (id === 'f-email') {
                const val = field.value.trim();
                if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                    field.classList.add('error');
                    document.getElementById('err-email').classList.add('show');
                } else {
                    field.classList.remove('error');
                    document.getElementById('err-email').classList.remove('show');
                }
            }
        });
    });
}

// Маска телефона: (XXX) XXX-XX-XX — ровно 10 цифр, без 7/8
const phoneInput = document.getElementById('f-phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        e.target.value = formatPhone(phoneDigits(e.target.value));
    });
}
