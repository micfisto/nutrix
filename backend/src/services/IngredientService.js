import {ingredientRepository} from '../infrastructure/repositories/ingredientRepository.js';
import {Ingredient} from '../domain/entities/Ingredient.js';
import {DomainError} from '../domain/errors/DomainError.js';
import {IngredientErrors} from '../domain/errors/IngredientErrors.js';

export class IngredientService {

    async createIngredient({name, caloriesPer100g, proteinsPer100g, fatsPer100g, carbsPer100g}) {
        const ingredient = Ingredient.create({
            name,
            caloriesPer100g,
            proteinsPer100g,
            fatsPer100g,
            carbsPer100g
        });

        return await this.#saveIngredient(ingredient);
    }

    async updateIngredient({id, name, caloriesPer100g, proteinsPer100g, fatsPer100g, carbsPer100g}) {
        /**@type {Ingredient}*/
        const ingredient = await this.#getIngredientById(id);

        if (name !== undefined)
            ingredient.changeName(name);

        if (caloriesPer100g !== undefined)
            ingredient.changeCalories(caloriesPer100g);

        if (proteinsPer100g !== undefined)
            ingredient.changeProteins(proteinsPer100g);

        if (fatsPer100g !== undefined)
            ingredient.changeFats(fatsPer100g);

        if (carbsPer100g !== undefined)
            ingredient.changeCarbs(carbsPer100g);

        return await this.#saveIngredient(ingredient);
    }

    async deleteIngredient(id) {
        const ingredient = await this.#getIngredientById(id);
        await ingredientRepository.delete(id);
        return ingredient.toJSON();
    }

    async getIngredientById(id) {
        return await this.#getIngredientById(id);
    }

    async getAllIngredients() {
        return await ingredientRepository.findAll();
    }

    async #getIngredientById(id) {
        const ingredient = await ingredientRepository.findById(id);
        if (!ingredient)
            throw new DomainError(IngredientErrors.NotFound);

        return ingredient;
    }

    async #saveIngredient(ingredient) {
        await ingredientRepository.save(ingredient);
        return ingredient.toJSON();
    }
}

export const ingredientService = new IngredientService();