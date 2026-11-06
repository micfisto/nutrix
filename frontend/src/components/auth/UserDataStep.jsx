import React, {useState} from 'react';
import {translations} from "../../locales/translations.js";
import {ALLERGENS} from "../../constants/Allergens.js";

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
                                 onClear,
                                 lang = 'ru'
                             }) => {
    const t = translations[lang];

    const VISIBLE_COUNT = 6;
    const displayedAllergens = ALLERGENS.slice(0, VISIBLE_COUNT);
    const toggleAllergen = (id) => {
        setAllergens(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    return (<div className="auth-card">
            <div className="auth-card-header">
                <h2 className="auth-title">{t.registerStep2Title}</h2>
                <button type="button" onClick={onSkip} className="auth-skip-btn">
                    {t.skipBtn}
                </button>
            </div>
            <form onSubmit={onSubmit} className="auth-form" noValidate>
                <div className="field-group">
                    <label className="field-label">{t.genderLabel}</label>
                    <div className="pill-group">
                        {['male', 'female', 'none'].map((g) => {
                            const labels = {male: t.genderMale, female: t.genderFemale, none: t.unspecified};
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
                        <label className="field-label">{t.birthDateLabel}</label>
                        <input
                            type="date"
                            value={birthDate}
                            onChange={(e) => setBirthDate(e.target.value)}
                            className={`auth-input date-picker-input ${errors.birthDate ? 'input-error' : ''}`}
                        />
                        {errors.birthDate && <span className="error-message">{errors.birthDate}</span>}
                    </div>

                    <div className="input-field-wrapper">
                        <label className="field-label">{t.heightLabel}</label>
                        <input
                            type="number"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            className={`auth-input ${errors.height ? 'input-error' : ''}`}
                        />
                        {errors.height && <span className="error-message">{errors.height}</span>}
                    </div>

                    <div className="input-field-wrapper">
                        <label className="field-label">{t.weightLabel}</label>
                        <input
                            type="number"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            className={`auth-input ${errors.weight ? 'input-error' : ''}`}
                        />
                        {errors.weight && <span className="error-message">{errors.weight}</span>}
                    </div>
                </div>

                <div className="field-group">
                    <label className="field-label">{t.allergensLabel}</label>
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
                <p>{t.allergensHint}</p>
                <button type="submit" className="auth-btn-primary">{t.registerFinalBtn}</button>
                <button type="button" className="auth-clear-data-btn">{t.clearDataBtn}</button>
            </form>
        </div>
    );
}