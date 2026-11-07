import React from 'react';
import {translations} from "../../locales/translations.js";
import {ALLERGENS} from "../../constants/Allergens.js";
import {globalError} from "../../utils/globalError.js";

export const UserDataStep = ({
                                 gender,
                                 setGender,
                                 birthDate,
                                 setBirthDate,
                                 height,
                                 setHeight,
                                 weight,
                                 setWeight,
                                 allergens,
                                 setAllergens,
                                 errors,
                                 onSubmit,
                                 onSkp: onSkip,
                                 lang = 'ru'
                             }) => {
    const t = translations;

    const VISIBLE_COUNT = 6;
    const displayedAllergens = ALLERGENS.slice(0, VISIBLE_COUNT);
    const toggleAllergen = (id) => {
        setAllergens(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const {hasErrors, globalErrorText} = globalError(errors, t, lang);

    return (<div className="auth-card">
            <div className="auth-card-header">
                <h2 className="auth-title">{t.registerStep2Title[lang]}</h2>
                <button type="button" onClick={onSkip} className="auth-skip-btn">
                    {t.skipBtn[lang]}
                </button>
            </div>
            <form onSubmit={onSubmit} className="auth-form" noValidate>
                <div className="field-group">
                    <label className="field-label">{t.genderLabel[lang]}</label>
                    <div className="pill-group">
                        {['male', 'female', 'none'].map((g) => {
                            const labels = {
                                male: t.genderMale[lang],
                                female: t.genderFemale[lang],
                                none: t.unspecified[lang]
                            };
                            const isActive = gender === g;
                            const activeClass = 'active-dark';
                            return (
                                <button
                                    key={g}
                                    type="button"
                                    className={`pill-btn ${isActive ? activeClass : ''}`}
                                    onClick={() => setGender(g)}
                                >{labels[g]}</button>
                            );
                        })}
                    </div>
                </div>
                <div className="triple-row">
                    <div className="input-field-wrapper">
                        <label className={`field-label ${errors.birthDate ? 'label-error' : ''}`}>
                            {t.birthDateLabel[lang]}
                        </label>
                        <input
                            type="date"
                            value={birthDate}
                            onChange={(e) => setBirthDate(e.target.value)}
                            className={`auth-input date-picker-input ${errors.birthDate ? 'input-error' : ''}`}
                        />
                    </div>

                    <div className="input-field-wrapper">
                        <label className={`field-label ${errors.height ? 'label-error' : ''}`}>
                            {t.heightLabel[lang]}
                        </label>
                        <input
                            type="number"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            className={`auth-input ${errors.height ? 'input-error' : ''}`}
                        />
                    </div>

                    <div className="input-field-wrapper">
                        <label className={`field-label ${errors.weight ? 'label-error' : ''}`}>
                            {t.weightLabel[lang]}
                        </label>
                        <input
                            type="number"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            className={`auth-input ${errors.weight ? 'input-error' : ''}`}
                        />
                    </div>
                </div>

                <div className="field-group">
                    <label className="field-label">{t.allergensLabel[lang]}</label>
                    <div className="allergens-grid">
                        {displayedAllergens.map((item) => {
                            const isSelected = allergens.includes(item.id);
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={`pill-btn ${isSelected ? 'active-orange' : ''}`}
                                    onClick={() => toggleAllergen(item.id)}>
                                    {item.label[lang] || item.label.ru}
                                </button>
                            );
                        })}
                    </div>
                </div>
                <p className="allergens-hint">{t.allergensHint[lang]}</p>
                <button type="submit" className="auth-btn-primary">{t.registerFinalBtn[lang]}</button>
                <button type="button" className="auth-clear-data-btn">{t.clearDataBtn[lang]}</button>
                {hasErrors && (
                    <div className="error-field">
                        {globalErrorText}
                    </div>
                )}
            </form>
        </div>
    );
}