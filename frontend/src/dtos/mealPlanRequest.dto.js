import {GoalType} from "../constants/GoalType.js";

export function createMealPLanRequestDto({userId = null, goal, targetCalories, mealsConfig, isBatchCooking}) {
    return {
        userId: userId || null,
        goal: goal || GoalType.MAINTAIN,
        targetCalories: targetCalories,
        meals: {
            breakfast: mealsConfig.breakfast,
            lunch: mealsConfig.lunch,
            dinner: mealsConfig.dinner,
            snacksCount: mealsConfig.snacks,
        },
        isBatchCooking: isBatchCooking
    };
}