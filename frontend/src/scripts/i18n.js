import {langState} from "./siteConfig.js";

export const translations = {
    // --- Шапка и Навигация ---
    headerNavbarLeftItem1: {
        ru: "ПОДБОР РАЦИОНА",
        en: "RATION SELECTION"
    },
    headerNavbarLeftItem2: {
        ru: "РЕЦЕПТЫ",
        en: "RECIPES"
    },
    headerNavbarLeftItem3: {
        ru: "О ПРОЕКТЕ",
        en: "ABOUT"
    },
    headerNavbarRightItem1: {
        ru: "ПРОФИЛЬ",
        en: "ACCOUNT"
    },
    headerAuthBtn: {
        ru: "ВОЙТИ",
        en: "SIGN IN"
    },
    headerLogoutBtn: {
        ru: "ВЫХОД",
        en: "SIGN OUT"
    },

    // --- Авторизация и Регистрация ---
    loginTitle: {
        ru: "Войти",
        en: "Sign In"
    },
    loginBtn: {
        ru: "Войти",
        en: "Sign In"
    },
    forgotPassword: {
        ru: "Забыли пароль?",
        en: "Forgot password?"
    },
    loginLink: {
        ru: "Есть аккаунт? Войти",
        en: "Already have an account? Sign in"
    },
    registerLink: {
        ru: "Нет аккаунта? Зарегистрироваться",
        en: "Don't have an account? Sign up"
    },

    registerStep1Title: {
        ru: "Регистрация",
        en: "Registration"
    },
    registerStepContinueBtn: {
        ru: "Далее",
        en: "Next"
    },
    registerStep2Title: {
        ru: "Ваши данные",
        en: "Your data"
    },
    skipBtn: {
        ru: "Пропустить",
        en: "Skip"
    },

    genderLabel: {
        ru: "Пол",
        en: "Gender"
    },
    genderMan: {
        ru: "Мужской",
        en: "Male"
    },
    genderWoman: {
        ru: "Женский",
        en: "Female"
    },
    unspecified: {
        ru: "Не указано",
        en: "Unspecified"
    },

    requiredField: {
        ru: "Обязательно для заполнения",
        en: "Required field"
    },
    incorrectValue: {
        ru: "Некорректное значение",
        en: "Incorrect value"
    },
    passwordDoNotMatch: {
        ru: "Пароли не совпадают",
        en: "The passwords do not match."
    },

    heightPlaceholder: {
        ru: "Рост (см)",
        en: "Height (cm)"
    },
    weightPlaceholder: {
        ru: "Вес (кг)",
        en: "Weight (kg)"
    },

    saveBtn: {
        ru: "Сохранить",
        en: "Save"
    },
    editBtn: {
        ru: "Редактировать",
        en: "Edit"
    },
    savedSuccess: {
        ru: "Сохранено",
        en: "Saved"
    },
    profileValidationError: {
        ru: "Для сохранения заполните обязательные поля",
        en: "Please fill in required fields to save"
    },
    allergensTitle: {
        ru: "Выберите аллергены",
        en: "Select allergens"
    },
    allergensHint:{
        ru: "Больше вариантов можно настроить в профиле",
        en: "More options can be configured in the profile"
    },

    registerFinalBtn: {
        ru: "Зарегистрироваться",
        en: "Register"
    },
    clearDataBtn: {
        ru: "Очистить данные",
        en: "Clear data"
    },

    // --- Плейсхолдеры форм ---
    emailPlaceholder: {
        ru: "Адрес электронной почты",
        en: "Email"
    },
    namePlaceholder: {
        ru: "Имя",
        en: "Username"
    },
    passwordPlaceholder: {
        ru: "Пароль",
        en: "Password"
    },
    repeatPasswordPlaceholder: {
        ru: "Повторите пароль",
        en: "Repeat password"
    },

    // --- Главная страница (Аккордеон и Секции) ---
    accordion1Title: {
        ru: "Персональный рацион",
        en: "Personalized Diet Plan"
    },
    accordion1Text: {
        ru: "Индивидуальный подбор питания под твои цели и параметры",
        en: "Individualized nutrition tailored to your goals and parameters"
    },
    accordion2Title: {
        ru: "Быстрый расчет",
        en: "Quick Calculation"
    },
    accordion2Text: {
        ru: "Точные формулы калорийности и баланса БЖУ за пару секунд",
        en: "Accurate calorie and macronutrient balance formulas in a couple of seconds"
    },
    accordion3Title: {
        ru: "Цели и результаты",
        en: "Goals and Results"
    },
    accordion3Text: {
        ru: "Похудение, набор массы или поддержание формы без стресса",
        en: "Losing weight, gaining mass, or maintaining your shape without stress"
    },

    calculatorTitle: {
        ru: "УЗНАЙ СВОЮ НОРМУ КАЛОРИЙ",
        en: "FIND OUT YOUR CALORIE NEED"
    },
    goalBannerTitle: {
        ru: "ВЫБЕРИ ЦЕЛЬ",
        en: "CHOOSE A GOAL"
    },
    rationSelectionTitle: {
        ru: "СОБЕРИ РАЦИОН",
        en: "COLLECT THE RATION"
    },

    // --- Ошибки и Системное ---
    errorTitle: {
        ru: "Ой, что-то пошло не так",
        en: "Oops, something went wrong"
    },
    errorMessage: {
        ru: "Не удалось загрузить запрашиваемый контент",
        en: "Failed to load the requested content"
    },
    reloadBtn: {
        ru: "Обновить страницу",
        en: "Refresh page"
    }
};


export function setLanguage(language) {
    if (language === 'ru' || language === 'en') {
        langState.currentLanguage = language;
    }
}

export const __ = (key, param) => {
    const currentLanguage = localStorage.getItem('appLang') || 'ru';

    const item = translations[key];
    if (!item) return key;

    const translationText = item[currentLanguage] || item['en'] || key;
    return typeof translationText === 'function' ? translationText(param) : translationText;
}

export function updateUi() {
    const lang = localStorage.getItem('appLang') || 'ru';
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[key] && translations[key][lang])
            element.textContent = __(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        element.placeholder = __(key);
    })
}