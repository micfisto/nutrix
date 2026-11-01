import {__} from "../i18n";
import {ALLERGENS} from "../../constants/Allergens";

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

    const validEmail = validateEmail(email)
    if (!validEmail) {
        handlerErrorFields(emailInput, errorEmail, email);
        isValid = false;
    }

    const validName = validateUsername(username);
    if (!validName) {
        handlerErrorFields(usernameInput, errorName, email);
        isValid = false;
    }

    const validPassword = validatePassword(password)
    if (!validatePassword(password)) {
        handlerErrorFields(passwordInput, errorPassword, password);
        isValid = false;

        if (validPassword !== repeatPassword) {
            passwordInput.style.borderColor = '#C94B3D';
            errorPassword.textContent = !password.trim() ? __('requiredField') : __('passwordDoNotMatch');
            errorPassword.style.display = 'block';
            isValid = false;
        }

    }
    return {isValid, email: validEmail, username: validName, password: validPassword};
}

export function validateRegisterStep2Inputs() {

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
    height = height.trim();
    height = parseInt(height, 10);
    if (typeof height === 'number' && height >= 100 && height <= 250)
        return height;
    return null;
}

function validateWeight(weight) {
    weight = weight.trim();
    weight = parseInt(weight, 10);
    if (typeof weight === 'number' && weight >= 30 && weight <= 300)
        return weight;
    return null;
}

function validateGender(gender) {
    if (gender === 'man' || gender === 'woman' || gender === 'unspecified')
        return gender;
    return null;
}

function validateAllergens(allergens) {
    if (allergens.every(allergen => allergen in ALLERGENS))
        return allergens;
    return null;
}
