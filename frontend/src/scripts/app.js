import {GeneralError} from "../errors/GeneralErrors.js";
import {authState, logout} from "./siteConfig.js";
import {__, setLanguage, updateUi} from "./i18n.js";
import {initAccordion} from "./main";
import {initFooter} from "./components/footer";

export async function loadHtml(filepath) {
    try {
        const response = await fetch(filepath);
        if (!response.ok) {
            throw new Error(`${GeneralError.FailedToLoad}:${filepath}`);
        }
        return await response.text();

    } catch (err) {
        console.error(err);
        try {
            const errorResponse = await fetch('../components/error.html');
            const errorHtml = await errorResponse.text();

            const tempDiv = document.createElement("div");
            tempDiv.innerHTML = errorHtml;

            if (err instanceof GeneralError) {
                const messageElement = tempDiv.querySelector('#errorMessage');
                if (messageElement) {
                    messageElement.textContent = __(err.code, err.param);
                }
            }
            return tempDiv.innerHTML;
        } catch (fetchError) {
            return `<div style="text-align: center; color: #888; padding: 2rem;">
                        <h2>${__('errorTitle')}</h2>
                    </div>`;
        }
    }
}

function updateHeaderUI() {
    const profileLink = document.getElementById('profileLink');
    const authBtn = document.getElementById('authBtn');

    const isAuth = authState.isAuthenticated;

    if (authBtn)
        authBtn.textContent = isAuth ? __('headerLogoutBtn') : __('headerAuthBtn');

    if (profileLink)
        profileLink.style.display = isAuth ? 'inline-block' : 'none';
}

async function handleRouting() {
    const mainContainer = document.getElementById('target-content');
    if (!mainContainer) return;

    if (!window.location.hash) {
        window.location.hash = '#main';
        return;
    }

    const hash = window.location.hash;
    let filePath = '';
    let initCallback = null;

    switch (hash) {
        case '#main':
        case '#calculator':
            filePath = './src/pages/main.html';
            initCallback = () => {
                initAccordion();
            }
            break;
        case '#about':
            filePath = './src/pages/about.html';
            break;
        case '#recipes':
            filePath = './src/pages/recipes.html';
            break;
        case '#profile':
            filePath = './src/pages/profile.html';
            break;
        default:
            filePath = './src/pages/main.html';
            initCallback = () => {
                initAccordion();
            }

    }
    try {
        mainContainer.innerHTML = await loadHtml(filePath);
        updateUi();
        updateHeaderUI();
        if (initCallback)
            initCallback();

        window.scrollTo(0, 0);
    } catch (err) {
        console.error("Ошибка при роутинге", err);
    }

}

document.addEventListener('DOMContentLoaded', async () => {
    const saveLang = localStorage.getItem('appLang') || 'ru';
    setLanguage(saveLang);
    updateHeaderUI();
    updateUi();
    await initFooter();

    await handleRouting();
    window.addEventListener('hashchange', handleRouting);

    const authBtn = document.getElementById('authBtn');
    if (authBtn) {
        authBtn.addEventListener('click', () => {
            const isAuth = authState.isAuthenticated;
            if (isAuth) {
                logout();
                updateHeaderUI();
                window.location.hash = '#main';
            } else {
                window.location.href = './src/pages/auth.html';
            }
        });
    }
});