import {useEffect, useState} from "react";
import {
    MEAL_KEYS,
    DAYS_OF_WEEK,
    MEAL_TYPES,
    MAX_MEALS_PER_DAY,
    SNACKS_LIMITS,
    DAYS_ORDER,
    INGREDIENT_UNITS
} from "../../constants/MealBuilder.constants.js";
import {createMealPLanRequestDto} from "../../dtos/mealPlanRequest.dto.js";
import {createMealPlanResponseDto, mapRecipeToCardDto} from "../../dtos/mealPlanResponse.dto.js";
import {api} from "../../services/api.js";
import {getServerErrorMessage} from "../../locales/serverErrors.js";
import {openMealPlanPrint} from "../../utils/mealPlanPdf.js";
import Ingredients from "./mealBuilderComponents/Ingredients.MealBuilderComponent.jsx";
import MealPlans from "./mealBuilderComponents/MealPlans.MealBuilderComponent.jsx";

function recalculateRepeats(entries) {
    const counts = {};
    for (const entry of entries)
        for (const meal of entry.meals)
            counts[meal.recipeId] = (counts[meal.recipeId] || 0) + 1;

    const repeatedIds = [];
    for (const recipeId of Object.keys(counts))
        if (counts[recipeId] > 1)
            repeatedIds.push(recipeId)

    const result = [];
    for (const entry of entries) {
        const updatedMeals = [];
        for (const meal of entry.meals) {
            updatedMeals.push({
                ...meal,
                isRepeated: repeatedIds.includes(meal.recipeId),
            });
        }
        result.push({
            ...entry,
            meals: updatedMeals,
        });
    }

    return result;
}

// TODO: вынести в utils/mealPlan.utils.js
function getNextMealTypeForDay(dayMeals, mealsConfig) {
    const existingTypes = new Set(dayMeals.map((meal) => meal.mealType));

    if (mealsConfig[MEAL_KEYS.BREAKFAST] && !existingTypes.has(MEAL_TYPES.BREAKFAST)) {
        return MEAL_TYPES.BREAKFAST;
    }
    if (mealsConfig[MEAL_KEYS.LUNCH] && !existingTypes.has(MEAL_TYPES.LUNCH)) {
        return MEAL_TYPES.LUNCH;
    }
    if (mealsConfig[MEAL_KEYS.DINNER] && !existingTypes.has(MEAL_TYPES.DINNER)) {
        return MEAL_TYPES.DINNER;
    }

    return MEAL_TYPES.SNACK;
}

function adaptRecipeToRawMeal(recipe) {
    const mealType = (recipe.tags || []).find((tag) =>
        [MEAL_TYPES.BREAKFAST, MEAL_TYPES.LUNCH, MEAL_TYPES.DINNER, MEAL_TYPES.SNACK].includes(tag)
    ) || MEAL_TYPES.SNACK;

    const n = recipe.nutrientsPerServing || {};

    return {
        recipeId: recipe.id,
        mealType,
        title: recipe.title,
        ingredients: (recipe.ingredients || [])
            .map((item) => ({
                name: item.ingredient?.name,
                amount: Math.round(item.amount ?? 0),
                amountInGrams: item.amountInGrams !== undefined && item.amountInGrams !== null
                    ? Math.round(item.amountInGrams)
                    : undefined,
                unit: item.unit,
            }))
            .filter((item) => item.name),
        nutrients: {
            calories: Math.round(n.calories ?? 0),
            proteins: Math.round(n.protein ?? 0),
            fats: Math.round(n.fat ?? 0),
            carbs: Math.round(n.carbs ?? 0),
        },
        instructions: recipe.instructions || [],
        tags: recipe.tags || [],
    };
}

// TODO: вынести в utils/mealPlan.utils.js
function getMealTagText(mealType, content, lang) {
    const key = content.mealTags[mealType] ? mealType : MEAL_TYPES.SNACK;
    return content.mealTags[key][lang].toUpperCase();
}

export default function MealBuilder({
                                        lang,
                                        t,
                                        content,
                                        finalWeekCalories,
                                        savedData,
                                        currentGoal,
                                        onNavigateToCalculator
                                    }) {
    const [targetCalories, setTargetCalories] = useState(finalWeekCalories);
    const [goal, setGoal] = useState(currentGoal);
    const [mealsConfig, setMealsConfig] = useState({
        [MEAL_KEYS.BREAKFAST]: true,
        [MEAL_KEYS.LUNCH]: true,
        [MEAL_KEYS.DINNER]: true,
        [MEAL_KEYS.SNACKS]: SNACKS_LIMITS.DEFAULT,
        [MEAL_KEYS.COOKING_FOR_FEW_DAYS]: true
    });

    useEffect(() => {
        if (finalWeekCalories > 0) {
            setTargetCalories(finalWeekCalories);
        }
    }, [finalWeekCalories]);

    useEffect(() => {
        setGoal(currentGoal)
    }, [currentGoal]);

    const [selectedDay, setSelectedDay] = useState(DAYS_OF_WEEK.MONDAY);
    const daysList = DAYS_ORDER.map((dayKey) => ({
        key: dayKey,
        label: content.daysOfWeek[dayKey][lang]
    }));

    const [mealPlan, setMealPlan] = useState(null);
    const [hasGeneratedPlan, setHasGeneratedPlan] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedRecipeForModal, setSelectedRecipeForModal] = useState(null);
    const [serverError, setServerError] = useState(null);
    const [saveNotice, setSaveNotice] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [recipePool, setRecipePool] = useState(null);

    const getAllergenIds = () => {
        const allergens = Array.isArray(savedData?.allergens) ? savedData.allergens : [];
        return allergens.map((a) => (typeof a === "string" ? a : a?.id)).filter(Boolean);
    };

    const ensureRecipePool = async () => {
        if (recipePool) return recipePool;
        const recipes = await api.get('/recipes');
        const allergenSet = new Set(getAllergenIds());
        const pool = (Array.isArray(recipes) ? recipes : [])
            .filter((recipe) => !(recipe.ingredients || []).some((item) => {
                const allergenId = item.ingredient?.allergenId;
                return allergenId && allergenSet.has(allergenId);
            }))
            .map(adaptRecipeToRawMeal);
        setRecipePool(pool);
        return pool;
    };

    const handleCheckboxChange = (mealSettingName) => {
        setMealsConfig(prev => ({...prev, [mealSettingName]: !prev[mealSettingName]}));
    };

    const handleGenerateMenu = async (e) => {
        e.preventDefault();

        if(!targetCalories || targetCalories <= 0){
            onNavigateToCalculator?.();
            return;
        }

        const requestDto = createMealPLanRequestDto({
            userId: savedData?.id || savedData?.userId || null,
            goal,
            activityLevel: savedData?.activityLevel,
            targetCalories,
            mealsConfig,
            isBatchCooking: mealsConfig[MEAL_KEYS.COOKING_FOR_FEW_DAYS],
            allergenIds: getAllergenIds(),
        });

        try {
            setIsLoading(true);
            setServerError(null);
            const rawPlan = await api.post('/meal-plans/generate', requestDto);
            const mappedPlan = createMealPlanResponseDto(rawPlan);

            const localizedEntries = mappedPlan.entries.map((entry) => ({
                ...entry,
                meals: entry.meals.map((meal) => ({
                    ...meal,
                    primaryTag: getMealTagText(meal.mealType, content, lang),
                })),
            }));

            setMealPlan({
                ...mappedPlan,
                entries: recalculateRepeats(localizedEntries),
            });
            setHasGeneratedPlan(true);
            window.nutrixAnalytics?.trackEvent('meal_plan_generated', {
                targetCalories,
                goal,
                isBatchCooking: mealsConfig[MEAL_KEYS.COOKING_FOR_FEW_DAYS],
            });
        } catch (err) {
            console.error("Ошибка загрузки плана: ", err);
            setServerError(getServerErrorMessage(err.code, lang));
        } finally {
            setIsLoading(false);
        }
    };

    const currentDayEntry = mealPlan?.entries?.find((entry) => entry.day === selectedDay);
    const dayMeals = currentDayEntry ? currentDayEntry.meals : [];

    const handleReplaceMeal = async (e, slotId, currentMeal) => {
        e.stopPropagation();

        try {
            const pool = await ensureRecipePool();
            const candidates = pool.filter((recipe) =>
                recipe.mealType === currentMeal.mealType && recipe.recipeId !== currentMeal.recipeId
            );
            const fallback = pool.filter((recipe) => recipe.recipeId !== currentMeal.recipeId);
            const source = candidates.length > 0 ? candidates : fallback;
            if (source.length === 0) return;

            const replacementRaw = source[Math.floor(Math.random() * source.length)];

            const replacementCard = mapRecipeToCardDto({
                ...replacementRaw,
                slotId: slotId,
                mealType: currentMeal.mealType,
                primaryTag: getMealTagText(currentMeal.mealType, content, lang)
            });

        if (!replacementCard) return;

        setMealPlan((prev) => {
            if (!prev) return prev;

            const updatedEntries = prev.entries.map((entry) => {
                if (entry.day !== selectedDay) return entry;

                const updatedMeals = entry.meals.map((meal) => {
                    if (meal.slotId === slotId) return replacementCard;
                    return meal;
                });

                return {
                    ...entry,
                    meals: updatedMeals
                };
            });
            return {
                ...prev,
                entries: recalculateRepeats(updatedEntries)
            };
        });
        } catch (err) {
            console.error("Ошибка замены приёма пищи: ", err);
            setServerError(getServerErrorMessage(err.code, lang));
        }
    };

    const handleDeleteMeal = (e, slotId) => {
        e.stopPropagation();

        setMealPlan((prev) => {
            if (!prev) return prev;

            const updateEntries = prev.entries.map((entry) => {
                if (entry.day !== selectedDay)
                    return entry;
                const filteredMeals = entry.meals.filter((meal) => meal.slotId !== slotId);

                return {
                    ...entry,
                    meals: filteredMeals
                };
            });

            return {
                ...prev,
                entries: recalculateRepeats(updateEntries),
            }
        })
    };

    const handleAddMeal = async () => {
        if (dayMeals.length >= MAX_MEALS_PER_DAY) return;

        const nextMealType = getNextMealTypeForDay(dayMeals, mealsConfig);

        try {
            const pool = await ensureRecipePool();
            const matchingCandidates = pool.filter((recipe) => recipe.mealType === nextMealType);
            const source = matchingCandidates.length > 0 ? matchingCandidates : pool;
            if (source.length === 0) return;

            const randomRecipe = source[dayMeals.length % source.length];

            const newCard = mapRecipeToCardDto({
                ...randomRecipe,
                slotId: `${selectedDay}-${Date.now()}`,
                mealType: nextMealType,
                primaryTag: getMealTagText(nextMealType, content, lang),
            });

            if (!newCard) return;

            setMealPlan((prev) => {
                if (!prev) return prev;
                const updatedEntries = prev.entries.map((entry) => {
                    if (entry.day !== selectedDay) return entry;
                    return {
                        ...entry,
                        meals: [...entry.meals, newCard],
                    };
                });
                return {
                    ...prev,
                    entries: recalculateRepeats(updatedEntries),
                };
            });
        } catch (err) {
            console.error("Ошибка добавления приёма пищи: ", err);
            setServerError(getServerErrorMessage(err.code, lang));
        }
    };
// TODO: вынести в utils/mealPlan.utils.js
    const weekTotals = {
        calories: 0,
        proteins: 0,
        fats: 0,
        carbs: 0
    };

    const weeklyIngredientsMap = {};
// TODO: вынести в utils/mealPlan.utils.js
    const dailyIngredientsList = DAYS_ORDER.map((dayKey) => {
        const entry = mealPlan?.entries?.find((item) => item.day === dayKey);
        const meals = entry ? entry.meals : [];
        const aggregatedMap = {};

        for (const meal of meals) {
            if (meal.nutrients) {
                weekTotals.calories += meal.nutrients.calories;
                weekTotals.proteins += meal.nutrients.proteins;
                weekTotals.fats += meal.nutrients.fats;
                weekTotals.carbs += meal.nutrients.carbs;
            }

            if (meal.ingredients) {
                for (const ing of meal.ingredients) {
                    const amount = ing.amount ?? ing.amountInGrams ?? 0;
                    const unit = ing.unit || INGREDIENT_UNITS.GRAM;
                    const key = `${ing.name.toLowerCase()}__${unit}`;

                    if (!aggregatedMap[key]) {
                        aggregatedMap[key] = {
                            name: ing.name,
                            amount: 0,
                            unit,
                        };
                    }
                    aggregatedMap[key].amount += amount;

                    if (!weeklyIngredientsMap[key]) {
                        weeklyIngredientsMap[key] = {
                            name: ing.name,
                            amount: 0,
                            unit,
                        };
                    }
                    weeklyIngredientsMap[key].amount += amount;
                }
            }
        }

        return {
            dayKey,
            dayLabel: content.daysOfWeek[dayKey][lang],
            ingredients: Object.values(aggregatedMap),
        };
    });

    const weeklyIngredientsList = Object.values(weeklyIngredientsMap);
// TODO: вынести в utils/mealPlan.utils.js
    const dailyAverage = {
        calories: Math.round(weekTotals.calories / 7),
        proteins: Math.round(weekTotals.proteins / 7),
        fats: Math.round(weekTotals.fats / 7),
        carbs: Math.round(weekTotals.carbs / 7),
    };

    const progressPercent = targetCalories > 0
        ? Math.round((weekTotals.calories / targetCalories) * 1000) / 10
        : 0;
    const fillWidthPercent = Math.min(progressPercent, 100);

    const handleSavePlan = async () => {
        if (!mealPlan || isSaving) return;
        setServerError(null);
        setSaveNotice(null);

        if (!savedData?.isLoggedIn) {
            setServerError(getServerErrorMessage('UNAUTHORIZED', lang));
            return;
        }

        setIsSaving(true);
        try {
            const entries = await Promise.all((mealPlan.entries || []).map(async (entry) => {
                const meals = await Promise.all((entry.meals || []).map(async (meal) => {
                    const createdMeal = await api.post('/meals', {
                        name: meal.title,
                        mealType: meal.mealType,
                        items: [{recipeId: meal.recipeId, servings: 1}],
                    });
                    return {mealId: createdMeal.id};
                }));
                return {day: entry.day, meals};
            }));

            const savedPlan = await api.post('/meal-plans', {
                title: `Meal plan ${new Date().toISOString().slice(0, 10)}`,
                goal: mealPlan.goal || goal,
                activityLevel: savedData?.activityLevel ?? 1.55,
                entries,
            });

            const stored = JSON.parse(localStorage.getItem('userData') || '{}');
            const plans = Array.isArray(stored.mealPlans) ? stored.mealPlans : [];
            stored.mealPlans = [savedPlan, ...plans];
            localStorage.setItem('userData', JSON.stringify(stored));

            setSaveNotice(getServerErrorMessage('PLAN_SAVED', lang));
            window.nutrixAnalytics?.trackEvent('meal_plan_saved', {
                mealsCount: (mealPlan.entries || []).reduce((sum, e) => sum + (e.meals || []).length, 0),
            });
        } catch (err) {
            setServerError(getServerErrorMessage(err.code, lang));
        } finally {
            setIsSaving(false);
        }
    };

    const handleDownloadPdf = () => {
        if (!mealPlan) return;
        const opened = openMealPlanPrint({
            mealPlan,
            content,
            lang,
            weekTotals,
            dailyAverage,
            targetCalories,
        });
        if (opened === false) {
            setServerError(getServerErrorMessage('POPUP_BLOCKED', lang));
        }
    };

    return (
        <div className={"meal-builder__wrapper"}>
            <h2 className={"meal-builder__title"}>
                {content.rationSelectionTitle[lang]}
            </h2>
            <form className={"meal-builder__settings"} onSubmit={handleGenerateMenu}>
                <p className={"meal-builder__settings_description"}>
                    {content.rationBuilderDescription[lang]}
                </p>
                <div className={"meal-builder__setting-checkboxes"}>
                    <label className={"meal-builder__checkbox-block"}>
                        <span className={"meal-builder__label"}>{content.rationBuilderCheckBoxes.breakfast[lang]}</span>
                        <input
                            type={"checkbox"}
                            className={"meal-builder__native-checkbox"}
                            checked={mealsConfig.breakfast}
                            onChange={() => handleCheckboxChange(MEAL_KEYS.BREAKFAST)}/>
                        <span className={"meal-builder__checkbox"}></span>
                    </label>
                    <label className={"meal-builder__checkbox-block"}>
                        <span className={"meal-builder__label"}>{content.rationBuilderCheckBoxes.lunch[lang]}</span>
                        <input
                            type={"checkbox"}
                            className={"meal-builder__native-checkbox"}
                            checked={mealsConfig.lunch}
                            onChange={() => handleCheckboxChange(MEAL_KEYS.LUNCH)}/>
                        <span className={"meal-builder__checkbox"}></span>
                    </label>
                    <label className={"meal-builder__checkbox-block"}>
                        <span className={"meal-builder__label"}>{content.rationBuilderCheckBoxes.dinner[lang]}</span>
                        <input
                            type={"checkbox"}
                            className={"meal-builder__native-checkbox"}
                            checked={mealsConfig.dinner}
                            onChange={() => handleCheckboxChange(MEAL_KEYS.DINNER)}/>
                        <span className={"meal-builder__checkbox"}></span>
                    </label>
                    <div className={"meal-builder__snacks-count-container"}>
                        <span
                            className={"meal-builder__label-snacks"}>{content.rationBuilderCheckBoxes.numbersOfSnack[lang]}</span>
                        <input
                            // TODO: сделать красивые кнопки "увеличит/уменьшить"
                            type={"number"}
                            className={"meal-builder__snacks-input"}
                            min={SNACKS_LIMITS.MIN}
                            max={SNACKS_LIMITS.MAX}
                            value={mealsConfig.snacks}
                            onChange={(e) => {
                                const raw = e.target.value;
                                if (raw === "") {
                                    setMealsConfig(prev => ({...prev, snacks: ""}));
                                    return;
                                }
                                const val = parseInt(raw, 10);
                                if (isNaN(val)) return;

                                const clamped = Math.max(SNACKS_LIMITS.MIN, Math.min(SNACKS_LIMITS.MAX, val));
                                setMealsConfig(prev => ({...prev, snacks: clamped}));
                            }}
                            onBlur={() => {
                                setMealsConfig(prev => {
                                    const num = parseInt(prev.snacks, 10);
                                    const validValue = isNaN(num)
                                        ? SNACKS_LIMITS.MIN
                                        : Math.max(SNACKS_LIMITS.MIN, Math.min(SNACKS_LIMITS.MAX, num));
                                    return {...prev, snacks: validValue};
                                });
                            }}
                        />
                    </div>
                    <label className={"meal-builder__checkbox-block"}>
                        <span
                            className={"meal-builder__label"}>{content.rationBuilderCheckBoxes.cookingForFewDay[lang]}</span>
                        <input
                            type={"checkbox"}
                            className={"meal-builder__native-checkbox"}
                            checked={mealsConfig[MEAL_KEYS.COOKING_FOR_FEW_DAYS]}
                            onChange={() => handleCheckboxChange(MEAL_KEYS.COOKING_FOR_FEW_DAYS)}/>
                        <span className={"meal-builder__checkbox"}></span>
                    </label>
                </div>
                <button type={"submit"} className={"meal-builder__submit-btn"}>
                    {content.selectMenuBtn[lang]}
                </button>
            </form>
            {isLoading && (
                <p className={"meal-builder__loading-text"}>
                    {content.loadingPlan[lang]}
                </p>
            )}

            {!isLoading && hasGeneratedPlan && mealPlan && (
                <>
                    <section className={"meal-builder__builder-section"}>
                        <MealPlans
                            lang={lang}
                            content={content}
                            daysList={daysList}
                            selectedDay={selectedDay}
                            onSelectDay={setSelectedDay}
                            dayMeals={dayMeals}
                            onSelectMeal={setSelectedRecipeForModal}
                            onReplaceMeal={handleReplaceMeal}
                            onDeleteMeal={handleDeleteMeal}
                            onAddMeal={handleAddMeal}
                        />
                    </section>
                    <section className={"meal-builder__ingredients-section"}>
                        <Ingredients
                            lang={lang}
                            content={content}
                            dailyIngredientsList={dailyIngredientsList}
                            weeklyIngredientsList={weeklyIngredientsList}/>
                    </section>
                    <section className={"meal-builder__summary-section"}>
                        <p className={"meal-builder__totals-summary"}>
                            {content.weeklyTotalLabel[lang]}: {Math.round(weekTotals.calories)} {content.nutrients.kcal[lang]} ·{" "}
                            {content.nutrients.proteins[lang]} {Math.round(weekTotals.proteins)} ·{" "}
                            {content.nutrients.fats[lang]} {Math.round(weekTotals.fats)} ·{" "}
                            {content.nutrients.carbs[lang]} {Math.round(weekTotals.carbs)} |{" "}
                            {content.dailyAverageLabel[lang]}: {dailyAverage.calories} {content.nutrients.kcal[lang]} ·{" "}
                            {content.nutrients.proteins[lang]} {dailyAverage.proteins} ·{" "}
                            {content.nutrients.fats[lang]} {dailyAverage.fats} ·{" "}
                            {content.nutrients.carbs[lang]} {dailyAverage.carbs}
                        </p>
                        <div className={"meal-builder__meal-progress-bar-wrapper"}>
                            <div className={"meal-progress-bar"}>
                                <div
                                    className={"meal-progress-bar__fill"}
                                    style={{width: `${fillWidthPercent}%`}}
                                />
                                <span className={"meal-progress-bar__label meal-progress-bar__label--base"}>
                        {progressPercent}{content.weeklyNorm[lang]}
                    </span>

                                <span
                                    className={"meal-progress-bar__label meal-progress-bar__label--overlay"}
                                    style={{clipPath: `inset(0 ${100 - fillWidthPercent}% 0 0)`}}
                                    aria-hidden="true"
                                >
                        {progressPercent}{content.weeklyNorm[lang]}
                    </span>
                            </div>
                        </div>
                        {(serverError || saveNotice) && (
                            <p className={"meal-builder__server-message"} role={serverError ? "alert" : "status"}>
                                {serverError || saveNotice}
                            </p>
                        )}
                        <div className={"meal-builder__buttons-container"}>
                            <button
                                type={"button"}
                                className={"meal-builder__save-btn"}
                                onClick={handleSavePlan}
                                disabled={isSaving}
                            >
                                {isSaving ? '...' : content.saveBtn[lang]}
                            </button>
                            <button
                                type={"button"}
                                className={"meal-builder__pdf-btn"}
                                onClick={handleDownloadPdf}
                            >
                                {content.downloadBtn[lang]}
                            </button>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
}