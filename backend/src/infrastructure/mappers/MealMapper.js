import {Meal} from '../../domain/entities/Meal.js';

export class MealMapper {
    static toDomain(raw) {
        if (!raw)
            return null;

        const items = (raw.items || [])
            .map((item) => {
                const recipeRaw = item.recipe && typeof item.recipe === 'object'
                    ? item.recipe
                    : null;

                if (!recipeRaw)
                    return null;

                return {
                    recipe: recipeRaw,
                    servings: item.servings,
                };
            })
            .filter(Boolean);

        return Meal.restore({
            id: raw.id,
            name: raw.name,
            mealType: raw.mealType,
            items,
            updatedAt: raw.updatedAt,
        });
    }

    static toPersistence(meal) {
        const json = meal.toJSON();
        return {
            id: json.id,
            name: json.name,
            mealType: json.mealType,
            items: json.items.map((item) => ({
                recipe: item.recipe,
                servings: item.servings,
            })),
            updatedAt: meal.updatedAt,
        };
    }
}
