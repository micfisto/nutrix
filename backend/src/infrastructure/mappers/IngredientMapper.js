import {Ingredient} from '../../domain/entities/Ingredient.js';

export class IngredientMapper {
    static toDomain(raw) {
        if (!raw)
            return null;

        return Ingredient.restore({
            id: raw.id,
            name: raw.name,
            caloriesPer100g: raw.caloriesPer100g,
            proteinsPer100g: raw.proteinsPer100g,
            fatsPer100g: raw.fatsPer100g,
            carbsPer100g: raw.carbsPer100g,
            allergenId: raw.allergenId ?? null,
            updatedAt: raw.updatedAt,
        });
    }

    static toPersistence(ingredient) {
        return {
            id: ingredient.id,
            name: ingredient.name,
            caloriesPer100g: ingredient.caloriesPer100g,
            proteinsPer100g: ingredient.proteinsPer100g,
            fatsPer100g: ingredient.fatsPer100g,
            carbsPer100g: ingredient.carbsPer100g,
            allergenId: ingredient.allergenId,
            updatedAt: ingredient.updatedAt,
        };
    }
}
