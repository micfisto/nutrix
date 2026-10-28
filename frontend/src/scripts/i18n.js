const translations = {
    ru: {
        headerNavbarLeftItem1: "ПОДБОР РАЦИОНА",
        headerNavbarLeftItem2: "РЕЦЕПТЫ",
        headerNavbarLeftItem3: "О ПРОЕКТЕ",
        headerNavbarRightItem1: "ЛИЧНЫЙ КАБИНЕТ",
        headerAuthBtn: "ВОЙТИ",
        loginTitle: "Войти",
        loginButton: "Войти",
        forgotPassword: "Забыли пароль?",
        registerLink: "Нет аккаунта? Зарегистрироваться",
        registerStep2Title: "Ваши данные",
        skipBtn: "Пропустить",
        genderLabel: "Пол",
        genderMan: "Мужчина",
        genderWoman: "Женщина",
        allergensTitle: "Выберите аллергены",
        registerFinalBtn: "Зарегистрироваться",
        clearBtn: "Очистить данные",
        emailPlaceholder: "Адрес электронной почты",
        passwordPlaceholder: "Пароль",
        repeatPasswordPlaceholder: "Повторите пароль",
        errorTitle: "Ой, что-то пошло не так",
        errorMessage: "Не удалось загрузить запрашиваемый контент",
        reloadBtn: "Обновить страницу",
        registerStep1Title: "Регистрация",
        registerStepContinueBtn: "Далее",
        loginLink: "Есть аккаунт? Войти",
        FailedToLoad: (filepath) => `Не удалось загрузить файл: ${filepath}`,
    },
    en: {
        headerNavbarLeftItem1: "RATION SELECTION",
        headerNavbarLeftItem2: "RECIPES",
        headerNavbarLeftItem3: "ABOUT",
        headerNavbarRightItem1: "ACCOUNT",
        headerAuthBtn: "SIGN IN",
        loginTitle: "Sign In",
        loginButton: "Sign In",
        forgotPassword: "Forgot password?",
        registerLink: "Don't have an account? Sign up",
        registerStep2Title: "Your data",
        skipBtn: "Skip",
        genderLabel: "Gender",
        genderMan: "Man",
        genderWoman: "Woman",
        allergensTitle: "Select allergens",
        registerFinalBtn: "Register",
        clearBtn: "Clear data",
        emailPlaceholder: "Email",
        passwordPlaceholder: "Password",
        repeatPasswordPlaceholder: "Repeat password",
        errorTitle: "Oops, something went wrong",
        errorMessage: "Failed to load the requested content",
        reloadBtn: "Refresh page",
        registerStep1Title: "Registration",
        registerStepContinueBtn: "Next",
        loginLink: "Already have an account? Sign in",
        FailedToLoad: (filepath) => `Failed to load path: ${filepath}`,
    }
};

let currentLanguage = 'ru';

export function setLanguage(language) {
    if (translations[language]) {
        currentLanguage = language;
        updateUi();
    }
}

export const __ = (key, param) => {
    const translationTable = translations[currentLanguage] || translations['en'];
    const translationFn = translationTable[key] || key;
    return typeof translationFn === 'function' ? translationFn(param) : translationFn;
}

export function updateUi() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = __(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        element.placeholder = __(key);
    })
}