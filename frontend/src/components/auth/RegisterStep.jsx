import React from 'react';
import {translations} from "../../locales/translations.js";

export const RegisterStep = ({
                                 email,
                                 setEmail,
                                 name, setName,
                                 password,
                                 setPassword,
                                 confirmPassword,
                                 setConfirmPassword,
                                 errors,
                                 onSubmit,
                                 onSwitchToLogin,
                                 serverError,
                                 lang = 'ru',
                                 onBlurField
                             }) => {
    const t = translations;
    return (<div className="auth-card">
            <h2 className="auth-page__title">{t.registerStep1Title[lang]}</h2>
            <form onSubmit={onSubmit} className="auth-page__form" noValidate>
                <div className="auth-page__input-field-wrapper">
                    <input
                        type="email"
                        placeholder={t.emailPlaceholder[lang]}
                        className={`auth-input ${errors.email ? 'input-error' : ''}`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => onBlurField?.('email')}/>
                    {errors.email && <span className="error-message">{errors.email}</span>}
                    <input
                        type="text"
                        placeholder={t.namePlaceholder[lang]}
                        className={`auth-input ${errors.name ? 'input-error' : ''}`}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onBlur={() => onBlurField?.('name')}/>
                    {errors.name && <span className="error-message">{errors.name}</span>}
                    <input
                        type="password"
                        placeholder={t.passwordPlaceholder[lang]}
                        className={`auth-input ${errors.password ? 'input-error' : ''}`}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onBlur={() => onBlurField?.('password')}/>
                    {errors.password && <span className="error-message">{errors.password}</span>}
                    <input
                        type="password"
                        placeholder={t.confirmPasswordPlaceholder[lang]}
                        className={`auth-input ${errors.confirmPassword ? 'input-error' : ''}`}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        onBlur={() => onBlurField?.('confirmPassword')}/>
                    {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                </div>
                <button type="submit" className="auth-page__btn-primary">{t.registerStepContinueBtn[lang]}</button>
                {serverError && <div className="error-field" role="alert">{serverError}</div>}
            </form>
            <button type="button" onClick={onSwitchToLogin} className="auth-page__auth-link">
                {t.loginLink[lang]}
            </button>
        </div>
    );
}