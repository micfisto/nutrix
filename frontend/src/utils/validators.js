import {validationErrors} from "../locales/validateErrors.js";

export const validateEmail = (email, required = true, lang = 'ru') => {
    if (!email || !email.trim()) {
        return required ? validationErrors.email.required[lang] : null;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return validationErrors.email.invalid[lang];
    }
    return null;
};

export const validatePassword = (password, required = true, lang = 'ru') => {
    if (!password) {
        return required ? validationErrors.password.required[lang] : null;
    }
    if (password.length < 8) {
        return validationErrors.password.minLength[lang];
    }
    if (password.length > 255) {
        return validationErrors.password.maxLength[lang];
    }
    return null;
};

export const validatePasswordMatch = (password, confirmPassword, lang = 'ru') => {
    if (password !== confirmPassword) {
        return validationErrors.password.mismatch[lang];
    }
    return null;
};

export const validateName = (name, required = true, lang = 'ru') => {
    if (!name || !name.trim()) {
        return required ? validationErrors.name.required[lang] : null;
    }
    if (name.trim().length < 3) {
        return validationErrors.name.minLength[lang];
    }
    if (name.trim().length > 50) {
        return validationErrors.name.maxLength[lang];
    }
    return null;
};

export const validateHeight = (height, required = false, lang = 'ru') => {
    if (!height && height !== 0) {
        return required ? validationErrors.height.required[lang] : null;
    }
    const val = Number(height);
    if (isNaN(val) || val < 100 || val > 250) {
        return validationErrors.height.invalid[lang];
    }
    return null;
};

export const validateWeight = (weight, required = false, lang = 'ru') => {
    if (!weight && weight !== 0) {
        return required ? validationErrors.weight.required[lang] : null;
    }
    const val = Number(weight);
    if (isNaN(val) || val < 30 || val > 300) {
        return validationErrors.weight.invalid[lang];
    }
    return null;
};

export const validateBirthDate = (birthDate, required = false, lang = 'ru') => {
    if (!birthDate) {
        return required ? validationErrors.birthDate.required[lang] : null;
    }

    const dateStr = String(birthDate).trim();
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
    if (!match) {
        return validationErrors.birthDate.invalid[lang];
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    if (year <= 0 || month < 1 || month > 12 || day < 1 || day > 31) {
        return validationErrors.birthDate.invalid[lang];
    }

    const selectedDate = new Date(year, month - 1, day);
    if (
        isNaN(selectedDate.getTime()) ||
        selectedDate.getFullYear() !== year ||
        selectedDate.getMonth() !== month - 1 ||
        selectedDate.getDate() !== day
    ) {
        return validationErrors.birthDate.invalid[lang];
    }

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (selectedDate > today) {
        return validationErrors.birthDate.future[lang];
    }

    const age = today.getFullYear() - year;
    if (age < 12 || age > 120) {
        return validationErrors.birthDate.invalid[lang];
    }

    return null;
};
export const validateAge = (age, required = false, lang = 'ru') => {
    if (!age && age !== 0) {
        return required ? validationErrors.birthDate.required[lang] : null;
    }
    const val = Number(age);
    if (isNaN(val) || val <= 0 || val > 120) {
        return validationErrors.birthDate.invalid[lang];
    }
    return null;
};