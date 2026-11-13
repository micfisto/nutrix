import React, {useEffect, useState} from "react";
import {levels, activityInfoContent} from "../locales/activityInfoContent.js";
import '../styles/activityInfoPage/ActivityInfoPage.css';
import CircleArrowIcon from '../assets/icons/arrow_circle_right.svg?react';
import CarouselArrowBtnLeft from '../assets/icons/carousel_arrow_left.svg?react';
import CarouselArrowBtnRight from '../assets/icons/carousel_arrow_right.svg?react';
import {useSwipe} from "../hooks/useSwipe.js";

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

    const swipeHandlers = useSwipe(handleNextCard, handlePrevCard);


    const prevIndex = (cardIndex - 1 + levels.length) % levels.length;
    const nextIndex = (cardIndex + 1) % levels.length;

    const visibleCard = [
        {...levels[prevIndex], modifier: 'activity-card--side', originalIndex: prevIndex},
        {...levels[cardIndex], modifier: 'activity-card--active', originalIndex: cardIndex},
        {...levels[nextIndex], modifier: 'activity-card--side', originalIndex: nextIndex},
    ];

    return (
        <div className='activity-info-page'>
            <section className="activity-info-page__hero-section">
                <div className="activity-info-page__hero-wrapper">
                    <div className="activity-info-page__hero-content">
                        <h1 className="activity-info-page__hero-title">
                            {content.heroContentTitle[lang].textBlock1}
                            <br/>
                            <span className="accent-text">{content.heroContentTitle[lang].textBlock2}</span>
                        </h1>
                        <p className="activity-info-page__hero-description">
                            {content.heroContentDescription[lang]}
                        </p>
                    </div>
                    <div className="activity-info-page__illustration">

                    </div>
                </div>
            </section>
            <section className="activity-info-page__cards-section">
                <div className="activity-info-page__cards-carousel-wrapper">
                    <div className="activity-info-page__cards-container"
                         {...swipeHandlers}>
                        <button type="button" className="carousel-arrow-btn-left"
                                onClick={handlePrevCard}>
                            <CarouselArrowBtnLeft className="carousel-arrow-btn-left-icon"/>
                        </button>
                        {visibleCard.map((card, index) => (
                            <div
                                key={index}
                                className={`card ${card.modifier}`}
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
                        <button type="button" className="carousel-arrow-btn-right"
                                onClick={handleNextCard}>
                            <CarouselArrowBtnRight className="carousel-arrow-btn-right-icon"/>
                        </button>
                    </div>
                </div>
            </section>
            <section className="activity-info-page__continue-section">
                <div className="activity-info-page__continue-wrapper">
                    <h2 className="activity-info-page__continue-title">
                        {content.continueContentTitle[lang].textBlock1} <span
                        className="accent-text"> {content.continueContentTitle[lang].textBlock2}</span>
                    </h2>
                    <p className="activity-info-page__continue-description">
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