import { GoalType } from "../constants/GoalType.js";
import { ActivityLevel } from "../constants/ActivitySteps.js";

const VALID_ACTIVITY_LEVELS = Object.values(ActivityLevel);
const VALID_GOALS = Object.values(GoalType);

export function createMealPLanRequestDto({
                                             userId = null,
                                             goal,
                                             activityLevel,
                                             targetCalories,
                                             mealsConfig = {},
                                             isBatchCooking = false,
                                             allergenIds = [],
                                         }) {
    const numericActivity = Number(activityLevel);
    const normalizedActivityLevel =
        Number.isFinite(numericActivity) && VALID_ACTIVITY_LEVELS.includes(numericActivity)
            ? numericActivity
            : ActivityLevel.MODERATE;

    const normalizedGoal =
        typeof goal === "string" && VALID_GOALS.includes(goal)
            ? goal
            : GoalType.MAINTAIN;

    return {
        userId: userId || null,
        goal: normalizedGoal,
        activityLevel: normalizedActivityLevel,
        targetCalories,
        meals: {
            breakfast: mealsConfig.breakfast,
            lunch: mealsConfig.lunch,
            dinner: mealsConfig.dinner,
            snacksCount: mealsConfig.snacks,
        },
        isBatchCooking: Boolean(isBatchCooking),
        allergenIds: Array.isArray(allergenIds)
            ? allergenIds.map((a) => (typeof a === "string" ? a : a?.id)).filter(Boolean)
            : [],
    };
}