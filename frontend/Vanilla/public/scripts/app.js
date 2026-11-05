import {GeneralError} from "../errors/GeneralErrors.js";
import {authState, logout, updateHeaderUI} from "./siteConfig.js";
import {__, setLanguage, updateUi} from "./i18n.js";
import {initAccordion} from "./main.js";
import {initAuth} from "./auth.js";
import {initLangDropdown} from "./components/lang-dropdown.js";

export async function loadHtml(filepath) {
    try {
        const response = await fetch(filepath);
        if (!response.ok) {
            throw new Error(`Failed to load ${filepath}: ${response.status}`);
        }
        const htmlText = await response.text();

        if (htmlText.includes('<title>Nutrix') || htmlText.includes('id="target-content"')) {
            throw new Error(`Server returned index.html instead of component: ${filepath}`);
        }

        return htmlText;

    } catch (err) {
        console.error("Ошибка загрузки:", err);
        return `<div style="text-align: center; color: #C94B3D; padding: 2rem;">
                    <h3>Не удалось загрузить компонент</h3>
                    <p style="font-size: 12px; opacity: 0.8;">${filepath}</p>
                </div>`;
    }
}

async function handleRouting() {
    const mainContainer = document.getElementById('target-content');
    if (!mainContainer) return;

    let hash = window.location.hash;
    let filePath = '';
    let initCallback = null;

    const isAuthRoute = ['#auth', '#login', '#register', '#register-step2'].includes(hash);
    document.body.classList.toggle('auth-page', isAuthRoute);

    if (!hash) {
        hash = '#main';
        window.location.hash = '#main';
    }

    switch (hash) {
        case '#main':
        case '#calculator':
            filePath = '/pages/main.html';
            initCallback = () => {
                initAccordion();
            }
            break;
        case '#about':
            filePath = '/pages/about.html';
            break;
        case '#recipes':
            filePath = '/pages/recipes.html';
            break;
        case '#profile':
            filePath = '/pages/profile.html';
            break;
        case '#auth':
        case '#login':
        case '#register':
        case '#register-step2':
            filePath = '/pages/auth.html';
            initCallback = () => {
                initAuth();
            }
            break;
        default:
            filePath = '/pages/main.html';
            initCallback = () => {
                initAccordion();
            }

    }
    try {
        mainContainer.innerHTML = await loadHtml(filePath);
        if (initCallback) initCallback();
        updateUi();
        updateHeaderUI();

        window.scrollTo(0, 0);
    } catch (err) {
        console.error("Ошибка при роутинге", err);
    }

}

document.addEventListener('DOMContentLoaded', async () => {
    const saveLang = localStorage.getItem('appLang') || 'ru';

    initLangDropdown();
    await handleRouting();

    setLanguage(saveLang);
    updateUi();

    window.addEventListener('hashchange', () => {
        handleRouting();
        updateUi();
    });

    const authBtn = document.getElementById('authBtn');
    if (authBtn) {
        authBtn.addEventListener('click', () => {
            const isAuth = authState.isAuthenticated;
            if (isAuth) {
                logout();
                window.location.hash = '#main';
            } else {
                window.location.hash = '#auth';
            }
        });
    }
    updateHeaderUI();
});