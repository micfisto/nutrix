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
    const t = translations;
    return (<div className="auth-card">
            <h2 className="auth-page__title">{t.loginTitle[lang]}</h2>
            <form onSubmit={onSubmit} className="auth-page__form" noValidate>
                <div className="auth-page__input-field-wrapper">
                    <input
                        type="email"
                        placeholder={t.emailPlaceholder[lang]}
                        className={`auth-input ${errors.email ? 'input-error' : ' '}`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}/>
                    {errors.email && <span className="error-message">{errors.email}</span>}
                    <input
                        type="password"
                        placeholder={t.passwordPlaceholder[lang]}
                        className={`auth-input ${errors.password ? 'input-error' : ' '}`}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}/>
                    {errors.password && <span className="error-message">{errors.password}</span>}
                </div>
                <a href="#" className="auth-page__link-forgot">{t.forgotPassword[lang]}</a>
            </form>
            <button type="submit" className="auth-page__btn-primary">{t.loginBtn[lang]}</button>
            <button type="button" onClick={onSwitchToRegister} className="auth-page__link">
                {t.registerLink[lang]}
            </button>
        </div>
    );
}