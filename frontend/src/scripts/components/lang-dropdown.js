import { setLanguage } from '../i18n.js';

export function initLangDropdown() {
    const dropdown = document.getElementById('langDropdown');
    if (!dropdown) return;

    const dropBtn = document.getElementById('langDropBtn');
    const menu = document.getElementById('langMenu');
    const currentText = document.getElementById('currentLangText');
    const items = menu.querySelectorAll('.lang-menu-item');

    const savedLang = localStorage.getItem('nutrix_lang') || 'ru';
    updateSelectedUI(savedLang);

    dropBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('show');
    });

    // Закрытие меню при клике вне его
    document.addEventListener('click', () => {
        menu.classList.remove('show');
    });

    items.forEach(item => {
        item.addEventListener('click', (e) => {
            const selectedLang = e.target.getAttribute('data-lang');

            setLanguage(selectedLang);
            localStorage.setItem('nutrix_lang', selectedLang);
            updateSelectedUI(selectedLang);

            menu.classList.remove('show');
        });
    });

    function updateSelectedUI(lang) {
        items.forEach(item => {
            if (item.getAttribute('data-lang') === lang) {
                item.classList.add('selected');
                currentText.textContent = item.textContent; // Меняем текст на кнопке
            } else {
                item.classList.remove('selected');
            }
        });
    }
}