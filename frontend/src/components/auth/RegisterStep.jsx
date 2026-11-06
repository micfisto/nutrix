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
                                 lang = 'ru'
                             }) => {
    const t = translations[lang];
    return (<div className="auth-card">
            <h2 className="auth-title">{t.registerStep1Title}</h2>
            <form onSubmit={onSubmit} className="auth-form" noValidate>
                <div className="input-field-wrapper">
                    <input
                        type="email"
                        placeholder={t.emailPlaceholder}
                        className={`auth-input ${errors.email ? 'input-error' : ' '}`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}/>
                    {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
                <div className="input-field-wrapper">
                    <input
                        type="text"
                        placeholder={t.namePlaceholder}
                        className={`auth-input ${errors.name ? 'input-error' : ' '}`}
                        value={name}
                        onChange={(e) => setName(e.target.value)}/>
                    {errors.name && <span className="error-message">{errors.name}</span>}
                </div>
                <div className="input-field-wrapper">
                    <input
                        type="password"
                        placeholder={t.passwordPlaceholder}
                        className={`auth-input ${errors.password ? 'input-error' : ' '}`}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}/>
                    {errors.password && <span className="error-message">{errors.password}</span>}
                </div>
                <div className="input-field-wrapper">
                    <input
                        type="password"
                        placeholder={t.confirmPasswordPlaceholder}
                        className={`auth-input ${errors.confirmPassword ? 'input-error' : ' '}`}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}/>
                    {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                </div>
                <button type="submit" className="auth-btn-primary">{t.registerStepContinueBtn}</button>
            </form>
            <button type="button" onClick={onSwitchToLogin} className="auth-link">
                {t.loginLink}
            </button>
        </div>
    );
}