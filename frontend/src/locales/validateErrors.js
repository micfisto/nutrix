export const validationErrors = {
    email: {
        required: {
            ru: "Введите адрес электронной почты",
            en: "Enter your email address"
        },
        invalid: {
            ru: "Некорректный формат email",
            en: "Invalid email format"
        }
    },
    password: {
        required: {
            ru: "Введите пароль",
            en: "Enter password"
        },
        minLength: {
            ru: "Пароль должен быть не менее 6 символов",
            en: "Password must be at least 6 characters"
        },
        maxLength: {
            ru: "Пароль не должен превышать 255 символов",
            en: "Password must not exceed 255 characters"
        },
        mismatch: {
            ru: "Пароли не совпадают",
            en: "Passwords do not match"
        }
    },
    name: {
        required: {
            ru: "Введите имя",
            en: "Enter your name"
        },
        minLength: {
            ru: "Имя слишком короткое",
            en: "Name is too short"
        },
        maxLength: {
            ru: "Имя не должно превышать 50 символов",
            en: "Name must not exceed 50 characters"
        }
    },
    height: {
        required: {
            ru: "Введите рост",
            en: "Enter your height"
        },
        invalid: {
            ru: "Укажите корректный рост (100–250 см)",
            en: "Enter a valid height (100–250 cm)"
        }
    },
    weight: {
        required: {
            ru: "Введите вес",
            en: "Enter your weight"
        },
        invalid: {
            ru: "Укажите корректный вес (30–300 кг)",
            en: "Enter a valid weight (30–300 kg)"
        }
    },
    birthDate: {
        invalid: {
            ru: "Проверьте дату рождения",
            en: "Check your birth date"
        },
        required: {
            ru: "Введите возраст",
            en: "Enter your age"
        },
        future: {
            ru: "Дата не может быть в будущем",
            en: "The date cannot be in the future"
        }
    },
};