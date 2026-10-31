import {GeneralError} from "../errors/GeneralErrors.js";
import {authState} from "./siteConfig.js";
import {setLanguage, updateUi} from "./i18n.js";
import {initLangDropdown} from "./components/lang-dropdown.js";
import {initAccordion} from "./main";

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
    const cabinetLink = document.getElementById('cabinetLink');
    const authBtn = document.getElementById('authBtn');

    if (cabinetLink && authBtn && authState.isAuthenticated) {
        cabinetLink.style.display = 'inline-block';
        authBtn.textContent = __('headerAuthBtn');
    }
}

async function handleRouting() {
    const mainContainer = document.getElementById('target-content');

    if (!mainContainer) return;

    const hash = window.location.hash || '#main';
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
        case '#recepies':
            filePath = './src/recepies/.html';
            break;
        case '#profile':
            filePath = './src/profile/.html';
            break;
        default:
            filePath = './src/pages/main.html';
            initCallback = () => {
                initAccordion();
            }
    }
    try {
        mainContainer.innerHTML = await loadHtml(filePath);
        updateHeaderUI();
        updateUi();
        if (initCallback)
            initCallback();

        window.scrollTo(0, 0);
    } catch (err) {
        console.error("Ошибка при роутинге",err);
    }

}

document.addEventListener('DOMContentLoaded', async () => {
    const saveLang = localStorage.getItem('appLang') || 'ru';
    setLanguage(saveLang);
    initLangDropdown();
    updateHeaderUI();

    await handleRouting();

    window.addEventListener('hashchange', handleRouting);

    const authBtn = document.getElementById('authBtn');
    if (authBtn) {
        authBtn.addEventListener('click', () => {
            window.location.href = './src/pages/auth.html';
        });
    }
});