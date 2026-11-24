import {IngredientMapper} from "../../mappers/IngredientMapper.js";

export class InMemoryIngredientRepository {
    #ingredients = new Map();

    async findById(id) {
        const rawIngredient = this.#ingredients.get(id);
        return IngredientMapper.toDomain(rawIngredient);
    }

    async findByName(name) {
        for (const rawIngredient of this.#ingredients.values()){
            if(rawIngredient.name === name){
                return IngredientMapper.toDomain(rawIngredient);
            }
        }
        return null;
    }

    async findAll() {
        return [...this.#ingredients.values()].map(raw => IngredientMapper.toDomain(raw));
    }

    async save(ingredient) {
        const data = IngredientMapper.toPersistence(ingredient);
        this.#ingredients.set(data.id, data);
    }

    async delete(id) {
        this.#ingredients.delete(id);
    }
}
