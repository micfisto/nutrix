import React, {useEffect, useRef, useState} from "react";
import "../styles/MainPage.css";
import {translations} from "../locales/translations.js";
import {mainContent} from "../locales/mainContent.js";
import {activitySteps} from "../constants/ActivitySteps.js";
import {goals} from "../constants/GoalType.js";
import {calculatorDailyCalories} from "../utils/calculateCalories.js";
import {validateAge, validateHeight, validateWeight} from "../utils/validators.js";
import {globalError} from "../utils/globalError.js";
import {levels} from "../locales/activityInfoContent.js";

export default function MainPage({
                                     lang = 'ru',
                                     setCurrentRoute,
                                     isLoggedIn = false,
                                     resetScrollToCalc,
                                     shouldScrollToCalculator
                                 }) {
    const t = translations;
    const content = mainContent;

    const calculatorRef = useRef(null);
    useEffect(() => {
        if (shouldScrollToCalculator && calculatorRef.current) {
            calculatorRef.current.scrollIntoView({behavior: "smooth"});
            if (resetScrollToCalc) {
                resetScrollToCalc();
            }
        }
    }, [shouldScrollToCalculator, resetScrollToCalc]);

    const savedData = isLoggedIn ? JSON.parse(localStorage.getItem('userData')) || '{}' : {};

    const [gender, setGender] = useState(savedData.gender || 'male');
    const [age, setAge] = useState(Number(savedData.age) || '');
    const [height, setHeight] = useState(Number(savedData.height) || '');
    const [weight, setWeight] = useState(Number(savedData.weight) || '');
    const [activityIndex, setActivityIndex] = useState(Number(savedData.activityIndex) || 0);
    const [caloriesResult, setCaloriesResult] = useState(Number(savedData.caloriesResult) || null);
    const [goalIndex, setGoalIndex] = useState(savedData.goalIndex || 1);

    const [errors, setErrors] = useState({});

    const currentlyActivity = activitySteps[activityIndex] || activitySteps[0];
    const currentlyGoal = goals[goalIndex] || goals[1];


    useEffect(() => {
        if (isLoggedIn) {
            const dataToSave = {
                gender, age, height, weight, activityIndex, goalIndex, caloriesResult
            };
            localStorage.setItem('userData', JSON.stringify(dataToSave));
        }
    }, [gender, age, height, weight, activityIndex, goalIndex, caloriesResult, isLoggedIn]);

    const handlerCalculate = (e) => {
        e.preventDefault();
        const newErrors = {};
        const ageErr = validateAge(age, true, lang);
        const heightErr = validateHeight(height, true, lang);
        const weightErr = validateWeight(weight, true, lang);

        if (ageErr) newErrors.age = ageErr;
        if (heightErr) newErrors.height = heightErr;
        if (weightErr) newErrors.weight = weightErr;

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;

        const result = calculatorDailyCalories({
            gender, age, height, weight, activityLevel: currentlyActivity.value
        });
        const payload = {
            gender,
            age: Number(age),
            height: Number(height),
            weight: Number(weight),
            activityLevel: currentlyActivity.value,
            goal: currentlyGoal.id || currentlyGoal.value,
            caloriesResult: result
        };

        console.log("Данные собраны и готовы для отправки на сервер:", payload)
        setCaloriesResult(result);
    }

    const handleResetCalculation = () => {
        setCaloriesResult(null);
        setErrors({})
    };

    const handlePrevGoal = () => {
        setGoalIndex((prev) => (prev === 0 ? goals.length - 1 : prev - 1));
    };

    const handleNextGoal = () => {
        setGoalIndex((prev) => (prev === goals.length - 1 ? 0 : prev + 1));
    };

    const prevIndex = (goalIndex - 1 + levels.length) % levels.length;
    const nextIndex = (goalIndex + 1) % levels.length;

    const visibleCard = [
        {...goals[prevIndex], modifier: 'goal-card--side', originalIndex: prevIndex},
        {...goals[goalIndex], modifier: 'goal-card--active', originalIndex: goalIndex},
        {...goals[nextIndex], modifier: 'goal-card--side', originalIndex: nextIndex}
    ];

    const {hasErrors, globalErrorText} = globalError(errors, t, lang);

    return (
        <div className="main-page">
            <section className="hero-section">
                <div className="hero-background-wrapper">
                    <div className="hero-illustration">

                    </div>
                    <div className="dark-green-plate"></div>
                    <div className="light-green-plate"></div>
                    <div className="hero-content">
                        <h1>{content.heroContentTitle[lang]}</h1>
                        <p className="hero-description">{content.heroContentDescription[lang]}</p>
                    </div>
                </div>
            </section>
            <section className="calculator-section" id="calculator-section">
                <div className="calculator-wrapper">
                    {!caloriesResult ? (
                        <>
                            <h2>{content.calculatorTitle[lang]}</h2>
                            <form className="calculator-form" onSubmit={handlerCalculate}>
                                <div className="gender-toggle">
                                    <button type="button" className={`gender-btn ${gender === 'male' ? 'active' : ''}`}
                                            onClick={() => setGender('male')}>
                                        {t.genderMale[lang]}
                                    </button>
                                    <button type="button"
                                            className={`gender-btn ${gender === 'female' ? 'active' : ''}`}
                                            onClick={() => setGender('female')}>
                                        {t.genderFemale[lang]}
                                    </button>
                                </div>
                                <div className="inputs-grid">
                                    <label className={`field-label ${errors.age ? 'label-error' : ''}`}>
                                        {t.ageLabel[lang]}
                                    </label>
                                    <input
                                        type="number"
                                        value={age}
                                        onChange={(e) => setAge(e.target.value)}/>
                                    <label className={`field-label ${errors.height ? 'label-error' : ''}`}>
                                        {t.heightLabel[lang]}
                                    </label>
                                    <input
                                        type="number"
                                        value={height}
                                        onChange={(e) => setHeight(e.target.value)}/>
                                    <label className={`field-label ${errors.weight ? 'label-error' : ''}`}>
                                        {t.weightLabel[lang]}
                                    </label>
                                    <input
                                        type="number"
                                        value={weight}
                                        onChange={(e) => setWeight(e.target.value)}/>
                                </div>
                                <div className="activity-slider-container">
                                    <span className="activity-title"> {content.activityTitle[lang]}</span>
                                    <label
                                        className="activity-label"><strong>{currentlyActivity.label[lang]}</strong>
                                    </label>
                                    <input
                                        type="range"
                                        min="0"
                                        max={activitySteps.length - 1}
                                        step="1"
                                        value={activityIndex}
                                        onChange={(e) => setActivityIndex(Number(e.target.value))}
                                        className="activity-styled-range"/>
                                    <a href="#" className="activity-help-link"
                                       onClick={(e) => {
                                           e.preventDefault();
                                           setCurrentRoute('activity-info');
                                       }}>
                                        {content.activityInfoLink[lang]}
                                    </a>
                                    <button type="submit" className="calculate-submit-btn">
                                        {content.calcBtn[lang]}
                                    </button>
                                    {hasErrors && (
                                        <div className="error-field">
                                            {globalErrorText}
                                        </div>
                                    )}
                                </div>
                            </form>
                        </>
                    ) : (
                        <div className="calculator-result-card">
                            <h3 className="result-title">{t.dailyCalorieTitle[lang]}</h3>
                            <div className="result-value">
                                {caloriesResult} {t.kcal[lang]}
                            </div>
                            <button
                                type="button"
                                className="calculate-submit-btn reset-btn"
                                onClick={handleResetCalculation}
                            >
                                {t.recalculate[lang]}
                            </button>
                        </div>
                    )
                    }
                </div>
            </section>
            <section className="goal-section">
                <h2>{content.goalCardsTitle[lang]}</h2>
                <div className="goals-carousel-wrapper">
                    <button type="button" className="carousel-arrow-btn-left"
                            onClick={handlePrevGoal}>
                    </button>

                    <div className="goals-cards-container">
                        {visibleCard.map((card, index) => (
                            <div
                                key={index}
                                className={`goal-card ${card.modifier}`}
                                style={{backgroundColor: card.bgColor}}
                                onClick={() => setGoalIndex(card.originalIndex)}
                            >
                                <h3 className="goal-card__title">{card.label[lang]}</h3>
                            </div>
                        ))}
                    </div>

                    <button type="button" className="carousel-arrow-btn-right"
                            onClick={handleNextGoal}>
                    </button>
                </div>
            </section>
        </div>
    );
}