import {loadHtml} from "./app";
import {setLanguage, updateUi} from "./i18n";

export async function initAuth() {
    const savedLang = localStorage.getItem('appLang') || 'ru';
    setLanguage(savedLang);

    const authMain = document.getElementById('auth-main');
    if (!authMain) return;

    const componentsPath = '../components/';

    async function handleAuthRouting() {
        const hash = document.location.hash || '#login';
        let filepath = '';

        switch (hash) {
            case '#login':
                filepath = componentsPath + 'login.html';
                break;
            case '#register':
                filepath = componentsPath + 'register-step1.html';
                break;
            case '#register-step2':
                filepath = componentsPath + 'register-step2.html';
                break;
            default:
                filepath = componentsPath + 'login.html';
                break;
        }
        try {
            authMain.innerHTML = await loadHtml(filepath);
            updateUi();
        } catch (err) {
            console.error('Error loading authorization HTML:', err);
        }
    }

    window.addEventListener('hashchange', handleAuthRouting);
    await handleAuthRouting();

    document.addEventListener('click', async (e) => {
        const targetId = e.target && e.target.id;

        if (e.target && e.target.id === 'toLoginLink') {
            window.location.hash = '#login';
        }
        if (targetId === 'registerLink') {
            e.preventDefault();
            window.location.hash = '#register';
        }
        if (e.target && e.target.id === 'registerStepContinue') {
            window.location.hash = '#register-step2';
        }
    });
}