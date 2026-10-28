import {loadHtml} from "./app";
import {updateUi} from "./i18n";

export async function initAuth() {
    const authMain = document.getElementById('auth-main');
    if (!authMain) return;

    const componentsPath = '../components/';

    loadHtml(componentsPath + 'login.html').then((html) => {
        authMain.innerHTML = html;
        updateUi();
    });

    document.addEventListener('click', async (e) => {
        if (e.target && e.target.id === 'registerLink') {
            e.preventDefault();
            authMain.innerHTML = await loadHtml(componentsPath + 'register-step1.html');
            updateUi();
        }
        if (e.target && e.target.id === 'toLoginLink') {
            e.preventDefault();
            authMain.innerHTML = await loadHtml(componentsPath + 'login.html');
            updateUi();
        }
        if (e.target && e.target.id === 'registerStepContinue') {
            e.preventDefault();
            authMain.innerHTML = await loadHtml(componentsPath+ 'register-step2.html');
        }
    });

}