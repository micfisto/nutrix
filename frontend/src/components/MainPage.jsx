import React, {useState} from "react";
import "../styles/MainPage.css";
import {translations} from "../locales/translations.js";
import {mainPageTextContent} from "../locales/mainPageTextContent.js";
import {activitySteps} from "../constants/ActivitySteps.js";
import {goals} from "../constants/GoalType.js";
import {calculatorDailyCalories} from "../utils/calculateCalories.js";

export default function MainPage({lang, setCurrentRoute}) {
    const t = translations[lang];
    const mainPageContent = mainPageTextContent[lang];

    const [gender, setGender] = useState('male');
    const [age, setAge] = useState('');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [activityIndex, setActivityIndex] = useState(0);
    const [caloriesResult, setCaloriesResult] = useState(null);

    const [goalIndex, setGoalIndex] = useState(1);

    const currentlyActivity = activitySteps[activityIndex];
    const currentlyGoal = goals[goalIndex];

    const handlerCalculate = (e) => {
        e.preventDefault();
        const result = calculatorDailyCalories({
            gender, age, height, weight, activityLevel: currentlyActivity.value
        });
        setCaloriesResult(result);
    }

    const handlePrevGoal = () => {
        setGoalIndex((prev) => (prev === 0 ? goals.length - 1 : prev - 1));
    };

    const handleNextGoal = () => {
        setGoalIndex((prev) => (prev === goals.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="main-page">
            <section className="hero-section">
                <div className="hero-background-wrapper">
                    <div className="dark-green-plate"></div>
                    <div className="light-green-plate"></div>
                    <div className="hero-illustration">

                    </div>
                    <div className="hero-content">
                        <h1>{mainPageContent.heroContentTitle}</h1>
                        <p className="hero-description">{mainPageContent.heroContentDescription}</p>
                    </div>
                </div>
            </section>
            <section className="calculator-section" id="calculator-section">
                <div className="calculator-wrapper">
                    <h2>{mainPageContent.calculatorTitle}</h2>
                    <form className="calculator-form" onSubmit={handlerCalculate}>
                        <div className="gender-toggle">
                            <button type="button" className={`gender-btn ${gender === 'male' ? 'active' : ''}`}
                                    onClick={() => setGender('male')}>
                                {t.genderMale}
                            </button>
                            <button type="button" className={`gender-btn ${gender === 'female' ? 'active' : ''}`}
                                    onClick={() => setGender('female')}>
                                {t.genderFemale}
                            </button>
                        </div>
                        <div className="inputs-grid">
                            <input
                                type="number"
                                placeholder={t.ageLabel}
                                value={age}
                                onChange={(e) => setAge(e.target.value)}/>
                            <input
                                type="number"
                                placeholder={t.heightLabel}
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}/>
                            <input
                                type="number"
                                placeholder={t.weightLabel}
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}/>
                        </div>
                        <div className="activity-slider-container">
                            <span className="activity-title"> {mainPageContent.activityTitle}</span>
                            <label
                                className="activity-label"><strong>{currentlyActivity.label}</strong>
                            </label>
                            <input
                                type="range"
                                min="0"
                                max={activitySteps.length - 1}
                                step="1"
                                value={activityIndex}
                                onChange={(e) => setActivityIndex(Number(e.target.value))}
                                className="activity-styled-range"/>
                            <a href="#activity-info" className="activity-help-link"
                                    onClick={() => setCurrentRoute('activity-info')}>
                                {mainPageContent.activityInfoLink}
                            </a>
                            <button type="submit" className="calculate-submit-btn">
                                {mainPageContent.calcBtn}
                            </button>
                        </div>
                    </form>
                </div>
            </section>
            <section className="goal-section">
                <h2>{mainPageContent.goalCardsTitle}</h2>
                <div className="goals-carousel-wrapper">
                    <button type="button" className="carousel-arrow-btn-left"
                            onClick={handlePrevGoal}>
                    </button>

                    <div className="goals-cards-container">
                        <div
                            className="goal-card side-card"
                            onClick={() => setGoalIndex((goalIndex - 1 + goals.length) % goals.length)}>
                            {goals[(goalIndex - 1 + goals.length) % goals.length].label[lang]}
                        </div>

                        <div className="goal-card active-card">
                            {goals[goalIndex].label[lang]}
                        </div>

                        <div
                            className="goal-card side-card"
                            onClick={() => setGoalIndex((goalIndex + 1) % goals.length)}>
                            {goals[(goalIndex + 1) % goals.length].label[lang]}
                        </div>
                    </div>

                    <button type="button" className="carousel-arrow-btn-right"
                            onClick={handleNextGoal}>
                    </button>
                </div>
            </section>
        </div>
    );
}