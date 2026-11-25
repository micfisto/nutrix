import {DAYS_OF_WEEK, INGREDIENT_UNITS} from "../../../constants/MealBuilder.constants.js";

function getUnitLabel(unit, content, lang) {
    // TODO: вынести в utils/mealPlan.utils.js
    const key =
        unit === INGREDIENT_UNITS.MILLILITER
            ? "milliliter"
            : unit === INGREDIENT_UNITS.PIECE
                ? "piece"
                : "gram";
    return content.ingredientUnits[key][lang];
}

export default function Ingredients({lang, content, dailyIngredientsList, weeklyIngredientsList}) {
    return (
        <div className={"meal-builder__ingredients-wrapper"}>
            <div className={"meal-builder__ingredients-title-plate"}>
                <h4 className={"meal-builder__ingredients-title"}>
                    {content.ingredients[lang]}
                </h4>
            </div>
            <div className={"meal-builder__ingredients-container"}>
                {dailyIngredientsList.map((dayItem) => {
                    const isWeekend =
                        dayItem.dayKey === DAYS_OF_WEEK.SATURDAY ||
                        dayItem.dayKey === DAYS_OF_WEEK.SUNDAY;

                    return (
                        <div key={dayItem.dayKey} className={"ingredients-day-card"}>
                            <div
                                className={`ingredients-day-card__header ${
                                    isWeekend ? "ingredients-day-card__header--weekend" : ""
                                }`}
                            >
                                <h5 className={"ingredients-day-card__title"}>
                                    {dayItem.dayLabel}
                                </h5>
                            </div>

                            <div className={"ingredients-day-card__body"}>
                                {dayItem.ingredients.length > 0 ? (
                                    <ul className={"ingredients-day-card__list"}>
                                        {dayItem.ingredients.map((ing) => (
                                            <li key={ing.name} className={"ingredients-day-card__item"}>
                                                <span className={"ingredients-day-card__name"}>{ing.name}</span>
                                                <span className={"ingredients-day-card__amount"}>
                                                      {Math.round(ing.amount ?? ing.amountInGrams ?? 0)} {getUnitLabel(ing.unit, content, lang)}
                                    </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className={"ingredients-day-card__empty-list"}>
                                        <p>{content.noMeals[lang]}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
                <div className={"ingredients-day-card ingredients-summary-card"}>
                    <div className={"ingredients-day-card__header ingredients-day-card__header--summary"}>
                        <h5 className={"ingredients-day-card__title"}>
                            {content.total[lang]}
                        </h5>
                    </div>
                    <div className={"ingredients-summary-card__body"}>
                        {weeklyIngredientsList.length > 0 ? (
                            <ul className={"ingredients-day-card__list"}>
                                {weeklyIngredientsList.map((ing) => (
                                    <li key={`${ing.name}-${ing.unit}`} className={"ingredients-day-card__item"}>
                                        <span className={"ingredients-day-card__name"}>{ing.name}</span>
                                        <span className={"ingredients-day-card__amount"}>
                                            {Math.round(ing.amount)} {getUnitLabel(ing.unit, content, lang)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className={"ingredients-day-card__empty-list"}>
                                <p>{content.noMeals[lang]}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}