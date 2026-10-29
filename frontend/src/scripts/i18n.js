const translations = {
    ru: {
        headerNavbarLeftItem1: "ПОДБОР РАЦИОНА",
        headerNavbarLeftItem2: "РЕЦЕПТЫ",
        headerNavbarLeftItem3: "О ПРОЕКТЕ",
        headerNavbarRightItem1: "ПРОФИЛЬ",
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
        namePlaceholder: "Имя",
        passwordPlaceholder: "Пароль",
        repeatPasswordPlaceholder: "Повторите пароль",
        errorTitle: "Ой, что-то пошло не так",
        errorMessage: "Не удалось загрузить запрашиваемый контент",
        reloadBtn: "Обновить страницу",
        registerStep1Title: "Регистрация",
        registerStepContinueBtn: "Далее",
        loginLink: "Есть аккаунт? Войти",

        accordion1Title: "Персональный рацион",
        accordion1Text: "Индивидуальный подбор питания под твои цели и параметры",
        accordion2Title: "Быстрый расчет",
        accordion2Text: "Точные формулы калорийности и баланса БЖУ за пару секунд",
        accordion3Title: "Цели и результаты",
        accordion3Text: "Похудение, набор массы или поддержание формы без стресса",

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
        namePlaceholder: "Username",
        passwordPlaceholder: "Password",
        repeatPasswordPlaceholder: "Repeat password",
        errorTitle: "Oops, something went wrong",
        errorMessage: "Failed to load the requested content",
        reloadBtn: "Refresh page",
        registerStep1Title: "Registration",
        registerStepContinueBtn: "Next",
        loginLink: "Already have an account? Sign in",

        accordion1Title: "Personalized Diet Plan",
        accordion1Text: "Individualized nutrition tailored to your goals and parameters",
        accordion2Title: "Quick Calculation",
        accordion2Text: "Accurate calorie and macronutrient balance formulas in a couple of seconds",
        accordion3Title: "Goals and Results",
        accordion3Text: "Losing weight, gaining mass, or maintaining your shape without stress",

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