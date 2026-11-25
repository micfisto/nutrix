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
import {ALLERGENS} from "../../constants/Allergens.js";
import {api, setAuthToken} from "../../services/api.js";
import {getServerErrorMessage} from "../../locales/serverErrors.js";
import {ActivityLevel} from "../../constants/ActivitySteps.js";
import {GoalType} from "../../constants/GoalType.js";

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
    const [serverError, setServerError] = useState(null);

    const SERVER_FIELD_ERRORS = {
        USER_INVALID_CREDENTIALS: 'password',
        USER_EMAIL_ALREADY_EXISTS: 'email',
        USER_INVALID_EMAIL: 'email',
        USER_EMAIL_EMPTY: 'email',
        USER_EMAIL_TOO_LONG: 'email',
        USER_USERNAME_ALREADY_EXISTS: 'name',
        USER_USERNAME_EMPTY: 'name',
        USER_USERNAME_TOO_SHORT: 'name',
        USER_USERNAME_TOO_LONG: 'name',
        USER_INVALID_USERNAME: 'name',
        USER_PASSWORD_EMPTY: 'password',
    };

    const applyServerError = (err) => {
        const field = SERVER_FIELD_ERRORS[err?.code];
        if (field) {
            setErrors((prev) => ({...prev, [field]: getServerErrorMessage(err.code, currentLang)}));
        } else {
            setServerError(getServerErrorMessage(err.code, currentLang));
        }
    };
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [registeredUser, setRegisteredUser] = useState(null);

    const persistSession = (authData, extra = {}) => {
        setAuthToken(authData.token);
        const profile = authData.profile || {};
        const allergenObjects = (profile.allergenIds || [])
            .map((id) => ALLERGENS.find((a) => a.id === id))
            .filter(Boolean);
        const userData = {
            id: authData.user.id,
            email: authData.user.email,
            name: authData.user.username || extra.name || '',
            isLoggedIn: true,
            gender: profile.gender ?? extra.gender ?? GENDER_TYPES.NONE,
            birthDate: profile.birthDate ? String(profile.birthDate).slice(0, 10) : (extra.birthDate ?? null),
            height: profile.height ?? extra.height ?? null,
            weight: profile.weight ?? extra.weight ?? null,
            activityLevel: profile.activityLevel ?? ActivityLevel.MODERATE,
            goal: profile.goal ?? GoalType.MAINTAIN,
            allergens: allergenObjects.length ? allergenObjects : (extra.allergens ?? []),
            mealPlans: extra.mealPlans ?? [],
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        return userData;
    };

    const toDateInputValue = (value) => {
        if (!value) return '';
        const d = new Date(value);
        if (isNaN(d.getTime())) return '';
        return d.toISOString().slice(0, 10);
    };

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

    const handleLogin = async (e) => {
        e.preventDefault();
        const newErrors = getLoginErrors();
        setErrors(newErrors);
        setServerError(null);
        if (Object.values(newErrors).some(Boolean)) return;

        setIsSubmitting(true);
        try {
            const authData = await api.post('/auth/login', {
                email: email.trim(),
                password,
            });
            persistSession(authData);
            window.nutrixAnalytics?.trackEvent('login');
            if (setIsLoggedIn) setIsLoggedIn(true);
            if (setCurrentRoute) setCurrentRoute('main');
        } catch (err) {
            applyServerError(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const buildUsernameCandidates = () => {
        const sanitize = (value) => value
            .replace(/[^a-zа-яA-ZА-ЯёЁ0-9 _-]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();

        const fromName = sanitize(name);
        const fromEmail = sanitize(email.split('@')[0] || '');
        const base = fromName.length >= 3 ? fromName : (fromEmail.length >= 3 ? fromEmail : `user_${Date.now().toString(36)}`);
        return [base, `${base}_${Math.random().toString(36).slice(2, 6)}`];
    };

    const handleRegisterStep1 = async (e) => {
        e.preventDefault();
        const newErrors = getStep1Errors();
        setErrors(newErrors);
        setServerError(null);
        if (Object.values(newErrors).some(Boolean)) return;

        setIsSubmitting(true);
        try {
            let authData = null;
            let lastError = null;
            for (const username of buildUsernameCandidates()) {
                try {
                    authData = await api.post('/auth/register', {
                        username,
                        email: email.trim(),
                        password,
                    });
                    break;
                } catch (err) {
                    lastError = err;
                    if (err.code !== 'USER_USERNAME_ALREADY_EXISTS') throw err;
                }
            }
            if (!authData) throw lastError;

            setRegisteredUser(authData);
            setErrors({});
            setStep('register-step2');
        } catch (err) {
            applyServerError(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const finishRegistration = async (profilePayload = null) => {
        const authData = registeredUser;
        if (!authData) return;

        setAuthToken(authData.token);

        let profile = authData.profile || null;
        if (profilePayload) {
            try {
                profile = await api.post('/profiles', profilePayload);
            } catch (err) {
                setServerError(getServerErrorMessage(err.code, currentLang));
            }
        }

        persistSession({...authData, profile}, {
            name: name.trim(),
            gender,
            birthDate: birthDate || null,
            height: height ? Number(height) : null,
            weight: weight ? Number(weight) : null,
            allergens,
        });

        window.nutrixAnalytics?.trackEvent('sign_up', {hasProfile: Boolean(profile)});
        if (setIsLoggedIn) setIsLoggedIn(true);
        if (setCurrentRoute) setCurrentRoute('main');
    };

    const handleRegisterStep2 = async (e) => {
        e.preventDefault();
        const newErrors = getStep2Errors();
        setErrors(newErrors);
        setServerError(null);
        if (Object.keys(newErrors).length > 0) return;

        const hasProfileData = birthDate && height !== '' && weight !== '';
        const profilePayload = hasProfileData ? {
            birthDate: toDateInputValue(birthDate) || birthDate,
            gender,
            height: Number(height),
            weight: Number(weight),
            activityLevel: ActivityLevel.MODERATE,
            goal: GoalType.MAINTAIN,
            allergenIds: allergens.map((a) => (typeof a === 'string' ? a : a?.id)).filter(Boolean),
        } : null;

        setIsSubmitting(true);
        try {
            await finishRegistration(profilePayload);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handlerSkipStep2 = async () => {
        setServerError(null);
        setIsSubmitting(true);
        try {
            await finishRegistration(null);
        } finally {
            setIsSubmitting(false);
        }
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
            {isSubmitting && (
                <div className="error-field" role="status">...</div>
            )}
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
                        setServerError(null);
                        setStep('register');
                    }}
                    serverError={serverError}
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
                        setServerError(null);
                        setStep('login');
                    }}
                    serverError={serverError}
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
                    serverError={serverError}
                    lang={currentLang}
                />
            )}
        </div>
    );
}