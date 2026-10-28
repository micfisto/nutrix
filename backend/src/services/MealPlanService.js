import {mealPlanRepository} from '../infrastructure/repositories/MealPlanRepository.js';
import {mealRepository} from '../infrastructure/repositories/MealRepository.js';
import {MealPlan} from '../domain/entities/MealPlan.js';
import {DomainError} from '../domain/errors/DomainError.js';
import {MealPlanErrors} from '../domain/errors/MealPlanErrors.js';
import {MealErrors} from '../domain/errors/MealErrors.js';

export class MealPlanService {

    async createMealPlan({userId, title, entries = []}) {
        const resolvedEntries = await Promise.all(entries.map(async entry => ({
            day: entry.day,
            meals: await Promise.all(entry.meals.map(async m => {
                let mealInstance = m.meal || m;
                if (!mealInstance && m.mealId) {
                    mealInstance = await mealRepository.findById(m.mealId);
                    if (!mealInstance)
                        throw new DomainError(MealErrors.NotFound);
                }
                return mealInstance;
            }))
        })));

        const mealPlan = MealPlan.create({userId, title, entries: resolvedEntries});
        return await this.#saveMealPlan(mealPlan);
    }

    async updateMealPlanTitle({id, title}) {
        /**@type {MealPlan}*/
        const mealPlan = await this.#getMealPlanById(id);
        mealPlan.changeTitle(title);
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
        return await this.#getMealPlanById(id);
    }

    async getMealPlansByUserId(userId) {
        return await mealPlanRepository.findByUserId(userId);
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