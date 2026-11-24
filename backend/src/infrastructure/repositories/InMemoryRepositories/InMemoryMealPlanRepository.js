import {MealPlanMapper} from "../../mappers/MealPlanMapper.js";

export class InMemoryMealPlanRepository {
    #mealPlans = new Map();

    async findById(id) {
        const rawMealPlan = this.#mealPlans.get(id);
        return MealPlanMapper.toDomain(rawMealPlan);
    }

    async findByUserId(userId) {
        return [...this.#mealPlans.values()]
            .filter(raw => raw.userId === userId)
            .map(raw => MealPlanMapper.toDomain(raw));
    }

    async save(mealPlan) {
        const data = MealPlanMapper.toPersistence(mealPlan);
        this.#mealPlans.set(data.id, data);
    }

    async delete(id) {
        this.#mealPlans.delete(id);
    }
}
