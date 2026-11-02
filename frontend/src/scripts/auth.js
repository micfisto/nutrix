import {loadHtml} from "./app";
import {setLanguage} from "./i18n";
import {initFooter} from "./components/footer";
import {login} from "./siteConfig";
import {
    validateRegisterStep1Inputs,
    validateRegisterStep2Inputs,
    validateUserLoginInputs
} from "./helpers/validationInputs";
import {ALLERGENS} from "../constants/Allergens";

export async function initAuth() {
    const savedLang = localStorage.getItem('appLang') || 'ru';
    setLanguage(savedLang);

    const authMain = document.getElementById('auth-main');
    if (!authMain) return;

    const componentsPath = '../components/';

    async function handleAuthRouting() {
        const hash = document.location.hash || '#login';
        let filepath = '';
        let initCallback = null;

        switch (hash) {
            case '#login':
                filepath = componentsPath + 'login.html';
                break;
            case '#register':
                filepath = componentsPath + 'register-step1.html';
                break;
            case '#register-step2':
                filepath = componentsPath + 'register-step2.html';
                initCallback = () => {
                    initRegisterStep2();
                };
                break;
            default:
                filepath = componentsPath + 'login.html';
                break;
        }
        try {
            authMain.innerHTML = await loadHtml(filepath);
            if (initCallback) initCallback();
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
            e.preventDefault();
            registerStep1();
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
        if (user.isValid) {
            localStorage.setItem('user', user.email);
            login(user.email);
            window.location.hash = '#register-step2';
        }
    }
}

function registerStep2() {
    const userProfile = validateRegisterStep2Inputs();
    if (userProfile.isValid) {
        localStorage.setItem('user-profile', JSON.stringify(userProfile));
        window.location.href = '../../index.html';
    }
}

function initRegisterStep2() {
    const genderContainer = document.getElementById('genderContainer');
    const clearBtn = document.getElementById('clearBtn');
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const allergensContainer = document.getElementById('allergensContainer');

    function setGenderDefault(value = 'unspecified') {
        if (!genderContainer) return;
        const buttons = genderContainer.querySelectorAll('.option-btn');
        buttons.forEach(button => {
            if (button.getAttribute('data-value') === value) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });
    }

    setGenderDefault('unspecified');

    if (genderContainer) {
        genderContainer.addEventListener('click', (e) => {
            const button = e.target.closest('.option-btn');
            if (!button) return;

            genderContainer.querySelectorAll('.option-btn').forEach(button => button.classList.remove('active'));
            button.classList.add('active');
        });
    }

    if (allergensContainer) {
        allergensContainer.innerHTML = '';

        ALLERGENS.slice(0, 6).forEach(allergen => {
            const currentLang = localStorage.getItem('appLang') || 'ru';
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'option-btn allergen-btn';
            button.setAttribute('data-value', allergen.id);
            button.textContent = allergen.label[currentLang] || allergen.label['ru'];

            button.addEventListener('click', (e) => {
                button.classList.toggle('active');
            });

            allergensContainer.appendChild(button);
        })
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            setGenderDefault('unspecified');
            if (heightInput) heightInput.value = '';
            if (weightInput) weightInput.value = '';
            if (allergensContainer) {
                allergensContainer.querySelectorAll('.allergen-btn').forEach(button => button.classList.remove('active'));
            }
        });
    }
}