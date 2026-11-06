import React, {useState} from 'react';
import {LoginCard} from './LoginCard.jsx';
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
import '../../styles/Auth.css';

export default function AuthModal({lang, setCurrentRoute}) {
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
            email: validateEmail(email, true, lang),
            password: validatePassword(password, true, lang),
        };
        setErrors(newErrors);
        if (!Object.values(newErrors).some(Boolean)) {
            console.log('Вход выполнен');
            // TODO: метод отправления данных на бэкенд
            if (setCurrentRoute)
                setCurrentRoute('main');
        }
    };

    const handleRegisterStep1 = (e) => {
        e.preventDefault();
        const newErrors = {
            email: validateEmail(email, true, lang),
            name: validateName(name, true, lang),
            password: validatePassword(password, true, lang),
            confirmPassword: validatePasswordMatch(password, confirmPassword, lang)
        };
        setErrors(newErrors);
        if (!Object.values(newErrors).some(Boolean)) {
            setErrors({});
            setStep('register-step2');
        }
    };

    const handleRegisterStep2 = (e) => {
        e.preventDefault();
        const newErrors = {
            birthDate: validateBirthDate(birthDate, false, lang),
            height: validateHeight(height, false, lang),
            weight: validateWeight(weight, false, lang)
        };
        setErrors(newErrors);
        if (!Object.values(newErrors).some(Boolean)) {
            console.log('Регистрация завершена', {
                email: email.trim(), name: name.trim(), gender, birthDate, height, weight, allergens
            });
            if (setCurrentRoute)
                setCurrentRoute('main');
            // TODO: метод отправления данных на бэкенд
        }
    };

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
                <LoginCard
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
                    lang={lang}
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
                    lang={lang}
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
                    onSkp={() => {
                        if (setCurrentRoute)
                            setCurrentRoute('main');
                    }}
                    onClear={handleClearData}
                    lang={lang}
                />
            )}
        </div>
    );
}