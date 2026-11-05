document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    // Логика открытия/закрытия бургера
    if (burgerBtn && mobileMenu) {
        burgerBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
        });

        // Закрываем меню при клике на любой пункт
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
            });
        });
    }

    // Пример синхронизации иконки мобильного входа/выхода с десктопной кнопкой
    const authBtn = document.getElementById('authBtn');
    const mobileAuthLink = document.getElementById('mobileAuthLink');
    const mobileAuthIcon = document.getElementById('mobileAuthIcon');
    const mobileProfileLink = document.getElementById('mobileProfileLink');
    const profileLink = document.getElementById('profileLink');

    if (authBtn && mobileAuthIcon) {
        // Проверяем, авторизован ли пользователь (например, по тексту кнопки или наличию токена)
        const isAuthorized = authBtn.textContent.trim().toLowerCase() === 'выйти'; // или твоя логика

        if (isAuthorized) {
            mobileAuthIcon.src = '../assets/icons/logout.svg';
            mobileAuthIcon.alt = 'Выйти';
            if (mobileProfileLink) mobileProfileLink.style.display = 'flex';
        } else {
            mobileAuthIcon.src = '../assets/icons/login.svg';
            mobileAuthIcon.alt = 'Войти';
            if (mobileProfileLink) mobileProfileLink.style.display = 'none';
        }
    }
});