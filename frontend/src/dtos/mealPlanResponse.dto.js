import { ALLOWED_MEAL_TYPES, DAYS_ORDER, INGREDIENT_UNITS } from "../constants/MealBuilder.constants.js";
import { GoalType } from "../constants/GoalType.js";
import { ActivityLevel } from "../constants/ActivitySteps.js";

const VALID_ACTIVITY_LEVELS = Object.values(ActivityLevel);
const VALID_GOALS = Object.values(GoalType);

function toNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function toFiniteNumber(value) {
    return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function normalizeUnit(rawUnit) {
    if (typeof rawUnit !== "string") return INGREDIENT_UNITS.GRAM;
    const normalized = rawUnit.trim().toLowerCase();

    if (normalized === INGREDIENT_UNITS.GRAM || normalized === "г" || normalized === "gr") {
        return INGREDIENT_UNITS.GRAM;
    }
    if (normalized === INGREDIENT_UNITS.MILLILITER || normalized === "мл") {
        return INGREDIENT_UNITS.MILLILITER;
    }
    if (normalized === INGREDIENT_UNITS.PIECE || normalized === "шт") {
        return INGREDIENT_UNITS.PIECE;
    }

    return INGREDIENT_UNITS.GRAM;
}

function normalizeIngredient(raw) {
    if (!raw || typeof raw !== "object") return null;

    const name = toNonEmptyString(raw.name);
    const amount = toFiniteNumber(raw.amount ?? raw.amountInGrams);

    if (!name || amount === null) {
        console.warn("[mealPlanResponse.dto] Невалидный ингредиент пропущен:", raw);
        return null;
    }

    const unit = normalizeUnit(raw.unit);

    return {
        name,
        amount,
        amountInGrams: unit === INGREDIENT_UNITS.GRAM ? amount : toFiniteNumber(raw.amountInGrams),
        unit,
    };
}

function normalizeNutrients(raw) {
    if (!raw || typeof raw !== "object") return null;

    const calories = toFiniteNumber(raw.calories);
    const proteins = toFiniteNumber(raw.proteins);
    const fats = toFiniteNumber(raw.fats);
    const carbs = toFiniteNumber(raw.carbs);

    if (calories === null || proteins === null || fats === null || carbs === null) {
        console.warn("[mealPlanResponse.dto] Невалидные КБЖУ, блок скрыт:", raw);
        return null;
    }

    return { calories, proteins, fats, carbs };
}

export function mapRecipeToCardDto(rawMeal, repeatedRecipeIds = []) {
    if (!rawMeal || typeof rawMeal !== "object") {
        console.warn("[mealPlanResponse.dto] Ожидался объект приёма пищи:", rawMeal);
        return null;
    }

    const slotId = toNonEmptyString(rawMeal.slotId);
    const recipeId = toNonEmptyString(rawMeal.recipeId);
    const mealType = typeof rawMeal.mealType === "string" ? rawMeal.mealType.toLowerCase() : null;
    const title = toNonEmptyString(rawMeal.title);

    if (!slotId || !recipeId || !mealType || !ALLOWED_MEAL_TYPES.includes(mealType) || !title) {
        console.warn("[mealPlanResponse.dto] Карточка пропущена из-за невалидных обязательных полей:", {
            slotId,
            recipeId,
            mealType,
            title,
        });
        return null;
    }

    const ingredients = Array.isArray(rawMeal.ingredients)
        ? rawMeal.ingredients.map(normalizeIngredient).filter(Boolean)
        : [];

    const instructions = Array.isArray(rawMeal.instructions)
        ? rawMeal.instructions.map(toNonEmptyString).filter(Boolean)
        : [];

    const tags = Array.isArray(rawMeal.tags)
        ? rawMeal.tags.map(toNonEmptyString).filter(Boolean)
        : [];

    return {
        slotId,
        recipeId,
        mealType,
        primaryTag: toNonEmptyString(rawMeal.primaryTag),
        title,
        imageUrl: toNonEmptyString(rawMeal.imageUrl),
        isRepeated: repeatedRecipeIds.includes(recipeId),
        ingredients,
        nutrients: normalizeNutrients(rawMeal.nutrients),
        cookingTime: toNonEmptyString(rawMeal.cookingTime),
        instructions,
        tags,
    };
}

export function createMealPlanResponseDto(rawResponse) {
    if (!rawResponse || typeof rawResponse !== "object") {
        console.warn("[mealPlanResponse.dto] Невалидный ответ плана питания:", rawResponse);
        return {
            id: null,
            goal: GoalType.MAINTAIN,
            activityLevel: ActivityLevel.MODERATE,
            progressPercent: null,
            entries: [],
        };
    }

    const rawEntries = Array.isArray(rawResponse.entries) ? rawResponse.entries : [];

    const recipeCounts = {};
    for (const entry of rawEntries) {
        if (!entry || !Array.isArray(entry.meals)) continue;
        for (const meal of entry.meals) {
            const rId = meal && typeof meal === "object" ? toNonEmptyString(meal.recipeId) : null;
            if (rId) {
                recipeCounts[rId] = (recipeCounts[rId] || 0) + 1;
            }
        }
    }

    const repeatedRecipeIds = Object.keys(recipeCounts).filter((id) => recipeCounts[id] > 1);

    const entries = rawEntries
        .map((entry) => {
            if (!entry || typeof entry !== "object") return null;

            const day = typeof entry.day === "string" ? entry.day.toLowerCase() : null;
            if (!day || !DAYS_ORDER.includes(day)) {
                console.warn("[mealPlanResponse.dto] Неизвестный день недели пропущен:", entry.day);
                return null;
            }

            const meals = Array.isArray(entry.meals)
                ? entry.meals
                    .map((meal) => mapRecipeToCardDto(meal, repeatedRecipeIds))
                    .filter(Boolean)
                : [];

            return { day, meals };
        })
        .filter(Boolean);

    const goal =
        typeof rawResponse.goal === "string" && VALID_GOALS.includes(rawResponse.goal)
            ? rawResponse.goal
            : GoalType.MAINTAIN;

    const rawActivity = Number(rawResponse.activityLevel);
    const activityLevel =
        Number.isFinite(rawActivity) && VALID_ACTIVITY_LEVELS.includes(rawActivity)
            ? rawActivity
            : ActivityLevel.MODERATE;

    return {
        id: toNonEmptyString(rawResponse.id),
        goal,
        activityLevel,
        progressPercent: toFiniteNumber(rawResponse.progressPercent),
        entries,
    };
}