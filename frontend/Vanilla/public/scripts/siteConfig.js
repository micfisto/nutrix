import {updateUi, __} from "./i18n.js";

const authStateData = {
    isAuthenticated: Boolean(localStorage.getItem('user')),
    userEmail: localStorage.getItem('user') || null
};

export const authState = new Proxy(authStateData, {
    set(target, property, value){
        target[property] = value;

        if(property === 'isAuthenticated' || property === 'userEmail')
            updateHeaderUI();

        return true;
    }
});


export function updateHeaderUI() {
    const profileLink = document.getElementById('profileLink');
    const authBtn = document.getElementById('authBtn');

    if (!profileLink && !authBtn) return;

    const isAuth = authState.isAuthenticated;

    if (authBtn)
        authBtn.textContent = isAuth ? __('headerLogoutBtn') : __('headerAuthBtn');

    if (profileLink)
        profileLink.style.display = isAuth ? 'inline-block' : 'none';
}

export function login(identifier){
    authState.isAuthenticated = true;
    authState.userEmail = identifier;
    localStorage.setItem('user', identifier);
}

export function logout() {
    authState.isAuthenticated = false;
    authState.userEmail = null;
    localStorage.removeItem('user');
}

const langStateData = {
    currentLanguage: localStorage.getItem('appLang') || 'ru'
};

export const langState = new Proxy(langStateData, {
    set(target, property, value) {
        target[property] = value;

        if(property === 'currentLanguage') {
            localStorage.setItem('appLang', value);
            updateUi();
        }

        return true;
    }
});