import React, {useEffect, useRef, useState} from "react";
import "../../styles/mainPage/MainPage.css";
import "../../styles/mainPage/Calculator.css"
import "../../styles/mainPage/GoalSectionMain.css";
import "../../styles/mainPage/RationSelection.css";
import {translations} from "../../locales/translations.js";
import {mainContent} from "../../locales/mainContent.js";
import GoalCarousel from "./GoalCarousel.jsx";
import CaloriesCalculator from "./CaloriesCalculator.jsx";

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

    const savedData = isLoggedIn ? JSON.parse(localStorage.getItem('userData') || '{}') : {};

    const [goalIndex, setGoalIndex] = useState(savedData.goalIndex || 1);

    const handlerSaveUserData = (calcData) => {
        if (isLoggedIn) {
            const dataToSave = {
                ...calcData,
                goalIndex
            };
            localStorage.setItem('userData', JSON.stringify(dataToSave));
        }
    };

    return (
        <div className="main-page">
            <section className="main-page__hero-section">
                <div className="main-page__hero-plates">
                    <div className="main-page__dark-green-plate"></div>
                    <div className="main-page__light-green-plate"></div>
                </div>
                <div className="main-page__hero-background-wrapper">
                    <div className="main-page__hero-content">
                        <h1>{content.heroContentTitle[lang].textBlock1} <br/>
                            <span className="accent-text"> {content.heroContentTitle[lang].textBlock2}</span>
                            <span className="accent-text"> {content.heroContentTitle[lang].textBlock3}</span>
                        </h1>
                        <p className="main-page__hero-description">{content.heroContentDescription[lang]}</p>
                    </div>
                    <div className="main-page__hero-illustration">

                    </div>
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
                />
            </section>
            <section className="main-page__goal-section">
                <GoalCarousel goalIndex={goalIndex} setGoalIndex={setGoalIndex} lang={lang}/>
            </section>
            <section className="main-page__ration-selection-section">
            </section>
        </div>
    );
}