import {DAYS_ORDER} from "../constants/MealBuilder.constants.js";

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

const weekTotals = {
    calories: 0,
    proteins: 0,
    fats: 0,
    carbs: 0
};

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
                const key = ing.name.toLowerCase();
                if (!aggregatedMap[key]) {
                    aggregatedMap[key] = {
                        name: ing.name,
                        amountInGrams: 0
                    };
                }
                aggregatedMap[key].amountInGrams += ing.amountInGrams;
            }
        }
    }

    const ingredientsArray = [];
    for (const key of Object.keys(aggregatedMap)) {
        ingredientsArray.push(aggregatedMap[key]);
    }

    return {
        dayKey: dayKey,
        dayLabel: content.daysOfWeek[dayKey][lang],
        ingredients: ingredientsArray
    };
});