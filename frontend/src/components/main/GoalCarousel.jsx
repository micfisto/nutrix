import React from 'react';
import {goals} from "../../constants/GoalType.js";
import {mainContent as content} from "../../locales/mainContent.js";

export default function GoalCarousel({goalIndex, setGoalIndex, lang = 'ru'}) {
    const handlePrevGoal = () => {
        setGoalIndex((prev) => (prev === 0 ? goals.length - 1 : prev - 1));
    };

    const handleNextGoal = () => {
        setGoalIndex((prev) => (prev === goals.length - 1 ? 0 : prev + 1));
    };

    const prevIndex = (goalIndex - 1 + goals.length) % goals.length;
    const nextIndex = (goalIndex + 1) % goals.length;

    const visibleCard = [
        {...goals[prevIndex], modifier: 'goal-card--side', originalIndex: prevIndex},
        {...goals[goalIndex], modifier: 'goal-card--active', originalIndex: goalIndex},
        {...goals[nextIndex], modifier: 'goal-card--side', originalIndex: nextIndex}
    ];

    return (
        <div className="goals__carousel-wrapper">
            <h2 className="goals__title">{content.goalCardsTitle[lang]}</h2>
            <div className="goals__carousel">
                <button type="button" className="carousel-arrow-btn-left"
                        onClick={handlePrevGoal}>
                </button>

                <div className="goals__cards-container">
                    {visibleCard.map((card, index) => (
                        <div
                            key={index}
                            className={`card ${card.modifier}`}
                            style={{backgroundColor: card.bgColor}}
                            onClick={() => setGoalIndex(card.originalIndex)}
                        >
                            <h3 className="goal__card-title">{card.label[lang]}</h3>
                        </div>
                    ))}
                </div>

                <button type="button" className="carousel-arrow-btn-right"
                        onClick={handleNextGoal}>
                </button>
            </div>
        </div>
    );
}