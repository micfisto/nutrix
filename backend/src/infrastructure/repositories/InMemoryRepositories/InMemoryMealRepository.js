import {MealMapper} from "../../mappers/MealMapper.js";

export class InMemoryMealRepository {
    #meals = new Map();

    async findById(id) {
        const rawMeal = this.#meals.get(id);
        return MealMapper.toDomain(rawMeal);
    }

    async findAll() {
        return [...this.#meals.values()].map(raw => MealMapper.toDomain(raw));
    }

    async save(meal) {
        const data = MealMapper.toPersistence(meal);
        this.#meals.set(data.id, data);
    }

    async delete(id) {
        this.#meals.delete(id);
    }
}
