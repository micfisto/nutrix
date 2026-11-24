import {mealRepository} from '../infrastructure/repositories/MealRepository.js';
import {recipeRepository} from '../infrastructure/repositories/RecipeRepository.js';
import {Meal} from '../domain/entities/Meal.js';
import {DomainError} from '../domain/errors/DomainError.js';
import {MealErrors} from '../domain/errors/MealErrors.js';
import {RecipeErrors} from '../domain/errors/RecipeErrors.js';

export class MealService {

    async createMeal({name, mealType, items = []}) {
        const resolvedItems = await Promise.all(items.map(async item => {
            let recipeInstance = item.recipe;
            if (!recipeInstance && item.recipeId) {
                recipeInstance = await recipeRepository.findById(item.recipeId);
                if (!recipeInstance)
                    throw new DomainError(RecipeErrors.NotFound);
            }
            return {
                recipe: recipeInstance,
                servings: item.servings ?? 1
            };
        }));

        const meal = Meal.create({name, mealType, items: resolvedItems});
        return await this.#saveMeal(meal);
    }

    async updateMealName({id, name}) {
        /**@type {Meal}*/
        const meal = await this.#getMealById(id);
        meal.changeName(name);
        return await this.#saveMeal(meal);
    }

    async updateMealType({id, mealType}) {
        /**@type {Meal}*/
        const meal = await this.#getMealById(id);
        meal.changeMealType(mealType);
        return await this.#saveMeal(meal);
    }

    async addRecipeToMeal({mealId, recipeId, servings}) {
        const meal = await this.#getMealById(mealId);
        const recipe = await recipeRepository.findById(recipeId);
        if (!recipe)
            throw new DomainError(RecipeErrors.NotFound);

        meal.addRecipe(recipe, servings);
        return await this.#saveMeal(meal);
    }

    async removeRecipeFromMeal({mealId, recipeId}) {
        const meal = await this.#getMealById(mealId);
        meal.removeRecipe(recipeId);
        return await this.#saveMeal(meal);
    }

    async deleteMeal(id) {
        const meal = await this.#getMealById(id);
        await mealRepository.delete(id);
        return meal.toJSON();
    }

    async getMealById(id) {
        const meal = await this.#getMealById(id);
        return meal.toJSON();
    }

    async getAllMeals() {
        const meals = await mealRepository.findAll();
        return meals.map(m => m.toJSON());
    }

    async #getMealById(id) {
        const meal = await mealRepository.findById(id);
        if (!meal)
            throw new DomainError(MealErrors.NotFound);

        return meal;
    }

    async #saveMeal(meal) {
        await mealRepository.save(meal);
        return meal.toJSON();
    }
}

export const mealService = new MealService();