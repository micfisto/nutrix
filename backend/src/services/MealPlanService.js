import {mealPlanRepository} from '../infrastructure/repositories/MealPlanRepository.js';
import {mealRepository} from '../infrastructure/repositories/MealRepository.js';
import {MealPlan} from '../domain/entities/MealPlan.js';
import {Meal} from '../domain/entities/Meal.js';
import {DomainError} from '../domain/errors/DomainError.js';
import {MealPlanErrors} from '../domain/errors/MealPlanErrors.js';
import {MealErrors} from '../domain/errors/MealErrors.js';

export class MealPlanService {

    async createMealPlan({userId, title, goal, activityLevel, entries = []}) {
        const resolvedEntries = await Promise.all(entries.map(async entry => ({
            day: entry.day,
            meals: await Promise.all((entry.meals || []).map(async m => {
                if (m instanceof Meal) return m;
                if (m?.meal instanceof Meal) return m.meal;
                if (m?.mealId) {
                    const foundMeal = await mealRepository.findById(m.mealId);
                    if (!foundMeal)
                        throw new DomainError(MealErrors.NotFound);
                    return foundMeal;
                }
                throw new DomainError(MealPlanErrors.InvalidMeal);
            }))
        })));

        const mealPlan = MealPlan.create({userId, title, goal, activityLevel, entries: resolvedEntries});
        return await this.#saveMealPlan(mealPlan);
    }

    async updateMealPlan({id, title, goal, activityLevel}) {
        /**@type {MealPlan}*/
        const mealPlan = await this.#getMealPlanById(id);

        if (title !== undefined)
            mealPlan.changeTitle(title);

        if (goal !== undefined)
            mealPlan.changeGoal(goal);

        if (activityLevel !== undefined)
            mealPlan.changeActivityLevel(activityLevel);

        return await this.#saveMealPlan(mealPlan);
    }

    async addMealToDay({mealPlanId, day, mealId}) {
        const mealPlan = await this.#getMealPlanById(mealPlanId);
        const meal = await mealRepository.findById(mealId);
        if (!meal)
            throw new DomainError(MealErrors.NotFound);

        mealPlan.addMealToDay(day, meal);
        return await this.#saveMealPlan(mealPlan);
    }

    async removeMealFromDay({mealPlanId, day, mealId}) {
        const mealPlan = await this.#getMealPlanById(mealPlanId);
        mealPlan.removeMealFromDay(day, mealId);
        return await this.#saveMealPlan(mealPlan);
    }

    async deleteMealPlan(id) {
        const mealPlan = await this.#getMealPlanById(id);
        await mealPlanRepository.delete(id);
        return mealPlan.toJSON();
    }

    async getMealPlanById(id) {
        const mealPlan = await this.#getMealPlanById(id);
        return mealPlan.toJSON();
    }

    async getMealPlansByUserId(userId) {
        const mealPlans = await mealPlanRepository.findByUserId(userId);
        return mealPlans.map(mp => mp.toJSON());
    }

    async #getMealPlanById(id) {
        const mealPlan = await mealPlanRepository.findById(id);
        if (!mealPlan)
            throw new DomainError(MealPlanErrors.NotFound);

        return mealPlan;
    }

    async #saveMealPlan(mealPlan) {
        await mealPlanRepository.save(mealPlan);
        return mealPlan.toJSON();
    }
}

export const mealPlanService = new MealPlanService();