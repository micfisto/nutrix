import {recipeRepository} from '../infrastructure/repositories/RecipeRepository.js';
import {userProfileRepository} from '../infrastructure/repositories/UserProfileRepository.js';
import {GoalType} from '../domain/enums/GoalType.js';
import {
    MEAL_TYPES,
    DAYS_ORDER,
    SNACKS_LIMITS,
    MAX_MEALS_PER_DAY,
} from '../domain/enums/MealBuilder.constants.js';
import {DomainError} from '../domain/errors/DomainError.js';
import {MealPlanErrors} from '../domain/errors/MealPlanErrors.js';

const DAILY_TOLERANCE = 100; // ккал
const WEEKLY_TOLERANCE = 200; // ккал
const MIN_SERVINGS_FACTOR = 0.4;
const MAX_SERVINGS_FACTOR = 3;

// Базовые доли калорийности: обед > завтрак >= ужин > перекусы (суммарно)
const BASE_SLOT_WEIGHTS = {
    [MEAL_TYPES.BREAKFAST]: 0.25,
    [MEAL_TYPES.LUNCH]: 0.30,
    [MEAL_TYPES.DINNER]: 0.25,
    [MEAL_TYPES.SNACK]: 0.20,
};

const VALID_GOALS = Object.values(GoalType);

function round1(n) {
    return Math.round(n * 10) / 10;
}

function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
}

export class MealPlanGeneratorService {

    async generateMealPlan({
                               userId = null,
                               goal = GoalType.MAINTAIN,
                               activityLevel = null,
                               targetCalories,
                               meals = {},
                               isBatchCooking = false,
                               allergenIds = [],
                           }) {
        const weeklyTarget = Number(targetCalories);
        if (!Number.isFinite(weeklyTarget) || weeklyTarget <= 0) {
            throw new DomainError('MEAL_PLAN_TARGET_CALORIES_REQUIRED');
        }

        const dailyTarget = weeklyTarget / DAYS_ORDER.length;
        const allergenSet = await this.#resolveAllergens(userId, allergenIds);

        const recipes = await recipeRepository.findAll();
        const pools = this.#buildRecipePools(recipes, allergenSet);

        const slotsConfig = this.#buildSlotsConfig(meals);
        if (slotsConfig.length === 0) {
            throw new DomainError(MealPlanErrors.InvalidMeal);
        }

        const entries = this.#generateVariedWeek(slotsConfig, pools, dailyTarget, isBatchCooking);

        const weekTotals = this.#sumEntries(entries);
        if (
            weeklyTarget > 0 &&
            weekTotals.calories > 0 &&
            Math.abs(weekTotals.calories - weeklyTarget) > WEEKLY_TOLERANCE
        ) {
            this.#applyWeeklyCorrection(entries, weeklyTarget / weekTotals.calories);
        }
        const correctedTotals = this.#sumEntries(entries);
        const progressPercent = weeklyTarget > 0
            ? Math.round((correctedTotals.calories / weeklyTarget) * 1000) / 10
            : 0;

        return {
            id: null,
            goal: VALID_GOALS.includes(goal) ? goal : GoalType.MAINTAIN,
            activityLevel,
            targetCalories: weeklyTarget,
            dailyTargetCalories: Math.round(dailyTarget),
            progressPercent,
            weekTotals,
            entries,
        };
    }

    async #resolveAllergens(userId, requestAllergenIds) {
        const ids = new Set(
            (Array.isArray(requestAllergenIds) ? requestAllergenIds : [])
                .map((a) => (typeof a === 'string' ? a : a?.id))
                .filter(Boolean)
        );

        if (userId) {
            try {
                const profile = await userProfileRepository.findByUserId(userId);
                for (const id of profile?.allergenIds || []) {
                    ids.add(id);
                }
            } catch {
                // Профиль может отсутствовать — используем только присланные аллергены
            }
        }

        return ids;
    }

    #buildRecipePools(recipes, allergenSet) {
        const pools = {
            [MEAL_TYPES.BREAKFAST]: [],
            [MEAL_TYPES.LUNCH]: [],
            [MEAL_TYPES.DINNER]: [],
            [MEAL_TYPES.SNACK]: [],
        };

        for (const recipe of recipes) {
            const tags = recipe.tags || [];
            const perServing = recipe.nutrientsPerServing;
            if (!perServing || perServing.calories <= 0) continue;

            const hasAllergen = (recipe.ingredients || []).some((item) => {
                const allergenId = item.ingredient?.allergenId;
                return allergenId && allergenSet.has(allergenId);
            });
            if (hasAllergen) continue;

            for (const mealType of Object.values(MEAL_TYPES)) {
                if (tags.includes(mealType)) {
                    pools[mealType].push(recipe);
                }
            }
        }

        return pools;
    }

    #buildSlotsConfig(meals) {
        const config = meals && typeof meals === 'object' ? meals : {};
        const breakfast = config.breakfast !== false;
        const lunch = config.lunch !== false;
        const dinner = config.dinner !== false;
        const rawSnacks = Number(config.snacksCount ?? config.snacks ?? SNACKS_LIMITS.DEFAULT);
        const snacksCount = Number.isFinite(rawSnacks)
            ? clamp(Math.round(rawSnacks), SNACKS_LIMITS.MIN, SNACKS_LIMITS.MAX)
            : SNACKS_LIMITS.DEFAULT;

        const slots = [];
        if (breakfast) slots.push(MEAL_TYPES.BREAKFAST);
        if (lunch) slots.push(MEAL_TYPES.LUNCH);
        if (dinner) slots.push(MEAL_TYPES.DINNER);
        for (let i = 0; i < snacksCount; i++) {
            slots.push(MEAL_TYPES.SNACK);
        }

        return slots.slice(0, MAX_MEALS_PER_DAY);
    }

    #slotWeights(slots) {
        const enabledMains = [MEAL_TYPES.BREAKFAST, MEAL_TYPES.LUNCH, MEAL_TYPES.DINNER]
            .filter((type) => slots.includes(type));
        const snackCount = slots.filter((s) => s === MEAL_TYPES.SNACK).length;

        const weights = {};
        let mainWeightSum = 0;
        for (const type of enabledMains) {
            weights[type] = BASE_SLOT_WEIGHTS[type];
            mainWeightSum += BASE_SLOT_WEIGHTS[type];
        }

        const snackPool = snackCount > 0 ? BASE_SLOT_WEIGHTS[MEAL_TYPES.SNACK] : 0;
        const disabledMainWeight = 1 - mainWeightSum - snackPool;

        // Если отключены основные приёмы — их доля уходит в пропорции оставшимся
        if (disabledMainWeight > 0) {
            const totalEnabled = mainWeightSum + snackPool;
            if (totalEnabled > 0) {
                for (const type of enabledMains) {
                    weights[type] += (weights[type] / totalEnabled) * disabledMainWeight;
                }
                if (snackPool > 0) {
                    for (let i = 0; i < snackCount; i++) {
                        weights[`${MEAL_TYPES.SNACK}:${i}`] = (snackPool / snackCount) + (snackPool / snackCount) * (disabledMainWeight / totalEnabled);
                    }
                }
            }
        }

        if (snackCount > 0) {
            for (let i = 0; i < snackCount; i++) {
                const key = `${MEAL_TYPES.SNACK}:${i}`;
                if (weights[key] === undefined) {
                    weights[key] = snackPool / snackCount;
                }
            }
        }

        // Нормализация на случай погрешностей
        const sum = Object.values(weights).reduce((a, b) => a + b, 0);
        if (sum > 0 && Math.abs(sum - 1) > 0.001) {
            for (const key of Object.keys(weights)) {
                weights[key] /= sum;
            }
        }

        return weights;
    }

    #generateVariedWeek(slots, pools, dailyTarget, groupedRepeats = false) {
        const weights = this.#slotWeights(slots);
        const queues = {};

        for (const mealType of Object.values(MEAL_TYPES)) {
            const slotCount = slots.filter((s) => s === mealType).length * DAYS_ORDER.length;
            queues[mealType] = this.#buildRepeatQueue(pools[mealType] || [], slotCount, groupedRepeats);
        }

        const entries = [];

        for (const day of DAYS_ORDER) {
            const dayMeals = [];

            slots.forEach((mealType, index) => {
                // Для перекусов ключ формируем по позиции среди перекусов
                let w;
                if (mealType === MEAL_TYPES.SNACK) {
                    const snackIndex = slots.slice(0, index).filter((s) => s === MEAL_TYPES.SNACK).length;
                    w = weights[`${MEAL_TYPES.SNACK}:${snackIndex}`] ?? weights[MEAL_TYPES.SNACK] ?? 0;
                } else {
                    w = weights[mealType] ?? 0;
                }

                const slotTarget = dailyTarget * w;
                const recipe = queues[mealType]?.shift();
                if (!recipe) return;

                dayMeals.push(this.#buildMealCard(day, index, mealType, recipe, slotTarget));
            });

            this.#applyDayCorrection(dayMeals, dailyTarget);
            entries.push({day, meals: dayMeals});
        }

        return entries;
    }

    #buildRepeatQueue(pool, totalSlots, grouped = false) {
        if (!pool || pool.length === 0 || totalSlots <= 0) return [];

        const shuffled = [...pool].sort(() => Math.random() - 0.5);

        let distinct = Math.min(shuffled.length, Math.max(1, Math.round(totalSlots / 2.5)));
        while (distinct > 1 && 3 * distinct < totalSlots) distinct += 1;
        while (distinct > 1 && 2 * distinct > totalSlots) distinct -= 1;
        distinct = Math.min(distinct, shuffled.length);

        const selected = shuffled.slice(0, distinct);
        const counts = selected.map(() => 2);
        let remaining = totalSlots - 2 * distinct;

        const bonusIndexes = selected.map((_, i) => i).sort(() => Math.random() - 0.5);
        for (const i of bonusIndexes) {
            if (remaining <= 0) break;
            if (counts[i] < 3) {
                counts[i] += 1;
                remaining -= 1;
            }
        }

        if (grouped) {
            const runs = selected.map((recipe, i) => ({recipe, count: counts[i]}));
            const buildRuns = (list) => {
                const q = [];
                for (const run of list) {
                    for (let j = 0; j < run.count; j++) q.push(run.recipe);
                }
                return q;
            };

            let queue = buildRuns([...runs].sort(() => Math.random() - 0.5));
            while (queue.length < totalSlots) {
                queue.push(...buildRuns([...runs].sort(() => Math.random() - 0.5)));
            }
            return queue.slice(0, totalSlots);
        }

        const queue = [];
        selected.forEach((recipe, i) => {
            for (let j = 0; j < counts[i]; j++) queue.push(recipe);
        });

        while (queue.length < totalSlots) {
            queue.push(...shuffled);
        }

        return queue.slice(0, totalSlots).sort(() => Math.random() - 0.5);
    }

    #buildMealCard(day, index, mealType, recipe, slotTarget) {
        const perServing = recipe.nutrientsPerServing;
        let factor = perServing.calories > 0 ? slotTarget / perServing.calories : 1;
        factor = clamp(factor, MIN_SERVINGS_FACTOR, MAX_SERVINGS_FACTOR);

        const nutrients = {
            calories: Math.round(perServing.calories * factor),
            proteins: Math.round((perServing.protein || 0) * factor),
            fats: Math.round((perServing.fat || 0) * factor),
            carbs: Math.round((perServing.carbs || 0) * factor),
        };

        const ingredients = (recipe.ingredients || []).map((item) => {
            const ingredient = item.ingredient?.toJSON ? item.ingredient.toJSON() : item.ingredient;
            const amount = Math.round((item.amount ?? 0) * factor);
            const amountInGrams = item.amountInGrams !== undefined && item.amountInGrams !== null
                ? Math.round(item.amountInGrams * factor)
                : undefined;
            return {
                name: ingredient?.name,
                amount,
                amountInGrams,
                unit: item.unit,
            };
        }).filter((i) => i.name);

        return {
            slotId: `${day}-${index}`,
            recipeId: recipe.id,
            mealType,
            primaryTag: mealType,
            title: recipe.title,
            imageUrl: null,
            cookingTime: null,
            servingsFactor: round1(factor),
            ingredients,
            nutrients,
            instructions: recipe.instructions || [],
            tags: recipe.tags || [],
        };
    }

    #applyDayCorrection(meals, dailyTarget) {
        const total = meals.reduce((sum, m) => sum + (m.nutrients?.calories || 0), 0);
        if (total <= 0) return;

        const deviation = total - dailyTarget;
        if (Math.abs(deviation) <= DAILY_TOLERANCE) return;

        const scale = dailyTarget / total;
        for (const meal of meals) {
            // Пересчитываем nutrients пропорционально — servingsFactor уже отражает масштаб
            meal.nutrients = {
                calories: Math.round((meal.nutrients.calories || 0) * scale),
                proteins: Math.round((meal.nutrients.proteins || 0) * scale),
                fats: Math.round((meal.nutrients.fats || 0) * scale),
                carbs: Math.round((meal.nutrients.carbs || 0) * scale),
            };
            meal.servingsFactor = round1((meal.servingsFactor || 1) * scale);
            for (const ing of meal.ingredients || []) {
                ing.amount = Math.round((ing.amount || 0) * scale);
                if (ing.amountInGrams !== undefined) {
                    ing.amountInGrams = Math.round(ing.amountInGrams * scale);
                }
            }
        }
    }

    #applyWeeklyCorrection(entries, scale) {
        for (const entry of entries) {
            for (const meal of entry.meals || []) {
                meal.nutrients = {
                    calories: Math.round((meal.nutrients?.calories || 0) * scale),
                    proteins: Math.round((meal.nutrients?.proteins || 0) * scale),
                    fats: Math.round((meal.nutrients?.fats || 0) * scale),
                    carbs: Math.round((meal.nutrients?.carbs || 0) * scale),
                };
                meal.servingsFactor = round1((meal.servingsFactor || 1) * scale);
                for (const ing of meal.ingredients || []) {
                    ing.amount = Math.round((ing.amount || 0) * scale);
                    if (ing.amountInGrams !== undefined) {
                        ing.amountInGrams = Math.round(ing.amountInGrams * scale);
                    }
                }
            }
        }
    }

    #sumEntries(entries) {
        return entries.reduce(
            (acc, entry) => {
                for (const meal of entry.meals || []) {
                    acc.calories += meal.nutrients?.calories || 0;
                    acc.proteins += meal.nutrients?.proteins || 0;
                    acc.fats += meal.nutrients?.fats || 0;
                    acc.carbs += meal.nutrients?.carbs || 0;
                }
                return acc;
            },
            {calories: 0, proteins: 0, fats: 0, carbs: 0}
        );
    }
}

export const mealPlanGeneratorService = new MealPlanGeneratorService();
