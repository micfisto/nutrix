import AddMealBtnIcon from "../../../assets/icons/add_meal.svg?react";
import RepeatMealIcon from "../../../assets/icons/repeat_meal.svg?react";
import ExchangeMealIcon from "../../../assets/icons/exchange.svg?react";
import DeleteMealIcon from "../../../assets/icons/delete_meal.svg?react";
import {MAX_MEALS_PER_DAY} from "../../../constants/MealBuilder.constants.js";

export default function MealPlans({
                                      lang,
                                      content,
                                      daysList,
                                      selectedDay,
                                      onSelectDay,
                                      dayMeals,
                                      onSelectMeal,
                                      onReplaceMeal,
                                      onDeleteMeal,
                                      onAddMeal}){
    return (
        <>
            <div className={"meal-builder__day-of-week"}>
                {daysList.map((day) => (
                    <button key={day.key}
                            type={"button"}
                            className={`meal-builder__day-btn ${selectedDay === day.key ? 'active' : ''}`}
                            onClick={() => onSelectDay(day.key)}>
                        {day.label}
                    </button>
                    //TODO: добавить слайдер дней недели для мобилки
                ))}
            </div>
            <div className={"meal-builder__meal-day-plan-container"}>
                {dayMeals.map((meal) => (
                    <article
                        key={meal.slotId}
                        role={"button"}
                        tabIndex={0}
                        className={`meal-card meal-card--${meal.mealType}`}
                        onClick={() => onSelectMeal(meal)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                onSelectMeal(meal);
                            }
                        }}
                    >
                        <div className={`meal-card__header meal-card__header--${meal.mealType}`}>
                                <span
                                    className={`meal-card__repeat-icon ${
                                        meal.isRepeated ? `meal-card__repeat-icon--active` : ""
                                    }`}
                                    title={meal.isRepeated ? `${content.repeatMealTitle[lang]}` : ""}
                                >
                                    <RepeatMealIcon className={`meal-card__repeat-icon--active--${meal.mealType}`}/>
                                </span>

                            {meal.primaryTag && (
                                <span className="meal-card__tag">{meal.primaryTag}</span>
                            )}

                            <div className="meal-card__actions">
                                <button
                                    type="button"
                                    className="meal-card__action-btn"
                                    title={`${content.replaceMealTitle[lang]}`}
                                    onClick={(e) => onReplaceMeal(e, meal.slotId, meal)}
                                >
                                    <ExchangeMealIcon/>
                                </button>
                                <button
                                    type="button"
                                    className="meal-card__action-btn"
                                    title={`${content.deleteMealTitle[lang]}`}
                                    onClick={(e) => onDeleteMeal(e, meal.slotId)}
                                >
                                    <DeleteMealIcon/>
                                </button>
                            </div>
                        </div>

                        <div className="meal-card__body">
                            <div
                                className="meal-card__image"
                                style={meal.imageUrl ? {backgroundImage: `url(${meal.imageUrl})`} : undefined}
                            />

                            <h3 className="meal-card__title">{meal.title}</h3>

                            {meal.ingredients && meal.ingredients.length > 0 && (
                                <p className="meal-card__ingredients-block">
                                    <strong
                                        className={"meal-card__ingredients-title"}>{content.ingredients[lang]}:
                                    </strong>{" "}
                                    <span className={"meal-card__ingredients"}>
                                            {meal.ingredients.map((ing) => ing.name).join(", ")}
                                        </span>
                                </p>
                            )}

                            {meal.nutrients && (
                                <div className="meal-card__nutrients">
                                    <div className="meal-card__kcal-block">
                                            <span
                                                className="meal-card__nutrient-label">{content.nutrients.kcal[lang]}</span>
                                        <span className="meal-card__pill meal-card__pill--kcal">
                                                {meal.nutrients.calories}
                                            </span>
                                    </div>

                                    <div className="meal-card__macros-row">
                                        <div className="meal-card__macro-item">
                                                <span
                                                    className="meal-card__nutrient-label">{content.nutrients.proteins[lang]}
                                                </span>
                                            <span className="meal-card__pill meal-card__pill--proteins">
                                                    {meal.nutrients.proteins}
                                                </span>
                                        </div>
                                        <div className="meal-card__macro-item">
                                                <span
                                                    className="meal-card__nutrient-label">{content.nutrients.fats[lang]}
                                                </span>
                                            <span className="meal-card__pill meal-card__pill--fats">
                                                    {meal.nutrients.fats}
                                                </span>
                                        </div>
                                        <div className="meal-card__macro-item">
                                                <span
                                                    className="meal-card__nutrient-label">{content.nutrients.carbs[lang]}
                                                </span>
                                            <span className="meal-card__pill meal-card__pill--carbs">
                                                    {meal.nutrients.carbs}
                                                </span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </article>
                ))}
                {dayMeals.length < MAX_MEALS_PER_DAY && (
                    <button type={"button"} className={"meal-builder__add-btn"} onClick={onAddMeal}>
                        <AddMealBtnIcon className={"meal-builder__add-btn-icon"}/>
                    </button>)}
            </div>
        </>
    );
}