import React from 'react';
import {translations} from "../../locales/translations.js";

export const LoginCard = ({
                              email,
                              setEmail,
                              password,
                              setPassword,
                              errors,
                              onSubmit,
                              onSwitchToRegister,
                              lang = 'ru'
                          }) => {
    const t = translations[lang];
    return (<div className="auth-card">
            <h2 className="auth-title">{t.loginTitle}</h2>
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
                        type="password"
                        placeholder={t.passwordPlaceholder}
                        className={`auth-input ${errors.password ? 'input-error' : ' '}`}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}/>
                    {errors.password && <span className="error-message">{errors.password}</span>}
                </div>
                <a href="#forgot-password" className="auth-link-forgot">{t.forgotPassword}</a>
                <button type="submit" className="auth-btn-primary">{t.loginBtn}</button>
            </form>
            <button type="button" onClick={onSwitchToRegister} className="auth-link">
                {t.registerLink}
            </button>
        </div>
    );
}