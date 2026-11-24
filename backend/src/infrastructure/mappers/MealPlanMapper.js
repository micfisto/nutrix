import { MealPlan } from '../../domain/entities/MealPlan.js';
import { RecipeMapper } from './RecipeMapper.js';

export class MealPlanMapper {
    static toDomain(raw) {
        if (!raw) return null;

        const entries = (raw.entries || [])
            .map((entry) => ({
                day: entry.day,
                meals: (entry.meals || [])
                    .map((meal) => {
                        if (!meal || typeof meal !== 'object') return null;

                        const items = (meal.items || [])
                            .map((item) => {
                                if (!item || !item.recipe) return null;
                                const recipeEntity = RecipeMapper.toDomain(item.recipe);
                                if (!recipeEntity) return null;
                                return {
                                    recipe: recipeEntity,
                                    servings: item.servings,
                                };
                            })
                            .filter(Boolean);

                        return {
                            ...meal,
                            items,
                        };
                    })
                    .filter(Boolean),
            }))
            .filter((entry) => entry.day);

        return MealPlan.restore({
            id: raw.id,
            userId: raw.userId,
            title: raw.title,
            goal: raw.goal,
            activityLevel: raw.activityLevel,
            entries,
            updatedAt: raw.updatedAt,
        });
    }

    static toPersistence(mealPlan) {
        const json = mealPlan.toJSON();
        return {
            id: json.id,
            userId: json.userId,
            title: json.title,
            goal: json.goal,
            activityLevel: json.activityLevel,
            entries: json.entries.map((entry) => ({
                day: entry.day,
                meals: entry.meals.map((meal) => ({
                    id: meal.id,
                    name: meal.name,
                    mealType: meal.mealType,
                    items: meal.items.map((item) => ({
                        recipe: item.recipe,
                        servings: item.servings,
                    })),
                })),
            })),
            updatedAt: mealPlan.updatedAt,
        };
    }
}