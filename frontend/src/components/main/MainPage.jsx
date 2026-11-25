import React, {useEffect, useRef, useState} from "react";
import "../../styles/mainPage/MainPage.css";
import "../../styles/mainPage/Calculator.css"
import "../../styles/mainPage/GoalSectionMain.css";
import "../../styles/mainPage/CalculationSummary.css";
import "../../styles/mainPage/MealBuilder.css";
import {translations} from "../../locales/translations.js";
import {mainContent} from "../../locales/mainContent.js";
import GoalCarousel from "./GoalCarousel.jsx";
import CaloriesCalculator from "./CaloriesCalculator.jsx";
import CalculationSummary from "./CalculationSummary.jsx";
import MealBuilder from "./MealBuilder.jsx";
import {goals} from "../../constants/GoalType.js";
import HeroIllustrationDesktop from "../../assets/illustrations/main-desktop.svg?react";
import HeroIllustrationMobile from "../../assets/illustrations/main-mobile.svg?react";


export default function MainPage({
                                     lang = 'ru',
                                     setCurrentRoute,
                                     isLoggedIn = false,
                                     resetScrollToCalc,
                                     shouldScrollToCalculator,
                                     onNavigateToCalculator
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

    const savedData = isLoggedIn ? JSON.parse(localStorage.getItem('userData') || '{}') : {};

    const [baseCalories, setBaseCalories] = useState(savedData.baseCalories || 0)
    const [goalIndex, setGoalIndex] = useState(savedData.goalIndex || 1);

    const currentGoal = goals[goalIndex];
    const finalDailyCalories = baseCalories ? Math.round(baseCalories * currentGoal.factor) : 0;
    const finalWeekCalories = finalDailyCalories ? finalDailyCalories * 7 : 0;

    const handlerSaveUserData = (calcData) => {
        if (isLoggedIn) {
            const existing = JSON.parse(localStorage.getItem('userData') || '{}');
            const dataToSave = {
                ...existing,
                ...calcData,
                goalIndex,
                baseCalories
            };
            localStorage.setItem('userData', JSON.stringify(dataToSave));
        }
    };

    return (
        <div className="main-page">
            <section className="main-page__hero-section">
                <div className="main-page__hero-background-wrapper">
                    <div className="main-page__hero-content">
                        <h1>{content.heroContentTitle[lang].textBlock1} <br/>
                            <span className="accent-text"> {content.heroContentTitle[lang].textBlock2}</span>
                            <span className="accent-text"> {content.heroContentTitle[lang].textBlock3}</span>
                        </h1>
                        <p className="main-page__hero-description">{content.heroContentDescription[lang]}</p>
                    </div>
                    <div className="main-page__hero-illustration">
                        <HeroIllustrationDesktop className="main-page__hero-illustration-img main-page__hero-illustration-img--desktop" />
                        <HeroIllustrationMobile className="main-page__hero-illustration-img main-page__hero-illustration-img--mobile" />
                    </div>
                </div>
                <div className="main-page__hero-plates">
                    <div className="main-page__dark-green-plate"></div>
                    <div className="main-page__light-green-plate"></div>
                </div>
            </section>
            <section className="main-page__calculator-section" id="calculator-section" ref={calculatorRef}>
                <CaloriesCalculator
                    lang={lang}
                    t={t}
                    content={content}
                    savedData={savedData}
                    setCurrentRoute={setCurrentRoute}
                    onSaveUserData={handlerSaveUserData}
                    onCalculate={(result) => setBaseCalories(result)}
                />
            </section>
            <section className="main-page__goal-section">
                <GoalCarousel goalIndex={goalIndex} setGoalIndex={setGoalIndex} lang={lang}/>
            </section>
            <section className="main-page__calculation-summary-section">
                <CalculationSummary
                    lang={lang}
                    content={content}
                    t={t}
                    finalDailyCalories={finalDailyCalories}
                    finalWeekCalories={finalWeekCalories}
                    setCurrentRoute={setCurrentRoute}
                />
            </section>
            <section className="main-page__meal-builder-section">
                <MealBuilder
                    lang={lang}
                    content={content}
                    t={t}
                    finalWeekCalories={finalWeekCalories}
                    currentGoal={currentGoal}
                    savedData={savedData}
                    onNavigateToCalculator={onNavigateToCalculator}
                />
            </section>
        </div>
    );
}