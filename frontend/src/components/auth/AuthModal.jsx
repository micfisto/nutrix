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
    validateWeight
} from "../../utils/validators.js";
import '../../styles/authPage/Auth.css';
import {GENDER_TYPES} from "../../constants/Genders.js";

export default function AuthModal({lang = 'ru', setCurrentRoute, setIsLoggedIn}) {
    const currentLang = lang || 'ru';
    const [step, setStep] = useState('login');

    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [gender, setGender] = useState(GENDER_TYPES.NONE);
    const [birthDate, setBirthDate] = useState('');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [allergens, setAllergens] = useState([]);

    const [errors, setErrors] = useState({});

    const handleBlurField = (fieldName) => {
        if (fieldName === 'email') {
            setErrors((prev) => ({
                ...prev,
                email: validateEmail(email, true, currentLang),
            }));
            return;
        }

        if (fieldName === 'name') {
            setErrors((prev) => ({
                ...prev,
                name: validateName(name, true, currentLang),
            }));
            return;
        }

        if (fieldName === 'password') {
            setErrors((prev) => ({
                ...prev,
                password: validatePassword(password, true, currentLang),
                ...(confirmPassword ? {
                    confirmPassword: validatePasswordMatch(password, confirmPassword, currentLang),
                } : {}),
            }));
            return;
        }

        if (fieldName === 'confirmPassword') {
            setErrors((prev) => ({
                ...prev,
                confirmPassword: validatePasswordMatch(password, confirmPassword, currentLang),
            }));
            return;
        }

        if (fieldName === 'birthDate') {
            const err = birthDate ? validateBirthDate(birthDate, false, currentLang) : null;
            setErrors((prev) => {
                const next = {...prev};
                if (err) next.birthDate = err;
                else delete next.birthDate;
                return next;
            });
            return;
        }

        if (fieldName === 'height') {
            const err = height !== '' ? validateHeight(height, false, currentLang) : null;
            setErrors((prev) => {
                const next = {...prev};
                if (err) next.height = err;
                else delete next.height;
                return next;
            });
            return;
        }

        if (fieldName === 'weight') {
            const err = weight !== '' ? validateWeight(weight, false, currentLang) : null;
            setErrors((prev) => {
                const next = {...prev};
                if (err) next.weight = err;
                else delete next.weight;
                return next;
            });
        }
    };

    const getLoginErrors = () => ({
        email: validateEmail(email, true, currentLang),
        password: validatePassword(password, true, currentLang),
    });

    const getStep1Errors = () => ({
        email: validateEmail(email, true, currentLang),
        name: validateName(name, true, currentLang),
        password: validatePassword(password, true, currentLang),
        confirmPassword: validatePasswordMatch(password, confirmPassword, currentLang),
    });

    const getStep2Errors = () => {
        const nextErrors = {};
        if (birthDate !== '' && birthDate !== null && birthDate !== undefined) {
            const err = validateBirthDate(birthDate, false, currentLang);
            if (err) nextErrors.birthDate = err;
        }
        if (height !== '' && height !== null && height !== undefined) {
            const err = validateHeight(height, false, currentLang);
            if (err) nextErrors.height = err;
        }
        if (weight !== '' && weight !== null && weight !== undefined) {
            const err = validateWeight(weight, false, currentLang);
            if (err) nextErrors.weight = err;
        }
        return nextErrors;
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const newErrors = getLoginErrors();
        setErrors(newErrors);
        if (!Object.values(newErrors).some(Boolean)) {
            console.log('Вход выполнен');
            const userData = {email: email.trim(), isLoggedIn: true};
            localStorage.setItem('userData', JSON.stringify(userData));
            if (setIsLoggedIn) setIsLoggedIn(true);
            if (setCurrentRoute) setCurrentRoute('main');
        }
    };

    const handleRegisterStep1 = (e) => {
        e.preventDefault();
        const newErrors = getStep1Errors();
        setErrors(newErrors);
        if (!Object.values(newErrors).some(Boolean)) {
            setErrors({});
            setStep('register-step2');
        }
    };

    const handleRegisterStep2 = (e) => {
        e.preventDefault();
        const newErrors = getStep2Errors();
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

        if (setIsLoggedIn) setIsLoggedIn(true);
        if (setCurrentRoute) setCurrentRoute('main');
    };

    const handlerSkipStep2 = () => {
        const baseUserData = {
            email: email.trim(),
            name: name.trim(),
            gender: GENDER_TYPES.NONE,
            birthDate: null,
            height: null,
            weight: null,
            allergens: [],
            isLoggedIn: true
        };
        console.log("Данные собраны и готовы для отправки на сервер:", baseUserData);
        localStorage.setItem('userData', JSON.stringify(baseUserData));

        if (setIsLoggedIn) setIsLoggedIn(true);
        if (setCurrentRoute) setCurrentRoute('main');
    };

    const handleClearData = () => {
        setGender(GENDER_TYPES.NONE);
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
                    onBlurField={handleBlurField}
                    onSubmit={handleLogin}
                    onSwitchToRegister={() => {
                        setErrors({});
                        setStep('register');
                    }}
                    lang={currentLang}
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
                    onBlurField={handleBlurField}
                    onSubmit={handleRegisterStep1}
                    onSwitchToLogin={() => {
                        setErrors({});
                        setStep('login');
                    }}
                    lang={currentLang}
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
                    onBlurField={handleBlurField}
                    onSubmit={handleRegisterStep2}
                    onSkip={handlerSkipStep2}
                    onClear={handleClearData}
                    lang={currentLang}
                />
            )}
        </div>
    );
}