import {recipeRepository} from '../infrastructure/repositories/RecipeRepository.js';
import {ingredientRepository} from '../infrastructure/repositories/IngredientRepository.js';
import {Recipe} from '../domain/entities/Recipe.js';
import {DomainError} from '../domain/errors/DomainError.js';
import {RecipeErrors} from '../domain/errors/RecipeErrors.js';
import {IngredientErrors} from '../domain/errors/IngredientErrors.js';

export class RecipeService {

    async createRecipe({title, description, servings, ingredients = [], instructions = [], tags = []}) {
        // Подтягиваем инстансы ингредиентов, если переданы ID
        const resolvedIngredients = await Promise.all(ingredients.map(async item => {
            let ingredientInstance = item.ingredient;
            if (!ingredientInstance && item.ingredientId) {
                ingredientInstance = await ingredientRepository.findById(item.ingredientId);
                if (!ingredientInstance)
                    throw new DomainError(IngredientErrors.NotFound);
            }
            return {
                ingredient: ingredientInstance,
                amount: item.amount ?? item.amountInGrams,
                amountInGrams: item.amountInGrams,
                unit: item.unit
            };
        }));

        const recipe = Recipe.create({
            title,
            description,
            servings,
            ingredients: resolvedIngredients,
            instructions,
            tags
        });

        return await this.#saveRecipe(recipe);
    }

    async updateRecipe({id, title, description, servings, instructions, tags}) {
        /**@type {Recipe}*/
        const recipe = await this.#getRecipeById(id);

        if (title !== undefined)
            recipe.changeTitle(title);

        if (description !== undefined)
            recipe.changeDescription(description);

        if (servings !== undefined)
            recipe.changeServings(servings);

        if (instructions !== undefined)
            recipe.changeInstructions(instructions);

        if (tags !== undefined)
            recipe.changeTags(tags);

        return await this.#saveRecipe(recipe);
    }

    async addIngredientToRecipe({recipeId, ingredientId, amount, amountInGrams, unit}) {
        const recipe = await this.#getRecipeById(recipeId);
        const ingredient = await ingredientRepository.findById(ingredientId);
        if (!ingredient)
            throw new DomainError(IngredientErrors.NotFound);

        recipe.addIngredient(ingredient, amount ?? amountInGrams, unit);
        return await this.#saveRecipe(recipe);
    }

    async removeIngredientFromRecipe({recipeId, ingredientId}) {
        const recipe = await this.#getRecipeById(recipeId);
        recipe.removeIngredient(ingredientId);
        return await this.#saveRecipe(recipe);
    }

    async deleteRecipe(id) {
        const recipe = await this.#getRecipeById(id);
        await recipeRepository.delete(id);
        return recipe.toJSON();
    }

    async getRecipeById(id) {
        const recipe = await this.#getRecipeById(id);
        return recipe.toJSON();
    }

    async getAllRecipes() {
        const recipes = await recipeRepository.findAll();
        return recipes.map(r => r.toJSON());
    }

    async #getRecipeById(id) {
        const recipe = await recipeRepository.findById(id);
        if (!recipe)
            throw new DomainError(RecipeErrors.NotFound);

        return recipe;
    }

    async #saveRecipe(recipe) {
        await recipeRepository.save(recipe);
        return recipe.toJSON();
    }
}

export const recipeService = new RecipeService();