import {setLanguage} from "../i18n";

export function initLangDropdown() {
    const dropdown = document.getElementById('langDropdown');
    if (!dropdown) return;

    const dropBtn = document.getElementById('langDropBtn');
    const menu = document.getElementById('langMenu');
    const currentText = document.getElementById('currentLangText');

    const savedLang = localStorage.getItem('nutrix_lang') || 'ru';
    setLanguage(savedLang);
    updateSelectedUI(savedLang);

    dropBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('show');
    });

    document.addEventListener('click', () => {
        menu.classList.remove('show');
    });

    menu.addEventListener('click', (e) => {
        const item = e.target.closest('.lang-menu-item');
        if (!item) return;

        const selectedLang = item.getAttribute('data-lang');
        if (selectedLang) {
            setLanguage(selectedLang);
            localStorage.setItem('nutrix_lang', selectedLang);
            updateSelectedUI(selectedLang);
            menu.classList.remove('show');
        }
    });

    function updateSelectedUI(lang) {
        const items = menu.querySelectorAll('.lang-menu-item');
        items.forEach(item => {
            if (item.getAttribute('data-lang') === lang) {
                item.classList.add('selected');
                currentText.textContent = item.textContent;
            } else {
                item.classList.remove('selected');
            }
        });
    }
}