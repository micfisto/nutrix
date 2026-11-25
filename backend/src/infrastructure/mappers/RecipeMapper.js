import {Recipe} from '../../domain/entities/Recipe.js';
import { Ingredient } from '../../domain/entities/Ingredient.js';

export class RecipeMapper {
    static toDomain(raw) {
        if (!raw) return null;

        const ingredients = (raw.ingredients || [])
            .map((item) => {
                const ingredientRaw =
                    item.ingredient && typeof item.ingredient === 'object'
                        ? item.ingredient
                        : null;

                if (!ingredientRaw) return null;

                const ingredientEntity =
                    ingredientRaw instanceof Ingredient
                        ? ingredientRaw
                        : Ingredient.restore(ingredientRaw);

                return {
                    ingredient: ingredientEntity,
                    amount: item.amount ?? item.amountInGrams,
                    amountInGrams: item.amountInGrams,
                    unit: item.unit,
                };
            })
            .filter(Boolean);

        return Recipe.restore({
            id: raw.id,
            title: raw.title,
            description: raw.description,
            servings: raw.servings,
            ingredients,
            instructions: raw.instructions || [],
            tags: raw.tags || [],
            updatedAt: raw.updatedAt,
        });
    }

    static toPersistence(recipe) {
        const json = recipe.toJSON();
        return {
            id: json.id,
            title: json.title,
            description: json.description,
            servings: json.servings,
            instructions: json.instructions || [],
            tags: json.tags || [],
            ingredients: json.ingredients.map((item) => ({
                ingredient: item.ingredient,
                amount: item.amount,
                amountInGrams: item.amountInGrams,
                unit: item.unit,
            })),
            updatedAt: json.updatedAt,
        };
    }
}