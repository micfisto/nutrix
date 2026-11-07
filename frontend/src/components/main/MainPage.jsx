import React, {useEffect, useRef, useState} from "react";
import "../../styles/MainPage.css";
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

    const savedData = isLoggedIn ? JSON.parse(localStorage.getItem('userData')) || '{}' : {};

    const [goalIndex, setGoalIndex] = useState(savedData.goalIndex || 1);

    const handlerSaveUserData = (calcData) => {
        if(isLoggedIn){
            const dataToSave = {
                ...calcData,
                goalIndex
            };
            localStorage.setItem('userData', JSON.stringify(dataToSave));
        }
    };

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
                <CaloriesCalculator
                lang={lang}
                t={t}
                content={content}
                savedData={savedData}
                setCurrentRoute={setCurrentRoute}
                onSaveUserData={handlerSaveUserData}
                />
            </section>
            <section className="goal-section">
                <h2>{content.goalCardsTitle[lang]}</h2>
                <GoalCarousel goalIndex={goalIndex} setGoalIndex={setGoalIndex} lang={lang}/>
            </section>
        </div>
    );
}