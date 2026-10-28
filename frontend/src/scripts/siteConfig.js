export const authState = {
    isAuthenticated: Boolean(localStorage.getItem('nutrix_user')),
    userEmail: localStorage.getItem('nutrix_user') || null
};

export function login(identifier){
    authState.isAuthenticated = true;
    authState.userEmail = identifier;
    localStorage.setItem('nutrix_user', identifier);
}

export function logout() {
    authState.isAuthenticated = false;
    authState.userEmail = null;
    localStorage.removeItem('nutrix_user');
}

export const siteData = {
    heroTitle: "БАННЕР",
    accordionCards: [
        {
            title: "Nutrix всегда готов помочь составить рацион",
            description: "Индивидуальный расчёт калорий под твои цели и образ жизни."
        },
        {
            title: "Питайтесь правильно вместе с Nutrix",
            description: "Вкусные и сбалансированные рецепты без жестких ограничений."
        },
        {
            title: "Умный учёт ваших предпочтений",
            description: "Исключайте аллергены и настраивайте меню под свой график."
        }
    ]
};