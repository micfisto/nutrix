export const serverErrors = {
    // General
    NOT_FOUND: {
        ru: "Запрошенные данные не найдены",
        en: "Requested data not found",
    },
    ALREADY_EXISTS: {
        ru: "Такие данные уже существуют",
        en: "Such data already exists",
    },
    UNAUTHORIZED: {
        ru: "Требуется авторизация. Войдите в аккаунт",
        en: "Authentication required. Please log in",
    },
    FORBIDDEN: {
        ru: "Недостаточно прав для выполнения действия",
        en: "Insufficient permissions",
    },
    INTERNAL_ERROR: {
        ru: "Внутренняя ошибка сервера. Попробуйте позже",
        en: "Internal server error. Please try again later",
    },
    DATABASE_ERROR: {
        ru: "Ошибка базы данных. Попробуйте позже",
        en: "Database error. Please try again later",
    },
    NETWORK_ERROR: {
        ru: "Нет соединения с сервером. Проверьте интернет",
        en: "No connection to server. Check your internet",
    },
    REQUEST_VALIDATION_ERROR: {
        ru: "Некорректные данные запроса",
        en: "Invalid request data",
    },

    // User
    USER_NOT_FOUND: {ru: "Пользователь не найден", en: "User not found"},
    USER_EMAIL_ALREADY_EXISTS: {ru: "Этот email уже зарегистрирован", en: "This email is already registered"},
    USER_USERNAME_ALREADY_EXISTS: {ru: "Это имя пользователя уже занято", en: "This username is already taken"},
    USER_NOT_ACTIVE: {ru: "Аккаунт деактивирован", en: "Account is deactivated"},
    USER_CANNOT_BE_DEACTIVATED: {ru: "Аккаунт нельзя деактивировать", en: "Account cannot be deactivated"},
    USER_NOT_RECOVERABLE: {ru: "Аккаунт нельзя восстановить", en: "Account cannot be recovered"},
    USER_ALREADY_DELETED: {ru: "Аккаунт уже удалён", en: "Account is already deleted"},
    USER_INVALID_EMAIL: {ru: "Некорректный формат email", en: "Invalid email format"},
    USER_EMAIL_EMPTY: {ru: "Введите email", en: "Enter your email"},
    USER_EMAIL_TOO_LONG: {ru: "Email слишком длинный", en: "Email is too long"},
    USER_USERNAME_EMPTY: {ru: "Введите имя пользователя", en: "Enter username"},
    USER_USERNAME_TOO_SHORT: {ru: "Имя пользователя слишком короткое", en: "Username is too short"},
    USER_USERNAME_TOO_LONG: {ru: "Имя пользователя слишком длинное", en: "Username is too long"},
    USER_INVALID_USERNAME: {ru: "Недопустимые символы в имени пользователя", en: "Invalid characters in username"},
    USER_PASSWORD_EMPTY: {ru: "Введите пароль", en: "Enter password"},
    USER_INVALID_CREDENTIALS: {ru: "Неверный email или пароль", en: "Incorrect email or password"},
    USER_INVALID_STATUS: {ru: "Некорректный статус аккаунта", en: "Invalid account status"},
    INVALID_ROLE: {ru: "Некорректная роль", en: "Invalid role"},

    // Profile
    PROFILE_NOT_FOUND: {ru: "Профиль не найден", en: "Profile not found"},
    PROFILE_ALREADY_EXISTS: {ru: "Профиль уже существует", en: "Profile already exists"},
    PROFILE_USER_ID_EMPTY: {ru: "Не указан пользователь", en: "User is not specified"},
    PROFILE_ID_EMPTY: {ru: "Не указан профиль", en: "Profile is not specified"},
    PROFILE_INVALID_BIRTH_DATE: {ru: "Некорректная дата рождения", en: "Invalid birth date"},
    PROFILE_BIRTH_DATE_IN_FUTURE: {ru: "Дата рождения не может быть в будущем", en: "Birth date cannot be in the future"},
    PROFILE_INVALID_AGE: {ru: "Возраст должен быть от 12 до 120 лет", en: "Age must be between 12 and 120"},
    PROFILE_INVALID_WEIGHT: {ru: "Вес должен быть от 30 до 300 кг", en: "Weight must be between 30 and 300 kg"},
    PROFILE_INVALID_HEIGHT: {ru: "Рост должен быть от 100 до 250 см", en: "Height must be between 100 and 250 cm"},

    // Recipe
    RECIPE_NOT_FOUND: {ru: "Рецепт не найден", en: "Recipe not found"},
    RECIPE_ID_REQUIRED: {ru: "Не указан рецепт", en: "Recipe is not specified"},
    RECIPE_TITLE_EMPTY: {ru: "Введите название рецепта", en: "Enter recipe title"},
    RECIPE_TITLE_TOO_SHORT: {ru: "Название слишком короткое", en: "Title is too short"},
    RECIPE_TITLE_TOO_LONG: {ru: "Название слишком длинное", en: "Title is too long"},
    RECIPE_INVALID_SERVINGS: {ru: "Некорректное количество порций", en: "Invalid servings"},
    RECIPE_ITEMS_EMPTY: {ru: "Добавьте ингредиенты в рецепт", en: "Add ingredients to the recipe"},
    RECIPE_INVALID_INGREDIENT: {ru: "Некорректный ингредиент", en: "Invalid ingredient"},

    // Ingredient
    INGREDIENT_NOT_FOUND: {ru: "Ингредиент не найден", en: "Ingredient not found"},
    INGREDIENT_ID_REQUIRED: {ru: "Не указан ингредиент", en: "Ingredient is not specified"},
    INGREDIENT_NAME_EMPTY: {ru: "Введите название ингредиента", en: "Enter ingredient name"},
    INGREDIENT_NAME_TOO_SHORT: {ru: "Название слишком короткое", en: "Name is too short"},
    INGREDIENT_NAME_TOO_LONG: {ru: "Название слишком длинное", en: "Name is too long"},
    INGREDIENT_NAME_ALREADY_EXISTS: {ru: "Такой ингредиент уже существует", en: "Such ingredient already exists"},
    INGREDIENT_INVALID_CALORIES: {ru: "Некорректная калорийность", en: "Invalid calories"},
    INGREDIENT_INVALID_NUTRIENT: {ru: "Некорректное значение нутриента", en: "Invalid nutrient value"},

    // Meal
    MEAL_NOT_FOUND: {ru: "Приём пищи не найден", en: "Meal not found"},
    MEAL_ID_REQUIRED: {ru: "Не указан приём пищи", en: "Meal is not specified"},
    MEAL_NAME_EMPTY: {ru: "Введите название приёма пищи", en: "Enter meal name"},
    MEAL_INVALID_RECIPE: {ru: "Некорректный рецепт", en: "Invalid recipe"},
    MEAL_INVALID_SERVINGS: {ru: "Некорректное количество порций", en: "Invalid servings"},

    PLAN_SAVED: {
        ru: "План питания сохранён",
        en: "Meal plan saved",
    },
    POPUP_BLOCKED: {
        ru: "Браузер заблокировал окно печати. Разрешите попапы для сайта",
        en: "Browser blocked the print window. Please allow popups for this site",
    },

    // Meal plan
    MEAL_PLAN_NOT_FOUND: {ru: "План питания не найден", en: "Meal plan not found"},
    MEAL_PLAN_ID_REQUIRED: {ru: "Не указан план питания", en: "Meal plan is not specified"},
    MEAL_PLAN_USER_ID_REQUIRED: {ru: "Не указан пользователь", en: "User is not specified"},
    MEAL_PLAN_TITLE_EMPTY: {ru: "Введите название плана", en: "Enter plan title"},
    MEAL_PLAN_INVALID_MEAL: {ru: "Некорректный приём пищи в плане", en: "Invalid meal in plan"},
};

export function getServerErrorMessage(code, lang = 'ru') {
    const entry = serverErrors[code];
    if (entry) {
        return entry[lang] || entry.ru || entry.en || code;
    }
    return serverErrors.INTERNAL_ERROR[lang] || serverErrors.INTERNAL_ERROR.ru;
}
