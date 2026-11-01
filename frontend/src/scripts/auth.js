import {loadHtml} from "./app";
import {setLanguage, updateUi} from "./i18n";
import {initFooter} from "./components/footer";
import {login} from "./siteConfig";
import {
    validateRegisterStep1Inputs,
    validateRegisterStep2Inputs,
    validateUserLoginInputs
} from "./helpers/validationInputs";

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
            await initFooter();
        } catch (err) {
            console.error('Error loading authorization HTML:', err);
        }
    }

    window.addEventListener('hashchange', handleAuthRouting);
    await handleAuthRouting();

    document.addEventListener('click', async (e) => {
        const targetId = e.target && e.target.id;

        if (targetId === 'toLoginLink') {
            window.location.hash = '#login';
        }
        if (targetId === 'registerLink') {
            e.preventDefault();
            window.location.hash = '#register';
        }
        if (targetId === 'registerStepContinue') {
            window.location.hash = '#register-step2';
        }
        if (targetId === 'skipStep') {
            e.preventDefault();
            window.location.href = '../../index.html';
        }
    });

    document.addEventListener('submit', async (e) => {
        const target = e.target && e.target.id;

        if (target === 'login-form') {
            e.preventDefault();
            loginUser();
        }
        if (target === 'registerStep1Form') {
            e.preventDefault();
            registerStep1();
        }
        if (target === 'registerStep2Form') {
            e.preventDefault();
            registerStep2();
        }
    });

    function loginUser() {
        const user = validateUserLoginInputs();
        if (!user.isValid) return;

        localStorage.setItem('user', user.email);
        login(user.email);
        window.location.href = '../../index.html';
    }

    function registerStep1() {
        const user = validateRegisterStep1Inputs();
        if (!user.isValid) return;

        localStorage.setItem('user', user.email);
        login(user.email);
        window.location.hash = '#register-step2';
    }
}

function registerStep2() {
    const userProfile = validateRegisterStep2Inputs();
    // if (!userProfile) return;

    // createUserProfile(userProfile);
    // saveUserDataInUserProfile();
    window.location.href = '../../index.html';
}