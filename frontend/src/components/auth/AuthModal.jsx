import React, {useState} from 'react';
import {Login} from './Login.jsx';
import {RegisterStep} from './RegisterStep.jsx';
import {UserDataStep} from './UserDataStep.jsx';
import {
    validateEmail,
    validateName,
    validatePassword,
    validatePasswordMatch,
    validateBirthDate,
    validateHeight,
    validateWeight, validateAge
} from "../../utils/validators.js";
import '../../styles/authPage/Auth.css';

export default function AuthModal({lang = 'ru', setCurrentRoute, setIsLoggedIn}) {
    const [step, setStep] = useState('login');

    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [gender, setGender] = useState('none');
    const [birthDate, setBirthDate] = useState('');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [allergens, setAllergens] = useState([]);

    const [errors, setErrors] = useState({});

    const handleLogin = (e) => {
        e.preventDefault();
        const newErrors = {
            email: validateEmail(email, true, lang || 'ru'),
            password: validatePassword(password, true, lang || 'ru'),
        };
        setErrors(newErrors);
        if (!Object.values(newErrors).some(Boolean)) {
            console.log('Вход выполнен');
            const userData = {email: email.trim(), isLoggedIn: true}
            localStorage.setItem('userData', JSON.stringify(userData));
            // TODO: метод отправления данных на бэкенд
            if (setIsLoggedIn)
                setIsLoggedIn(true);
            if (setCurrentRoute)
                setCurrentRoute('main');
        }
    };

    const handleRegisterStep1 = (e) => {
        e.preventDefault();
        const newErrors = {
            email: validateEmail(email, true, lang || 'ru'),
            name: validateName(name, true, lang || 'ru'),
            password: validatePassword(password, true, lang || 'ru'),
            confirmPassword: validatePasswordMatch(password, confirmPassword, lang || 'ru')
        };
        setErrors(newErrors);
        if (!Object.values(newErrors).some(Boolean)) {
            setErrors({});
            setStep('register-step2');
        }
    };

    const handleRegisterStep2 = (e) => {
        e.preventDefault();
        const newErrors = {};

        if (birthDate !== '' && birthDate !== null && birthDate !== undefined)
        {
            const err = validateBirthDate(birthDate, false, lang);
            if (err) newErrors.birthDate = err;
        }

        if (height !== '' && height !== null && height !== undefined) {
            const err = validateHeight(height, false, lang);
            if (err) newErrors.height = err;
        }

        if (weight !== '' && weight !== null && weight !== undefined) {
            const err = validateWeight(weight, false, lang);
            if (err) newErrors.weight = err;
        }

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        const finalUserdata = {
            email: email.trim(),
            name: name.trim(),
            gender,
            birthDate: birthDate || null,
            height: height ? Number(height) : null,
            weight: weight ? Number(weight) : null,
            allergens,
            isLoggedIn: true
        };
        console.log("Данные собраны и готовы для отправки на сервер:", finalUserdata);
        localStorage.setItem('userData', JSON.stringify(finalUserdata));
        // TODO: метод отправления данных на бэкенд

        if (setIsLoggedIn)
            setIsLoggedIn(true);

        if (setCurrentRoute)
            setCurrentRoute('main');
    };

    const handlerSkipStep2 = () => {
        const baseUserData = {
            email: email.trim(),
            name: name.trim(),
            gender: 'none',
            birthDate: null,
            height: null,
            weight: null,
            allergens: [],
            isLoggedIn: true
        };
        console.log("Данные собраны и готовы для отправки на сервер:", baseUserData);
        localStorage.setItem('userData', JSON.stringify(baseUserData));
        // TODO: метод отправления данных на бэкенд

        if (setIsLoggedIn)
            setIsLoggedIn(true);

        if (setCurrentRoute)
            setCurrentRoute('main');
    }

    const handleClearData = () => {
        setGender('none');
        setBirthDate('');
        setHeight('');
        setWeight('');
        setAllergens([]);
        setErrors({});
    };

    return (
        <div className="auth-page">
            {step === 'login' && (
                <Login
                    email={email}
                    setEmail={setEmail}
                    password={password}
                    setPassword={setPassword}
                    errors={errors}
                    onSubmit={handleLogin}
                    onSwitchToRegister={() => {
                        setErrors({});
                        setStep('register');
                    }}
                    lang={lang || 'ru'}
                />
            )}
            {step === 'register' && (
                <RegisterStep
                    email={email}
                    setEmail={setEmail}
                    name={name}
                    setName={setName}
                    password={password}
                    setPassword={setPassword}
                    confirmPassword={confirmPassword}
                    setConfirmPassword={setConfirmPassword}
                    errors={errors}
                    onSubmit={handleRegisterStep1}
                    onSwitchToLogin={() => {
                        setErrors({});
                        setStep('login');
                    }}
                    lang={lang || 'ru'}
                />
            )}

            {step === 'register-step2' && (
                <UserDataStep
                    gender={gender}
                    setGender={setGender}
                    birthDate={birthDate}
                    setBirthDate={setBirthDate}
                    height={height}
                    setHeight={setHeight}
                    weight={weight}
                    setWeight={setWeight}
                    allergens={allergens}
                    setAllergens={setAllergens}
                    errors={errors}
                    onSubmit={handleRegisterStep2}
                    onSkip={handlerSkipStep2}
                    onClear={handleClearData}
                    lang={lang || 'ru'}
                />
            )}
        </div>
    );
}