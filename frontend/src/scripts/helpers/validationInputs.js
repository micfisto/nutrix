import {__} from "../i18n.js";
import {ALLERGENS} from "../../constants/Allergens.js";

function clearErrorFields(inputElement, errorElement) {
    if (inputElement) inputElement.style.borderColor = '';
    if (errorElement) errorElement.style.display = 'none';
}

function handlerErrorFields(inputElement, errorElement, value) {
    if (inputElement) inputElement.style.borderColor = '#C94B3D';
    if (errorElement) {
        errorElement.textContent = !value.trim() ? __('requiredField') : __('incorrectValue');
        errorElement.style.display = 'block';
    }
}

export function validateUserLoginInputs() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorEmail = document.getElementById('errorEmail');
    const errorPassword = document.getElementById('errorPassword');

    const email = emailInput ? emailInput.value : '';
    const password = passwordInput ? passwordInput.value : '';

    let isValid = true;

    clearErrorFields(emailInput, errorEmail);
    clearErrorFields(passwordInput, errorPassword);

    const validEmail = validateEmail(email)
    if (!validEmail) {
        handlerErrorFields(emailInput, errorEmail, email);
        isValid = false;
    }
    const validPassword = validatePassword(password)
    if (!validatePassword(password)) {
        handlerErrorFields(passwordInput, errorPassword, password);
        isValid = false;
    }
    return {isValid, email: validEmail, password: validPassword};
}

export function validateRegisterStep1Inputs() {
    const emailInput = document.getElementById('email');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const repeatPasswordInput = document.getElementById('repeatPassword');

    const errorEmail = document.getElementById('errorEmail');
    const errorName = document.getElementById('errorName');
    const errorPassword = document.getElementById('errorPassword');
    const errorRepeatPassword = document.getElementById('errorRepeatPassword');

    const email = emailInput ? emailInput.value : '';
    const username = usernameInput ? usernameInput.value : '';
    const password = passwordInput ? passwordInput.value : '';
    const repeatPassword = repeatPasswordInput ? repeatPasswordInput.value : '';

    let isValid = true;

    clearErrorFields(emailInput, errorEmail);
    clearErrorFields(usernameInput, errorName);
    clearErrorFields(passwordInput, errorPassword);
    clearErrorFields(repeatPasswordInput, errorRepeatPassword);

    const validEmail = validateEmail(email);
    if (!validEmail) {
        handlerErrorFields(emailInput, errorEmail, email);
        isValid = false;
    }

    const validName = validateUsername(username);
    if (!validName) {
        handlerErrorFields(usernameInput, errorName, email);
        isValid = false;
    }

    const validPassword = validatePassword(password);
    if (!validatePassword(password)) {
        handlerErrorFields(passwordInput, errorPassword, password);
        isValid = false;
    }

    const trimmedRepeatPassword = repeatPassword ? repeatPassword.trim() : '';
    if (!trimmedRepeatPassword) {
        handlerErrorFields(repeatPasswordInput, errorRepeatPassword, trimmedRepeatPassword);
        isValid = false;
    } else if (validPassword && validPassword !== trimmedRepeatPassword) {
        if (repeatPasswordInput) repeatPasswordInput.style.borderColor = '#C94B3D';
        if (errorRepeatPassword) {
            errorRepeatPassword.textContent = __('passwordDoNotMatch');
            errorRepeatPassword.style.display = 'block';
        }
        isValid = false;
    }

    if (!isValid)
        return {isValid: false};

    return {isValid, email: validEmail, username: validName, password: validPassword};
}

export function validateRegisterStep2Inputs() {
    const activeGenderBtn = document.querySelector('#genderContainer .option-btn.active');
    const gender = activeGenderBtn ? activeGenderBtn.getAttribute('data-value') : 'unspecified';

    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');

    const errorHeight = document.getElementById('errorHeight');
    const errorWeight = document.getElementById('errorWeight');

    clearErrorFields(heightInput, errorHeight);
    clearErrorFields(weightInput, errorWeight);

    let isValid = true;

    let height = heightInput && heightInput.value ? heightInput.value : null;
    if (height !== null) {
        height = validateHeight(height);
        if (!height) {
            handlerErrorFields(heightInput, errorHeight, heightInput.value);
            isValid = false;
        }
    }
    let weight = weightInput && weightInput.value ? weightInput.value : null;
    if (weight !== null) {
        weight = validateWeight(weight);
        if (!weight) {
            handlerErrorFields(weightInput, errorWeight, weightInput.value);
            isValid = false;
        }
    }

    const activeAllergensBtns = document.querySelectorAll('#allergensContainer .allergen-btn.active');
    const rawAllergens = Array.from(activeAllergensBtns).map(button => button.getAttribute('data-value'));
    const allergens = validateAllergens(rawAllergens);

    return {isValid, gender: validateGender(gender), height, weight, allergens};
}

function validateEmail(email) {
    email = email.toLowerCase().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email))
        return email;
    return null;
}

function validatePassword(password) {
    password = password.trim();
    if (password.length >= 8)
        return password;
    return null;
}

function validateUsername(userName) {
    userName = userName.trim();
    if (userName.length >= 3 && userName.length <= 256)
        return userName;
    return null;
}

function validateHeight(height) {
    const parsed = parseInt(String(height).trim(), 10);
    if (!isNaN(parsed) && parsed >= 100 && parsed <= 250)
        return parsed;
    return null;
}

function validateWeight(weight) {
    const parsed = parseInt(String(weight).trim(), 10);
    if (!isNaN(parsed) && parsed >= 30 && parsed <= 300)
        return parsed;
    return null;
}

function validateGender(gender) {
    return (gender === 'man' || gender === 'woman' || gender === 'unspecified') ? gender : null;
}

function validateAllergens(allergens) {
    const validAllergensId = ALLERGENS.map(allergen => allergen.id);
    return allergens.filter(allergenId => validAllergensId.includes(allergenId));
}
