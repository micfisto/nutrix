import React, {useState} from "react";
import {levels, activityInfoContent} from "../locales/activityInfoContent.js";
import '../styles/ActivityInfoPage.css';
import CircleArrowIcon from '../assets/icons/arrow_circle_right.svg?react'

export default function ActivityInfoPage({lang = 'ru', setCurrentRoute, onNavigateToCalculator}) {
    const content = activityInfoContent;

    const [cardIndex, setCardIndex] = useState(1);

    const handlePrevCard = () => {
        setCardIndex((prev) => (prev === 0 ? levels.length - 1 : prev - 1));
    };
    const handleNextCard = () => {
        setCardIndex((prev) => (prev === levels.length - 1 ? 0 : prev + 1));
    };

    const handleContinueClick = () => {
        if (onNavigateToCalculator)
            onNavigateToCalculator()
        else
            setCurrentRoute('main');
    }

    const prevIndex = (cardIndex - 1 + levels.length) % levels.length;
    const nextIndex = (cardIndex + 1) % levels.length;

    const visibleCard = [
        {...levels[prevIndex], modifier: 'activity-card--side', originalIndex: prevIndex},
        {...levels[cardIndex], modifier: 'activity-card--active', originalIndex: cardIndex},
        {...levels[nextIndex], modifier: 'activity-card--side', originalIndex: nextIndex},
    ];

    return (
        <div className='activity-info-page'>
            <section className="activity-info-page__hero hero-section">
                <div className="activity-info-page__hero-wrapper">
                    <div className="activity-info-page__illustration">

                    </div>
                    <h2 className="activity-info-page__hero hero-title">
                        {content.heroContentTitle[lang]}
                    </h2>
                    <p className="activity-info-page__hero hero description">
                        {content.heroContentDescription[lang]}
                    </p>
                </div>
            </section>
            <section className="activity-info-page__cards-section">
                <div className="activity-info-page__cards-carousel-wrapper">
                    <button type="button" className="carousel-arrow-btn-left"
                            onClick={handlePrevCard}>
                    </button>
                    <div className="activity-info-page__cards-container">
                        {visibleCard.map((card, index) => (
                            <div
                                key={index}
                                className={`activity-card ${card.modifier}`}
                                style={{backgroundColor: card.bgColor}}
                                onClick={() => setCardIndex(card.originalIndex)}
                            >
                                <h3 className="activity-card__title">{card.title[lang]}</h3>
                                <div className="activity-card__illustration">
                                    <img src={card.illustration} alt={card.title[lang]}/>
                                </div>
                                <p className="activity-card__text">{card.text[lang]}</p>
                            </div>
                        ))}
                    </div>
                    <button type="button" className="carousel-arrow-btn-right"
                            onClick={handleNextCard}>
                    </button>
                </div>
            </section>
            <section className="activity-info-page__continue-section">
                <div className="activity-info-page__continue-wrapper">
                    <h2 className="activity-info-page__continue-title">
                        {content.continueContentTitle[lang]}
                    </h2>
                    <p className="activity-info-page__continue-decription">
                        {content.continueContentDescription[lang]}
                    </p>
                    <button type="button" className="activity-info-page__continue-btn" onClick={handleContinueClick}>
                        {content.continueBtn[lang]}
                        <CircleArrowIcon className="activity-info-page__continue-btn-icon"/>
                    </button>
                </div>
            </section>
        </div>
    );
}