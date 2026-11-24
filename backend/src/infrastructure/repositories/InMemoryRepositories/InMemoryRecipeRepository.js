import {RecipeMapper} from "../../mappers/RecipeMapper.js";

export class InMemoryRecipeRepository {
    #recipes = new Map();

    async findById(id) {
        const rawRecipe = this.#recipes.get(id);
        return RecipeMapper.toDomain(rawRecipe);
    }

    async findAll() {
        return [...this.#recipes.values()].map(raw => RecipeMapper.toDomain(raw));
    }

    async save(recipe) {
        const data = RecipeMapper.toPersistence(recipe);
        this.#recipes.set(data.id, data);
    }

    async delete(id) {
        this.#recipes.delete(id);
    }
}
