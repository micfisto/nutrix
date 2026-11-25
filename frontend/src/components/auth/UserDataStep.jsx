import React from 'react';
import {translations} from "../../locales/translations.js";
import {ALLERGENS} from "../../constants/Allergens.js";
import {globalError} from "../../utils/globalError.js";
import {GENDER_TYPES} from "../../constants/Genders.js";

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
                                 onSkip,
                                 onClear,
                                 serverError,
                                 lang = 'ru',
                                 onBlurField
                             }) => {
    const t = translations;

    const VISIBLE_COUNT = 6;
    const displayedAllergens = ALLERGENS.slice(0, VISIBLE_COUNT);
    const toggleAllergen = (id) => {
        setAllergens(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const genders = [GENDER_TYPES.MALE, GENDER_TYPES.FEMALE, GENDER_TYPES.NONE];

    const {hasErrors, globalErrorText} = globalError(errors, t, lang);

    return (<div className="auth-card">
            <div className="auth-page__card-header">
                <h2 className="auth-page__title">{t.registerStep2Title[lang]}</h2>
                <button type="button" onClick={onSkip} className="auth-page__skip-btn">
                    {t.skipBtn[lang]}
                </button>
            </div>
            <form onSubmit={onSubmit} className="auth-page__form-register-step2" noValidate>
                <div className="auth-page__user-data-wrapper">
                    <label className="auth-page__label">{t.genderLabel[lang]}</label>
                    <div className="auth-page__grid">
                        {genders.map((g) => {
                            const labels = {
                                [GENDER_TYPES.MALE]: t.genderMale[lang],
                                [GENDER_TYPES.FEMALE]: t.genderFemale[lang],
                                [GENDER_TYPES.NONE]: t.unspecified[lang]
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
                <div className="auth-page__user-data-wrapper">
                    <div className="auth-page__grid auth-page__grid--inputs">
                        <label className={`auth-page__label ${errors.birthDate ? 'label-error' : ''}`}>
                            {t.birthDateLabel[lang]}
                        </label>

                        <label className={`auth-page__label ${errors.height ? 'label-error' : ''}`}>
                            {t.heightLabel[lang]}
                        </label>

                        <label className={`auth-page__label ${errors.weight ? 'label-error' : ''}`}>
                            {t.weightLabel[lang]}
                        </label>
                    </div>
                    <div className="auth-page__grid auth-page__grid--inputs">
                        <input
                            type="date"
                            value={birthDate ?? ''}
                            onChange={(e) => setBirthDate(e.target.value)}
                            onBlur={() => onBlurField?.('birthDate')}
                            className={`auth-page__date-picker ${errors.birthDate ? 'input-error' : ''}`}
                        />

                        <input
                            type="text"
                            value={height ?? ''}
                            onChange={(e) => setHeight(e.target.value)}
                            onBlur={() => onBlurField?.('height')}
                            className={`auth-page__input-step2 ${errors.height ? 'input-error' : ''}`}
                        />

                        <input
                            type="text"
                            value={weight ?? ''}
                            onChange={(e) => setWeight(e.target.value)}
                            onBlur={() => onBlurField?.('weight')}
                            className={`auth-page__input-step2 ${errors.weight ? 'input-error' : ''}`}
                        />
                    </div>
                </div>
                <div className="auth-page__user-data-wrapper">
                    <label className="auth-page__label">{t.allergensLabel[lang]}</label>
                    <div className="auth-page__grid">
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
                <p className="auth-page__allergens-hint">{t.allergensHint[lang]}</p>
                <button type="submit" className="auth-page__btn-primary">{t.registerFinalBtn[lang]}</button>
                {serverError && <div className="error-field" role="alert">{serverError}</div>}
                <button type="button" onClick={(e) => {
                    e.preventDefault();
                    onClear();
                }}
                        className="auth-page__clear-data-btn">{t.clearDataBtn[lang]}
                </button>
                {hasErrors && (
                    <div className="error-field">
                        {globalErrorText}
                    </div>
                )}
            </form>
        </div>
    );
}