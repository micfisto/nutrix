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

    initCookies() {
        const urlParams = new URLSearchParams(window.location.search);
        const utmSource = urlParams.get('utm_source');
        if (utmSource) {
            this.setCookie('nutrix_utm_source', utmSource, 7);
        }

        const consent = this.getCookie('nutrix_cookie_consent');
        if (!consent) {
            console.log('Nutrix Analytics: Баннер куки ожидает согласия пользователя.');
        }
    }

    acceptCookies() {
        this.setCookie('nutrix_cookie_consent', 'true', 30);
    }

    initSessionStorage() {
        if (!sessionStorage.getItem('nutrix_session_start')) {
            sessionStorage.setItem('nutrix_session_start', Date.now().toString());
        }

        let pageViews = parseInt(sessionStorage.getItem('nutrix_page_views') || '0', 10);
        pageViews += 1;
        sessionStorage.setItem('nutrix_page_views', pageViews.toString());

        if (!sessionStorage.getItem('nutrix_session_clicks')) {
            sessionStorage.setItem('nutrix_session_clicks', '0');
        }

        if (!sessionStorage.getItem('nutrix_calc_submissions')) {
            sessionStorage.setItem('nutrix_calc_submissions', '0');
        }

        if (!sessionStorage.getItem('nutrix_session_id')) {
            sessionStorage.setItem('nutrix_session_id', `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);
        }
    }

    getSessionId() {
        return sessionStorage.getItem('nutrix_session_id') || null;
    }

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
            console.warn('Nutrix Analytics: не удалось отправить события', err?.code || err);
        }
    }

    trackClick() {
        let clicks = parseInt(sessionStorage.getItem('nutrix_session_clicks') || '0', 10);
        clicks += 1;
        sessionStorage.setItem('nutrix_session_clicks', clicks.toString());
    }

    trackCalculation() {
        let calcs = parseInt(sessionStorage.getItem('nutrix_calc_submissions') || '0', 10);
        calcs += 1;
        sessionStorage.setItem('nutrix_calc_submissions', calcs.toString());
        this.trackEvent('calculation', {count: calcs});
        console.log('Nutrix Analytics: Расчет КБЖУ выполнен. Всего за сессию:', calcs);
    }

    initLocalStorage() {
        if (!localStorage.getItem('nutrix_first_visit')) {
            localStorage.setItem('nutrix_first_visit', new Date().toISOString());
        }

        if (!localStorage.getItem('nutrix_app_lang')) {
            localStorage.setItem('nutrix_app_lang', 'ru');
        }
    }

    setLanguagePreference(lang) {
        localStorage.setItem('nutrix_app_lang', lang);
    }

    getLanguagePreference() {
        return localStorage.getItem('nutrix_app_lang') || 'ru';
    }

    trackPageView(route) {
        let visitedPages = JSON.parse(sessionStorage.getItem('nutrix_visited_pages') || '[]');
        if (!visitedPages.includes(route)) {
            visitedPages.push(route);
            sessionStorage.setItem('nutrix_visited_pages', JSON.stringify(visitedPages));
        }
        this.trackEvent('page_view', {route});
    }

    attachEventListeners() {
        window.addEventListener('pagehide', () => this.flushEvents());
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') this.flushEvents();
        });

        document.addEventListener('click', () => {
            this.trackClick();
        });
    }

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
                appLang: localStorage.getItem('nutrix_app_lang')
            }
        };
    }

    debugLog() {
        console.info('=== NUTRIX ANALYTICS STATE ===', this.getAnalyticsState());
    }
}

let nutrixAnalytics;
document.addEventListener('DOMContentLoaded', () => {
    nutrixAnalytics = new NutrixAnalytics();
    window.nutrixAnalytics = nutrixAnalytics;
});