import {useState} from "react";
import { ALLERGENS } from "../../constants/Allergens.js";
import CloseIcon from "../../assets/icons/close_small.svg?react";

export default function UserProfileFolder({
                                              lang,
                                              setCurrentRoute,
                                              content,
                                              mealPlans = [],
                                              allAllergens = ALLERGENS,
                                              selectedAllergens = [],
                                              onToggleAllergen,
                                              onDownloadPlan,
                                              onEditPlan,
                                              onDeletePlan,
                                              onNavigateToCalculator
                                          }) {
    const [activeTab, setActiveTab] = useState("meals");

    const availableAllergens = allAllergens.filter(
        (item) => !selectedAllergens.some((selected) => selected.id === item.id)
    );

    const handlerRationClick = () => {
        if (onNavigateToCalculator)
            onNavigateToCalculator();
        else
            setCurrentRoute('main');
    };

    return (
        <div className="profile-page__folder-wrapper">
            <div className={`folder__my-meal-plan ${activeTab === "meals" ? "active" : "hidden"}`}>
                <button
                    className="bookmark-plate-btn"
                    type="button"
                    onClick={() => setActiveTab("meals")}
                >
                    {content.myMealPlans[lang]}
                </button>

                <div className="folder-data-container">
                    {mealPlans.length === 0 ? (
                        <div className="my-meals-empty">
                            <p className="my-meals-empty__text">
                                {content.noSavedPlans?.[lang]}
                            </p>
                            <button
                                type="button"
                                className="my-meals-empty__btn"
                                onClick={handlerRationClick}
                            >
                                {content.buildMenuBtn?.[lang]}
                            </button>
                        </div>
                    ) : (
                        <div className="my-meals-wrapper">
                            <ul className="my-meals-list">
                                {mealPlans.map((plan, index) => (
                                    <li key={plan.id ?? index} className="my-meals-list__item">
                                        <span className="my-meals-list__title">
                                            {plan.title || `№${index + 1}. WEEK MEAL PLAN`}
                                        </span>

                                        <div className="folder-btn-group my-meals-list__actions">
                                            <button
                                                type="button"
                                                className="my-meals-list__action-btn"
                                                onClick={() => onDownloadPlan?.(plan)}
                                                aria-label="Download"
                                            >
                                                ↓
                                            </button>
                                            <button
                                                type="button"
                                                className="my-meals-list__action-btn"
                                                onClick={() => onEditPlan?.(plan)}
                                                aria-label="Edit"
                                                style={{display:"none"}}
                                            >
                                                ✎
                                            </button>
                                            <button
                                                type="button"
                                                className="my-meals-list__action-btn"
                                                onClick={() => onDeletePlan?.(plan.id)}
                                                aria-label="Delete"
                                            >
                                                🗑
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>

            <div className={`folder__my-allergens ${activeTab === "allergens" ? "active" : "hidden"}`}>
                <button
                    className="bookmark-plate-btn"
                    type="button"
                    onClick={() => setActiveTab("allergens")}
                >
                    {content.myAllergens[lang]}
                </button>

                <div className="folder-data-container">
                    <div className="my-allergens-wrapper">
                        <div className="user-selected-allergens">
                            {selectedAllergens.map((allergen) => (
                                <button
                                    key={allergen.id}
                                    type="button"
                                    className="allergen-chip allergen-chip--selected"
                                    onClick={() => onToggleAllergen?.(allergen)}
                                >
                                    <span>{allergen.label?.[lang] ?? allergen.name?.[lang] ?? allergen.id}</span>
                                    <CloseIcon className="allergen-chip__remove"/>
                                </button>
                            ))}
                        </div>

                        <div className="user-available-allergens-section">
                            <span className="user-available-allergens__label">
                                {content.allergensLabel[lang]}
                            </span>

                            <div className="user-available-allergens">
                                {availableAllergens.map((allergen) => (
                                    <button
                                        key={allergen.id}
                                        type="button"
                                        className="allergen-chip"
                                        onClick={() => onToggleAllergen?.(allergen)}
                                    >
                                       <span>
                                           {allergen.label?.[lang] ?? allergen.name?.[lang] ?? allergen.id}
                                       </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}