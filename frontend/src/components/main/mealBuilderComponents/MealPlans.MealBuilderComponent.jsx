import AddMealBtnIcon from "../../../assets/icons/add_meal.svg?react";
import RepeatMealIcon from "../../../assets/icons/repeat_meal.svg?react";
import ExchangeMealIcon from "../../../assets/icons/exchange.svg?react";
import DeleteMealIcon from "../../../assets/icons/delete_meal.svg?react";
import {MAX_MEALS_PER_DAY, INGREDIENT_UNITS} from "../../../constants/MealBuilder.constants.js";
import {useRef, useState} from "react";

function getUnitLabel(unit, content, lang) {
    const key =
        unit === INGREDIENT_UNITS.MILLILITER
            ? "milliliter"
            : unit === INGREDIENT_UNITS.PIECE
                ? "piece"
                : "gram";
    return content.ingredientUnits[key][lang];
}

function formatIngredient(ing, content, lang) {
    const amount = ing.amount ?? ing.amountInGrams ?? 0;
    return `${ing.name} — ${Math.round(amount)} ${getUnitLabel(ing.unit, content, lang)}`;
}

const SWIPE_THRESHOLD = 45;
const MAX_DRAG_OFFSET = 90;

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
                                      onAddMeal
                                  }) {
    const totalDays = daysList.length;
    const activeIndex = Math.max(0, daysList.findIndex((day) => day.key === selectedDay));
    const prevIndex = totalDays > 0 ? (activeIndex - 1 + totalDays) % totalDays : 0;
    const nextIndex = totalDays > 0 ? (activeIndex + 1) % totalDays : 0;

    const touchStartXRef = useRef(null);
    const touchStartYRef = useRef(null);
    const [dragOffsetX, setDragOffsetX] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const handlePrevDay = () => {
        if (!totalDays) return;
        onSelectDay(daysList[prevIndex].key);
    };

    const handleNextDay = () => {
        if (!totalDays) return;
        onSelectDay(daysList[nextIndex].key);
    };

    const handleTouchStart = (e) => {
        const touch = e.touches[0];
        if (!touch) return;
        touchStartXRef.current = touch.clientX;
        touchStartYRef.current = touch.clientY;
        setIsDragging(true);
    };

    const handleTouchMove = (e) => {
        if (touchStartXRef.current === null) return;
        const touch = e.touches[0];
        if (!touch) return;

        const rawDeltaX = touch.clientX - touchStartXRef.current;
        const rawDeltaY = touchStartYRef.current !== null ? touch.clientY - touchStartYRef.current : 0;

        if (Math.abs(rawDeltaX) > Math.abs(rawDeltaY) && Math.abs(rawDeltaX) > 10 && e.cancelable) {
            e.preventDefault();
        }

        const clampedDelta = Math.max(-MAX_DRAG_OFFSET, Math.min(MAX_DRAG_OFFSET, rawDeltaX));
        setDragOffsetX(clampedDelta);
    };

    const handleTouchEnd = () => {
        if (touchStartXRef.current === null) return;
        const finalOffset = dragOffsetX;

        touchStartXRef.current = null;
        touchStartYRef.current = null;
        setIsDragging(false);
        setDragOffsetX(0);

        if (finalOffset < -SWIPE_THRESHOLD) {
            handleNextDay();
        } else if (finalOffset > SWIPE_THRESHOLD) {
            handlePrevDay();
        }
    };

    const mobileVisibleDays = totalDays > 0
        ? [
            {...daysList[prevIndex], slot: "prev"},
            {...daysList[activeIndex], slot: "active"},
            {...daysList[nextIndex], slot: "next"},
        ]
        : [];

    return (
        <>
            <div className={"meal-builder__day-of-week"}>
                <div className={"meal-builder__days-desktop"}>
                    {daysList.map((day) => (
                        <button
                            key={day.key}
                            type={"button"}
                            className={`meal-builder__day-btn ${selectedDay === day.key ? "active" : ""}`}
                            onClick={() => onSelectDay(day.key)}
                        >
                            {day.label}
                        </button>
                    ))}
                </div>

                <div
                    className={`meal-builder__days-mobile ${isDragging ? "is-dragging" : ""}`}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    onTouchCancel={handleTouchEnd}>
                    {mobileVisibleDays.map((day) => (
                        <button
                            key={`${day.slot}-${day.key}`}
                            type={"button"}
                            className={`meal-builder__day-btn meal-builder__day-btn--${day.slot} ${
                                selectedDay === day.key ? "active" : ""
                            }`}
                            style={{transform: `translateX(${dragOffsetX}px)`}}
                            onClick={() => onSelectDay(day.key)}
                        >
                            {day.label}
                        </button>
                    ))}
                </div>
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
                                            {meal.ingredients.map((ing) => formatIngredient(ing, content, lang)).join(", ")}
                                        </span>
                                </p>
                            )}

                            {meal.nutrients && (
                                <div className="meal-card__nutrients">
                                    <div className="meal-card__kcal-block">
                                            <span
                                                className="meal-card__nutrient-label">{content.nutrients.kcal[lang]}</span>
                                        <span className="meal-card__pill meal-card__pill--kcal">
                                                {Math.round(meal.nutrients.calories)}
                                            </span>
                                    </div>

                                    <div className="meal-card__macros-row">
                                        <div className="meal-card__macro-item">
                                                <span
                                                    className="meal-card__nutrient-label">{content.nutrients.proteins[lang]}
                                                </span>
                                            <span className="meal-card__pill meal-card__pill--proteins">
                                                    {Math.round(meal.nutrients.proteins)}
                                                </span>
                                        </div>
                                        <div className="meal-card__macro-item">
                                                <span
                                                    className="meal-card__nutrient-label">{content.nutrients.fats[lang]}
                                                </span>
                                            <span className="meal-card__pill meal-card__pill--fats">
                                                    {Math.round(meal.nutrients.fats)}
                                                </span>
                                        </div>
                                        <div className="meal-card__macro-item">
                                                <span
                                                    className="meal-card__nutrient-label">{content.nutrients.carbs[lang]}
                                                </span>
                                            <span className="meal-card__pill meal-card__pill--carbs">
                                                    {Math.round(meal.nutrients.carbs)}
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