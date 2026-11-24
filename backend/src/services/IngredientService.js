import {ingredientRepository} from '../infrastructure/repositories/IngredientRepository.js';
import {Ingredient} from '../domain/entities/Ingredient.js';
import {DomainError} from '../domain/errors/DomainError.js';
import {IngredientErrors} from '../domain/errors/IngredientErrors.js';

export class IngredientService {

    async createIngredient({name, caloriesPer100g, proteinsPer100g, fatsPer100g, carbsPer100g, allergenId = null}) {
        const existingByName = await ingredientRepository.findByName(name);
        if (existingByName)
            throw new DomainError(IngredientErrors.NameAlreadyExists);

        const ingredient = Ingredient.create({
            name,
            caloriesPer100g,
            proteinsPer100g,
            fatsPer100g,
            carbsPer100g,
            allergenId
        });

        return await this.#saveIngredient(ingredient);
    }

    async updateIngredient({id, name, caloriesPer100g, proteinsPer100g, fatsPer100g, carbsPer100g, allergenId}) {
        /**@type {Ingredient}*/
        const ingredient = await this.#getIngredientById(id);

        if (name !== undefined) {
            const existingByName = await ingredientRepository.findByName(name);
            if (existingByName && existingByName.id !== id)
                throw new DomainError(IngredientErrors.NameAlreadyExists);

            ingredient.changeName(name);
        }

        if (caloriesPer100g !== undefined)
            ingredient.changeCalories(caloriesPer100g);

        if (proteinsPer100g !== undefined)
            ingredient.changeProteins(proteinsPer100g);

        if (fatsPer100g !== undefined)
            ingredient.changeFats(fatsPer100g);

        if (carbsPer100g !== undefined)
            ingredient.changeCarbs(carbsPer100g);

        if (allergenId !== undefined)
            ingredient.changeAllergenId(allergenId);

        return await this.#saveIngredient(ingredient);
    }

    async deleteIngredient(id) {
        const ingredient = await this.#getIngredientById(id);
        await ingredientRepository.delete(id);
        return ingredient.toJSON();
    }

    async getIngredientById(id) {
        const ingredient = await this.#getIngredientById(id);
        return ingredient.toJSON();
    }

    async getAllIngredients() {
        const ingredients = await ingredientRepository.findAll();
        return ingredients.map(i => i.toJSON());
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