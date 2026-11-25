import {api} from '../services/api.js';

class NutrixAnalytics {
    constructor() {
        this.eventQueue = [];
        this.flushTimer = null;
        this.initCookies();
        this.initSessionStorage();
        this.initLocalStorage();
        this.attachEventListeners();
        this.trackEvent('session_start', {
            utm_source: this.getCookie('nutrix_utm_source'),
        });
        this.debugLog();
    }

    // --- ХЕЛПЕРЫ ДЛЯ РАБОТЫ С COOKIES ---
    setCookie(name, value, days) {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/; SameSite=Lax";
    }

    getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
        }
        return null;
    }

    deleteCookie(name) {
        document.cookie = name + '=; Max-Age=-99999999; path=/;';
    }

    // --- 1. МАРКЕТИНГ И АВТОРИЗАЦИЯ (COOKIES) ---
    initCookies() {
        // 1.1 Отслеживание рекламной кампании utm_source из URL (срок действия 7 дней)
        const urlParams = new URLSearchParams(window.location.search);
        const utmSource = urlParams.get('utm_source');
        if (utmSource) {
            this.setCookie('nutrix_utm_source', utmSource, 7);
        }

        // 1.2 Флаг согласия с политикой конфиденциальности (Cookie Consent)
        const consent = this.getCookie('nutrix_cookie_consent');
        if (!consent) {
            console.log('Nutrix Analytics: Баннер куки ожидает согласия пользователя.');
        }
    }

    acceptCookies() {
        // Сохраняем согласие на 30 дней
        this.setCookie('nutrix_cookie_consent', 'true', 30);
    }

    // --- 2. СЕССИОННЫЕ МЕТРИКИ СТРАНИЦЫ (SESSIONSTORAGE) ---
    initSessionStorage() {
        // 2.1 Время начала текущей сессии (timestamp первой загрузки в этой вкладке)
        if (!sessionStorage.getItem('nutrix_session_start')) {
            sessionStorage.setItem('nutrix_session_start', Date.now().toString());
        }

        // 2.2 Количество просмотров/обновлений страниц за текущую сессию
        let pageViews = parseInt(sessionStorage.getItem('nutrix_page_views') || '0', 10);
        pageViews += 1;
        sessionStorage.setItem('nutrix_page_views', pageViews.toString());

        // 2.3 Общее количество кликов по элементам страницы за сессию
        if (!sessionStorage.getItem('nutrix_session_clicks')) {
            sessionStorage.setItem('nutrix_session_clicks', '0');
        }

        // 2.4 Специфика Nutrix: количество выполнении расчетов калорий в калькуляторе за сессию
        if (!sessionStorage.getItem('nutrix_calc_submissions')) {
            sessionStorage.setItem('nutrix_calc_submissions', '0');
        }

        // 2.5 История посещенных страниц/маршрутов за сессию
        let visitedPages = JSON.parse(sessionStorage.getItem('nutrix_visited_pages') || '[]');
        const currentRoute = window.location.hash || window.location.pathname || 'main';
        if (!visitedPages.includes(currentRoute)) {
            visitedPages.push(currentRoute);
            sessionStorage.setItem('nutrix_visited_pages', JSON.stringify(visitedPages));
        }

        // 2.6 Уникальный ID сессии (для привязки событий на бэкенде)
        if (!sessionStorage.getItem('nutrix_session_id')) {
            sessionStorage.setItem('nutrix_session_id', `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);
        }
    }

    getSessionId() {
        return sessionStorage.getItem('nutrix_session_id') || null;
    }

    // Отправка события на бэкенд (батчинг: события копятся и улетают пачкой)
    trackEvent(type, data = {}) {
        this.eventQueue.push({
            type,
            data,
            sessionId: this.getSessionId(),
            occurredAt: new Date().toISOString(),
        });

        if (!this.flushTimer) {
            this.flushTimer = setTimeout(() => this.flushEvents(), 2000);
        }
    }

    async flushEvents() {
        if (this.flushTimer) {
            clearTimeout(this.flushTimer);
            this.flushTimer = null;
        }
        if (this.eventQueue.length === 0) return;

        const events = this.eventQueue.splice(0, this.eventQueue.length);
        try {
            await api.post('/analytics/events', {events});
        } catch (err) {
            // Аналитика не должна ломать приложение — ошибки глотаем
            console.warn('Nutrix Analytics: не удалось отправить события', err?.code || err);
        }
    }

    trackClick() {
        let clicks = parseInt(sessionStorage.getItem('nutrix_session_clicks') || '0', 10);
        clicks += 1;
        sessionStorage.setItem('nutrix_session_clicks', clicks.toString());
    }

    // Метод для вызова при успешном расчете калорий в CaloriesCalculator.jsx
    trackCalculation() {
        let calcs = parseInt(sessionStorage.getItem('nutrix_calc_submissions') || '0', 10);
        calcs += 1;
        sessionStorage.setItem('nutrix_calc_submissions', calcs.toString());
        this.trackEvent('calculation', {count: calcs});
        console.log('Nutrix Analytics: Расчет КБЖУ выполнен. Всего за сессию:', calcs);
    }

    // --- 3. ПРОФИЛЬ И ДОЛГОСРОЧНЫЙ ОПЫТ (LOCALSTORAGE) ---
    initLocalStorage() {
        // 3.1 Дата и время самого первого визита на сайт за всю историю
        if (!localStorage.getItem('nutrix_first_visit')) {
            localStorage.setItem('nutrix_first_visit', new Date().toISOString());
        }

        // 3.2 Язык интерфейса (вместо темы), выбранный пользователем ('ru', 'en' и т.д.)
        if (!localStorage.getItem('nutrix_app_lang')) {
            localStorage.setItem('nutrix_app_lang', 'ru');
        }

        // 3.3 История просмотров товаров/карточек: массив из ID последних трех товаров
        if (!localStorage.getItem('nutrix_viewed_history')) {
            localStorage.setItem('nutrix_viewed_history', JSON.stringify([]));
        }
    }

    setLanguagePreference(lang) {
        localStorage.setItem('nutrix_app_lang', lang);
    }

    getLanguagePreference() {
        return localStorage.getItem('nutrix_app_lang') || 'ru';
    }

    addProductToHistory(productId) {
        let history = JSON.parse(localStorage.getItem('nutrix_viewed_history') || '[]');
        // Исключаем дубликаты
        history = history.filter(id => id !== productId);
        // Добавляем в начало
        history.unshift(productId);
        // Ограничиваем до 3 последних товаров
        if (history.length > 3) {
            history = history.slice(0, 3);
        }
        localStorage.setItem('nutrix_viewed_history', JSON.stringify(history));
        this.trackEvent('product_view', {productId});
        console.log('Nutrix Analytics: История просмотренных товаров обновлена:', history);
    }

    // --- АВТОМАТИЧЕСКИЙ СБОР СОБЫТИЙ ---
    attachEventListeners() {
        // Сбрасываем накопленные события при закрытии/перезагрузке страницы
        window.addEventListener('pagehide', () => this.flushEvents());
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') this.flushEvents();
        });

        document.addEventListener('click', (e) => {
            this.trackClick();

            // Перехват кликов по карточкам товаров (если применимо в магазине)
            const productCard = e.target.closest('[data-product-id]');
            if (productCard) {
                const prodId = productCard.getAttribute('data-product-id');
                this.addProductToHistory(prodId);
            }
        });
    }

    // --- СВОДКА ДАННЫХ ДЛЯ ДЕБАГА ---
    getAnalyticsState() {
        return {
            cookies: {
                utm_source: this.getCookie('nutrix_utm_source'),
                cookie_consent: this.getCookie('nutrix_cookie_consent')
            },
            sessionStorage: {
                sessionStart: new Date(parseInt(sessionStorage.getItem('nutrix_session_start') || Date.now(), 10)).toLocaleTimeString(),
                pageViews: sessionStorage.getItem('nutrix_page_views'),
                sessionClicks: sessionStorage.getItem('nutrix_session_clicks'),
                calcSubmissions: sessionStorage.getItem('nutrix_calc_submissions'),
                visitedPages: JSON.parse(sessionStorage.getItem('nutrix_visited_pages') || '[]')
            },
            localStorage: {
                firstVisit: localStorage.getItem('nutrix_first_visit'),
                appLang: localStorage.getItem('nutrix_app_lang'),
                viewedHistory: JSON.parse(localStorage.getItem('nutrix_viewed_history') || '[]')
            }
        };
    }

    debugLog() {
        console.info('=== NUTRIX ANALYTICS STATE ===', this.getAnalyticsState());
    }
}

// Инициализация при загрузке DOM
let nutrixAnalytics;
document.addEventListener('DOMContentLoaded', () => {
    nutrixAnalytics = new NutrixAnalytics();
    window.nutrixAnalytics = nutrixAnalytics;
});